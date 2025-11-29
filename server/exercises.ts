import type { Exercise, TestCase } from "@shared/schema";
import { csharpExercises } from "./exercises/csharp";
import { pythonExercises } from "./exercises/python";
import { validatePythonCode } from "./python-validator";

// All exercises combined
export const allExercises: Exercise[] = [
  ...csharpExercises,
  ...pythonExercises,
];

// For backward compatibility
export const exercises = allExercises;

// Helper functions
function validatePythonSyntax(code: string): string | null {
  const lines = code.split('\n');
  let definedVars = new Set<string>();
  let expectIndent = 0; // Next line must be at least this indented
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    const trimmed = line.trim();
    
    // Skip empty lines and comments
    if (!trimmed || trimmed.startsWith('#')) continue;
    
    // Get indentation level (any non-zero indent counts as indented)
    const hasIndent = line[0] === ' ' || line[0] === '\t';
    const leadingWhitespace = line.match(/^(\s*)/)?.[1] || '';
    const indent = leadingWhitespace.length > 0 ? 1 : 0; // 1 = indented, 0 = not indented
    
    // If we expected indent (because previous line ended with :), enforce it
    if (expectIndent > 0 && indent === 0) {
      return `IndentationError: expected an indented block`;
    }
    
    // Reset expectIndent - will be set if this line ends with :
    expectIndent = 0;
    
    // Track variable definitions (including Turkish characters)
    const assignMatch = trimmed.match(/^([\w\u00C0-\u017F]+)\s*=/);
    if (assignMatch && !trimmed.includes(':')) {
      definedVars.add(assignMatch[1]);
    }
    
    // If this line ends with colon, next line MUST be indented
    if (trimmed.endsWith(':')) {
      expectIndent = indent + 4;
    }
    
    // Check for undefined variables in print statements
    const pythonKeywords = new Set(['if', 'else', 'elif', 'for', 'while', 'def', 'class', 'return', 'import', 'from', 'as', 'in', 'is', 'not', 'and', 'or', 'True', 'False', 'None', 'break', 'continue', 'pass', 'print', 'len', 'range', 'int', 'str', 'list', 'dict', 'set', 'tuple', 'enumerate', 'zip', 'map', 'filter', 'sorted', 'reversed', 'sum', 'min', 'max', 'all', 'any', 'type', 'isinstance', 'input']);
    
    // Look for variable usage (not in string literals)
    const printMatch = trimmed.match(/print\s*\(\s*([^)]+)\s*\)/);
    if (printMatch) {
      let args = printMatch[1];
      // Remove string literals to avoid parsing their contents
      args = args.replace(/'[^']*'/g, '""').replace(/"[^"]*"/g, '""');
      
      const varMatches = args.match(/[\w\u00C0-\u017F]+/g) || [];
      for (const varName of varMatches) {
        if (!pythonKeywords.has(varName) && !definedVars.has(varName)) {
          return `NameError: name '${varName}' is not defined`;
        }
      }
    }
  }
  
  return null;
}

function validateCSharpSyntax(code: string): string | null {
  let braceCount = 0;
  let bracketCount = 0;
  let parenCount = 0;
  let inString = false;
  let stringChar = '';
  let inLineComment = false;
  let inBlockComment = false;
  
  for (let i = 0; i < code.length; i++) {
    const char = code[i];
    const next = i + 1 < code.length ? code[i + 1] : '';
    const prev = i > 0 ? code[i - 1] : '';
    
    // Handle line comments
    if (char === '/' && next === '/' && !inString && !inBlockComment) {
      inLineComment = true;
    }
    if (inLineComment && char === '\n') {
      inLineComment = false;
      continue;
    }
    if (inLineComment) continue;
    
    // Handle block comments
    if (char === '/' && next === '*' && !inString) {
      inBlockComment = true;
      i++;
      continue;
    }
    if (char === '*' && next === '/' && inBlockComment) {
      inBlockComment = false;
      i++;
      continue;
    }
    if (inBlockComment) continue;
    
    // Handle strings
    if ((char === '"' || char === '\'') && prev !== '\\' && !inLineComment && !inBlockComment) {
      if (!inString) {
        inString = true;
        stringChar = char;
      } else if (char === stringChar) {
        inString = false;
      }
      continue;
    }
    
    if (inString) continue;
    
    // Count brackets
    if (char === '{') braceCount++;
    if (char === '}') braceCount--;
    if (char === '[') bracketCount++;
    if (char === ']') bracketCount--;
    if (char === '(') parenCount++;
    if (char === ')') parenCount--;
  }
  
  if (braceCount !== 0) return 'SyntaxError: Unmatched braces { }';
  if (bracketCount !== 0) return 'SyntaxError: Unmatched brackets [ ]';
  if (parenCount !== 0) return 'SyntaxError: Unmatched parentheses ( )';
  
  return null;
}

export function validateCode(exerciseId: string, code: string) {
  const exercise = getExerciseById(exerciseId);
  if (!exercise) return [];
  
  // Check if code is just starter code (nothing changed)
  const normalizedCode = code.trim();
  const normalizedStarter = exercise.starterCode.trim();
  if (normalizedCode === normalizedStarter) {
    return exercise.testCases.map((test) => ({
      ...test,
      passed: false
    }));
  }
  
  const isPython = exercise.id?.includes('py-');
  
  if (isPython) {
    // For Python: validate syntax
    const validation = validatePythonCode(code);
    
    if (!validation.valid) {
      return exercise.testCases.map((test) => ({
        ...test,
        passed: false,
        errorMessage: validation.error
      }));
    }
    
    // Code is valid - check patterns
    let codeWithoutComments = code
      .split('\n')
      .map(line => {
        const commentIdx = line.indexOf('#');
        if (commentIdx >= 0) {
          return line.substring(0, commentIdx);
        }
        return line;
      })
      .join('\n');
    
    return exercise.testCases.map((test) => ({
      ...test,
      passed: test.pattern ? new RegExp(test.pattern, "gis").test(codeWithoutComments) : false
    }));
  } else {
    // For C#: keep original validation
    let syntaxError: string | null = null;
    syntaxError = validateCSharpSyntax(code);
    
    if (syntaxError) {
      return exercise.testCases.map((test) => ({
        ...test,
        passed: false,
        errorMessage: syntaxError
      }));
    }
    
    // Remove comments for pattern matching
    let codeWithoutComments = code;
    codeWithoutComments = codeWithoutComments.replace(/\/\/[^\n]*/g, '');
    codeWithoutComments = codeWithoutComments.replace(/\/\*[\s\S]*?\*\//g, '');
    codeWithoutComments = codeWithoutComments
      .split('\n')
      .filter(line => line.trim().length > 0)
      .join('\n');
    
    return exercise.testCases.map((test) => ({
      ...test,
      passed: test.pattern ? new RegExp(test.pattern, "gis").test(codeWithoutComments) : false
    }));
  }
}

export function validatePythonOutput(exerciseId: string, actualOutput: string): Array<TestCase & { passed: boolean }> {
  const exercise = getExerciseById(exerciseId);
  if (!exercise) return [];
  
  const lines = actualOutput.trim().split('\n');
  
  return exercise.testCases.map((test, idx) => {
    let expectedLine = test.expected?.trim() || '';
    let actualLine = lines[idx]?.trim() || '';
    
    // Normalize C# boolean output (True/False -> true/false)
    actualLine = actualLine.replace(/\bTrue\b/g, 'true').replace(/\bFalse\b/g, 'false');
    expectedLine = expectedLine.replace(/\bTrue\b/g, 'true').replace(/\bFalse\b/g, 'false');
    
    const passed = actualLine === expectedLine || 
                   (test.pattern ? new RegExp(test.pattern, "gis").test(actualLine) : false);
    
    return {
      ...test,
      passed,
      actual: actualLine || '[no output]'
    };
  });
}

export function getExerciseById(id: string): Exercise | undefined {
  return allExercises.find((ex) => ex.id === id);
}

export { csharpExercises, pythonExercises };

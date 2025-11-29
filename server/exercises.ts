import type { Exercise } from "@shared/schema";
import { csharpExercises } from "./exercises/csharp";
import { pythonExercises } from "./exercises/python";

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
  let blockStack: { type: string; indent: number }[] = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    // Skip empty lines and comments
    if (!trimmed || trimmed.startsWith('#')) continue;
    
    const indent = line.search(/\S/);
    if (indent === -1) continue; // Empty line
    
    // Check indentation - must be multiple of 4
    if (indent % 4 !== 0) {
      return `IndentationError: unexpected indent (line ${i + 1})`;
    }
    
    // Check if we're returning from a block without proper dedent
    while (blockStack.length > 0 && blockStack[blockStack.length - 1].indent >= indent) {
      blockStack.pop();
    }
    
    // If previous line ended with colon, current must be indented more
    if (blockStack.length > 0 && blockStack[blockStack.length - 1].indent === indent - 4) {
      // This is the first line of the block - OK
    } else if (blockStack.length > 0 && blockStack[blockStack.length - 1].indent >= indent) {
      // We dedented - check it's valid
    }
    
    // Track variable definitions before block structures
    const assignMatch = trimmed.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=/);
    if (assignMatch && !trimmed.includes(':')) {
      definedVars.add(assignMatch[1]);
    }
    
    // Check for colon-ending control structures
    if ((trimmed.startsWith('if ') || trimmed.startsWith('for ') || trimmed.startsWith('while ') || trimmed.startsWith('elif ') || trimmed.startsWith('else:')) && trimmed.endsWith(':')) {
      blockStack.push({ type: trimmed.split(/\s+/)[0], indent });
    }
    
    // Check for undefined variables in expressions (skip assignments RHS and special cases)
    const codePart = trimmed.split('=')[0]; // Only check left side
    const varMatches = codePart.match(/\b([a-zA-Z_][a-zA-Z0-9_]*)\b/g) || [];
    
    const pythonKeywords = new Set(['if', 'else', 'elif', 'for', 'while', 'def', 'class', 'return', 'import', 'from', 'as', 'in', 'is', 'not', 'and', 'or', 'True', 'False', 'None', 'break', 'continue', 'pass', 'print', 'len', 'range', 'int', 'str', 'list', 'dict', 'set', 'tuple', 'enumerate', 'zip', 'map', 'filter', 'sorted', 'reversed', 'sum', 'min', 'max', 'all', 'any', 'type', 'isinstance', 'input']);
    
    for (const varName of varMatches) {
      if (!pythonKeywords.has(varName) && !definedVars.has(varName) && trimmed.includes(varName + ' ')) {
        return `NameError: name '${varName}' is not defined (line ${i + 1})`;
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
    // Return all tests as failed if nothing was changed
    return exercise.testCases.map((test) => ({
      ...test,
      passed: false
    }));
  }
  
  // Validate syntax based on language
  const isPython = exercise.id?.includes('py-');
  let syntaxError: string | null = null;
  
  if (isPython) {
    syntaxError = validatePythonSyntax(code);
  } else {
    syntaxError = validateCSharpSyntax(code);
  }
  
  // If there's a syntax error, all tests fail and show error
  if (syntaxError) {
    console.error(`[${exercise.id}] ${syntaxError}`);
    return exercise.testCases.map((test) => ({
      ...test,
      passed: false,
      errorMessage: syntaxError
    }));
  }
  
  // Remove comments from code for pattern matching
  let codeWithoutComments = code;
  
  // Remove Python comments (# ...) - match # followed by anything until end of line
  codeWithoutComments = codeWithoutComments.replace(/#[^\n]*/g, '');
  
  // Remove C# comments (// ... and /* ... */)
  codeWithoutComments = codeWithoutComments.replace(/\/\/[^\n]*/g, '');
  codeWithoutComments = codeWithoutComments.replace(/\/\*[\s\S]*?\*\//g, '');
  
  // Remove extra whitespace and empty lines for cleaner matching
  codeWithoutComments = codeWithoutComments
    .split('\n')
    .filter(line => line.trim().length > 0)
    .join('\n');
  
  return exercise.testCases.map((test) => ({
    ...test,
    passed: test.pattern ? new RegExp(test.pattern, "gi").test(codeWithoutComments) : false
  }));
}

export function getExerciseById(id: string): Exercise | undefined {
  return allExercises.find((ex) => ex.id === id);
}

export { csharpExercises, pythonExercises };

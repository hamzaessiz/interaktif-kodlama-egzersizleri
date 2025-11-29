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
  
  // Check for indentation errors and basic syntax
  let previousIndent = 0;
  let inBlock = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    
    // Skip empty lines and comments
    if (!trimmed || trimmed.startsWith('#')) continue;
    
    // Check indentation (must be multiples of 4 spaces or tabs)
    const indent = line.match(/^(\s*)/)?.[1]?.length || 0;
    if (line.length > 0 && line[0] === ' ' && indent % 4 !== 0) {
      return `Line ${i + 1}: Indentation must be multiple of 4 spaces`;
    }
    
    // Check if line ends with colon - should have block next
    if (trimmed.endsWith(':')) {
      inBlock = true;
    }
    
    // Check for missing colon on control structures
    if (/^(if|elif|else|for|while|def|class)\b/.test(trimmed) && !trimmed.endsWith(':')) {
      return `Line ${i + 1}: Missing colon after ${trimmed.split(/\s+/)[0]}`;
    }
  }
  
  return null;
}

function validateCSharpSyntax(code: string): string | null {
  // Basic C# syntax validation
  let braceCount = 0;
  let bracketCount = 0;
  let parenCount = 0;
  let inString = false;
  let stringChar = '';
  
  for (let i = 0; i < code.length; i++) {
    const char = code[i];
    const prev = i > 0 ? code[i - 1] : '';
    
    // Handle strings
    if ((char === '"' || char === '\'') && prev !== '\\') {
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
  
  if (braceCount !== 0) return 'Unmatched braces { }';
  if (bracketCount !== 0) return 'Unmatched brackets [ ]';
  if (parenCount !== 0) return 'Unmatched parentheses ( )';
  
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
  
  // If there's a syntax error, all tests fail
  if (syntaxError) {
    return exercise.testCases.map((test) => ({
      ...test,
      passed: false,
      errorMessage: `Syntax Error: ${syntaxError}`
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

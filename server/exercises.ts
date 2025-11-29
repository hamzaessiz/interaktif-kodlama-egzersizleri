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
    passed: new RegExp(test.pattern, "gi").test(codeWithoutComments)
  }));
}

export function getExerciseById(id: string): Exercise | undefined {
  return allExercises.find((ex) => ex.id === id);
}

export { csharpExercises, pythonExercises };

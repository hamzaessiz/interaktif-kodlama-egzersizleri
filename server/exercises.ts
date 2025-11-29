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
  
  // Remove comments from code for pattern matching
  let codeWithoutComments = code;
  
  // Remove Python comments (# ...)
  codeWithoutComments = codeWithoutComments.replace(/#.*?$/gm, '');
  
  // Remove C# comments (// ... and /* ... */)
  codeWithoutComments = codeWithoutComments.replace(/\/\/.*?$/gm, '');
  codeWithoutComments = codeWithoutComments.replace(/\/\*[\s\S]*?\*\//g, '');
  
  return exercise.testCases.map((test) => ({
    ...test,
    passed: new RegExp(test.pattern, "gi").test(codeWithoutComments)
  }));
}

export function getExerciseById(id: string): Exercise | undefined {
  return allExercises.find((ex) => ex.id === id);
}

export { csharpExercises, pythonExercises };

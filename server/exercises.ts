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
  
  return exercise.testCases.map((test) => ({
    ...test,
    passed: new RegExp(test.pattern, "gi").test(code)
  }));
}

export function getExerciseById(id: string): Exercise | undefined {
  return allExercises.find((ex) => ex.id === id);
}

export { csharpExercises, pythonExercises };

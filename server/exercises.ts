import type { Exercise, TestCase } from "@shared/schema";
import { csharpExercises } from "./exercises/csharp/index";
import { pythonExercises } from "./exercises-python";

export const exercises: Exercise[] = [
  ...csharpExercises,
  ...pythonExercises,
];

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(e => e.id === id);
}

export function validateCode(exerciseId: string, code: string): TestCase[] {
  const exercise = getExerciseById(exerciseId);
  if (!exercise) return [];
  
  return exercise.testCases.map(tc => ({
    ...tc,
    passed: tc.pattern ? new RegExp(tc.pattern).test(code) : false,
  } as TestCase));
}

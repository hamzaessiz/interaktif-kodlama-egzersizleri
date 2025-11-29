import type { Exercise, TestCase } from "@shared/schema";
import { allCsharpExercises, validateCode as csharpValidateCode } from "./exercises-csharp";
import { pythonExercises } from "./exercises-python";

export const exercises: Exercise[] = [
  ...allCsharpExercises,
  ...pythonExercises,
];

export function validateCode(exerciseId: string, code: string): TestCase[] {
  return csharpValidateCode(exerciseId, code);
}

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(e => e.id === id);
}

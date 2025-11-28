import type { Exercise, TestCase } from "@shared/schema";

export const conditionalsExercises: Exercise[] = [];

export function validateCode(exerciseId: string, code: string): TestCase[] {
  const exercise = conditionalsExercises.find(e => e.id === exerciseId);
  if (!exercise) return [];
  return exercise.testCases.map(tc => ({
    ...tc,
    passed: tc.pattern ? new RegExp(tc.pattern).test(code) : false,
  } as TestCase));
}

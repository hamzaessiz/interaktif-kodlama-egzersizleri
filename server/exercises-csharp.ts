import type { Exercise, TestCase } from "@shared/schema";

export const csharpExercises: Exercise[] = [];

export function validateCode(exerciseId: string, code: string): TestCase[] {
  const results: TestCase[] = [];
  
  const exercise = csharpExercises.find(e => e.id === exerciseId);
  if (!exercise) return results;
  
  for (const testCase of exercise.testCases) {
    if (!testCase.pattern) continue;
    const regex = new RegExp(testCase.pattern);
    const passed = regex.test(code);
    results.push({
      ...testCase,
      passed,
    });
  }
  
  return results;
}

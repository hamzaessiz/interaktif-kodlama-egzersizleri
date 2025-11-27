import type { Exercise } from "@shared/schema";
import * as csharp from "./exercises-csharp";
import * as python from "./exercises-python";

export const exercises: Exercise[] = [
  ...csharp.csharpExercises,
  ...python.pythonExercises,
];

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(e => e.id === id);
}

export function getExercisesByCategory(category: string): Exercise[] {
  return exercises.filter(e => e.category === category);
}

export function getExercisesByLanguage(language: 'csharp' | 'python'): Exercise[] {
  if (language === 'csharp') {
    return csharp.csharpExercises;
  }
  return python.pythonExercises;
}

export function validateCode(exerciseId: string, code: string) {
  const csharpResult = csharp.validateCode(exerciseId, code);
  if (csharpResult.length > 0) return csharpResult;
  return python.validateCode(exerciseId, code);
}

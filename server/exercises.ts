import type { Exercise } from "@shared/schema";
import { csharpExercises } from "./exercises/csharp";
import { pythonExercises } from "./exercises/python";

// Tüm egzersizleri birleştir
export const allExercises: Exercise[] = [
  ...csharpExercises,
  ...pythonExercises,
];

export { csharpExercises, pythonExercises };

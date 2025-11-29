import type { Exercise } from "@shared/schema";
import { pythonVariablesExercises } from "./variables";
import { pythonOperatorsExercises } from "./operators";

export const pythonExercises: Exercise[] = [
  ...pythonVariablesExercises,
  ...pythonOperatorsExercises,
];

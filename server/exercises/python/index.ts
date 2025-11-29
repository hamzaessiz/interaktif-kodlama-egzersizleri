import type { Exercise } from "@shared/schema";
import { pythonVariablesExercises } from "./variables";
import { pythonOperatorsExercises } from "./operators";
import { pythonConditionalsExercises } from "./conditionals";
import { pythonLoopsExercises } from "./loops";

export const pythonExercises: Exercise[] = [
  ...pythonVariablesExercises,
  ...pythonOperatorsExercises,
  ...pythonConditionalsExercises,
  ...pythonLoopsExercises,
];

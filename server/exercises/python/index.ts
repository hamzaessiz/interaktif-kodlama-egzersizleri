import type { Exercise } from "@shared/schema";
import { pythonVariablesExercises } from "./variables";
import { pythonOperatorsExercises } from "./operators";
import { pythonConditionalsExercises } from "./conditionals";
import { pythonLoopsExercises } from "./loops";
import { pythonFunctionsExercises } from "./functions";
import { pythonListsExercises } from "./lists";
import { pythonDictionariesExercises } from "./dictionaries";

export const pythonExercises: Exercise[] = [
  ...pythonVariablesExercises,
  ...pythonOperatorsExercises,
  ...pythonConditionalsExercises,
  ...pythonLoopsExercises,
  ...pythonFunctionsExercises,
  ...pythonListsExercises,
  ...pythonDictionariesExercises,
];

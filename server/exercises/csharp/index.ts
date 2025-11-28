import type { Exercise } from "@shared/schema";
import { variablesExercises } from "./variables";
import { operatorsExercises } from "./operators";
import { conditionalsExercises } from "./conditionals";
import { loopsExercises } from "./loops";
import { functionsExercises } from "./functions";
import { classesExercises } from "./classes";

export const csharpExercises: Exercise[] = [
  ...variablesExercises,
  ...operatorsExercises,
  ...conditionalsExercises,
  ...loopsExercises,
  ...functionsExercises,
  ...classesExercises,
];

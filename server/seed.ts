import { exercises as allExercisesData } from "./exercises";
import { storage } from "./storage";

export async function seedExercises() {
  try {
    console.log("[SEED] Starting exercise seeding...");
    
    for (const exercise of allExercisesData) {
      const existing = await storage.getExercise(exercise.id);
      
      if (!existing) {
        await storage.createExercise({
          id: exercise.id,
          title: exercise.title,
          category: exercise.category,
          difficulty: exercise.difficulty,
          description: exercise.description,
          instructions: JSON.stringify(exercise.instructions),
          hints: JSON.stringify(exercise.hints),
          starterCode: exercise.starterCode,
          solution: exercise.solution || "",
          testCases: JSON.stringify(exercise.testCases),
        });
        console.log(`[SEED] Added exercise: ${exercise.id}`);
      }
    }
    
    const count = await storage.getAllExercises();
    console.log(`[SEED] Done! Total exercises in DB: ${count.length}`);
  } catch (error) {
    console.error("[SEED] Error seeding exercises:", error);
  }
}

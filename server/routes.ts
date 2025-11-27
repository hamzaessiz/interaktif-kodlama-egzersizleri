import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { exercises, validateCode, getExerciseById } from "./exercises";
import { z } from "zod";
import type { Exercise } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/exercises", async (req, res) => {
    const visitorId = req.query.visitorId as string;
    
    if (!visitorId) {
      return res.json(exercises);
    }

    try {
      const userProgress = await storage.getProgress(visitorId);
      const completedIds = new Set(
        userProgress.filter(p => p.completed).map(p => p.exerciseId)
      );

      const exercisesWithStatus: Exercise[] = exercises.map((exercise, index) => {
        if (completedIds.has(exercise.id)) {
          return { ...exercise, status: 'completed' as const };
        }
        
        if (index === 0) {
          return { ...exercise, status: 'in_progress' as const };
        }
        
        const prevExercise = exercises[index - 1];
        if (completedIds.has(prevExercise.id)) {
          return { ...exercise, status: 'in_progress' as const };
        }
        
        return { ...exercise, status: 'locked' as const };
      });

      res.json(exercisesWithStatus);
    } catch (error) {
      console.error("Error fetching exercises:", error);
      res.json(exercises);
    }
  });

  app.get("/api/exercises/:id", async (req, res) => {
    const { id } = req.params;
    const exercise = getExerciseById(id);
    
    if (!exercise) {
      return res.status(404).json({ error: "Exercise not found" });
    }

    res.json(exercise);
  });

  const runTestsSchema = z.object({
    exerciseId: z.string(),
    code: z.string(),
    visitorId: z.string(),
  });

  app.post("/api/run-tests", async (req, res) => {
    try {
      const { exerciseId, code, visitorId } = runTestsSchema.parse(req.body);
      
      const exercise = getExerciseById(exerciseId);
      if (!exercise) {
        return res.status(404).json({ error: "Exercise not found" });
      }

      const results = validateCode(exerciseId, code);
      const allPassed = results.every(r => r.passed);

      if (allPassed) {
        await storage.updateProgress(visitorId, exerciseId, true, code);
        
        const currentIndex = exercises.findIndex(e => e.id === exerciseId);
        if (currentIndex < exercises.length - 1) {
          const nextExercise = exercises[currentIndex + 1];
          const nextProgress = await storage.getProgressByExercise(visitorId, nextExercise.id);
          if (!nextProgress) {
            await storage.saveProgress({
              visitorId,
              exerciseId: nextExercise.id,
              completed: false,
              code: null,
            });
          }
        }
      } else {
        await storage.updateProgress(visitorId, exerciseId, false, code);
      }

      res.json({
        results,
        allPassed,
        exerciseId,
      });
    } catch (error) {
      console.error("Error running tests:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request body" });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/progress/:visitorId", async (req, res) => {
    try {
      const { visitorId } = req.params;
      const progress = await storage.getProgress(visitorId);
      
      const completed = progress.filter(p => p.completed).length;
      const total = exercises.length;
      
      const categoryProgress = {
        variables: { completed: 0, total: 0 },
        conditionals: { completed: 0, total: 0 },
        loops: { completed: 0, total: 0 },
      };

      exercises.forEach(exercise => {
        const category = exercise.category;
        categoryProgress[category].total++;

        if (progress.find(p => p.exerciseId === exercise.id && p.completed)) {
          categoryProgress[category].completed++;
        }
      });

      const progressList = progress.sort((a, b) => 
        new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime()
      );

      res.json({
        completed,
        total,
        categoryProgress,
        progressList,
      });
    } catch (error) {
      console.error("Error fetching progress:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Admin endpoints
  app.get("/api/admin/users", async (req, res) => {
    try {
      const allUsers = await storage.getAllUsers();
      const allProgress = await storage.getAllProgress();

      const usersWithProgress = allUsers.map(user => {
        const userProgress = allProgress.filter(p => p.visitorId === user.id);
        const completed = userProgress.filter(p => p.completed).length;
        const completedExercises = userProgress
          .filter(p => p.completed)
          .map(p => p.exerciseId);

        return {
          userId: user.id,
          username: user.username,
          completed,
          total: exercises.length,
          completedExercises,
        };
      });

      res.json(usersWithProgress);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}

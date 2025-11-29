import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { exercises, validateCode, getExerciseById } from "./exercises";
import { z } from "zod";
import type { Exercise } from "@shared/schema";
import bcrypt from "bcrypt";
import { runCSharpCode } from "./lib/csharp-runner";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Register user endpoint
  const MASTER_ADMIN_ID = 'da8f90fc-540b-4faa-ae0e-8531f4c4d251';

  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password, languages } = req.body;
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({ 
        username, 
        password: hashedPassword 
      });
      
      const isMasterAdmin = user.id === MASTER_ADMIN_ID;
      
      res.json({ 
        id: user.id, 
        username: user.username,
        isAdmin: user.isAdmin || false,
        isMasterAdmin,
        languages: languages || ['csharp']
      });
    } catch (error: any) {
      if (error.message?.includes("unique")) {
        return res.status(400).json({ error: "Username already exists" });
      }
      console.error("Error registering user:", error);
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password, languages } = req.body;
      if (!username || !password) {
        return res.status(400).json({ error: "Username and password required" });
      }
      
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "User not found" });
      }
      
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ error: "Invalid password" });
      }
      
      const isMasterAdmin = user.id === MASTER_ADMIN_ID;
      
      res.json({ 
        id: user.id, 
        username: user.username,
        isAdmin: user.isAdmin || false,
        isMasterAdmin,
        languages: languages || ['csharp']
      });
    } catch (error) {
      console.error("Error logging in:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      const userId = req.headers['x-user-id'] as string;
      if (!userId) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const isMasterAdmin = user.id === MASTER_ADMIN_ID;

      res.json({
        id: user.id,
        username: user.username,
        isAdmin: user.isAdmin || false,
        isMasterAdmin
      });
    } catch (error) {
      console.error("Error fetching current user:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  app.get("/api/exercises", async (req, res) => {
    const visitorId = req.query.visitorId as string;
    
    try {
      // Get all exercises from database only (database is source of truth)
      const dbExercises = await storage.getAllExercises();
      const converted = dbExercises.map((ex: any) => ({
        ...ex,
        instructions: typeof ex.instructions === 'string' ? JSON.parse(ex.instructions) : ex.instructions,
        hints: typeof ex.hints === 'string' ? JSON.parse(ex.hints) : ex.hints,
        testCases: typeof ex.testCases === 'string' ? JSON.parse(ex.testCases) : ex.testCases,
      }));
      
      // Use only database exercises (no static combination)
      const allExercises = converted;
      
      if (!visitorId) {
        return res.json(allExercises.map(e => ({ ...e, status: 'in_progress' as const })));
      }

      const userProgress = await storage.getProgress(visitorId);
      const completedIds = new Set(
        userProgress.filter(p => p.completed).map(p => p.exerciseId)
      );

      const exercisesWithStatus = allExercises.map((exercise: any) => {
        if (completedIds.has(exercise.id)) {
          return { ...exercise, status: 'completed' as const };
        }
        return { ...exercise, status: 'in_progress' as const };
      });

      res.json(exercisesWithStatus);
    } catch (error) {
      console.error("Error fetching exercises:", error);
      const fallbackExercises = exercises.map(e => ({
        ...e,
        testCases: e.testCases || [],
        status: 'in_progress' as const
      }));
      res.json(fallbackExercises);
    }
  });

  app.get("/api/exercises/:id", async (req, res) => {
    const { id } = req.params;
    
    try {
      // Try database first
      const dbExercises = await storage.getAllExercises();
      const dbEx = dbExercises.find((e: any) => e.id === id);
      
      if (dbEx) {
        return res.json({
          ...dbEx,
          instructions: typeof dbEx.instructions === 'string' ? JSON.parse(dbEx.instructions) : dbEx.instructions,
          hints: typeof dbEx.hints === 'string' ? JSON.parse(dbEx.hints) : dbEx.hints,
          testCases: typeof dbEx.testCases === 'string' ? JSON.parse(dbEx.testCases) : dbEx.testCases,
        });
      }
      
      // Fallback to static
      const exercise = getExerciseById(id);
      if (exercise) {
        return res.json(exercise);
      }
      
      res.status(404).json({ error: "Exercise not found" });
    } catch (error) {
      console.error("Error fetching exercise:", error);
      const exercise = getExerciseById(id);
      if (exercise) {
        return res.json({
          ...exercise,
          testCases: exercise.testCases || []
        });
      }
      res.status(404).json({ error: "Exercise not found" });
    }
  });

  const runTestsSchema = z.object({
    exerciseId: z.string(),
    code: z.string(),
    visitorId: z.string(),
    pythonOutput: z.string().optional(),
    csharpOutput: z.string().optional(),
  });

  // C# code execution endpoint
  app.post("/api/run-csharp", async (req, res) => {
    try {
      const { code } = req.body;
      if (!code) {
        return res.status(400).json({ error: "Code required" });
      }
      
      const result = await runCSharpCode(code);
      res.json(result);
    } catch (error: any) {
      console.error("Error running C# code:", error);
      res.status(500).json({ error: "Failed to run C# code" });
    }
  });

  app.post("/api/run-tests", async (req, res) => {
    try {
      const { exerciseId, code, visitorId, pythonOutput, csharpOutput } = runTestsSchema.parse(req.body);
      
      const exercise = getExerciseById(exerciseId);
      if (!exercise) {
        return res.status(404).json({ error: "Exercise not found" });
      }

      // If Python output provided, use it for validation
      let results;
      if (pythonOutput !== undefined) {
        const { validatePythonOutput } = await import('./exercises');
        results = validatePythonOutput(exerciseId, pythonOutput);
      } else if (csharpOutput !== undefined) {
        const { validatePythonOutput } = await import('./exercises');
        results = validatePythonOutput(exerciseId, csharpOutput);
      } else {
        results = validateCode(exerciseId, code);
      }
      
      const allPassed = results.every(r => r.passed);

      if (allPassed) {
        await storage.updateProgress(visitorId, exerciseId, true, code);
        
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
      const language = (req.query.language as string) || 'csharp';
      const progress = await storage.getProgress(visitorId);
      
      // Filter exercises by language
      const languageExercises = exercises.filter(ex => {
        const isPython = ex.category.startsWith('py_');
        return language === 'python' ? isPython : !isPython;
      });
      
      const completed = progress.filter(p => {
        const ex = languageExercises.find(e => e.id === p.exerciseId);
        return p.completed && ex;
      }).length;
      const total = languageExercises.length;
      
      const categoryProgress: Record<string, { completed: number; total: number }> = {};

      languageExercises.forEach(exercise => {
        const category = exercise.category;
        if (!categoryProgress[category]) {
          categoryProgress[category] = { completed: 0, total: 0 };
        }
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
      const adminUserId = req.headers['x-user-id'] as string;
      const adminUser = adminUserId ? await storage.getUser(adminUserId) : null;
      
      if (!adminUser?.isAdmin) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      const allUsers = await storage.getAllUsers();
      const allProgress = await storage.getAllProgress();

      const usersWithProgress = allUsers.map(user => {
        const userProgress = allProgress.filter(p => p.visitorId === user.id);
        const completed = userProgress.filter(p => p.completed).length;
        const completedExercises = userProgress
          .filter(p => p.completed)
          .map(p => p.exerciseId);

        const MASTER_ADMIN_ID = 'da8f90fc-540b-4faa-ae0e-8531f4c4d251';
        const isMasterAdmin = user.id === MASTER_ADMIN_ID;
        return {
          userId: user.id,
          username: user.username,
          isAdmin: user.isAdmin,
          isMasterAdmin,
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

  app.patch("/api/admin/users/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { isAdmin } = req.body;
      const adminUserId = req.headers['x-user-id'] as string;
      const MASTER_ADMIN_ID = 'da8f90fc-540b-4faa-ae0e-8531f4c4d251';
      
      // Only master admin can modify users
      if (adminUserId !== MASTER_ADMIN_ID) {
        return res.status(403).json({ error: "Only master admin can modify users" });
      }
      
      // Master admin cannot be changed
      if (id === MASTER_ADMIN_ID) {
        return res.status(403).json({ error: "Master admin cannot be modified" });
      }
      
      const updated = await storage.updateUser(id, { isAdmin });
      if (!updated) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(updated);
    } catch (error) {
      console.error("Error updating user:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.delete("/api/admin/users/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const adminUserId = req.headers['x-user-id'] as string;
      const MASTER_ADMIN_ID = 'da8f90fc-540b-4faa-ae0e-8531f4c4d251';
      
      // Only master admin can delete users
      if (adminUserId !== MASTER_ADMIN_ID) {
        return res.status(403).json({ error: "Only master admin can delete users" });
      }
      
      // Master admin cannot be deleted
      if (id === MASTER_ADMIN_ID) {
        return res.status(403).json({ error: "Master admin cannot be deleted" });
      }
      
      await storage.deleteUser(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting user:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Bulk insert exercises from files
  app.post("/api/admin/exercises/bulk", async (req, res) => {
    try {
      const adminUserId = req.headers['x-user-id'] as string;
      const MASTER_ADMIN_ID = 'da8f90fc-540b-4faa-ae0e-8531f4c4d251';
      
      if (adminUserId !== MASTER_ADMIN_ID) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      // Convert Exercise format to ExerciseRecord format for DB
      const toDBFormat = (ex: typeof exercises[0]) => ({
        id: ex.id,
        title: ex.title,
        category: ex.category,
        difficulty: ex.difficulty,
        description: ex.description,
        instructions: JSON.stringify(ex.instructions),
        hints: JSON.stringify(ex.hints),
        starterCode: ex.starterCode,
        solution: ex.solution || "",
        testCases: JSON.stringify(ex.testCases),
      });

      const existingExercises = await storage.getAllExercises();
      const existingIds = new Set(existingExercises.map(e => e.id));
      
      let inserted = 0;
      for (const exercise of exercises) {
        if (!existingIds.has(exercise.id)) {
          await storage.createExercise(toDBFormat(exercise));
          inserted++;
        }
      }

      res.json({ success: true, inserted, total: exercises.length });
    } catch (error) {
      console.error("Error bulk inserting exercises:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/admin/exercises", async (req, res) => {
    try {
      const adminUserId = req.headers['x-user-id'] as string;
      const adminUser = adminUserId ? await storage.getUser(adminUserId) : null;
      
      if (!adminUser?.isAdmin) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      const dbExercises = await storage.getAllExercises();
      
      // Convert DB format back to Exercise format for frontend
      const converted = dbExercises.map(ex => ({
        ...ex,
        instructions: typeof ex.instructions === 'string' ? JSON.parse(ex.instructions) : ex.instructions,
        hints: typeof ex.hints === 'string' ? JSON.parse(ex.hints) : ex.hints,
        testCases: typeof ex.testCases === 'string' ? JSON.parse(ex.testCases) : ex.testCases,
        status: 'in_progress' as const,
      }));

      res.json(converted);
    } catch (error) {
      console.error("Error fetching exercises:", error);
      res.json(exercises.map(e => ({ ...e, status: 'in_progress' as const })));
    }
  });

  app.post("/api/admin/exercises", async (req, res) => {
    try {
      const adminUserId = req.headers['x-user-id'] as string;
      const adminUser = adminUserId ? await storage.getUser(adminUserId) : null;
      const MASTER_ADMIN_ID = 'da8f90fc-540b-4faa-ae0e-8531f4c4d251';
      
      // Master admin can create exercises
      if (adminUserId !== MASTER_ADMIN_ID) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      const exercise = req.body;
      const created = await storage.createExercise(exercise);
      res.json(created);
    } catch (error) {
      console.error("Error creating exercise:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.patch("/api/admin/exercises/:id", async (req, res) => {
    try {
      const adminUserId = req.headers['x-user-id'] as string;
      const MASTER_ADMIN_ID = 'da8f90fc-540b-4faa-ae0e-8531f4c4d251';
      
      // Master admin can update exercises
      if (adminUserId !== MASTER_ADMIN_ID) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      const { id } = req.params;
      const exercise = req.body;
      const updated = await storage.updateExercise(id, exercise);
      if (!updated) {
        return res.status(404).json({ error: "Exercise not found" });
      }
      res.json(updated);
    } catch (error) {
      console.error("Error updating exercise:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.delete("/api/admin/exercises/:id", async (req, res) => {
    try {
      const adminUserId = req.headers['x-user-id'] as string;
      const MASTER_ADMIN_ID = 'da8f90fc-540b-4faa-ae0e-8531f4c4d251';
      
      // Master admin can delete exercises
      if (adminUserId !== MASTER_ADMIN_ID) {
        return res.status(403).json({ error: "Unauthorized" });
      }

      const { id } = req.params;
      await storage.deleteExercise(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting exercise:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}

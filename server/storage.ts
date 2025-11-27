import { type User, type InsertUser, type UserProgress, type InsertUserProgress, userProgress, users, exercises, type ExerciseRecord, type InsertExercise } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  deleteUser(id: string): Promise<void>;
  
  getProgress(visitorId: string): Promise<UserProgress[]>;
  getProgressByExercise(visitorId: string, exerciseId: string): Promise<UserProgress | undefined>;
  saveProgress(progress: InsertUserProgress): Promise<UserProgress>;
  updateProgress(visitorId: string, exerciseId: string, completed: boolean, code?: string): Promise<UserProgress>;
  getAllProgress(): Promise<UserProgress[]>;

  getExercise(id: string): Promise<ExerciseRecord | undefined>;
  getAllExercises(): Promise<ExerciseRecord[]>;
  createExercise(exercise: InsertExercise): Promise<ExerciseRecord>;
  updateExercise(id: string, exercise: Partial<InsertExercise>): Promise<ExerciseRecord | undefined>;
  deleteExercise(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private usersMap: Map<string, User>;
  private progressMap: Map<string, UserProgress>;

  constructor() {
    this.usersMap = new Map();
    this.progressMap = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.usersMap.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.usersMap.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      isAdmin: false,
      isMasterAdmin: false,
      createdAt: new Date(),
    };
    this.usersMap.set(id, user);
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.usersMap.values());
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.usersMap.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates };
    this.usersMap.set(id, updated);
    return updated;
  }

  async deleteUser(id: string): Promise<void> {
    this.usersMap.delete(id);
  }

  async getExercise(id: string): Promise<ExerciseRecord | undefined> {
    return undefined;
  }

  async getAllExercises(): Promise<ExerciseRecord[]> {
    return [];
  }

  async createExercise(exercise: InsertExercise): Promise<ExerciseRecord> {
    throw new Error("Not implemented for MemStorage");
  }

  async updateExercise(id: string, exercise: Partial<InsertExercise>): Promise<ExerciseRecord | undefined> {
    return undefined;
  }

  async deleteExercise(id: string): Promise<void> {
    return;
  }

  async getProgress(visitorId: string): Promise<UserProgress[]> {
    return Array.from(this.progressMap.values()).filter(
      (p) => p.visitorId === visitorId
    );
  }

  async getProgressByExercise(visitorId: string, exerciseId: string): Promise<UserProgress | undefined> {
    const key = `${visitorId}:${exerciseId}`;
    return this.progressMap.get(key);
  }

  async saveProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const id = randomUUID();
    const key = `${insertProgress.visitorId}:${insertProgress.exerciseId}`;
    const progress: UserProgress = { 
      id,
      visitorId: insertProgress.visitorId,
      exerciseId: insertProgress.exerciseId,
      completed: insertProgress.completed ?? false,
      code: insertProgress.code ?? null,
      completedAt: insertProgress.completed ? new Date() : null,
    };
    this.progressMap.set(key, progress);
    return progress;
  }

  async updateProgress(visitorId: string, exerciseId: string, completed: boolean, code?: string): Promise<UserProgress> {
    const key = `${visitorId}:${exerciseId}`;
    const existing = this.progressMap.get(key);
    
    if (existing) {
      const updated: UserProgress = {
        ...existing,
        completed,
        code: code ?? existing.code,
        completedAt: completed ? new Date() : existing.completedAt,
      };
      this.progressMap.set(key, updated);
      return updated;
    }

    return this.saveProgress({
      visitorId,
      exerciseId,
      completed,
      code: code ?? null,
    });
  }

  async getAllProgress(): Promise<UserProgress[]> {
    return Array.from(this.progressMap.values());
  }
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.username, username))
      .limit(1);
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async deleteUser(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }

  async getExercise(id: string): Promise<ExerciseRecord | undefined> {
    const [exercise] = await db
      .select()
      .from(exercises)
      .where(eq(exercises.id, id))
      .limit(1);
    return exercise;
  }

  async getAllExercises(): Promise<ExerciseRecord[]> {
    return await db.select().from(exercises);
  }

  async createExercise(exercise: InsertExercise): Promise<ExerciseRecord> {
    const [created] = await db.insert(exercises).values(exercise).returning();
    return created;
  }

  async updateExercise(id: string, exercise: Partial<InsertExercise>): Promise<ExerciseRecord | undefined> {
    const [updated] = await db
      .update(exercises)
      .set(exercise)
      .where(eq(exercises.id, id))
      .returning();
    return updated;
  }

  async deleteExercise(id: string): Promise<void> {
    await db.delete(exercises).where(eq(exercises.id, id));
  }

  async getProgress(visitorId: string): Promise<UserProgress[]> {
    return await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.visitorId, visitorId));
  }

  async getProgressByExercise(visitorId: string, exerciseId: string): Promise<UserProgress | undefined> {
    const [result] = await db
      .select()
      .from(userProgress)
      .where(and(
        eq(userProgress.visitorId, visitorId),
        eq(userProgress.exerciseId, exerciseId)
      ))
      .limit(1);
    return result;
  }

  async saveProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const [progress] = await db.insert(userProgress).values({
      visitorId: insertProgress.visitorId,
      exerciseId: insertProgress.exerciseId,
      completed: insertProgress.completed ?? false,
      code: insertProgress.code ?? null,
      completedAt: insertProgress.completed ? new Date() : null,
    }).returning();
    return progress;
  }

  async updateProgress(visitorId: string, exerciseId: string, completed: boolean, code?: string): Promise<UserProgress> {
    const existing = await this.getProgressByExercise(visitorId, exerciseId);
    
    if (existing) {
      const [updated] = await db
        .update(userProgress)
        .set({
          completed,
          code: code ?? existing.code,
          completedAt: completed ? new Date() : existing.completedAt,
        })
        .where(and(
          eq(userProgress.visitorId, visitorId),
          eq(userProgress.exerciseId, exerciseId)
        ))
        .returning();
      return updated;
    }

    return this.saveProgress({
      visitorId,
      exerciseId,
      completed,
      code: code ?? null,
    });
  }

  async getAllProgress(): Promise<UserProgress[]> {
    return await db.select().from(userProgress);
  }
}

export const storage = new DatabaseStorage();

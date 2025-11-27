import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  isAdmin: boolean("is_admin").default(false),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  visitorId: text("visitor_id").notNull(),
  exerciseId: text("exercise_id").notNull(),
  completed: boolean("completed").default(false),
  code: text("code"),
  completedAt: timestamp("completed_at"),
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  completedAt: true,
});

export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;

export type Difficulty = 'Kolay' | 'Orta' | 'Zor';
export type ExerciseStatus = 'completed' | 'in_progress' | 'locked';
export type Category = 'variables' | 'operators' | 'conditionals' | 'loops' | 'functions' | 'classes' | 'py_variables' | 'py_operators' | 'py_conditionals' | 'py_loops' | 'py_functions' | 'py_lists' | 'py_dictionaries';

export interface TestCase {
  id: string;
  name: string;
  description: string;
  expected: string;
  pattern?: string;
  passed?: boolean;
  actual?: string;
  errorMessage?: string;
}

export interface Exercise {
  id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  description: string;
  instructions: string[];
  hints: string[];
  starterCode: string;
  solution: string;
  testCases: TestCase[];
  status: ExerciseStatus;
}

export const categoryNames: Record<Category, string> = {
  variables: 'Temel Veri Türleri',
  operators: 'Operatörler',
  conditionals: 'Karar Yapıları',
  loops: 'Döngüler',
  functions: 'Fonksiyonlar',
  classes: 'Sınıflar ve Nesneler',
  py_variables: '[Python] Değişkenler',
  py_operators: '[Python] Operatörler',
  py_conditionals: '[Python] Koşullar',
  py_loops: '[Python] Döngüler',
  py_functions: '[Python] Fonksiyonlar',
  py_lists: '[Python] Listeler',
  py_dictionaries: '[Python] Sözlükler',
};

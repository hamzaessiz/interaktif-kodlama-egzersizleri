import type { Exercise, TestCase } from "@shared/schema";

export const variablesExercises: Exercise[] = [
  // VARIABLES - 10 KOLAY
  {
    id: "var-1",
    title: "İlk Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "C# dilinde değişken tanımlamayı öğrenin.",
    instructions: [
      "Bir `int` türünde değişken tanımlayın ve adını `sayi` koyun.",
      "Bu değişkene `42` değerini atayın.",
      "Değişkeni konsola yazdırın.",
    ],
    hints: [
      "int anahtar kelimesi tam sayılar için kullanılır.",
      "Değişken tanımı: int degiskenAdi = deger;",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sayi değişkeni int türünde tanımlanmalı", expected: "int sayi", pattern: "int\\s+sayi\\s*=" },
      { id: "t2", name: "Değer doğru mu?", description: "sayi değişkeni 42 değerine sahip olmalı", expected: "42", pattern: "sayi\\s*=\\s*42" },
      { id: "t3", name: "Çıktı doğru mu?", description: "Konsola sayi yazdırılmalı", expected: "Console.WriteLine(sayi)", pattern: "Console\\.WriteLine\\s*\\(\\s*sayi\\s*\\)" },
    ],
    status: "in_progress",
  },
  {
    id: "var-2",
    title: "String Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Metin türünde değişken kullanmayı öğrenin.",
    instructions: ["Bir `string` türünde değişken tanımlayın ve adını `mesaj` koyun.", 'Bu değişkene "Merhaba C#!" değerini atayın.', "Değişkeni konsola yazdırın."],
    hints: ["string anahtar kelimesi metinler için kullanılır.", 'Metinler çift tırnak içinde yazılır: "metin"'],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "mesaj değişkeni string türünde tanımlanmalı", expected: "string mesaj", pattern: "string\\s+mesaj\\s*=" },
      { id: "t2", name: "Değer doğru mu?", description: 'Değer "Merhaba C#!" olmalı', expected: '"Merhaba C#!"', pattern: '"Merhaba C#!"' },
      { id: "t3", name: "Çıktı doğru mu?", description: "Konsola mesaj yazdırılmalı", expected: "Console.WriteLine(mesaj)", pattern: "Console\\.WriteLine\\s*\\(\\s*mesaj\\s*\\)" },
    ],
    status: "in_progress",
  },
];

export function validateCode(exerciseId: string, code: string): TestCase[] {
  const exercise = variablesExercises.find(e => e.id === exerciseId);
  if (!exercise) return [];
  return exercise.testCases.map(tc => ({
    ...tc,
    passed: tc.pattern ? new RegExp(tc.pattern).test(code) : false,
  } as TestCase));
}

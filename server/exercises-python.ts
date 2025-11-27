import type { Exercise, TestCase } from "@shared/schema";

export const pythonExercises: Exercise[] = [
  // VARIABLES
  {
    id: "py-var-1",
    title: "İlk Değişken - Sayı",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Python dilinde sayı türünde değişken tanımlamayı öğrenin.",
    instructions: [
      "Bir değişken tanımlayın: `sayi = 42`",
      "Değişkeni print() ile yazdırın.",
      "Çıktı: 42 olmalı"
    ],
    hints: ["print() fonksiyonu ile yazdırabilirsiniz.", "Python'da int türü otomatik tanımlanır."],
    starterCode: `# Buraya kodunuzu yazın\n`,
    solution: `sayi = 42\nprint(sayi)\n`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sayi = 42", expected: "sayi = 42", pattern: "sayi\\s*=\\s*42" },
      { id: "t2", name: "Print var mı?", description: "print(sayi)", expected: "print(sayi)", pattern: "print\\s*\\(\\s*sayi\\s*\\)" },
    ],
    status: "in_progress",
  },
  {
    id: "py-var-2",
    title: "String Değişken",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Metin türünde değişken tanımlayın.",
    instructions: [
      'String tanımlayın: `mesaj = "Merhaba Python!"`',
      "Değişkeni yazdırın.",
      'Çıktı: Merhaba Python! olmalı'
    ],
    hints: ["String'ler çift veya tek tırnak ile tanımlanır."],
    starterCode: `# Buraya kodunuzu yazın\n`,
    solution: `mesaj = "Merhaba Python!"\nprint(mesaj)\n`,
    testCases: [
      { id: "t1", name: "String tanımlı mı?", description: "mesaj = değişkeni", expected: "mesaj =", pattern: "mesaj\\s*=\\s*['\"]" },
      { id: "t2", name: "Print var mı?", description: "print(mesaj)", expected: "print(mesaj)", pattern: "print\\s*\\(" },
    ],
    status: "in_progress",
  },
  {
    id: "py-var-3",
    title: "Boolean Değişken",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Mantıksal değerler (True/False) kullanmayı öğrenin.",
    instructions: [
      "Bir değişken tanımlayın: `aktif = True`",
      "Değişkeni yazdırın.",
      "Çıktı: True olmalı"
    ],
    hints: ["True ve False büyük harfle yazılmalı.", "Boolean değerler mantıksal kararlar için kullanılır."],
    starterCode: `# Buraya kodunuzu yazın\n`,
    solution: `aktif = True\nprint(aktif)\n`,
    testCases: [
      { id: "t1", name: "Boolean tanımlı mı?", description: "aktif = True", expected: "aktif = True", pattern: "aktif\\s*=\\s*True" },
      { id: "t2", name: "Print var mı?", description: "print(aktif)", expected: "print(aktif)", pattern: "print\\s*\\(" },
    ],
    status: "in_progress",
  },
];

export function validateCode(exerciseId: string, code: string): TestCase[] {
  const results: TestCase[] = [];
  
  const exercise = pythonExercises.find(e => e.id === exerciseId);
  if (!exercise) return results;
  
  for (const testCase of exercise.testCases) {
    if (!testCase.pattern) continue;
    const regex = new RegExp(testCase.pattern);
    const passed = regex.test(code);
    results.push({
      ...testCase,
      passed,
    });
  }
  
  return results;
}

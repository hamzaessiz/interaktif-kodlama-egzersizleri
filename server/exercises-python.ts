import type { Exercise } from "@shared/schema";

export const pythonExercises: Exercise[] = [
  // VARIABLES - 10 KOLAY
  { id: "py-var-1", title: "İlk Değişken", category: "variables", difficulty: "Kolay", description: "Python'da değişken tanımlayın.", instructions: ["sayi = 42", "print(sayi)"], hints: ["= ile atama yapılır"], starterCode: `# Değişken tanımlayın\n\n`, testCases: [{ id: "t1", name: "OK", description: "sayi", expected: "sayi", pattern: "sayi\\s*=" }], status: "locked" },
  { id: "py-var-2", title: "String", category: "variables", difficulty: "Kolay", description: "Metni sakla.", instructions: ["mesaj = 'Merhaba'"], hints: ["String"], starterCode: `# String\n\n`, testCases: [{ id: "t1", name: "OK", description: "mesaj", expected: "mesaj", pattern: "mesaj" }], status: "locked" },
  { id: "py-var-3", title: "Float", category: "variables", difficulty: "Kolay", description: "Ondalık sayı.", instructions: ["pi = 3.14"], hints: ["Float"], starterCode: `# Float\n\n`, testCases: [{ id: "t1", name: "OK", description: "pi", expected: "pi", pattern: "pi" }], status: "locked" },
  { id: "py-var-4", title: "Boolean", category: "variables", difficulty: "Kolay", description: "True/False.", instructions: ["aktif = True"], hints: ["Boolean"], starterCode: `# Boolean\n\n`, testCases: [{ id: "t1", name: "OK", description: "True", expected: "True", pattern: "True" }], status: "locked" },
  { id: "py-var-5", title: "Liste", category: "variables", difficulty: "Kolay", description: "Liste oluştur.", instructions: ["sayilar = [1, 2, 3]"], hints: ["[]"], starterCode: `# Liste\n\n`, testCases: [{ id: "t1", name: "OK", description: "[]", expected: "[]", pattern: "\\[" }], status: "locked" },
  { id: "py-var-6", title: "Sözlük", category: "variables", difficulty: "Kolay", description: "Dict oluştur.", instructions: ["kisi = {'ad': 'Ali'}"], hints: ["{}"], starterCode: `# Dict\n\n`, testCases: [{ id: "t1", name: "OK", description: "{}", expected: "{}", pattern: "\\{" }], status: "locked" },
  { id: "py-var-7", title: "Tuple", category: "variables", difficulty: "Kolay", description: "Tuple oluştur.", instructions: ["koordinat = (0, 0)"], hints: ["()"], starterCode: `# Tuple\n\n`, testCases: [{ id: "t1", name: "OK", description: "()", expected: "()", pattern: "\\(" }], status: "locked" },
  { id: "py-var-8", title: "Set", category: "variables", difficulty: "Kolay", description: "Set oluştur.", instructions: ["tekil = {1, 2, 3}"], hints: ["set"], starterCode: `# Set\n\n`, testCases: [{ id: "t1", name: "OK", description: "set", expected: "set", pattern: "\\{" }], status: "locked" },
  { id: "py-var-9", title: "Atama", category: "variables", difficulty: "Kolay", description: "Birden fazla atama.", instructions: ["a, b = 1, 2"], hints: ["Çoklu atama"], starterCode: `# Çoklu atama\n\n`, testCases: [{ id: "t1", name: "OK", description: ",", expected: ",", pattern: "," }], status: "locked" },
  { id: "py-var-10", title: "Type", category: "variables", difficulty: "Kolay", description: "Tip kontrol.", instructions: ["type(42)"], hints: ["type()"], starterCode: `# Type kontrol\n\n`, testCases: [{ id: "t1", name: "OK", description: "type", expected: "type", pattern: "type" }], status: "locked" },

  // OPERATORS - 25 placeholder
  { id: "py-op-1", title: "Toplama", category: "operators", difficulty: "Kolay", description: "+", instructions: ["+"], hints: ["+"], starterCode: `# Toplama\n\n`, testCases: [{ id: "t1", name: "OK", description: "+", expected: "+", pattern: "\\+" }], status: "locked" },

  // CONDITIONALS - 5 placeholder
  { id: "py-cond-1", title: "If", category: "conditionals", difficulty: "Kolay", description: "if", instructions: ["if"], hints: ["if"], starterCode: `# If\n\n`, testCases: [{ id: "t1", name: "OK", description: "if", expected: "if", pattern: "if" }], status: "locked" },

  // LOOPS - 5 placeholder
  { id: "py-loop-1", title: "For", category: "loops", difficulty: "Kolay", description: "for", instructions: ["for"], hints: ["for"], starterCode: `# For\n\n`, testCases: [{ id: "t1", name: "OK", description: "for", expected: "for", pattern: "for" }], status: "locked" },
];

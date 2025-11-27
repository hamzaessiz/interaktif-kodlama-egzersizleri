import type { Exercise, TestCase } from "@shared/schema";

export const pythonExercises: Exercise[] = [
  {
    id: "py-var-1",
    title: "İlk Değişken",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Python dilinde değişken tanımlamayı öğrenin.",
    instructions: ["Bir değişken tanımlayın: `sayi = 42`", "Değişkeni yazdırın."],
    hints: ["print() fonksiyonu ile yazdırabilirsiniz."],
    starterCode: `# Buraya kodunuzu yazın\n\n`,
    solution: `sayi = 42\nprint(sayi)\n`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sayi değişkeni tanımlanmalı", expected: "sayi = 42", pattern: "sayi\\s*=\\s*42" },
      { id: "t2", name: "Yazdırıldı mı?", description: "print fonksiyonu kullanılmalı", expected: "print(sayi)", pattern: "print\\s*\\(\\s*sayi\\s*\\)" },
    ],
    status: "in_progress",
  },
  {
    id: "py-var-2",
    title: "String Değişken",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Metin türünde değişken tanımlayın.",
    instructions: ['String: `mesaj = "Merhaba Python!"`', "Değişkeni yazdırın."],
    hints: ["String'ler çift veya tek tırnak ile tanımlanır."],
    starterCode: `# Buraya kodunuzu yazın\n\n`,
    solution: `mesaj = "Merhaba Python!"\nprint(mesaj)\n`,
    testCases: [
      { id: "t1", name: "String tanımlı mı?", description: "mesaj değişkeni tanımlanmalı", expected: "mesaj =", pattern: "mesaj\\s*=" },
      { id: "t2", name: "Yazdırıldı mı?", description: "print kullanılmalı", expected: "print", pattern: "print" },
    ],
    status: "in_progress",
  },
  {
    id: "py-op-1",
    title: "Aritmetik Operatörler",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Temel matematik işlemleri yapın.",
    instructions: ["a = 10, b = 3 tanımlayın.", "+, -, *, /, % işlemlerini yapıp yazdırın."],
    hints: ["+ toplama, - çıkarma, * çarpma, / bölme, % mod"],
    starterCode: `# Buraya kodunuzu yazın\n\n`,
    solution: `a = 10\nb = 3\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a % b)\n`,
    testCases: [
      { id: "t1", name: "Toplama var mı?", description: "+", expected: "+", pattern: "\\+" },
      { id: "t2", name: "Mod var mı?", description: "%", expected: "%", pattern: "%" },
    ],
    status: "in_progress",
  },
  {
    id: "py-cond-1",
    title: "If Yapısı",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "if koşulunu kullanın.",
    instructions: ["yas = 18 tanımlayın.", 'Eğer yas >= 18 ise "Yetişkin" yazdırın.'],
    hints: ["if koşul:", "    # kod"],
    starterCode: `# Buraya kodunuzu yazın\n\n`,
    solution: `yas = 18\nif yas >= 18:\n    print("Yetişkin")\n`,
    testCases: [
      { id: "t1", name: "if var mı?", description: "if", expected: "if", pattern: "if" },
      { id: "t2", name: "Koşul doğru mu?", description: ">=", expected: ">=", pattern: ">=" },
    ],
    status: "in_progress",
  },
  {
    id: "py-loop-1",
    title: "For Döngüsü",
    category: "py_loops",
    difficulty: "Kolay",
    description: "for döngüsü ile tekrar yapın.",
    instructions: ["for i in range(1, 6) ile 1'den 5'e kadar yazdırın."],
    hints: ["for i in range(1, 6):", "    print(i)"],
    starterCode: `# Buraya kodunuzu yazın\n\n`,
    solution: `for i in range(1, 6):\n    print(i)\n`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for" },
      { id: "t2", name: "range var mı?", description: "range", expected: "range", pattern: "range" },
    ],
    status: "in_progress",
  },
  {
    id: "py-func-1",
    title: "İlk Fonksiyon",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Basit bir fonksiyon yazın.",
    instructions: ["merhaba isminde fonksiyon oluşturun.", 'Bu fonksiyon "Merhaba Dünya!" yazdırsın.', "Fonksiyonu çağırın."],
    hints: ["def merhaba():", '    print("Merhaba Dünya!")'],
    starterCode: `# Buraya kodunuzu yazın\n\n`,
    solution: `def merhaba():\n    print("Merhaba Dünya!")\n\nmerhaba()\n`,
    testCases: [
      { id: "t1", name: "def var mı?", description: "def", expected: "def", pattern: "def" },
      { id: "t2", name: "Fonksiyon adı doğru mu?", description: "merhaba", expected: "merhaba", pattern: "merhaba" },
    ],
    status: "in_progress",
  },
  {
    id: "py-list-1",
    title: "Liste Oluşturma",
    category: "py_lists",
    difficulty: "Kolay",
    description: "Liste oluşturup eleman ekleyin.",
    instructions: ["sayilar = [1, 2, 3] listesi oluşturun.", "Listeyi yazdırın.", "append() ile 4 ekleyin."],
    hints: ["append() metodu liste sonuna eleman ekler."],
    starterCode: `# Buraya kodunuzu yazın\n\n`,
    solution: `sayilar = [1, 2, 3]\nprint(sayilar)\nsayilar.append(4)\nprint(sayilar)\n`,
    testCases: [
      { id: "t1", name: "Liste var mı?", description: "sayilar", expected: "sayilar", pattern: "sayilar\\s*=\\s*\\[" },
      { id: "t2", name: "append var mı?", description: "append", expected: "append", pattern: "append" },
    ],
    status: "in_progress",
  },
  {
    id: "py-dict-1",
    title: "Sözlük Oluşturma",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "Sözlük oluşturun ve erişin.",
    instructions: ['person = {"ad": "Ali", "yas": 25} sözlüğü oluşturun.', "ad ve yaş değerlerini yazdırın."],
    hints: ['Sözlük: {"anahtar": "değer"}', 'Erişim: sozluk["anahtar"]'],
    starterCode: `# Buraya kodunuzu yazın\n\n`,
    solution: `person = {"ad": "Ali", "yas": 25}\nprint(person["ad"])\nprint(person["yas"])\n`,
    testCases: [
      { id: "t1", name: "Sözlük var mı?", description: "{}", expected: "{", pattern: "\\{" },
      { id: "t2", name: "Anahtarlar var mı?", description: "ad, yas", expected: "ad", pattern: '"ad"' },
    ],
    status: "in_progress",
  },
];

export function getExerciseById(id: string): Exercise | undefined {
  return pythonExercises.find(e => e.id === id);
}

export function getExercisesByCategory(category: string): Exercise[] {
  return pythonExercises.filter(e => e.category === category);
}

export function validateCode(exerciseId: string, code: string): TestCase[] {
  const exercise = getExerciseById(exerciseId);
  if (!exercise) {
    return [];
  }

  return exercise.testCases.map(testCase => {
    const pattern = testCase.pattern || testCase.expected;
    try {
      const regex = new RegExp(pattern, 'i');
      const passed = regex.test(code);
      return {
        ...testCase,
        passed,
        actual: passed ? 'Kod doğru yapıyı içeriyor' : 'Kod beklenen yapıyı içermiyor',
        errorMessage: passed ? undefined : `Beklenen: ${testCase.expected}`,
      };
    } catch {
      const passed = code.includes(testCase.expected);
      return {
        ...testCase,
        passed,
        actual: passed ? 'Kod doğru yapıyı içeriyor' : 'Kod beklenen yapıyı içermiyor',
        errorMessage: passed ? undefined : `Beklenen: ${testCase.expected}`,
      };
    }
  });
}

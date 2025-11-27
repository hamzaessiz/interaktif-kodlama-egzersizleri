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
    starterCode: `sayi = 42\nprint(sayi)\n`,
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
    starterCode: `mesaj = "Merhaba Python!"\nprint(mesaj)\n`,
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
    starterCode: `aktif = True\nprint(aktif)\n`,
    solution: `aktif = True\nprint(aktif)\n`,
    testCases: [
      { id: "t1", name: "Boolean tanımlı mı?", description: "aktif = True", expected: "aktif = True", pattern: "aktif\\s*=\\s*True" },
      { id: "t2", name: "Print var mı?", description: "print(aktif)", expected: "print(aktif)", pattern: "print\\s*\\(" },
    ],
    status: "in_progress",
  },
  {
    id: "py-var-4",
    title: "Float Değişken",
    category: "py_variables",
    difficulty: "Orta",
    description: "Ondalıklı sayılar (float) kullanmayı öğrenin.",
    instructions: [
      "Bir değişken tanımlayın: `pi = 3.14159`",
      "Değişkeni yazdırın.",
      "Çıktı: 3.14159 olmalı"
    ],
    hints: ["Float, ondalıklı sayılar için kullanılır.", "Noktadan sonra rakamlar olmalı."],
    starterCode: `pi = 3.14159\nprint(pi)\n`,
    solution: `pi = 3.14159\nprint(pi)\n`,
    testCases: [
      { id: "t1", name: "Float tanımlı mı?", description: "pi = 3.14159", expected: "pi = 3.14159", pattern: "pi\\s*=\\s*3\\.14159" },
      { id: "t2", name: "Print var mı?", description: "print(pi)", expected: "print(pi)", pattern: "print\\s*\\(" },
    ],
    status: "in_progress",
  },
  {
    id: "py-var-5",
    title: "Birden Fazla Değişken",
    category: "py_variables",
    difficulty: "Orta",
    description: "Birden fazla değişken tanımlayıp kullanın.",
    instructions: [
      "x = 10, y = 20 tanımlayın.",
      "Tüm değişkenleri yazdırın.",
      "Toplam x + y de yazdırın."
    ],
    hints: ["Birden fazla satırda değişken tanımlayabilirsiniz."],
    starterCode: `x = 10\ny = 20\nprint(x)\nprint(y)\nprint(x + y)\n`,
    solution: `x = 10\ny = 20\nprint(x)\nprint(y)\nprint(x + y)\n`,
    testCases: [
      { id: "t1", name: "x tanımlı mı?", description: "x = 10", expected: "x = 10", pattern: "x\\s*=\\s*10" },
      { id: "t2", name: "y tanımlı mı?", description: "y = 20", expected: "y = 20", pattern: "y\\s*=\\s*20" },
      { id: "t3", name: "Toplama var mı?", description: "x + y", expected: "+", pattern: "x\\s*\\+\\s*y" },
    ],
    status: "in_progress",
  },

  // OPERATORS
  {
    id: "py-op-1",
    title: "Aritmetik Operatörler",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Temel matematik işlemleri yapın.",
    instructions: [
      "a = 10, b = 3 tanımlayın.",
      "Toplama, çıkarma, çarpma işlemlerini yapıp yazdırın.",
      "Örnek: print(a + b) → 13"
    ],
    hints: ["+ toplama, - çıkarma, * çarpma"],
    starterCode: `a = 10\nb = 3\nprint(a + b)\nprint(a - b)\nprint(a * b)\n`,
    solution: `a = 10\nb = 3\nprint(a + b)\nprint(a - b)\nprint(a * b)\n`,
    testCases: [
      { id: "t1", name: "a tanımlı mı?", description: "a = 10", expected: "a = 10", pattern: "a\\s*=\\s*10" },
      { id: "t2", name: "b tanımlı mı?", description: "b = 3", expected: "b = 3", pattern: "b\\s*=\\s*3" },
      { id: "t3", name: "Toplama var mı?", description: "a + b", expected: "+", pattern: "a\\s*\\+\\s*b|print.*\\+.*b" },
      { id: "t4", name: "Çıkarma var mı?", description: "a - b", expected: "-", pattern: "a\\s*-\\s*b|print.*-.*b" },
    ],
    status: "in_progress",
  },
  {
    id: "py-op-2",
    title: "Bölme ve Mod",
    category: "py_operators",
    difficulty: "Orta",
    description: "Bölme (/) ve modulo (%) operatörlerini öğrenin.",
    instructions: [
      "a = 17, b = 5 tanımlayın.",
      "Bölme sonucunu yazdırın (17 / 5).",
      "Modulo sonucunu yazdırın (17 % 5)."
    ],
    hints: ["/ bölme işlemi yapar.", "% mod işlemi (kalan) yapar."],
    starterCode: `a = 17\nb = 5\nprint(a / b)\nprint(a % b)\n`,
    solution: `a = 17\nb = 5\nprint(a / b)\nprint(a % b)\n`,
    testCases: [
      { id: "t1", name: "Bölme var mı?", description: "a / b", expected: "/", pattern: "\\s/\\s" },
      { id: "t2", name: "Mod var mı?", description: "a % b", expected: "%", pattern: "%" },
    ],
    status: "in_progress",
  },

  // CONDITIONALS
  {
    id: "py-cond-1",
    title: "If Yapısı",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "if koşulunu kullanın.",
    instructions: [
      "yas = 18 tanımlayın.",
      'if yas >= 18 ise "Yetişkin" yazdırın.',
      "Çıktı: Yetişkin olmalı"
    ],
    hints: ["if koşul:", "    # kod"],
    starterCode: `yas = 18\nif yas >= 18:\n    print("Yetişkin")\n`,
    solution: `yas = 18\nif yas >= 18:\n    print("Yetişkin")\n`,
    testCases: [
      { id: "t1", name: "yas tanımlı mı?", description: "yas = 18", expected: "yas = 18", pattern: "yas\\s*=\\s*18" },
      { id: "t2", name: "if var mı?", description: "if koşulu", expected: "if", pattern: "if\\s+" },
      { id: "t3", name: "Koşul doğru mu?", description: ">=", expected: ">=", pattern: ">=" },
    ],
    status: "in_progress",
  },
  {
    id: "py-cond-2",
    title: "If-Else Yapısı",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "if-else ile iki yollu karar yapın.",
    instructions: [
      "yaş = 15 tanımlayın.",
      'yaş >= 18 ise "Yetişkin", değilse "Çocuk" yazdırın.'
    ],
    hints: ["if koşul:", "    # eğer doğru", "else:", "    # değilse"],
    starterCode: `yas = 15\nif yas >= 18:\n    print("Yetişkin")\nelse:\n    print("Çocuk")\n`,
    solution: `yas = 15\nif yas >= 18:\n    print("Yetişkin")\nelse:\n    print("Çocuk")\n`,
    testCases: [
      { id: "t1", name: "if var mı?", description: "if koşulu", expected: "if", pattern: "if\\s+" },
      { id: "t2", name: "else var mı?", description: "else koşulu", expected: "else", pattern: "else\\s*:" },
    ],
    status: "in_progress",
  },

  // LOOPS
  {
    id: "py-loop-1",
    title: "For Döngüsü",
    category: "py_loops",
    difficulty: "Kolay",
    description: "for döngüsü ile tekrar yapın.",
    instructions: [
      "for i in range(1, 6) ile 1'den 5'e kadar yazdırın.",
      "Çıktı: 1 2 3 4 5 (her satırda bir)"
    ],
    hints: ["for i in range(1, 6):", "    print(i)", "range(1, 6) → 1, 2, 3, 4, 5"],
    starterCode: `for i in range(1, 6):\n    print(i)\n`,
    solution: `for i in range(1, 6):\n    print(i)\n`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s+" },
      { id: "t2", name: "range var mı?", description: "range(1, 6)", expected: "range", pattern: "range" },
      { id: "t3", name: "print var mı?", description: "print(i)", expected: "print(i)", pattern: "print" },
    ],
    status: "in_progress",
  },
  {
    id: "py-loop-2",
    title: "While Döngüsü",
    category: "py_loops",
    difficulty: "Orta",
    description: "while döngüsü ile sayma yapın.",
    instructions: [
      "sayac = 1 ile başlayıp sayac <= 5 olduğu sürece yazdırın.",
      "Her döngüde sayac += 1 ile arttırın."
    ],
    hints: ["while koşul:", "    # kod", "sayac += 1"],
    starterCode: `sayac = 1\nwhile sayac <= 5:\n    print(sayac)\n    sayac += 1\n`,
    solution: `sayac = 1\nwhile sayac <= 5:\n    print(sayac)\n    sayac += 1\n`,
    testCases: [
      { id: "t1", name: "while var mı?", description: "while döngüsü", expected: "while", pattern: "while\\s+" },
      { id: "t2", name: "Koşul doğru mu?", description: "sayac <= 5", expected: "<=", pattern: "<=" },
      { id: "t3", name: "Artış var mı?", description: "sayac += 1", expected: "+=", pattern: "\\+=" },
    ],
    status: "in_progress",
  },

  // FUNCTIONS
  {
    id: "py-func-1",
    title: "İlk Fonksiyon",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Basit bir fonksiyon yazıp çağırın.",
    instructions: [
      "merhaba isminde fonksiyon oluşturun.",
      'Bu fonksiyon "Merhaba!" yazdırsın.',
      "Fonksiyonu çağırın."
    ],
    hints: ["def merhaba():", "    print(...)"],
    starterCode: `def merhaba():\n    print("Merhaba!")\n\nmerhaba()\n`,
    solution: `def merhaba():\n    print("Merhaba!")\n\nmerhaba()\n`,
    testCases: [
      { id: "t1", name: "def var mı?", description: "def merhaba", expected: "def merhaba", pattern: "def\\s+merhaba" },
      { id: "t2", name: "print var mı?", description: "print çağrısı", expected: "print", pattern: "print" },
      { id: "t3", name: "Çağırı var mı?", description: "merhaba()", expected: "merhaba()", pattern: "merhaba\\s*\\(" },
    ],
    status: "in_progress",
  },
  {
    id: "py-func-2",
    title: "Parametre ile Fonksiyon",
    category: "py_functions",
    difficulty: "Orta",
    description: "Parametre alan fonksiyon yazın.",
    instructions: [
      "topla(a, b) fonksiyonu oluşturun.",
      "Fonksiyon a ve b'nin toplamını yazdırsın.",
      "Fonksiyonu sayılar ile çağırın."
    ],
    hints: ["def topla(a, b):", "    print(a + b)"],
    starterCode: `def topla(a, b):\n    print(a + b)\n\ntopla(5, 3)\ntopla(10, 20)\n`,
    solution: `def topla(a, b):\n    print(a + b)\n\ntopla(5, 3)\ntopla(10, 20)\n`,
    testCases: [
      { id: "t1", name: "def var mı?", description: "def topla(a, b)", expected: "def topla", pattern: "def\\s+topla" },
      { id: "t2", name: "Parametreler var mı?", description: "a ve b", expected: "a, b", pattern: "a\\s*,\\s*b" },
      { id: "t3", name: "Çağırı var mı?", description: "topla çağrısı", expected: "topla", pattern: "topla\\s*\\(" },
    ],
    status: "in_progress",
  },

  // LISTS
  {
    id: "py-list-1",
    title: "Liste Oluşturma",
    category: "py_lists",
    difficulty: "Kolay",
    description: "Liste oluşturup eleman ekleyin.",
    instructions: [
      "sayilar = [1, 2, 3] listesi oluşturun.",
      "Listeyi yazdırın.",
      "append() ile 4 ekleyin.",
      "Güncellenmiş listeyi yazdırın."
    ],
    hints: ["append() metodu liste sonuna eleman ekler."],
    starterCode: `sayilar = [1, 2, 3]\nprint(sayilar)\nsayilar.append(4)\nprint(sayilar)\n`,
    solution: `sayilar = [1, 2, 3]\nprint(sayilar)\nsayilar.append(4)\nprint(sayilar)\n`,
    testCases: [
      { id: "t1", name: "Liste oluşturuldu mu?", description: "[1, 2, 3]", expected: "[", pattern: "\\[" },
      { id: "t2", name: "append var mı?", description: "append", expected: "append", pattern: "append" },
    ],
    status: "in_progress",
  },
  {
    id: "py-list-2",
    title: "Liste Döngüsü",
    category: "py_lists",
    difficulty: "Orta",
    description: "Liste elemanlarını for döngüsü ile yazdırın.",
    instructions: [
      "meyveler = ['elma', 'muz', 'portakal'] listesi oluşturun.",
      "for meyve in meyveler ile tüm elemanları yazdırın."
    ],
    hints: ["for eleman in liste:", "    print(eleman)"],
    starterCode: `meyveler = ['elma', 'muz', 'portakal']\nfor meyve in meyveler:\n    print(meyve)\n`,
    solution: `meyveler = ['elma', 'muz', 'portakal']\nfor meyve in meyveler:\n    print(meyve)\n`,
    testCases: [
      { id: "t1", name: "Liste var mı?", description: "meyveler", expected: "[", pattern: "\\[" },
      { id: "t2", name: "for var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s+" },
      { id: "t3", name: "in var mı?", description: "in meyveler", expected: "in", pattern: "in" },
    ],
    status: "in_progress",
  },

  // DICTIONARIES
  {
    id: "py-dict-1",
    title: "Sözlük Oluşturma",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "Sözlük oluşturup değerlere erişin.",
    instructions: [
      'kisilik = {"ad": "Ali", "yas": 25} oluşturun.',
      "ad ve yaş değerlerini yazdırın."
    ],
    hints: ['Sözlük: {"anahtar": "değer"}'],
    starterCode: `kisilik = {"ad": "Ali", "yas": 25}\nprint(kisilik["ad"])\nprint(kisilik["yas"])\n`,
    solution: `kisilik = {"ad": "Ali", "yas": 25}\nprint(kisilik["ad"])\nprint(kisilik["yas"])\n`,
    testCases: [
      { id: "t1", name: "Sözlük var mı?", description: "{}", expected: "{", pattern: "\\{" },
      { id: "t2", name: "Anahtarlar var mı?", description: '"ad"', expected: '"ad"', pattern: "['\"]ad['\"]" },
    ],
    status: "in_progress",
  },
  {
    id: "py-dict-2",
    title: "Sözlük Döngüsü",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "Sözlük elemanlarını döngü ile yazdırın.",
    instructions: [
      'ulkeler = {"Türkiye": "Ankara", "Fransa": "Paris"} oluşturun.',
      "for anahtar in ulkeler: ile tüm anahtarları yazdırın."
    ],
    hints: ["for key in dict:", "    print(key)"],
    starterCode: `ulkeler = {"Türkiye": "Ankara", "Fransa": "Paris"}\nfor ulke in ulkeler:\n    print(ulke)\n`,
    solution: `ulkeler = {"Türkiye": "Ankara", "Fransa": "Paris"}\nfor ulke in ulkeler:\n    print(ulke)\n`,
    testCases: [
      { id: "t1", name: "Sözlük var mı?", description: "{", expected: "{", pattern: "\\{" },
      { id: "t2", name: "for var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s+" },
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
        actual: passed ? 'Kontrol başarılı ✓' : 'Kontrol başarısız ✗',
        errorMessage: passed ? undefined : `Beklenen: ${testCase.expected}`,
      };
    } catch {
      const passed = code.includes(testCase.expected);
      return {
        ...testCase,
        passed,
        actual: passed ? 'Kontrol başarılı ✓' : 'Kontrol başarısız ✗',
        errorMessage: passed ? undefined : `Beklenen: ${testCase.expected}`,
      };
    }
  });
}

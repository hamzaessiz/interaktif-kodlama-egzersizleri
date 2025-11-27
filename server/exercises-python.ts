import type { Exercise, TestCase } from "@shared/schema";

export const pythonExercises: Exercise[] = [
  {
    id: "py-var-1",
    title: "İlk Değişken",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Python dilinde değişken tanımlamayı öğrenin. Bir değişkene 42 atayıp yazdırın.",
    instructions: [
      "Bir değişken tanımlayın: `sayi = 42`",
      "Değişkeni print() ile yazdırın.",
      "Çıktı: 42 olmalı"
    ],
    hints: ["print() fonksiyonu ile yazdırabilirsiniz.", "sayi adında bir değişken tanımlayın."],
    starterCode: `sayi = 42\nprint(sayi)\n`,
    solution: `sayi = 42\nprint(sayi)\n`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sayi = 42 yapısı", expected: "sayi = 42", pattern: "sayi\\s*=\\s*42" },
      { id: "t2", name: "Print var mı?", description: "print(sayi) çağrısı", expected: "print(sayi)", pattern: "print\\s*\\(\\s*sayi\\s*\\)" },
      { id: "t3", name: "Output doğru mu?", description: "Çıktı 42 olmalı", expected: "42", pattern: "42" },
    ],
    status: "in_progress",
  },
  {
    id: "py-var-2",
    title: "String Değişken",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Metin türünde değişken tanımlayıp yazdırın.",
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
      { id: "t2", name: "Tırnak var mı?", description: "Metin tırnaklı", expected: "Merhaba Python!", pattern: "['\"]Merhaba\\s+Python['\"]" },
      { id: "t3", name: "Print var mı?", description: "print(mesaj)", expected: "print(mesaj)", pattern: "print\\s*\\(\\s*mesaj\\s*\\)" },
    ],
    status: "in_progress",
  },
  {
    id: "py-op-1",
    title: "Aritmetik Operatörler",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Temel matematik işlemleri yapıp sonuçlarını yazdırın.",
    instructions: [
      "a = 10, b = 3 tanımlayın.",
      "Toplama (+), Çıkarma (-), Çarpma (*) işlemlerini yapıp yazdırın.",
      "Örnek: print(a + b) → 13"
    ],
    hints: ["+ toplama, - çıkarma, * çarpma"],
    starterCode: `a = 10\nb = 3\nprint(a + b)\nprint(a - b)\nprint(a * b)\n`,
    solution: `a = 10\nb = 3\nprint(a + b)\nprint(a - b)\nprint(a * b)\n`,
    testCases: [
      { id: "t1", name: "a tanımlı mı?", description: "a = 10", expected: "a = 10", pattern: "a\\s*=\\s*10" },
      { id: "t2", name: "b tanımlı mı?", description: "b = 3", expected: "b = 3", pattern: "b\\s*=\\s*3" },
      { id: "t3", name: "Toplama var mı?", description: "a + b", expected: "+", pattern: "a\\s*\\+\\s*b|print\\s*\\(\\s*a\\s*\\+\\s*b" },
      { id: "t4", name: "Çıkarma var mı?", description: "a - b", expected: "-", pattern: "a\\s*-\\s*b|print\\s*\\(\\s*a\\s*-\\s*b" },
    ],
    status: "in_progress",
  },
  {
    id: "py-cond-1",
    title: "If Yapısı",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "if koşulu ile şartlı işlem yapın.",
    instructions: [
      "yas = 18 tanımlayın.",
      'if yas >= 18 ise "Yetişkin" yazdırın.',
      "Çıktı: Yetişkin olmalı"
    ],
    hints: ["if koşul:", "    # kod", ">= operatörü 'büyük veya eşit' anlamında"],
    starterCode: `yas = 18\nif yas >= 18:\n    print("Yetişkin")\n`,
    solution: `yas = 18\nif yas >= 18:\n    print("Yetişkin")\n`,
    testCases: [
      { id: "t1", name: "yas tanımlı mı?", description: "yas = 18", expected: "yas = 18", pattern: "yas\\s*=\\s*18" },
      { id: "t2", name: "if var mı?", description: "if koşulu", expected: "if", pattern: "if\\s+" },
      { id: "t3", name: "Koşul doğru mu?", description: ">= operatörü", expected: ">=", pattern: ">=" },
      { id: "t4", name: "Print var mı?", description: 'print("Yetişkin")', expected: "Yetişkin", pattern: "['\"]Yetişkin['\"]|print.*Yetişkin" },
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
      "yaş tanımlayın (15 gibi).",
      'yaş >= 18 ise "Yetişkin", değilse "Çocuk" yazdırın.'
    ],
    hints: ["if koşul:", "    # eğer doğru", "else:", "    # değilse"],
    starterCode: `yas = 15\nif yas >= 18:\n    print("Yetişkin")\nelse:\n    print("Çocuk")\n`,
    solution: `yas = 15\nif yas >= 18:\n    print("Yetişkin")\nelse:\n    print("Çocuk")\n`,
    testCases: [
      { id: "t1", name: "if var mı?", description: "if koşulu", expected: "if", pattern: "if\\s+" },
      { id: "t2", name: "else var mı?", description: "else koşulu", expected: "else", pattern: "else\\s*:" },
      { id: "t3", name: "İki print var mı?", description: "İki print() çağrısı", expected: "print", pattern: "print.*print" },
    ],
    status: "in_progress",
  },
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
    hints: ["for i in range(1, 6):", "    print(i)", "range(1, 6) → 1, 2, 3, 4, 5 sayıları"],
    starterCode: `for i in range(1, 6):\n    print(i)\n`,
    solution: `for i in range(1, 6):\n    print(i)\n`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s+" },
      { id: "t2", name: "range var mı?", description: "range(1, 6)", expected: "range(1, 6)", pattern: "range\\s*\\(\\s*1\\s*,\\s*6\\s*\\)" },
      { id: "t3", name: "print var mı?", description: "print(i)", expected: "print(i)", pattern: "print\\s*\\(\\s*i\\s*\\)" },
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
    hints: ["while koşul:", "    # kod", "sayac += 1 sayac'ı 1 arttırır"],
    starterCode: `sayac = 1\nwhile sayac <= 5:\n    print(sayac)\n    sayac += 1\n`,
    solution: `sayac = 1\nwhile sayac <= 5:\n    print(sayac)\n    sayac += 1\n`,
    testCases: [
      { id: "t1", name: "while var mı?", description: "while döngüsü", expected: "while", pattern: "while\\s+" },
      { id: "t2", name: "Koşul doğru mu?", description: "sayac <= 5", expected: "<=", pattern: "<=" },
      { id: "t3", name: "Artış var mı?", description: "sayac += 1", expected: "+=", pattern: "\\+=" },
    ],
    status: "in_progress",
  },
  {
    id: "py-func-1",
    title: "İlk Fonksiyon",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Basit bir fonksiyon yazıp çağırın.",
    instructions: [
      "merhaba isminde fonksiyon oluşturun.",
      'Bu fonksiyon "Merhaba!" yazdırsın.',
      "Fonksiyonu çağırın: merhaba()"
    ],
    hints: ["def merhaba():", '    print("Merhaba!")', "merhaba() → fonksiyonu çağırır"],
    starterCode: `def merhaba():\n    print("Merhaba!")\n\nmerhaba()\n`,
    solution: `def merhaba():\n    print("Merhaba!")\n\nmerhaba()\n`,
    testCases: [
      { id: "t1", name: "def var mı?", description: "def merhaba():", expected: "def merhaba", pattern: "def\\s+merhaba\\s*\\(" },
      { id: "t2", name: "Print var mı?", description: "print çağrısı", expected: "print", pattern: "print\\s*\\(" },
      { id: "t3", name: "Çağırı var mı?", description: "merhaba() çağrısı", expected: "merhaba()", pattern: "merhaba\\s*\\(\\s*\\)" },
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
      "selamla(isim) fonksiyonu oluşturun.",
      'Fonksiyon \"Merhaba {isim}!\" yazdırsın.',
      "Fonksiyonu isimler ile çağırın."
    ],
    hints: ["def selamla(isim):", '    print(f"Merhaba {isim}!")', "f-string kullanabilirsiniz"],
    starterCode: `def selamla(isim):\n    print(f"Merhaba {isim}!")\n\nselamla("Ali")\nselamla("Ayşe")\n`,
    solution: `def selamla(isim):\n    print(f"Merhaba {isim}!")\n\nselamla("Ali")\nselamla("Ayşe")\n`,
    testCases: [
      { id: "t1", name: "def var mı?", description: "def selamla(isim):", expected: "def selamla", pattern: "def\\s+selamla\\s*\\(\\s*isim\\s*\\)" },
      { id: "t2", name: "Print var mı?", description: "print çağrısı", expected: "print", pattern: "print\\s*\\(" },
      { id: "t3", name: "Çağırı var mı?", description: "selamla() çağrısı", expected: "selamla(", pattern: "selamla\\s*\\(" },
    ],
    status: "in_progress",
  },
  {
    id: "py-list-1",
    title: "Liste Oluşturma",
    category: "py_lists",
    difficulty: "Kolay",
    description: "Liste oluşturup eleman ekleyin.",
    instructions: [
      "sayilar = [1, 2, 3] listesi oluşturun.",
      "Listeyi yazdırın.",
      "append() ile 4 ve 5 ekleyin.",
      "Güncellenmiş listeyi yazdırın."
    ],
    hints: ["append() metodu liste sonuna eleman ekler.", "Örnek: sayilar.append(4)"],
    starterCode: `sayilar = [1, 2, 3]\nprint(sayilar)\nsayilar.append(4)\nsayilar.append(5)\nprint(sayilar)\n`,
    solution: `sayilar = [1, 2, 3]\nprint(sayilar)\nsayilar.append(4)\nsayilar.append(5)\nprint(sayilar)\n`,
    testCases: [
      { id: "t1", name: "Liste oluşturuldu mu?", description: "sayilar = [1, 2, 3]", expected: "[1, 2, 3]", pattern: "sayilar\\s*=\\s*\\[\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\]" },
      { id: "t2", name: "append var mı?", description: "append() çağrısı", expected: "append", pattern: "append\\s*\\(" },
      { id: "t3", name: "İki append var mı?", description: "En az iki append()", expected: "append", pattern: "append.*append" },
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
      { id: "t1", name: "Liste var mı?", description: "meyveler = [...]", expected: "meyveler", pattern: "meyveler\\s*=\\s*\\[" },
      { id: "t2", name: "for var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s+" },
      { id: "t3", name: "in var mı?", description: "for eleman in liste", expected: "in", pattern: "in\\s+meyveler" },
    ],
    status: "in_progress",
  },
  {
    id: "py-dict-1",
    title: "Sözlük Oluşturma",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "Sözlük oluşturup değerlere erişin.",
    instructions: [
      'kisilik = {"ad": "Ali", "yas": 25} sözlüğü oluşturun.',
      "ad ve yaş değerlerini yazdırın.",
      'Örnek: print(kisilik["ad"]) → Ali'
    ],
    hints: ['Sözlük: {"anahtar": "değer"}', 'Erişim: sozluk["anahtar"]'],
    starterCode: `kisilik = {"ad": "Ali", "yas": 25}\nprint(kisilik["ad"])\nprint(kisilik["yas"])\n`,
    solution: `kisilik = {"ad": "Ali", "yas": 25}\nprint(kisilik["ad"])\nprint(kisilik["yas"])\n`,
    testCases: [
      { id: "t1", name: "Sözlük var mı?", description: "{}", expected: "{", pattern: "\\{" },
      { id: "t2", name: "Çift tırnak var mı?", description: '"ad" ve "yas"', expected: "\"ad\"", pattern: "['\"]ad['\"]" },
      { id: "t3", name: "Erişim var mı?", description: '[...] ile erişim', expected: "[", pattern: "\\[\\s*['\"]" },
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
      "for anahtar in ulkeler: ile tüm anahtarları ve değerleri yazdırın."
    ],
    hints: ["for key in dict:", "    print(key, dict[key])"],
    starterCode: `ulkeler = {"Türkiye": "Ankara", "Fransa": "Paris"}\nfor ulke in ulkeler:\n    print(ulke, ulkeler[ulke])\n`,
    solution: `ulkeler = {"Türkiye": "Ankara", "Fransa": "Paris"}\nfor ulke in ulkeler:\n    print(ulke, ulkeler[ulke])\n`,
    testCases: [
      { id: "t1", name: "Sözlük var mı?", description: "{\"Türkiye\":", expected: "Türkiye", pattern: "['\"]Türkiye['\"]" },
      { id: "t2", name: "for var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s+" },
      { id: "t3", name: "Erişim var mı?", description: "dict[key] ile erişim", expected: "[", pattern: "\\[\\s*[a-z]" },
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

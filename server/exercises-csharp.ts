import type { Exercise, TestCase } from "@shared/schema";

export const csharpExercises: Exercise[] = [
  // VARIABLES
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
        // Buraya kodunuzu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int sayi = 42;
        Console.WriteLine(sayi);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Değişken tanımlı mı?",
        description: "sayi değişkeni int türünde tanımlanmalı",
        expected: "int sayi",
        pattern: "int\\s+sayi\\s*=",
      },
      {
        id: "t2",
        name: "Değer doğru mu?",
        description: "sayi değişkeni 42 değerine sahip olmalı",
        expected: "42",
        pattern: "sayi\\s*=\\s*42",
      },
      {
        id: "t3",
        name: "Çıktı doğru mu?",
        description: "Konsola sayi yazdırılmalı",
        expected: "Console.WriteLine(sayi)",
        pattern: "Console\\.WriteLine\\s*\\(\\s*sayi\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "var-2",
    title: "String Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Metin türünde değişken kullanmayı öğrenin.",
    instructions: [
      "Bir `string` türünde değişken tanımlayın ve adını `mesaj` koyun.",
      'Bu değişkene "Merhaba C#!" değerini atayın.',
      "Değişkeni konsola yazdırın.",
    ],
    hints: [
      "string anahtar kelimesi metinler için kullanılır.",
      'Metinler çift tırnak içinde yazılır: "metin"',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya kodunuzu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        string mesaj = "Merhaba C#!";
        Console.WriteLine(mesaj);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Değişken tanımlı mı?",
        description: "mesaj değişkeni string türünde tanımlanmalı",
        expected: "string mesaj",
        pattern: "string\\s+mesaj\\s*=",
      },
      {
        id: "t2",
        name: "Değer doğru mu?",
        description: 'Değer "Merhaba C#!" olmalı',
        expected: '"Merhaba C#!"',
        pattern: '"Merhaba C#!"',
      },
      {
        id: "t3",
        name: "Çıktı doğru mu?",
        description: "Konsola mesaj yazdırılmalı",
        expected: "Console.WriteLine(mesaj)",
        pattern: "Console\\.WriteLine\\s*\\(\\s*mesaj\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "var-3",
    title: "Boolean Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Mantıksal değerler için bool türünü öğrenin.",
    instructions: [
      "Bir `bool` türünde değişken tanımlayın ve adını `aktif` koyun.",
      "Bu değişkene `true` değerini atayın.",
      "Değişkeni konsola yazdırın.",
    ],
    hints: ["bool türü sadece true veya false değerlerini alabilir."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya kodunuzu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        bool aktif = true;
        Console.WriteLine(aktif);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Değişken tanımlı mı?",
        description: "aktif değişkeni bool türünde tanımlanmalı",
        expected: "bool aktif",
        pattern: "bool\\s+aktif\\s*=",
      },
      {
        id: "t2",
        name: "Değer doğru mu?",
        description: "Değer true olmalı",
        expected: "true",
        pattern: "aktif\\s*=\\s*true",
      },
      {
        id: "t3",
        name: "Çıktı doğru mu?",
        description: "Konsola aktif yazdırılmalı",
        expected: "Console.WriteLine(aktif)",
        pattern: "Console\\.WriteLine\\s*\\(\\s*aktif\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "var-4",
    title: "Double ve Float",
    category: "variables",
    difficulty: "Orta",
    description: "Ondalıklı sayılar için double ve float türlerini öğrenin.",
    instructions: [
      "Bir `double` türünde değişken tanımlayın ve adını `pi` koyun.",
      "Bu değişkene `3.14159` değerini atayın.",
      "Değişkeni konsola yazdırın.",
    ],
    hints: [
      "double türü ondalıklı sayılar için kullanılır.",
      "float kullanmak için sayının sonuna f ekleyin: 3.14f",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya kodunuzu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        double pi = 3.14159;
        Console.WriteLine(pi);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Değişken tanımlı mı?",
        description: "pi değişkeni double türünde tanımlanmalı",
        expected: "double pi",
        pattern: "double\\s+pi\\s*=",
      },
      {
        id: "t2",
        name: "Değer doğru mu?",
        description: "Değer 3.14159 olmalı",
        expected: "3.14159",
        pattern: "pi\\s*=\\s*3\\.14159",
      },
      {
        id: "t3",
        name: "Çıktı doğru mu?",
        description: "Konsola pi yazdırılmalı",
        expected: "Console.WriteLine(pi)",
        pattern: "Console\\.WriteLine\\s*\\(\\s*pi\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "var-5",
    title: "Tip Dönüşümü",
    category: "variables",
    difficulty: "Orta",
    description: "Farklı veri türleri arasında dönüşüm yapmayı öğrenin.",
    instructions: [
      'Bir string değişken tanımlayın: string sayi = "123";',
      "Bu stringi int türüne dönüştürün ve sonuc değişkenine atayın.",
      "sonuc değişkenini konsola yazdırın.",
    ],
    hints: ["int.Parse() veya Convert.ToInt32() kullanabilirsiniz."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string sayi = "123";
        // Buraya dönüşüm kodunu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        string sayi = "123";
        int sonuc = int.Parse(sayi);
        Console.WriteLine(sonuc);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Dönüşüm yapıldı mı?",
        description: "int.Parse veya Convert.ToInt32 kullanılmalı",
        expected: "int.Parse veya Convert",
        pattern: "(int\\.Parse|Convert\\.ToInt32)",
      },
      {
        id: "t2",
        name: "Sonuç değişkeni var mı?",
        description: "sonuc değişkeni tanımlanmalı",
        expected: "int sonuc",
        pattern: "int\\s+sonuc\\s*=",
      },
      {
        id: "t3",
        name: "Çıktı doğru mu?",
        description: "Konsola sonuc yazdırılmalı",
        expected: "Console.WriteLine(sonuc)",
        pattern: "Console\\.WriteLine\\s*\\(\\s*sonuc\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "var-6",
    title: "Diziler (Arrays)",
    category: "variables",
    difficulty: "Orta",
    description: "Dizi tanımlamayı ve kullanmayı öğrenin.",
    instructions: [
      "Bir int dizisi tanımlayın: int[] sayilar = {1, 2, 3, 4, 5};",
      "İlk elemanı konsola yazdırın.",
      "Dizi uzunluğunu yazdırın.",
    ],
    hints: [
      "int[] dizi = {değer1, değer2, değer3};",
      "dizi.Length dizi uzunluğu verir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int[] sayilar = {1, 2, 3, 4, 5};
        // Buraya kodu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int[] sayilar = {1, 2, 3, 4, 5};
        Console.WriteLine(sayilar[0]);
        Console.WriteLine(sayilar.Length);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Dizi oluşturuldu mu?",
        description: "int[] sayilar dizisi tanımlanmalı",
        expected: "int[]",
        pattern: "int\\[\\]",
      },
      {
        id: "t2",
        name: "Eleman erişimi var mı?",
        description: "sayilar[0] kullanılmalı",
        expected: "sayilar[0]",
        pattern: "sayilar\\[0\\]",
      },
      {
        id: "t3",
        name: "Length kullanıldı mı?",
        description: "sayilar.Length kullanılmalı",
        expected: "Length",
        pattern: "\\.Length",
      },
    ],
    status: "in_progress",
  },
  {
    id: "var-7",
    title: "Çok Boyutlu Diziler",
    category: "variables",
    difficulty: "Zor",
    description: "İki boyutlu dizileri öğrenin.",
    instructions: [
      "2x3 boyutunda bir int dizi oluşturun.",
      "Birinci satırın ikinci elemanına erişin.",
      "Değeri konsola yazdırın.",
    ],
    hints: [
      "int[,] dizi = {{1, 2, 3}, {4, 5, 6}};",
      "dizi[0, 1] birinci satırın ikinci elemanı",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int[,] dizi = {{1, 2, 3}, {4, 5, 6}};
        // Buraya kodu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int[,] dizi = {{1, 2, 3}, {4, 5, 6}};
        Console.WriteLine(dizi[0, 1]);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "2B dizi var mı?",
        description: "int[,] dizi tanımlanmalı",
        expected: "int[,]",
        pattern: "int\\[,\\]",
      },
      {
        id: "t2",
        name: "Eleman erişimi doğru mu?",
        description: "dizi[0, 1] kullanılmalı",
        expected: "dizi[0, 1]",
        pattern: "dizi\\[0,\\s*1\\]",
      },
      {
        id: "t3",
        name: "Çıktı yazdırılıyor mu?",
        description: "Console.WriteLine kullanılmalı",
        expected: "Console.WriteLine",
        pattern: "Console\\.WriteLine",
      },
    ],
    status: "in_progress",
  },
  {
    id: "op-1",
    title: "Aritmetik Operatörler",
    category: "operators",
    difficulty: "Kolay",
    description: "Temel matematik işlemleri için operatörleri öğrenin.",
    instructions: [
      "İki int değişken tanımlayın: a = 10, b = 3",
      "Toplama, çıkarma, çarpma, bölme ve mod işlemlerini yapın.",
      "Sonuçları konsola yazdırın.",
    ],
    hints: ["+ toplama, - çıkarma, * çarpma, / bölme, % mod"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        int b = 3;
        // Buraya işlemleri yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        int b = 3;
        Console.WriteLine(a + b);
        Console.WriteLine(a - b);
        Console.WriteLine(a * b);
        Console.WriteLine(a / b);
        Console.WriteLine(a % b);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Toplama var mı?",
        description: "a + b işlemi yapılmalı",
        expected: "+",
        pattern: "a\\s*\\+\\s*b",
      },
      {
        id: "t2",
        name: "Bölme var mı?",
        description: "a / b işlemi yapılmalı",
        expected: "/",
        pattern: "a\\s*/\\s*b",
      },
      {
        id: "t3",
        name: "Mod var mı?",
        description: "a % b işlemi yapılmalı",
        expected: "%",
        pattern: "a\\s*%\\s*b",
      },
    ],
    status: "in_progress",
  },
];

export function getExerciseById(id: string): Exercise | undefined {
  return csharpExercises.find(e => e.id === id);
}

export function getExercisesByCategory(category: string): Exercise[] {
  return csharpExercises.filter(e => e.category === category);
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

// split python exercises into different files



import type { Exercise, TestCase } from "@shared/schema";

export const exercises: Exercise[] = [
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

  // OPERATORS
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
  {
    id: "op-2",
    title: "Karşılaştırma Operatörleri",
    category: "operators",
    difficulty: "Kolay",
    description: "Sayıları karşılaştırma operatörlerini öğrenin.",
    instructions: [
      "İki int değişken: a = 5, b = 8",
      "Karşılaştırma işlemlerini yapın (==, !=, <, >, <=, >=).",
      "Sonuçları bool olarak yazdırın.",
    ],
    hints: [
      "== eşit, != eşit değil, < küçük, > büyük, <= küçük eşit, >= büyük eşit",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 8;
        // Buraya karşılaştırmaları yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 8;
        Console.WriteLine(a == b);
        Console.WriteLine(a != b);
        Console.WriteLine(a < b);
        Console.WriteLine(a > b);
        Console.WriteLine(a <= b);
        Console.WriteLine(a >= b);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Eşit kontrolü var mı?",
        description: "== operatörü kullanılmalı",
        expected: "==",
        pattern: "==\\s*",
      },
      {
        id: "t2",
        name: "Küçük kontrolü var mı?",
        description: "< operatörü kullanılmalı",
        expected: "<",
        pattern: "<\\s*b",
      },
      {
        id: "t3",
        name: "Console.WriteLine var mı?",
        description: "Sonuçlar yazdırılmalı",
        expected: "Console.WriteLine",
        pattern: "Console\\.WriteLine",
      },
    ],
    status: "in_progress",
  },
  {
    id: "op-3",
    title: "Mantıksal Operatörler",
    category: "operators",
    difficulty: "Orta",
    description: "Bool değerleri birleştiren mantıksal operatörleri öğrenin.",
    instructions: [
      "Üç bool değişken tanımlayın: a = true, b = false, c = true",
      "AND (&&), OR (||), NOT (!) operatörlerini kullanın.",
      "Sonuçları yazdırın.",
    ],
    hints: ["&& ve, || veya, ! değil"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        bool a = true;
        bool b = false;
        bool c = true;
        // Buraya mantıksal işlemleri yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        bool a = true;
        bool b = false;
        bool c = true;
        Console.WriteLine(a && b);
        Console.WriteLine(a || b);
        Console.WriteLine(!a);
        Console.WriteLine(a && c);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "AND operatörü var mı?",
        description: "&& operatörü kullanılmalı",
        expected: "&&",
        pattern: "&&",
      },
      {
        id: "t2",
        name: "OR operatörü var mı?",
        description: "|| operatörü kullanılmalı",
        expected: "||",
        pattern: "\\|\\|",
      },
      {
        id: "t3",
        name: "NOT operatörü var mı?",
        description: "! operatörü kullanılmalı",
        expected: "!",
        pattern: "!",
      },
    ],
    status: "in_progress",
  },
  {
    id: "op-4",
    title: "Atama Operatörleri",
    category: "operators",
    difficulty: "Orta",
    description: "Atama operatörlerinin kısayollarını öğrenin.",
    instructions: [
      "Bir int değişken: x = 10",
      "Atama kısayollarını kullanın: +=, -=, *=, /=, %=",
      "Her işlemden sonra sonucu yazdırın.",
    ],
    hints: ["x += 5 aynı x = x + 5 ile", "x -= 2 aynı x = x - 2 ile"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x = 10;
        // Buraya atama operatörlerini yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int x = 10;
        x += 5;
        Console.WriteLine(x);
        x -= 2;
        Console.WriteLine(x);
        x *= 2;
        Console.WriteLine(x);
        x /= 4;
        Console.WriteLine(x);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "+= var mı?",
        description: "+= operatörü kullanılmalı",
        expected: "+=",
        pattern: "\\+=",
      },
      {
        id: "t2",
        name: "-= var mı?",
        description: "-= operatörü kullanılmalı",
        expected: "-=",
        pattern: "-=",
      },
      {
        id: "t3",
        name: "*= var mı?",
        description: "*= operatörü kullanılmalı",
        expected: "*=",
        pattern: "\\*=",
      },
    ],
    status: "in_progress",
  },
  {
    id: "op-5",
    title: "Increment ve Decrement",
    category: "operators",
    difficulty: "Orta",
    description: "++, -- operatörlerini öğrenin.",
    instructions: [
      "int x = 5 tanımlayın",
      "x++ ve x-- kullanarak değerleri gösterin.",
      "Pre ve post increment farkını öğrenin.",
    ],
    hints: [
      "x++ veya ++x sayıyı 1 arttırır.",
      "x-- veya --x sayıyı 1 azaltır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x = 5;
        // Buraya increment/decrement yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int x = 5;
        Console.WriteLine(x++);
        Console.WriteLine(x);
        Console.WriteLine(++x);
        Console.WriteLine(x--);
        Console.WriteLine(x);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "x++ var mı?",
        description: "x++ kullanılmalı",
        expected: "x++",
        pattern: "x\\+\\+",
      },
      {
        id: "t2",
        name: "++x var mı?",
        description: "++x kullanılmalı",
        expected: "++x",
        pattern: "\\+\\+x",
      },
      {
        id: "t3",
        name: "x-- var mı?",
        description: "x-- kullanılmalı",
        expected: "x--",
        pattern: "x--",
      },
    ],
    status: "in_progress",
  },

  // CONDITIONALS
  {
    id: "cond-1",
    title: "İlk If Yapısı",
    category: "conditionals",
    difficulty: "Kolay",
    description: "if koşul yapısını öğrenin.",
    instructions: [
      "Bir int değişken tanımlayın: int yas = 18;",
      'Eğer yas >= 18 ise "Yetişkin" yazdırın.',
    ],
    hints: ["if (koşul) { // kod } şeklinde yazılır."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int yas = 18;
        // Buraya if yapısını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int yas = 18;
        if (yas >= 18)
        {
            Console.WriteLine("Yetişkin");
        }
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "If yapısı var mı?",
        description: "if anahtar kelimesi kullanılmalı",
        expected: "if",
        pattern: "if\\s*\\(",
      },
      {
        id: "t2",
        name: "Koşul doğru mu?",
        description: "yas >= 18 kontrolü yapılmalı",
        expected: "yas >= 18",
        pattern: "yas\\s*>=\\s*18",
      },
      {
        id: "t3",
        name: "Çıktı doğru mu?",
        description: '"Yetişkin" yazdırılmalı',
        expected: '"Yetişkin"',
        pattern: 'Console\\.WriteLine\\s*\\(\\s*"Yetişkin"\\s*\\)',
      },
    ],
    status: "in_progress",
  },
  {
    id: "cond-2",
    title: "If-Else Yapısı",
    category: "conditionals",
    difficulty: "Kolay",
    description: "if-else koşul yapısını öğrenin.",
    instructions: [
      "Bir int değişken tanımlayın: int sayi = 7;",
      'Eğer sayı çift ise "Çift" yazdırın.',
      'Değilse "Tek" yazdırın.',
    ],
    hints: [
      "Mod operatörü (%) ile çift/tek kontrolü yapabilirsiniz.",
      "sayi % 2 == 0 ise sayı çifttir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayi = 7;
        // Buraya if-else yapısını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int sayi = 7;
        if (sayi % 2 == 0)
        {
            Console.WriteLine("Çift");
        }
        else
        {
            Console.WriteLine("Tek");
        }
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Mod kontrolü var mı?",
        description: "% 2 ile çift/tek kontrolü yapılmalı",
        expected: "% 2",
        pattern: "%\\s*2",
      },
      {
        id: "t2",
        name: "Else yapısı var mı?",
        description: "else bloğu kullanılmalı",
        expected: "else",
        pattern: "\\}\\s*else\\s*\\{",
      },
      {
        id: "t3",
        name: "Çıktılar doğru mu?",
        description: '"Çift" ve "Tek" yazdırılmalı',
        expected: '"Çift" ve "Tek"',
        pattern: '"Tek"',
      },
    ],
    status: "in_progress",
  },
  {
    id: "cond-3",
    title: "Else If Zinciri",
    category: "conditionals",
    difficulty: "Orta",
    description: "Birden fazla koşul kontrolü yapmayı öğrenin.",
    instructions: [
      "Bir int değişken tanımlayın: int puan = 75;",
      'puan >= 90 ise "AA", >= 80 ise "BA", >= 70 ise "BB", aksi halde "CC" yazdırın.',
    ],
    hints: ["else if ile birden fazla koşul kontrol edebilirsiniz."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int puan = 75;
        // Buraya else if zincirini yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int puan = 75;
        if (puan >= 90)
        {
            Console.WriteLine("AA");
        }
        else if (puan >= 80)
        {
            Console.WriteLine("BA");
        }
        else if (puan >= 70)
        {
            Console.WriteLine("BB");
        }
        else
        {
            Console.WriteLine("CC");
        }
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Else if kullanıldı mı?",
        description: "else if yapısı kullanılmalı",
        expected: "else if",
        pattern: "else\\s+if",
      },
      {
        id: "t2",
        name: "Koşullar doğru mu?",
        description: ">= 90, >= 80, >= 70 kontrolleri yapılmalı",
        expected: "puan >= 70",
        pattern: "puan\\s*>=\\s*70",
      },
      {
        id: "t3",
        name: "BB çıktısı var mı?",
        description: '"BB" yazdırılmalı',
        expected: '"BB"',
        pattern: '"BB"',
      },
    ],
    status: "in_progress",
  },
  {
    id: "cond-4",
    title: "Switch-Case",
    category: "conditionals",
    difficulty: "Orta",
    description: "Switch-case yapısını öğrenin.",
    instructions: [
      "Bir int değişken tanımlayın: int gun = 3;",
      'Switch kullanarak: 1 = "Pazartesi", 2 = "Salı", 3 = "Çarşamba" yazdırın.',
      'Default olarak "Bilinmiyor" yazdırın.',
    ],
    hints: ["switch (değişken) { case değer: kod; break; }"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int gun = 3;
        // Buraya switch-case yapısını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int gun = 3;
        switch (gun)
        {
            case 1:
                Console.WriteLine("Pazartesi");
                break;
            case 2:
                Console.WriteLine("Salı");
                break;
            case 3:
                Console.WriteLine("Çarşamba");
                break;
            default:
                Console.WriteLine("Bilinmiyor");
                break;
        }
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Switch kullanıldı mı?",
        description: "switch yapısı kullanılmalı",
        expected: "switch",
        pattern: "switch\\s*\\(\\s*gun\\s*\\)",
      },
      {
        id: "t2",
        name: "Case 3 var mı?",
        description: "case 3 tanımlanmalı",
        expected: "case 3",
        pattern: "case\\s+3\\s*:",
      },
      {
        id: "t3",
        name: "Çarşamba çıktısı var mı?",
        description: '"Çarşamba" yazdırılmalı',
        expected: '"Çarşamba"',
        pattern: '"Çarşamba"',
      },
    ],
    status: "in_progress",
  },
  {
    id: "cond-5",
    title: "Ternary Operatör",
    category: "conditionals",
    difficulty: "Zor",
    description: "Kısa koşul ifadesi olan ternary operatörü öğrenin.",
    instructions: [
      "Bir int değişken tanımlayın: int puan = 65;",
      'Ternary operatör ile puan >= 50 ise "Geçti", değilse "Kaldı" yazdırın.',
    ],
    hints: ["Ternary: koşul ? doğruysa : yanlışsa"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int puan = 65;
        // Buraya ternary operatör ile yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int puan = 65;
        string sonuc = puan >= 50 ? "Geçti" : "Kaldı";
        Console.WriteLine(sonuc);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Ternary kullanıldı mı?",
        description: "? : operatörü kullanılmalı",
        expected: "? :",
        pattern: "\\?.*:",
      },
      {
        id: "t2",
        name: "Koşul doğru mu?",
        description: "puan >= 50 kontrolü yapılmalı",
        expected: "puan >= 50",
        pattern: "puan\\s*>=\\s*50",
      },
      {
        id: "t3",
        name: '"Geçti" ve "Kaldı" var mı?',
        description: "Her iki sonuç da tanımlanmalı",
        expected: '"Geçti" ve "Kaldı"',
        pattern: '"Geçti".*"Kaldı"',
      },
    ],
    status: "in_progress",
  },

  // LOOPS
  {
    id: "loop-1",
    title: "For Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "For döngüsü ile tekrarlı işlemler yapmayı öğrenin.",
    instructions: ["For döngüsü kullanarak 1'den 5'e kadar sayıları yazdırın."],
    hints: ["for (int i = 1; i <= 5; i++) { // kod }"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya for döngüsünü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        for (int i = 1; i <= 5; i++)
        {
            Console.WriteLine(i);
        }
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "For döngüsü var mı?",
        description: "for anahtar kelimesi kullanılmalı",
        expected: "for",
        pattern: "for\\s*\\(",
      },
      {
        id: "t2",
        name: "1'den başlıyor mu?",
        description: "Sayaç 1'den başlamalı",
        expected: "i = 1",
        pattern: "i\\s*=\\s*1",
      },
      {
        id: "t3",
        name: "5'e kadar gidiyor mu?",
        description: "Koşul <= 5 olmalı",
        expected: "<= 5",
        pattern: "<=\\s*5",
      },
    ],
    status: "in_progress",
  },
  {
    id: "loop-2",
    title: "While Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "While döngüsü ile koşullu tekrar yapmayı öğrenin.",
    instructions: [
      "While döngüsü kullanarak 5'ten 1'e kadar geri sayım yapın.",
    ],
    hints: [
      "while (koşul) { // kod }",
      "Sayaç değişkenini her döngüde azaltmayı unutmayın.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayac = 5;
        // Buraya while döngüsünü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int sayac = 5;
        while (sayac >= 1)
        {
            Console.WriteLine(sayac);
            sayac--;
        }
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "While döngüsü var mı?",
        description: "while anahtar kelimesi kullanılmalı",
        expected: "while",
        pattern: "while\\s*\\(",
      },
      {
        id: "t2",
        name: "Koşul doğru mu?",
        description: "sayac >= 1 kontrolü yapılmalı",
        expected: "sayac >= 1",
        pattern: "sayac\\s*>=\\s*1",
      },
      {
        id: "t3",
        name: "Azaltma var mı?",
        description: "sayac-- veya sayac = sayac - 1 olmalı",
        expected: "sayac--",
        pattern: "(sayac--|sayac\\s*=\\s*sayac\\s*-\\s*1)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "loop-3",
    title: "Do-While Döngüsü",
    category: "loops",
    difficulty: "Orta",
    description: "En az bir kez çalışan do-while döngüsünü öğrenin.",
    instructions: [
      'Do-while döngüsü kullanarak "Merhaba" yazısını 3 kez yazdırın.',
    ],
    hints: ["do { // kod } while (koşul);", "Do-while en az bir kez çalışır."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayac = 0;
        // Buraya do-while döngüsünü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int sayac = 0;
        do
        {
            Console.WriteLine("Merhaba");
            sayac++;
        } while (sayac < 3);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Do-while var mı?",
        description: "do ve while kullanılmalı",
        expected: "do { } while",
        pattern: "do\\s*\\{",
      },
      {
        id: "t2",
        name: "Koşul doğru mu?",
        description: "sayac < 3 kontrolü yapılmalı",
        expected: "sayac < 3",
        pattern: "while\\s*\\(\\s*sayac\\s*<\\s*3\\s*\\)",
      },
      {
        id: "t3",
        name: '"Merhaba" yazdırılıyor mu?',
        description: '"Merhaba" yazdırılmalı',
        expected: '"Merhaba"',
        pattern: 'Console\\.WriteLine\\s*\\(\\s*"Merhaba"\\s*\\)',
      },
    ],
    status: "in_progress",
  },
  {
    id: "loop-4",
    title: "Foreach Döngüsü",
    category: "loops",
    difficulty: "Orta",
    description: "Koleksiyonlar üzerinde foreach ile gezinmeyi öğrenin.",
    instructions: [
      'Bir string dizisi oluşturun: string[] meyveler = {"Elma", "Armut", "Muz"};',
      "Foreach ile tüm meyveleri yazdırın.",
    ],
    hints: ["foreach (var eleman in koleksiyon) { // kod }"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] meyveler = {"Elma", "Armut", "Muz"};
        // Buraya foreach döngüsünü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        string[] meyveler = {"Elma", "Armut", "Muz"};
        foreach (string meyve in meyveler)
        {
            Console.WriteLine(meyve);
        }
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Foreach var mı?",
        description: "foreach anahtar kelimesi kullanılmalı",
        expected: "foreach",
        pattern: "foreach\\s*\\(",
      },
      {
        id: "t2",
        name: "Meyveler üzerinde mi?",
        description: "in meyveler kullanılmalı",
        expected: "in meyveler",
        pattern: "in\\s+meyveler",
      },
      {
        id: "t3",
        name: "Yazdırma var mı?",
        description: "Console.WriteLine kullanılmalı",
        expected: "Console.WriteLine",
        pattern: "Console\\.WriteLine\\s*\\(\\s*meyve\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "loop-5",
    title: "İç İçe Döngüler",
    category: "loops",
    difficulty: "Zor",
    description: "İç içe döngülerle çalışmayı öğrenin.",
    instructions: [
      "İç içe for döngüsü kullanarak 3x3 çarpım tablosu oluşturun.",
      "Her satırda i * j değerlerini yazdırın.",
    ],
    hints: [
      "Dış döngü satırları, iç döngü sütunları temsil eder.",
      "Console.Write ile aynı satıra yazabilirsiniz.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya iç içe for döngülerini yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        for (int i = 1; i <= 3; i++)
        {
            for (int j = 1; j <= 3; j++)
            {
                Console.Write(i * j + " ");
            }
            Console.WriteLine();
        }
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Dış for döngüsü var mı?",
        description: "Dış for döngüsü kullanılmalı",
        expected: "for (int i",
        pattern: "for\\s*\\(\\s*int\\s+i",
      },
      {
        id: "t2",
        name: "İç for döngüsü var mı?",
        description: "İç for döngüsü kullanılmalı",
        expected: "for (int j",
        pattern: "for\\s*\\(\\s*int\\s+j",
      },
      {
        id: "t3",
        name: "Çarpım var mı?",
        description: "i * j işlemi yapılmalı",
        expected: "i * j",
        pattern: "i\\s*\\*\\s*j",
      },
    ],
    status: "in_progress",
  },
  {
    id: "loop-6",
    title: "Break ve Continue",
    category: "loops",
    difficulty: "Zor",
    description: "Döngü kontrolü için break ve continue kullanmayı öğrenin.",
    instructions: [
      "1'den 10'a kadar sayıları yazdırın.",
      "5'e gelince döngüden çıkın (break).",
    ],
    hints: [
      "break; döngüyü tamamen sonlandırır.",
      "continue; sonraki iterasyona geçer.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya break kullanan döngüyü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        for (int i = 1; i <= 10; i++)
        {
            if (i == 5)
            {
                break;
            }
            Console.WriteLine(i);
        }
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "For döngüsü var mı?",
        description: "for döngüsü kullanılmalı",
        expected: "for",
        pattern: "for\\s*\\(",
      },
      {
        id: "t2",
        name: "Break kullanıldı mı?",
        description: "break anahtar kelimesi kullanılmalı",
        expected: "break",
        pattern: "break\\s*;",
      },
      {
        id: "t3",
        name: "5 kontrolü var mı?",
        description: "i == 5 kontrolü yapılmalı",
        expected: "i == 5",
        pattern: "i\\s*==\\s*5",
      },
    ],
    status: "in_progress",
  },

  // FUNCTIONS
  {
    id: "func-1",
    title: "İlk Fonksiyon",
    category: "functions",
    difficulty: "Kolay",
    description: "Basit bir fonksiyon yazıp çağırmayı öğrenin.",
    instructions: [
      "Merhaba isminde bir fonksiyon oluşturun.",
      'Bu fonksiyon "Merhaba Dünya!" yazdırsın.',
      "Main metod içinde bu fonksiyonu çağırın.",
    ],
    hints: ["static void FonksiyonAdi() { } şeklinde yazılır."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya fonksiyon çağrısını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Merhaba()
    {
        Console.WriteLine("Merhaba Dünya!");
    }
    
    static void Main()
    {
        Merhaba();
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Fonksiyon tanımlı mı?",
        description: "Merhaba metodu tanımlanmalı",
        expected: "static void Merhaba",
        pattern: "static\\s+void\\s+Merhaba\\s*\\(",
      },
      {
        id: "t2",
        name: "Console.WriteLine var mı?",
        description: "Merhaba Dünya! yazdırılmalı",
        expected: '"Merhaba Dünya!"',
        pattern: '"Merhaba Dünya!"',
      },
      {
        id: "t3",
        name: "Fonksiyon çağrılıyor mu?",
        description: "Merhaba() çağrısı yapılmalı",
        expected: "Merhaba()",
        pattern: "Merhaba\\s*\\(\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "func-2",
    title: "Parametreli Fonksiyon",
    category: "functions",
    difficulty: "Kolay",
    description: "Parametreli fonksiyon yazmayı öğrenin.",
    instructions: [
      "Selamla isminde fonksiyon oluşturun.",
      "Bu fonksiyon bir string parametresi alıp yazdırsın.",
      'Main içinde bu fonksiyonu "Ali" adı ile çağırın.',
    ],
    hints: ["static void FonksiyonAdi(string parametre) { }"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya fonksiyon çağrısını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Selamla(string ad)
    {
        Console.WriteLine("Merhaba " + ad);
    }
    
    static void Main()
    {
        Selamla("Ali");
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Fonksiyon tanımlı mı?",
        description: "Selamla metodu tanımlanmalı",
        expected: "static void Selamla",
        pattern: "static\\s+void\\s+Selamla\\s*\\(",
      },
      {
        id: "t2",
        name: "String parametresi var mı?",
        description: "string ad parametresi olmalı",
        expected: "string ad",
        pattern: "string\\s+ad",
      },
      {
        id: "t3",
        name: 'Fonksiyon "Ali" ile çağrılıyor mu?',
        description: 'Selamla("Ali") yapılmalı',
        expected: 'Selamla("Ali")',
        pattern: 'Selamla\\s*\\(\\s*"Ali"\\s*\\)',
      },
    ],
    status: "in_progress",
  },
  {
    id: "func-3",
    title: "Return ile Değer Döndürme",
    category: "functions",
    difficulty: "Orta",
    description: "Fonksiyondan değer döndürmeyi öğrenin.",
    instructions: [
      "Topla isminde int parametre alan fonksiyon oluşturun.",
      "a + b toplamını return edin.",
      "Main içinde sonucu yazdırın.",
    ],
    hints: ["static int Topla(int a, int b) { return a + b; }"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya fonksiyon çağrısı ve sonuç yazdırma yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static int Topla(int a, int b)
    {
        return a + b;
    }
    
    static void Main()
    {
        int sonuc = Topla(5, 3);
        Console.WriteLine(sonuc);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "İnt fonksiyon tanımlı mı?",
        description: "static int Topla tanımlanmalı",
        expected: "static int Topla",
        pattern: "static\\s+int\\s+Topla\\s*\\(",
      },
      {
        id: "t2",
        name: "Return var mı?",
        description: "return a + b olmalı",
        expected: "return a + b",
        pattern: "return\\s+a\\s*\\+\\s*b",
      },
      {
        id: "t3",
        name: "Sonuç yazdırılıyor mu?",
        description: "Console.WriteLine(sonuc) olmalı",
        expected: "Console.WriteLine(sonuc)",
        pattern: "Console\\.WriteLine\\s*\\(\\s*sonuc\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "func-4",
    title: "Çoklu Parametreler",
    category: "functions",
    difficulty: "Orta",
    description: "Birden fazla parametreli fonksiyon yapmayı öğrenin.",
    instructions: [
      "Alanı Hesapla isminde fonksiyon (width, height).",
      "width * height çarpımını return edin.",
      "Main içinde 5x10 alan hesaplayıp yazdırın.",
    ],
    hints: ["Birden fazla parametreler virgül ile ayrılır."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya fonksiyon çağrısını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static int AlanıHesapla(int width, int height)
    {
        return width * height;
    }
    
    static void Main()
    {
        int alan = AlanıHesapla(5, 10);
        Console.WriteLine(alan);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Fonksiyon tanımlı mı?",
        description: "AlanıHesapla fonksiyonu olmalı",
        expected: "AlanıHesapla",
        pattern: "AlanıHesapla\\s*\\(\\s*int",
      },
      {
        id: "t2",
        name: "Çarpma var mı?",
        description: "width * height olmalı",
        expected: "*",
        pattern: "width\\s*\\*\\s*height",
      },
      {
        id: "t3",
        name: "Çağrı doğru mu?",
        description: "AlanıHesapla(5, 10) olmalı",
        expected: "5, 10",
        pattern: "5\\s*,\\s*10",
      },
    ],
    status: "in_progress",
  },
  {
    id: "func-5",
    title: "Overloading Başlangıcı",
    category: "functions",
    difficulty: "Zor",
    description: "Aynı isimde farklı parametreli fonksiyonları öğrenin.",
    instructions: [
      "Topla isminde iki fonksiyon oluşturun.",
      "Biri int, diğeri double parametresi alacak.",
      "Her ikisini de çağırıp sonuç yazdırın.",
    ],
    hints: ["Aynı isim, farklı parametreler = overloading"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya fonksiyon çağrılarını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static int Topla(int a, int b)
    {
        return a + b;
    }
    
    static double Topla(double a, double b)
    {
        return a + b;
    }
    
    static void Main()
    {
        Console.WriteLine(Topla(5, 3));
        Console.WriteLine(Topla(5.5, 3.2));
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Int Topla var mı?",
        description: "int versiyonu tanımlanmalı",
        expected: "static int Topla(int",
        pattern: "static\\s+int\\s+Topla\\s*\\(\\s*int",
      },
      {
        id: "t2",
        name: "Double Topla var mı?",
        description: "double versiyonu tanımlanmalı",
        expected: "static double Topla(double",
        pattern: "static\\s+double\\s+Topla\\s*\\(\\s*double",
      },
      {
        id: "t3",
        name: "Her ikisi çağrılıyor mu?",
        description: "Her iki fonksiyon çağrılmalı",
        expected: "Topla",
        pattern: "Topla\\s*\\(.*Topla\\s*\\(",
      },
    ],
    status: "in_progress",
  },

  // CLASSES
  {
    id: "class-1",
    title: "İlk Sınıf Oluşturma",
    category: "classes",
    difficulty: "Kolay",
    description: "Basit bir sınıf oluşturmayı öğrenin.",
    instructions: [
      "Kisi isminde bir sınıf oluşturun.",
      "public string Ad özelliği olsun.",
      "Main içinde Kisi nesnesi oluşturup ad atayın.",
    ],
    hints: ["class KisiAdi { public string Ad; }"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya sınıf tanımı yapın
        
    }
}`,
    solution: `using System;

class Kisi
{
    public string Ad;
}

class Program
{
    static void Main()
    {
        Kisi kisi = new Kisi();
        kisi.Ad = "Ali";
        Console.WriteLine(kisi.Ad);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Kisi sınıfı var mı?",
        description: "class Kisi tanımlanmalı",
        expected: "class Kisi",
        pattern: "class\\s+Kisi\\s*\\{",
      },
      {
        id: "t2",
        name: "Ad özelliği var mı?",
        description: "public string Ad olmalı",
        expected: "public string Ad",
        pattern: "public\\s+string\\s+Ad",
      },
      {
        id: "t3",
        name: "Nesne oluşturulmuş mu?",
        description: "new Kisi() yapılmalı",
        expected: "new Kisi()",
        pattern: "new\\s+Kisi\\s*\\(\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "class-2",
    title: "Yapıcı Metod (Constructor)",
    category: "classes",
    difficulty: "Orta",
    description: "Yapıcı metodu öğrenin.",
    instructions: [
      "Araba isminde sınıf oluşturun.",
      "Marka ve Model yapıcı parametresi alacak.",
      "Main içinde Araba nesnesi oluşturup bilgileri yazdırın.",
    ],
    hints: ["Yapıcı sınıf adı ile aynıdır: public Araba()"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya sınıf tanımı ve kullanımı yazın
        
    }
}`,
    solution: `using System;

class Araba
{
    public string Marka;
    public string Model;
    
    public Araba(string marka, string model)
    {
        Marka = marka;
        Model = model;
    }
}

class Program
{
    static void Main()
    {
        Araba araba = new Araba("Toyota", "Corolla");
        Console.WriteLine(araba.Marka);
        Console.WriteLine(araba.Model);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Araba sınıfı var mı?",
        description: "class Araba tanımlanmalı",
        expected: "class Araba",
        pattern: "class\\s+Araba",
      },
      {
        id: "t2",
        name: "Yapıcı var mı?",
        description: "public Araba() tanımlanmalı",
        expected: "public Araba",
        pattern: "public\\s+Araba\\s*\\(",
      },
      {
        id: "t3",
        name: "new ile oluşturulmuş mu?",
        description: "new Araba(...) olmalı",
        expected: "new Araba",
        pattern: "new\\s+Araba\\s*\\(",
      },
    ],
    status: "in_progress",
  },
  {
    id: "class-3",
    title: "Sınıf Metotları",
    category: "classes",
    difficulty: "Orta",
    description: "Sınıfa metot eklemeyi öğrenin.",
    instructions: [
      "Hesapla isminde sınıf oluşturun.",
      "Topla ve Çarp isminde metodlar ekleyin.",
      "Main içinde bu metodları çağırıp sonuç yazdırın.",
    ],
    hints: ["public int Topla(int a, int b) { return a + b; }"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya sınıf tanımı ve kullanımı yazın
        
    }
}`,
    solution: `using System;

class Hesapla
{
    public int Topla(int a, int b)
    {
        return a + b;
    }
    
    public int Carp(int a, int b)
    {
        return a * b;
    }
}

class Program
{
    static void Main()
    {
        Hesapla h = new Hesapla();
        Console.WriteLine(h.Topla(5, 3));
        Console.WriteLine(h.Carp(5, 3));
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Hesapla sınıfı var mı?",
        description: "class Hesapla tanımlanmalı",
        expected: "class Hesapla",
        pattern: "class\\s+Hesapla",
      },
      {
        id: "t2",
        name: "Topla metodu var mı?",
        description: "public int Topla olmalı",
        expected: "Topla",
        pattern: "public\\s+int\\s+Topla\\s*\\(",
      },
      {
        id: "t3",
        name: "Çarp metodu var mı?",
        description: "public int Carp olmalı",
        expected: "Carp",
        pattern: "public\\s+int\\s+Carp\\s*\\(",
      },
    ],
    status: "in_progress",
  },
  {
    id: "class-4",
    title: "Properties - Özellikler",
    category: "classes",
    difficulty: "Orta",
    description: "C# Property'lerini öğrenin.",
    instructions: [
      "Ogrenci isminde sınıf oluşturun.",
      "Ad ve Yas property'leri (get/set) ekleyin.",
      "Main içinde nesnesi oluşturup bilgileri ayarlayıp yazdırın.",
    ],
    hints: ["public string Ad { get; set; }"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya sınıf tanımı yapın
        
    }
}`,
    solution: `using System;

class Ogrenci
{
    public string Ad { get; set; }
    public int Yas { get; set; }
}

class Program
{
    static void Main()
    {
        Ogrenci ogrenci = new Ogrenci();
        ogrenci.Ad = "Ahmet";
        ogrenci.Yas = 20;
        Console.WriteLine(ogrenci.Ad);
        Console.WriteLine(ogrenci.Yas);
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Ogrenci sınıfı var mı?",
        description: "class Ogrenci tanımlanmalı",
        expected: "class Ogrenci",
        pattern: "class\\s+Ogrenci",
      },
      {
        id: "t2",
        name: "Ad property var mı?",
        description: "public string Ad { get; set; } olmalı",
        expected: "Ad { get; set; }",
        pattern: "public\\s+string\\s+Ad\\s*\\{\\s*get\\s*;\\s*set\\s*;\\s*\\}",
      },
      {
        id: "t3",
        name: "Yas property var mı?",
        description: "public int Yas { get; set; } olmalı",
        expected: "Yas { get; set; }",
        pattern: "public\\s+int\\s+Yas\\s*\\{\\s*get\\s*;\\s*set\\s*;\\s*\\}",
      },
    ],
    status: "in_progress",
  },
  {
    id: "class-5",
    title: "Sınıf Mirası (Inheritance)",
    category: "classes",
    difficulty: "Zor",
    description: "Sınıf mirasını öğrenin.",
    instructions: [
      "Hayvan isminde taban sınıf oluşturun.",
      "Ses isminde metot ekleyin.",
      "Kopek isminde sınıf oluşturup Hayvan'dan miras alın.",
      "Main içinde Kopek nesnesi oluşturup Ses metodunu çağırın.",
    ],
    hints: [
      "class Kopek : Hayvan { }",
      "override ile metodu değiştirebilirsiniz.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya sınıf tanımları yapın
        
    }
}`,
    solution: `using System;

class Hayvan
{
    public virtual void Ses()
    {
        Console.WriteLine("Hayvan sesi");
    }
}

class Kopek : Hayvan
{
    public override void Ses()
    {
        Console.WriteLine("Hav hav!");
    }
}

class Program
{
    static void Main()
    {
        Kopek kopek = new Kopek();
        kopek.Ses();
    }
}`,
    testCases: [
      {
        id: "t1",
        name: "Hayvan sınıfı var mı?",
        description: "class Hayvan tanımlanmalı",
        expected: "class Hayvan",
        pattern: "class\\s+Hayvan",
      },
      {
        id: "t2",
        name: "Kopek miras alıyor mu?",
        description: "class Kopek : Hayvan olmalı",
        expected: ": Hayvan",
        pattern: "class\\s+Kopek\\s*:\\s*Hayvan",
      },
      {
        id: "t3",
        name: "Override var mı?",
        description: "override anahtar kelimesi olmalı",
        expected: "override",
        pattern: "override",
      },
    ],
    status: "in_progress",
  },

  // PYTHON - Değişkenler
  {
    id: "py-var-1",
    title: "İlk Değişken",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Python dilinde değişken tanımlamayı öğrenin.",
    instructions: [
      "Bir değişken tanımlayın ve adını `sayi` koyun.",
      "Bu değişkene `42` değerini atayın.",
      "Değişkeni yazdırın.",
    ],
    hints: [
      "Python'da değişken tanımı: degiskenAdi = deger",
      "print() fonksiyonu ile yazdırabilirsiniz.",
    ],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `sayi = 42
print(sayi)
`,
    testCases: [
      {
        id: "t1",
        name: "Değişken tanımlı mı?",
        description: "sayi değişkeni tanımlanmalı",
        expected: "sayi = 42",
        pattern: "sayi\\s*=\\s*42",
      },
      {
        id: "t2",
        name: "Yazdırıldı mı?",
        description: "print fonksiyonu kullanılmalı",
        expected: "print(sayi)",
        pattern: "print\\s*\\(\\s*sayi\\s*\\)",
      },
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
      'String bir değişken tanımlayın: `mesaj = "Merhaba Python!"`',
      "Değişkeni yazdırın.",
    ],
    hints: ["String'ler çift veya tek tırnak ile tanımlanır."],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `mesaj = "Merhaba Python!"
print(mesaj)
`,
    testCases: [
      {
        id: "t1",
        name: "String tanımlı mı?",
        description: "mesaj değişkeni tanımlanmalı",
        expected: "mesaj =",
        pattern: "mesaj\\s*=",
      },
      {
        id: "t2",
        name: "Yazdırıldı mı?",
        description: "print kullanılmalı",
        expected: "print",
        pattern: "print",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-var-3",
    title: "Çoklu Değişken",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Aynı satırda birden fazla değişken tanımlayın.",
    instructions: [
      "a, b, c = 1, 2, 3 ile birden fazla değişken tanımlayın.",
      "Hepsini yazdırın.",
    ],
    hints: ["Python'da aynı satırda birden fazla atama yapılabilir."],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `a, b, c = 1, 2, 3
print(a)
print(b)
print(c)
`,
    testCases: [
      {
        id: "t1",
        name: "Çoklu atama var mı?",
        description: "a, b, c = atması olmalı",
        expected: "a, b, c",
        pattern: "[a-z],\\s*[a-z],\\s*[a-z]",
      },
      {
        id: "t2",
        name: "Yazdırılıyor mu?",
        description: "print kullanılmalı",
        expected: "print",
        pattern: "print",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-var-4",
    title: "Değişken Türü",
    category: "py_variables",
    difficulty: "Orta",
    description: "Değişkenlerin türünü öğrenin.",
    instructions: [
      'x = 10, y = "metin", z = 3.14 tanımlayın.',
      "Her birinin türünü type() ile bulun ve yazdırın.",
    ],
    hints: [
      "type() fonksiyonu değişkenin türünü gösterir.",
      "type(x) kullanabilirsiniz.",
    ],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `x = 10
y = "metin"
z = 3.14
print(type(x))
print(type(y))
print(type(z))
`,
    testCases: [
      {
        id: "t1",
        name: "type() kullanıldı mı?",
        description: "type() fonksiyonu kullanılmalı",
        expected: "type",
        pattern: "type",
      },
      {
        id: "t2",
        name: "Yazdırılıyor mu?",
        description: "print ile yazdırılmalı",
        expected: "print",
        pattern: "print",
      },
    ],
    status: "in_progress",
  },

  // PYTHON - Operatörler
  {
    id: "py-op-1",
    title: "Aritmetik Operatörler",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Temel matematik işlemleri yapın.",
    instructions: [
      "a = 10, b = 3 tanımlayın.",
      "+, -, *, /, % işlemlerini yapıp yazdırın.",
    ],
    hints: ["+ toplama, - çıkarma, * çarpma, / bölme, % mod"],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `a = 10
b = 3
print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a % b)
`,
    testCases: [
      {
        id: "t1",
        name: "Toplama var mı?",
        description: "+",
        expected: "+",
        pattern: "\\+",
      },
      {
        id: "t2",
        name: "Mod var mı?",
        description: "%",
        expected: "%",
        pattern: "%",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-op-2",
    title: "Karşılaştırma Operatörleri",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Değerleri karşılaştırın.",
    instructions: [
      "a = 5, b = 8 tanımlayın.",
      "==, !=, <, >, <=, >= karşılaştırmasını yapıp yazdırın.",
    ],
    hints: ["== eşit, != eşit değil, < küçük"],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `a = 5
b = 8
print(a == b)
print(a != b)
print(a < b)
print(a > b)
print(a <= b)
print(a >= b)
`,
    testCases: [
      {
        id: "t1",
        name: "Eşit var mı?",
        description: "==",
        expected: "==",
        pattern: "==",
      },
      {
        id: "t2",
        name: "Küçük var mı?",
        description: "<",
        expected: "<",
        pattern: "<",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-op-3",
    title: "Mantıksal Operatörler",
    category: "py_operators",
    difficulty: "Orta",
    description: "and, or, not operatörlerini kullanın.",
    instructions: [
      "a = True, b = False tanımlayın.",
      "and, or, not işlemlerini yapıp yazdırın.",
    ],
    hints: ["and, or, not Python'da mantıksal operatörlerdir."],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `a = True
b = False
print(a and b)
print(a or b)
print(not a)
`,
    testCases: [
      {
        id: "t1",
        name: "and var mı?",
        description: "and",
        expected: "and",
        pattern: "and",
      },
      {
        id: "t2",
        name: "or var mı?",
        description: "or",
        expected: "or",
        pattern: "or",
      },
      {
        id: "t3",
        name: "not var mı?",
        description: "not",
        expected: "not",
        pattern: "not",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-op-4",
    title: "Atama Operatörleri",
    category: "py_operators",
    difficulty: "Orta",
    description: "+=, -=, *=, /= gibi kısayolları kullanın.",
    instructions: [
      "x = 10 tanımlayın.",
      "+=, -=, *=, /= kullanıp sonuçları yazdırın.",
    ],
    hints: ["x += 5 aynı x = x + 5 ile"],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `x = 10
x += 5
print(x)
x -= 3
print(x)
x *= 2
print(x)
x /= 4
print(x)
`,
    testCases: [
      {
        id: "t1",
        name: "+= var mı?",
        description: "+=",
        expected: "+=",
        pattern: "\\+=",
      },
      {
        id: "t2",
        name: "-= var mı?",
        description: "-=",
        expected: "-=",
        pattern: "-=",
      },
    ],
    status: "in_progress",
  },

  // PYTHON - Koşullar
  {
    id: "py-cond-1",
    title: "If Yapısı",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "if koşulunu kullanın.",
    instructions: [
      "yas = 18 tanımlayın.",
      'Eğer yas >= 18 ise "Yetişkin" yazdırın.',
    ],
    hints: ["if koşul:", "    # kod"],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `yas = 18
if yas >= 18:
    print("Yetişkin")
`,
    testCases: [
      {
        id: "t1",
        name: "if var mı?",
        description: "if",
        expected: "if",
        pattern: "if",
      },
      {
        id: "t2",
        name: "Koşul doğru mu?",
        description: ">=",
        expected: ">=",
        pattern: ">=",
      },
      {
        id: "t3",
        name: "Yazdırıldı mı?",
        description: "print",
        expected: "Yetişkin",
        pattern: "Yetişkin",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-cond-2",
    title: "If-Else Yapısı",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "if-else koşulunu kullanın.",
    instructions: [
      "sayi = 7 tanımlayın.",
      'Çift ise "Çift", değilse "Tek" yazdırın.',
    ],
    hints: ["sayi % 2 == 0 ile çift kontrolü yapabilirsiniz."],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `sayi = 7
if sayi % 2 == 0:
    print("Çift")
else:
    print("Tek")
`,
    testCases: [
      {
        id: "t1",
        name: "if var mı?",
        description: "if",
        expected: "if",
        pattern: "if",
      },
      {
        id: "t2",
        name: "else var mı?",
        description: "else",
        expected: "else",
        pattern: "else",
      },
      {
        id: "t3",
        name: "Mod var mı?",
        description: "%",
        expected: "%",
        pattern: "%",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-cond-3",
    title: "elif Zinciri",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "elif ile birden fazla koşul kontrolü yapın.",
    instructions: [
      "puan = 75 tanımlayın.",
      ">= 90: AA, >= 80: BA, >= 70: BB, diğer: CC yazdırın.",
    ],
    hints: ["elif anahtar kelimesini kullanın."],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `puan = 75
if puan >= 90:
    print("AA")
elif puan >= 80:
    print("BA")
elif puan >= 70:
    print("BB")
else:
    print("CC")
`,
    testCases: [
      {
        id: "t1",
        name: "elif var mı?",
        description: "elif",
        expected: "elif",
        pattern: "elif",
      },
      {
        id: "t2",
        name: "Koşullar doğru mu?",
        description: ">=",
        expected: ">=",
        pattern: ">=",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-cond-4",
    title: "Ternary (Üçlü) Operatör",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "Kısa koşul ifadesini kullanın.",
    instructions: [
      "puan = 65 tanımlayın.",
      'puan >= 50 ise "Geçti" değilse "Kaldı" atayıp yazdırın.',
    ],
    hints: ['Python\'da: sonuc = "Geçti" if koşul else "Kaldı"'],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `puan = 65
sonuc = "Geçti" if puan >= 50 else "Kaldı"
print(sonuc)
`,
    testCases: [
      {
        id: "t1",
        name: "if-else var mı?",
        description: "if",
        expected: "if",
        pattern: "if",
      },
      {
        id: "t2",
        name: '"Geçti" var mı?',
        description: "Geçti",
        expected: "Geçti",
        pattern: "Geçti",
      },
    ],
    status: "in_progress",
  },

  // PYTHON - Döngüler
  {
    id: "py-loop-1",
    title: "For Döngüsü",
    category: "py_loops",
    difficulty: "Kolay",
    description: "for döngüsü ile tekrar yapın.",
    instructions: ["for i in range(1, 6) ile 1'den 5'e kadar yazdırın."],
    hints: ["for i in range(1, 6):", "    print(i)"],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `for i in range(1, 6):
    print(i)
`,
    testCases: [
      {
        id: "t1",
        name: "for var mı?",
        description: "for",
        expected: "for",
        pattern: "for",
      },
      {
        id: "t2",
        name: "range var mı?",
        description: "range",
        expected: "range",
        pattern: "range",
      },
      {
        id: "t3",
        name: "print var mı?",
        description: "print",
        expected: "print",
        pattern: "print",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-loop-2",
    title: "While Döngüsü",
    category: "py_loops",
    difficulty: "Kolay",
    description: "while döngüsü ile geri sayım yapın.",
    instructions: ["sayac = 5 ile başlayıp 1'e kadar geri sayım yapın."],
    hints: ["while sayac >= 1:", "    print(sayac)", "    sayac -= 1"],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `sayac = 5
while sayac >= 1:
    print(sayac)
    sayac -= 1
`,
    testCases: [
      {
        id: "t1",
        name: "while var mı?",
        description: "while",
        expected: "while",
        pattern: "while",
      },
      {
        id: "t2",
        name: "Azaltma var mı?",
        description: "-=",
        expected: "-=",
        pattern: "-=",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-loop-3",
    title: "List Üzerinde Döngü",
    category: "py_loops",
    difficulty: "Orta",
    description: "Liste üzerinde for döngüsü yapın.",
    instructions: [
      'meyveler = ["Elma", "Armut", "Muz"] tanımlayın.',
      "for ile tüm meyveleri yazdırın.",
    ],
    hints: ["for meyve in meyveler:", "    print(meyve)"],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `meyveler = ["Elma", "Armut", "Muz"]
for meyve in meyveler:
    print(meyve)
`,
    testCases: [
      {
        id: "t1",
        name: "Liste var mı?",
        description: "meyveler",
        expected: "meyveler",
        pattern: "meyveler",
      },
      {
        id: "t2",
        name: "for var mı?",
        description: "for",
        expected: "for",
        pattern: "for",
      },
      {
        id: "t3",
        name: "in var mı?",
        description: "in",
        expected: "in",
        pattern: "in",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-loop-4",
    title: "Break ve Continue",
    category: "py_loops",
    difficulty: "Orta",
    description: "break ve continue kullanın.",
    instructions: [
      "for i in range(1, 6) döngüsü içinde 3'e gelince break yapın.",
    ],
    hints: ["if i == 3:", "    break"],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `for i in range(1, 6):
    if i == 3:
        break
    print(i)
`,
    testCases: [
      {
        id: "t1",
        name: "for var mı?",
        description: "for",
        expected: "for",
        pattern: "for",
      },
      {
        id: "t2",
        name: "if var mı?",
        description: "if",
        expected: "if",
        pattern: "if",
      },
      {
        id: "t3",
        name: "break var mı?",
        description: "break",
        expected: "break",
        pattern: "break",
      },
    ],
    status: "in_progress",
  },

  // PYTHON - Fonksiyonlar
  {
    id: "py-func-1",
    title: "İlk Fonksiyon",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Basit bir fonksiyon yazın.",
    instructions: [
      "merhaba isminde fonksiyon oluşturun.",
      'Bu fonksiyon "Merhaba Dünya!" yazdırsın.',
      "Fonksiyonu çağırın.",
    ],
    hints: ["def merhaba():", '    print("Merhaba Dünya!")'],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `def merhaba():
    print("Merhaba Dünya!")

merhaba()
`,
    testCases: [
      {
        id: "t1",
        name: "def var mı?",
        description: "def",
        expected: "def",
        pattern: "def",
      },
      {
        id: "t2",
        name: "Fonksiyon adı doğru mu?",
        description: "merhaba",
        expected: "merhaba",
        pattern: "merhaba",
      },
      {
        id: "t3",
        name: "Çağrılıyor mu?",
        description: "merhaba()",
        expected: "merhaba()",
        pattern: "merhaba\\s*\\(\\s*\\)",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-func-2",
    title: "Parametreli Fonksiyon",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Parametre alan fonksiyon yazın.",
    instructions: [
      "selamla isminde fonksiyon oluşturun.",
      "Parametre olarak isim alıp yazdırsın.",
      'Fonksiyonu "Ali" ile çağırın.',
    ],
    hints: ["def selamla(ad):", '    print("Merhaba " + ad)'],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `def selamla(ad):
    print("Merhaba " + ad)

selamla("Ali")
`,
    testCases: [
      {
        id: "t1",
        name: "def var mı?",
        description: "def",
        expected: "def",
        pattern: "def",
      },
      {
        id: "t2",
        name: "Parametre var mı?",
        description: "ad",
        expected: "ad",
        pattern: "\\(ad\\)",
      },
      {
        id: "t3",
        name: '"Ali" ile çağrılıyor mu?',
        description: "Ali",
        expected: "Ali",
        pattern: '"Ali"',
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-func-3",
    title: "Return ile Değer Döndürme",
    category: "py_functions",
    difficulty: "Orta",
    description: "Fonksiyondan değer döndürün.",
    instructions: [
      "topla isminde fonksiyon oluşturun.",
      "a + b işlemini return edin.",
      "Sonucu yazdırın.",
    ],
    hints: ["def topla(a, b):", "    return a + b"],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `def topla(a, b):
    return a + b

sonuc = topla(5, 3)
print(sonuc)
`,
    testCases: [
      {
        id: "t1",
        name: "def var mı?",
        description: "def",
        expected: "def",
        pattern: "def",
      },
      {
        id: "t2",
        name: "return var mı?",
        description: "return",
        expected: "return",
        pattern: "return",
      },
      {
        id: "t3",
        name: "topla(5, 3) var mı?",
        description: "topla",
        expected: "topla(5, 3)",
        pattern: "topla\\s*\\(\\s*5",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-func-4",
    title: "Varsayılan Parametre",
    category: "py_functions",
    difficulty: "Orta",
    description: "Varsayılan parametre ile fonksiyon yazın.",
    instructions: [
      'selamla(ad, dil="Türkçe") fonksiyonu oluşturun.',
      "Selamlamayı yazdırın.",
      'Fonksiyonu "Ali" ile ve "İngilizce" parametresiyle çağırın.',
    ],
    hints: ['def selamla(ad, dil="Türkçe"):'],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `def selamla(ad, dil="Türkçe"):
    print(f"Merhaba {ad} ({dil})")

selamla("Ali")
selamla("Bob", "İngilizce")
`,
    testCases: [
      {
        id: "t1",
        name: "def var mı?",
        description: "def",
        expected: "def",
        pattern: "def",
      },
      {
        id: "t2",
        name: "Varsayılan var mı?",
        description: "=",
        expected: "=",
        pattern: "=",
      },
      {
        id: "t3",
        name: "Çağrılar var mı?",
        description: "selamla",
        expected: "selamla",
        pattern: "selamla",
      },
    ],
    status: "in_progress",
  },

  // PYTHON - Listeler
  {
    id: "py-list-1",
    title: "Liste Oluşturma",
    category: "py_lists",
    difficulty: "Kolay",
    description: "Liste oluşturup eleman ekleyin.",
    instructions: [
      "sayilar = [1, 2, 3] listesi oluşturun.",
      "Listeyi yazdırın.",
      "append() ile 4 ekleyin ve tekrar yazdırın.",
    ],
    hints: ["append() metodu liste sonuna eleman ekler."],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `sayilar = [1, 2, 3]
print(sayilar)
sayilar.append(4)
print(sayilar)
`,
    testCases: [
      {
        id: "t1",
        name: "Liste var mı?",
        description: "sayilar",
        expected: "sayilar",
        pattern: "sayilar\\s*=\\s*\\[",
      },
      {
        id: "t2",
        name: "append var mı?",
        description: "append",
        expected: "append",
        pattern: "append",
      },
      {
        id: "t3",
        name: "print var mı?",
        description: "print",
        expected: "print",
        pattern: "print",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-list-2",
    title: "Liste İndeksleme",
    category: "py_lists",
    difficulty: "Kolay",
    description: "Liste elemanlarına erişin.",
    instructions: [
      'meyveler = ["Elma", "Armut", "Muz"] tanımlayın.',
      "İlk elemanı, son elemanı yazdırın.",
      "Slice ile [0:2] yazdırın.",
    ],
    hints: [
      "İlk eleman: meyveler[0]",
      "Son eleman: meyveler[-1]",
      "Slice: meyveler[0:2]",
    ],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `meyveler = ["Elma", "Armut", "Muz"]
print(meyveler[0])
print(meyveler[-1])
print(meyveler[0:2])
`,
    testCases: [
      {
        id: "t1",
        name: "İndeks var mı?",
        description: "[0]",
        expected: "[0]",
        pattern: "\\[0\\]",
      },
      {
        id: "t2",
        name: "Negatif İndeks var mı?",
        description: "[-1]",
        expected: "[-1]",
        pattern: "\\[-1\\]",
      },
      {
        id: "t3",
        name: "Slice var mı?",
        description: "[0:2]",
        expected: "[0:2]",
        pattern: "\\[0:2\\]",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-list-3",
    title: "Liste Metotları",
    category: "py_lists",
    difficulty: "Orta",
    description: "Liste metotlarını kullanın.",
    instructions: [
      "liste = [3, 1, 4, 1, 5] oluşturun.",
      "remove(1) ile ilk 1'i silin.",
      "sort() ile sıralayıp yazdırın.",
      "len() ile uzunluğu yazdırın.",
    ],
    hints: [
      "remove() ilk bulunan elemanı siler.",
      "sort() listeyi sıralar.",
      "len() uzunluğu döndürür.",
    ],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `liste = [3, 1, 4, 1, 5]
liste.remove(1)
liste.sort()
print(liste)
print(len(liste))
`,
    testCases: [
      {
        id: "t1",
        name: "remove var mı?",
        description: "remove",
        expected: "remove",
        pattern: "remove",
      },
      {
        id: "t2",
        name: "sort var mı?",
        description: "sort",
        expected: "sort",
        pattern: "sort",
      },
      {
        id: "t3",
        name: "len var mı?",
        description: "len",
        expected: "len",
        pattern: "len",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-list-4",
    title: "List Comprehension",
    category: "py_lists",
    difficulty: "Zor",
    description: "List comprehension kullanın.",
    instructions: [
      "1'den 5'e kadar sayıların karelerini oluşturun.",
      "[x**2 for x in range(1, 6)] kullanıp yazdırın.",
    ],
    hints: [
      "List comprehension: [eleman for eleman in iterable]",
      "x**2 karesi hesaplar.",
    ],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `kareler = [x**2 for x in range(1, 6)]
print(kareler)
`,
    testCases: [
      {
        id: "t1",
        name: "Comprehension var mı?",
        description: "[...]",
        expected: "[x**2 for x in range",
        pattern: "\\[.*for.*in.*\\]",
      },
      {
        id: "t2",
        name: "** var mı?",
        description: "**",
        expected: "**",
        pattern: "\\*\\*",
      },
      {
        id: "t3",
        name: "print var mı?",
        description: "print",
        expected: "print",
        pattern: "print",
      },
    ],
    status: "in_progress",
  },

  // PYTHON - Sözlükler
  {
    id: "py-dict-1",
    title: "Sözlük Oluşturma",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "Sözlük oluşturun ve erişin.",
    instructions: [
      'person = {"ad": "Ali", "yas": 25} sözlüğü oluşturun.',
      "ad ve yaş değerlerini yazdırın.",
    ],
    hints: ['Sözlük: {"anahtar": "değer"}', 'Erişim: sozluk["anahtar"]'],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `person = {"ad": "Ali", "yas": 25}
print(person["ad"])
print(person["yas"])
`,
    testCases: [
      {
        id: "t1",
        name: "Sözlük var mı?",
        description: "{}",
        expected: "{",
        pattern: "\\{",
      },
      {
        id: "t2",
        name: "Anahtarlar var mı?",
        description: "ad, yas",
        expected: "ad",
        pattern: '"ad"',
      },
      {
        id: "t3",
        name: "Erişim var mı?",
        description: '["ad"]',
        expected: '["ad"]',
        pattern: '\\["ad"\\]',
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-dict-2",
    title: "Sözlüğe Eleman Ekleme",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "Sözlüğe eleman ekleyin.",
    instructions: [
      'person = {"ad": "Ali"} oluşturun.',
      "yas ve sehir anahtarları ekleyin.",
      "Sözlüğü yazdırın.",
    ],
    hints: ['person["yas"] = 25', 'person["sehir"] = "İstanbul"'],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `person = {"ad": "Ali"}
person["yas"] = 25
person["sehir"] = "İstanbul"
print(person)
`,
    testCases: [
      {
        id: "t1",
        name: "Sözlük var mı?",
        description: "person",
        expected: "person",
        pattern: "person\\s*=",
      },
      {
        id: "t2",
        name: "Eleman ekleme var mı?",
        description: 'person["yas"]',
        expected: 'person["yas"]',
        pattern: "person\\[",
      },
      {
        id: "t3",
        name: "print var mı?",
        description: "print",
        expected: "print",
        pattern: "print",
      },
    ],
    status: "in_progress",
  },
  {
    id: "py-dict-3",
    title: "Sözlük Metotları",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "Sözlük metotlarını kullanın.",
    instructions: [
      'person = {"ad": "Ali", "yas": 25} oluşturun.',
      "keys(), values(), items() metotlarını yazdırın.",
      '"ad" anahtarını silin (del) ve yazdırın.',
    ],
    hints: [
      "keys() tüm anahtarları döndürür.",
      "values() tüm değerleri döndürür.",
      'del sozluk["anahtar"] ile siler.',
    ],
    starterCode: `# Buraya kodunuzu yazın

`,
    solution: `person = {"ad": "Ali", "yas": 25}
print(person.keys())
print(person.values())
print(person.items())
del person["ad"]
print(person)
`,
    testCases: [
      {
        id: "t1",
        name: "keys var mı?",
        description: "keys",
        expected: "keys",
        pattern: "keys",
      },
      {
        id: "t2",
        name: "values var mı?",
        description: "values",
        expected: "values",
        pattern: "values",
      },
      {
        id: "t3",
        name: "del var mı?",
        description: "del",
        expected: "del",
        pattern: "del",
      },
    ],
    status: "in_progress",
  },
];

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find((e) => e.id === id);
}

export function getExercisesByCategory(category: string): Exercise[] {
  return exercises.filter((e) => e.category === category);
}

export function validateCode(exerciseId: string, code: string): TestCase[] {
  const exercise = getExerciseById(exerciseId);
  if (!exercise) {
    return [];
  }

  return exercise.testCases.map((testCase) => {
    const pattern = testCase.pattern || testCase.expected;
    try {
      const regex = new RegExp(pattern, "i");
      const passed = regex.test(code);
      return {
        ...testCase,
        passed,
        actual: passed
          ? "Kod doğru yapıyı içeriyor"
          : "Kod beklenen yapıyı içermiyor",
        errorMessage: passed ? undefined : `Beklenen: ${testCase.expected}`,
      };
    } catch {
      const passed = code.includes(testCase.expected);
      return {
        ...testCase,
        passed,
        actual: passed
          ? "Kod doğru yapıyı içeriyor"
          : "Kod beklenen yapıyı içermiyor",
        errorMessage: passed ? undefined : `Beklenen: ${testCase.expected}`,
      };
    }
  });
}

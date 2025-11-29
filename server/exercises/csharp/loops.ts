import type { Exercise } from "@shared/schema";

export const loopsExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "cs-loop-1",
    title: "Basit For Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "For döngüsü kullanarak 1'den 5'e kadar sayıları yazdırın.",
    instructions: [
      "for (int i = 1; i <= 5; i++) döngüsü oluşturun",
      "Her iterasyonda i değerini yazdırın"
    ],
    hints: [
      "Syntax: for (başlangıç; koşul; artış) { }",
      "i++ değişkeni 1 arttırır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-2",
    title: "Tersine For Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "For döngüsü kullanarak 5'ten 1'e kadar sayıları yazdırın.",
    instructions: [
      "for (int i = 5; i >= 1; i--) döngüsü oluşturun",
      "Her iterasyonda i değerini yazdırın"
    ],
    hints: [
      "i-- değişkeni 1 azaltır",
      ">= operatörü kullanın"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "i-- var mı?", description: "i--", expected: "--", pattern: "--" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-3",
    title: "While Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "While döngüsü kullanarak 1'den 5'e kadar sayıları yazdırın.",
    instructions: [
      "int i = 1; tanımlayın",
      "while (i <= 5) { Console.WriteLine(i); i++; }"
    ],
    hints: [
      "Syntax: while (koşul) { }",
      "Koşul false olana kadar döner"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "while var mı?", description: "while", expected: "while", pattern: "while\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-4",
    title: "Do-While Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "Do-while döngüsü ile en az bir kez çalışan döngü.",
    instructions: [
      "int i = 1; tanımlayın",
      "do { Console.WriteLine(i); i++; } while (i <= 5);"
    ],
    hints: [
      "Syntax: do { } while (koşul);",
      "Blok en az bir kez çalışır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "do var mı?", description: "do", expected: "do", pattern: "do\\s*\\{" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-5",
    title: "Foreach Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "Foreach döngüsü ile array elemanlarını dolaşın.",
    instructions: [
      "int[] sayilar = { 1, 2, 3, 4, 5 }; tanımlayın",
      "foreach (int sayi in sayilar) { Console.WriteLine(sayi); }"
    ],
    hints: [
      "Syntax: foreach (tip var in koleksiyon) { }",
      "Array üzerinde otomatik dolaşır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "foreach var mı?", description: "foreach", expected: "foreach", pattern: "foreach\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-6",
    title: "Döngü ile Toplama",
    category: "loops",
    difficulty: "Kolay",
    description: "For döngüsü kullanarak 1'den 10'a kadar sayıları toplayın.",
    instructions: [
      "int toplam = 0; tanımlayın",
      "for (int i = 1; i <= 10; i++) { toplam += i; }",
      "Toplam değerini yazdırın (55)"
    ],
    hints: [
      "+= operatörü değer ekler",
      "Döngü içinde toplam değişkenini güncelleyin"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-7",
    title: "Break İfadesi",
    category: "loops",
    difficulty: "Kolay",
    description: "Break ile döngüyü erken sonlandırın.",
    instructions: [
      "for (int i = 1; i <= 10; i++) döngüsü oluşturun",
      "i == 5 olduğunda break ile çıkın"
    ],
    hints: [
      "break döngüyü hemen sonlandırır",
      "if koşulu ile break kullanın"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "break var mı?", description: "break", expected: "break", pattern: "break" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-8",
    title: "Continue İfadesi",
    category: "loops",
    difficulty: "Kolay",
    description: "Continue ile iterasyonu atlayın.",
    instructions: [
      "for (int i = 1; i <= 5; i++) döngüsü oluşturun",
      "i == 3 olduğunda continue ile atlayın"
    ],
    hints: [
      "continue sonraki iterasyona geçer",
      "Mevcut iterasyonun geri kalanı atlanır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "continue var mı?", description: "continue", expected: "continue", pattern: "continue" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-9",
    title: "İç İçe For Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "İç içe for döngüsü kullanarak tablo oluşturun.",
    instructions: [
      "Dış döngü: for (int i = 1; i <= 3; i++)",
      "İç döngü: for (int j = 1; j <= 3; j++)",
      "Her ikisini kombinlayın"
    ],
    hints: [
      "Nested loop iç içe döngüler",
      "Dış döngü her turda iç döngüyü tamamen çalıştırır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "iki for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-10",
    title: "Çarpım Tablosu",
    category: "loops",
    difficulty: "Kolay",
    description: "İç içe döngü ile basit çarpım tablosu yapın.",
    instructions: [
      "for (int i = 1; i <= 5; i++) dış döngü",
      "for (int j = 1; j <= 5; j++) iç döngü",
      "i*j sonucunu yazdırın"
    ],
    hints: [
      "İç içe for döngüsü",
      "Çarpma işlemi * ile yapılır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "iki for var mı?", description: "nested for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "cs-loop-11",
    title: "While ile Faktöriyel",
    category: "loops",
    difficulty: "Orta",
    description: "While döngüsü ile bir sayının faktöriyelini hesaplayın.",
    instructions: [
      "int n = 5; tanımlayın",
      "int faktoryel = 1; ve int i = 1; tanımlayın",
      "while (i <= n) { faktoryel *= i; i++; }"
    ],
    hints: [
      "*= operatörü çarpma ve atama yapar",
      "5! = 1*2*3*4*5 = 120"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "while var mı?", description: "while", expected: "while", pattern: "while\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-12",
    title: "Do-While ile Doğrulama",
    category: "loops",
    difficulty: "Orta",
    description: "Do-while ile kullanıcı girdisini doğrulayın.",
    instructions: [
      "int sayi; tanımlayın",
      "do { } while (koşul) yapısı",
      "1-100 aralığında sayı alan döngü"
    ],
    hints: [
      "Doğrulama için do-while iyidir",
      "En az bir kez sorular ve kontrol eder"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "do-while var mı?", description: "do", expected: "do", pattern: "do\\s*\\{" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-13",
    title: "For Döngüsü ile Asal Sayı",
    category: "loops",
    difficulty: "Orta",
    description: "For döngüsü ile bir sayının asal olup olmadığını kontrol edin.",
    instructions: [
      "int n = 17; tanımlayın",
      "for (int i = 2; i < n; i++) ile 2'den n-1'e kadar kontrol edin",
      "n % i == 0 ise asal değil"
    ],
    hints: [
      "Asal sayı: sadece 1 ve kendisine bölünür",
      "% operatörü kalansız bölünür mü kontrol eder"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-14",
    title: "String ile Foreach",
    category: "loops",
    difficulty: "Orta",
    description: "Foreach döngüsü ile string karakterlerini dolaşın.",
    instructions: [
      "string metin = 'Merhaba'; tanımlayın",
      "foreach (char c in metin) { Console.WriteLine(c); }"
    ],
    hints: [
      "String karakterleri foreach ile dolaşılabilir",
      "Her karakter ayrı ayrı yazdırılır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "foreach var mı?", description: "foreach", expected: "foreach", pattern: "foreach\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-15",
    title: "Break ve Continue Kombinasyonu",
    category: "loops",
    difficulty: "Orta",
    description: "Break ve continue'yi bir arada kullanın.",
    instructions: [
      "for (int i = 1; i <= 10; i++)",
      "i % 2 == 0 ise continue (çift sayıları atla)",
      "i == 7 ise break (7 de çıkış yap)"
    ],
    hints: [
      "% 2 çift/tek kontrol eder",
      "Önce continue kontrol, sonra break"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "break var mı?", description: "break", expected: "break", pattern: "break" },
      { id: "t2", name: "continue var mı?", description: "continue", expected: "continue", pattern: "continue" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-16",
    title: "Array Uzunluğu ile Döngü",
    category: "loops",
    difficulty: "Orta",
    description: "Array length özelliği ile döngü boyutu belirleyin.",
    instructions: [
      "int[] sayilar = { 10, 20, 30, 40, 50 }; tanımlayın",
      "for (int i = 0; i < sayilar.Length; i++) ile döngü yapın"
    ],
    hints: [
      "Array.Length array uzunluğunu verir",
      "Index 0'dan başlar"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Length var mı?", description: "Length", expected: "Length", pattern: "\\.Length" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-17",
    title: "Döngü ile Minimum Değer",
    category: "loops",
    difficulty: "Orta",
    description: "For döngüsü ile array içinde minimum değeri bulun.",
    instructions: [
      "int[] sayilar = { 45, 12, 89, 23, 56 }; tanımlayın",
      "int min = sayilar[0]; ile başlayın",
      "for ile en düşük değeri bulun"
    ],
    hints: [
      "İlk değeri min olarak ayarlayın",
      "Sonraki değerleri karşılaştırın"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-18",
    title: "Döngü ile Maksimum Değer",
    category: "loops",
    difficulty: "Orta",
    description: "For döngüsü ile array içinde maksimum değeri bulun.",
    instructions: [
      "int[] sayilar = { 45, 12, 89, 23, 56 }; tanımlayın",
      "int max = sayilar[0]; ile başlayın",
      "for ile en yüksek değeri bulun"
    ],
    hints: [
      "İlk değeri max olarak ayarlayın",
      "Sonraki değerleri karşılaştırın"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-19",
    title: "Üçgen Deseni",
    category: "loops",
    difficulty: "Orta",
    description: "İç içe döngü ile üçgen deseni yazdırın.",
    instructions: [
      "for (int i = 1; i <= 5; i++) dış döngü",
      "for (int j = 1; j <= i; j++) iç döngü",
      "Her seferinde * yazdırın"
    ],
    hints: [
      "i=1: *, i=2: **, i=3: ***, vs",
      "İç döngü dış döngüye göre artar"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "iki for var mı?", description: "nested for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-20",
    title: "Piramit Deseni",
    category: "loops",
    difficulty: "Orta",
    description: "İç içe döngü ile piramit deseni yazdırın.",
    instructions: [
      "for (int i = 1; i <= 5; i++) dış döngü",
      "Boşluk yazdırması için: for (int k = 1; k <= 5-i; k++) boşluk",
      "Sayıları yazdırması için: for (int j = 1; j <= i; j++) sayı"
    ],
    hints: [
      "Üç döngü: boşluk, sayı, Enter",
      "Boşluk sayısı azalır, sayı sayısı artar"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "cs-loop-21",
    title: "Fibonacci Serisini Üret",
    category: "loops",
    difficulty: "Zor",
    description: "For döngüsü ile Fibonacci serisini üretin.",
    instructions: [
      "int a = 0, b = 1; tanımlayın",
      "for (int i = 0; i < n; i++) döngüsü",
      "a + b hesapla, a ve b'yi güncelle"
    ],
    hints: [
      "Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, ...",
      "Her yeni sayı önceki iki sayının toplamı"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-22",
    title: "Sıra Ters Çevirme",
    category: "loops",
    difficulty: "Zor",
    description: "For döngüsü ile array elemanlarını ters sıraya koyun.",
    instructions: [
      "int[] original = { 1, 2, 3, 4, 5 }; tanımlayın",
      "int[] ters = new int[5]; tanımlayın",
      "for (int i = 0; i < original.Length; i++) ile tersini doldur"
    ],
    hints: [
      "ters[i] = original[original.Length - 1 - i]; ile atama",
      "New array oluştur ve ters sırada doldur"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-23",
    title: "İç İçe Döngü ile Tablolama",
    category: "loops",
    difficulty: "Zor",
    description: "İç içe döngü ile bir tablo tablosu yazdırın.",
    instructions: [
      "for (int i = 1; i <= 10; i++) dış döngü",
      "for (int j = 1; j <= 10; j++) iç döngü",
      "i*j sonucunu formatlanmış şekilde yazdır"
    ],
    hints: [
      "Tab karakteri ile sütun ayırma",
      "İç içe döngü performans için önemli"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "iki for var mı?", description: "nested for", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-24",
    title: "Oyun Döngüsü Paterni",
    category: "loops",
    difficulty: "Zor",
    description: "While döngüsü ile basit bir oyun döngüsü oluşturun.",
    instructions: [
      "bool oynaniyor = true; tanımlayın",
      "while (oynaniyor) { /* oyun kodu */ }",
      "Belirli koşulda oynaniyor = false; yap"
    ],
    hints: [
      "Oyun döngüsü: başla, oyna, kontrol et, tekrar",
      "Break veya boolean değişken ile çıkış"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "while var mı?", description: "while", expected: "while", pattern: "while\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-25",
    title: "Karmaşık İç İçe Döngü Deseni",
    category: "loops",
    difficulty: "Zor",
    description: "Üç seviyeli iç içe döngü ile kompleks desen yazdırın.",
    instructions: [
      "Dış döngü (satırlar): i = 1 to 3",
      "Orta döngü (sütunlar): j = 1 to 3",
      "İç döngü (derinlik): k = 1 to 3"
    ],
    hints: [
      "Üç seviye: for, for, for",
      "Her seviye önceki tarafından kontrol edilir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "üç for var mı?", description: "triple nested", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  }
];

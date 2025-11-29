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
      "Döngü değişkenini başlatın (1 ile)",
      "Döngü koşulunu ayarlayın (5'e kadar)",
      "Her adımda değişkeni yazdırın"
    ],
    hints: [
      "Syntax: for (int i = başlangıç; i <= bitiş; i++) { }",
      "i++ operatörü döngü değişkenini arttırır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for döngüsü var mı?", description: "for (int i = 1; i <= 5; i++)", expected: "for", pattern: "for\\s*\\(.*i.*=.*1.*;" },
      { id: "t2", name: "Döngü şartı var mı?", description: "i <= 5 koşulu", expected: "<=", pattern: "i\\s*<=\\s*5" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "Döngü değişkenini başlatın (5 ile)",
      "Döngü koşulunu tersten ayarlayın",
      "Her adımda değişkeni yazdırın"
    ],
    hints: [
      "Başlangıç büyük değerle, koşul >= ile yazılabilir",
      "i-- operatörü döngü değişkenini azaltır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "i-- operatörü var mı?", description: "for (int i = 5; i >= 1; i--)", expected: "--", pattern: "i--" },
      { id: "t2", name: "Döngü şartı var mı?", description: "i >= 1 koşulu", expected: ">=", pattern: "i\\s*>=\\s*1" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "Bir sayaç değişkeni başlatın",
      "While koşulunu yazın",
      "Döngü içinde sayaç değişkenini yazdırın ve güncelleyin"
    ],
    hints: [
      "Syntax: while (koşul) { }",
      "Döngüden çıkmak için döngü içinde i++ kullanın"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "while döngüsü var mı?", description: "while (i <= 5)", expected: "while", pattern: "while\\s*\\(" },
      { id: "t2", name: "Sayaç güncelleniyor mu?", description: "i++ veya i = i + 1", expected: "++", pattern: "i\\+\\+|i\\s*=\\s*i\\s*\\+\\s*1" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-4",
    title: "Do-While Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "Do-while döngüsü ile en az bir kez çalışan döngü oluşturun.",
    instructions: [
      "Bir sayaç değişkeni başlatın",
      "Do-while döngüsü yazın",
      "Döngü içinde sayaç değişkenini yazdırın ve güncelleyin"
    ],
    hints: [
      "Do-while blok en az bir kez çalışır",
      "Koşul while kısmında yazılır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "do-while var mı?", description: "do { } while", expected: "do", pattern: "do\\s*\\{" },
      { id: "t2", name: "while koşulu var mı?", description: "while (koşul)", expected: "while", pattern: "while\\s*\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "Birkaç sayı içeren bir array oluşturun",
      "Foreach döngüsü yazın",
      "Array'in tüm elemanlarını yazdırın"
    ],
    hints: [
      "Syntax: foreach kullanarak koleksiyondaki her elemanı dolaşabilirsiniz",
      "Foreach otomatik olarak tüm elemanları dolaşır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "foreach döngüsü var mı?", description: "foreach (int e in array)", expected: "foreach", pattern: "foreach\\s*\\(" },
      { id: "t2", name: "Array tanımlı mı?", description: "Array oluşturulmalı", expected: "[", pattern: "\\[" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "toplam adında bir değişken tanımlayın ve 0 olarak başlatın",
      "For döngüsü ile 1'den 10'a kadar döngü yapın",
      "Her iterasyonda toplam değişkenine i ekleyin"
    ],
    hints: [
      "+= operatörü değer ekler",
      "Sonuç 55 olmalıdır (1+2+3+...+10)"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for döngüsü var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "+= operatörü var mı?", description: "toplam += i", expected: "+=", pattern: "\\+=" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "For döngüsü oluşturun (1'den 10'a kadar)",
      "if koşulu ile i == 5 olup olmadığını kontrol edin",
      "i 5 olduğunda break ile döngüyü sonlandırın"
    ],
    hints: [
      "break döngüyü hemen sonlandırır",
      "if içinde break kullanın"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "break var mı?", description: "if içinde break", expected: "break", pattern: "break" },
      { id: "t2", name: "if koşulu var mı?", description: "i == 5 koşulu", expected: "==", pattern: "==\\s*5" },
      { id: "t3", name: "for döngüsü var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s*\\(" }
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
      "For döngüsü oluşturun (1'den 5'e kadar)",
      "if koşulu ile i == 3 olup olmadığını kontrol edin",
      "i 3 olduğunda continue ile bu iterasyonu atlayın"
    ],
    hints: [
      "continue mevcut iterasyonun geri kalanını atlar",
      "Sonraki iterasyona geçer"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "continue var mı?", description: "if içinde continue", expected: "continue", pattern: "continue" },
      { id: "t2", name: "if koşulu var mı?", description: "i == 3 koşulu", expected: "==", pattern: "==\\s*3" },
      { id: "t3", name: "for döngüsü var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-9",
    title: "İç İçe For Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "İç içe for döngüsü kullanarak grid deseni oluşturun.",
    instructions: [
      "Dış for döngüsü oluşturun (1'den 3'e kadar)",
      "İç for döngüsü oluşturun (1'den 3'e kadar)",
      "Her kombinasyonu yazdırın"
    ],
    hints: [
      "Nested loop: döngü içinde başka döngü",
      "İç döngü dış döngüyü takip eder"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "nested for var mı?", description: "iç içe for döngüsü", expected: "for", pattern: "for\\s*\\(.*for\\s*\\(" },
      { id: "t2", name: "iki döngü değişkeni var mı?", description: "i ve j değişkenleri", expected: "i", pattern: "i.*j|j.*i" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "Dış for döngüsü oluşturun (1'den 5'e kadar)",
      "İç for döngüsü oluşturun (1'den 5'e kadar)",
      "İç döngüde i*j sonucunu yazdırın"
    ],
    hints: [
      "Dış ve iç döngü değişkenlerini çarpın",
      "Her satır bir dış döngü iterasyonu"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "nested for var mı?", description: "iç içe for döngüsü", expected: "for", pattern: "for\\s*\\(.*for\\s*\\(" },
      { id: "t2", name: "çarpım işlemi var mı?", description: "i*j çarpımı", expected: "*", pattern: "i\\s*\\*\\s*j" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "n = 5 olarak tanımlayın",
      "faktoryel adında bir değişken oluşturun ve 1 olarak başlatın",
      "While döngüsü ile faktöriyelini hesaplayın"
    ],
    hints: [
      "Faktöriyel: 5! = 1*2*3*4*5 = 120",
      "*= operatörü çarpma ve atama yapar"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "while var mı?", description: "while", expected: "while", pattern: "while\\s*\\(" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "faktoryel, n", expected: "faktoryel", pattern: "faktoryel" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "Do-while döngüsü oluşturun",
      "Kullancıdan 1-100 aralığında sayı girmesini isteyin",
      "Girdi aralıkta değilse tekrar isteyin"
    ],
    hints: [
      "Doğrulama için do-while uygun",
      "En az bir kez sorar, kontrol eder"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "do-while var mı?", description: "do", expected: "do", pattern: "do\\s*\\{" },
      { id: "t2", name: "while koşulu var mı?", description: "while (koşul)", expected: "while", pattern: "while\\s*\\(" },
      { id: "t3", name: "Doğrulama var mı?", description: "Giriş doğrulaması", expected: "<=", pattern: "<=" }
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
      "n = 17 olarak tanımlayın",
      "For döngüsü ile 2'den n-1'e kadar kontrol edin",
      "Kalansız bölünen bir sayı bulunursa asal değildir"
    ],
    hints: [
      "Asal sayı: sadece 1 ve kendisine bölünür",
      "% operatörü kalansız bölünme kontrol eder"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "Modulo operatörü var mı?", description: "%", expected: "%", pattern: "%" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "metin = 'Merhaba' olarak tanımlayın",
      "Foreach döngüsü oluşturun",
      "String içindeki her karakteri yazdırın"
    ],
    hints: [
      "String karakterler foreach ile dolaşılabilir",
      "Her karakter char türünde"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "foreach var mı?", description: "foreach", expected: "foreach", pattern: "foreach\\s*\\(" },
      { id: "t2", name: "String kullanıldı mı?", description: "string metin", expected: "metin", pattern: "metin" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile karakter", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "For döngüsü oluşturun (1'den 10'a kadar)",
      "Çift sayıları atlayın (continue)",
      "7 sayısında döngüyü sonlandırın (break)"
    ],
    hints: [
      "i % 2 == 0 ile çift sayı kontrol",
      "Önce continue, sonra break kontrol edin"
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
      { id: "t2", name: "continue var mı?", description: "continue", expected: "continue", pattern: "continue" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-16",
    title: "Array Uzunluğu ile Döngü",
    category: "loops",
    difficulty: "Orta",
    description: "Array Length özelliği ile döngü boyutu belirleyin.",
    instructions: [
      "int[] sayilar = { 10, 20, 30, 40, 50 }; tanımlayın",
      "For döngüsü oluşturun",
      "Array.Length ile döngü sayısı belirleyin"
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
      { id: "t1", name: "Length var mı?", description: "Length", expected: "Length", pattern: "\\.Length" },
      { id: "t2", name: "Array tanımlı mı?", description: "int[] sayilar", expected: "[", pattern: "\\[" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile eleman", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "min adında bir değişken oluşturun, ilk array elemanıyla başlatın",
      "For döngüsü ile en düşük değeri bulun"
    ],
    hints: [
      "İlk değeri min olarak başlatın",
      "Sonraki değerleri karşılaştırın ve düşük olanla güncelle"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "Karşılaştırma var mı?", description: "<", expected: "<", pattern: "<" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile minimum", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "max adında bir değişken oluşturun, ilk array elemanıyla başlatın",
      "For döngüsü ile en yüksek değeri bulun"
    ],
    hints: [
      "İlk değeri max olarak başlatın",
      "Sonraki değerleri karşılaştırın ve yüksek olanla güncelle"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "Karşılaştırma var mı?", description: ">", expected: ">", pattern: ">" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile maksimum", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "Dış döngü: 1'den 5'e kadar",
      "İç döngü: her satırda i kadar yıldız yazdırın",
      "Üçgen şekli oluşacak"
    ],
    hints: [
      "Satır 1: 1 yıldız, Satır 2: 2 yıldız, vs",
      "İç döngü dış döngü değişkenine göre dönmeli"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "iki for var mı?", description: "nested for", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "Dış döngü değişkeni var mı?", description: "i değişkeni", expected: "i", pattern: "i" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile desen", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "Dış döngü: satır sayısı için",
      "Boşluk döngüsü: satırı ortaya hizalamak için",
      "Yıldız döngüsü: piramit şekli için"
    ],
    hints: [
      "Satır 1: 4 boşluk + 1 yıldız, Satır 2: 3 boşluk + 3 yıldız, vs",
      "Üç döngü kombinasyonu gerekli"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "Boşluk döngüsü var mı?", description: "boşluk döngüsü", expected: "for", pattern: "for\\s*\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile piramit", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "a = 0, b = 1 olarak başlatın",
      "For döngüsü ile 10 terim üretin",
      "Her iterasyonda: yeni = a + b, sonra a=b, b=yeni güncelleyin"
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
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "Fibonacci hesabı var mı?", description: "a + b", expected: "+", pattern: "\\+" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "int[] ters = new int[5]; ters array oluşturun",
      "For döngüsü ile original'ı ters sırada ters array'e kopyalayın"
    ],
    hints: [
      "ters[i] = original[original.Length - 1 - i];",
      "İlk eleman son pozisyona, vs"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "Array uzunluğu kullanıldı mı?", description: "Length", expected: "Length", pattern: "\\.Length" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile dizi", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-loop-23",
    title: "İç İçe Döngü ile Tablo",
    category: "loops",
    difficulty: "Zor",
    description: "İç içe döngü ile bir çarpım tablosu yazdırın.",
    instructions: [
      "Dış döngü: 1'den 10'a kadar satırlar",
      "İç döngü: 1'den 10'a kadar sütunlar",
      "Her hücrede i*j sonucunu yazdırın, tabular formatta"
    ],
    hints: [
      "Tab karakteri ile sütunları ayırın",
      "Her satırın sonunda yeni satır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "iki for var mı?", description: "nested for", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "Çarpım işlemi var mı?", description: "i*j", expected: "*", pattern: "\\*" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile tablo", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "While döngüsü oluşturun",
      "Belirli koşulda oynaniyor = false; ile çıkış yapın"
    ],
    hints: [
      "Oyun döngüsü: başla, oyna, kontrol et, tekrar",
      "Break veya boolean değişken ile kontrol"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "while var mı?", description: "while", expected: "while", pattern: "while\\s*\\(" },
      { id: "t2", name: "Boolean değişken var mı?", description: "oynaniyor", expected: "oynaniyor", pattern: "oynaniyor" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile oyun mesajı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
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
      "Dış döngü: 1'den 3'e kadar (satırlar)",
      "Orta döngü: 1'den 3'e kadar (sütunlar)",
      "İç döngü: 1'den 3'e kadar (derinlik)"
    ],
    hints: [
      "Üç seviye iç içe for döngüsü",
      "Her seviye önceki seviye tarafından kontrol edilir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "üç for var mı?", description: "triple nested", expected: "for", pattern: "for\\s*\\(" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "i, j, k değişkenleri", expected: "i", pattern: "[ijk]" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile desen", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  }
];

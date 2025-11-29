import type { Exercise } from "@shared/schema";

export const operatorsExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "cs-op-1",
    title: "Toplama Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Toplama (+) operatörünü kullanarak iki sayıyı toplayın.",
    instructions: [
      "int a = 5; ve int b = 3; tanımlayın",
      "int sonuc = a + b; ile toplayın",
      "Console.WriteLine ile sonucu yazdırın"
    ],
    hints: [
      "+ operatörü toplama işlemi yapar",
      "Syntax: a + b",
      "Sonuç: 8"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 3;
        
    }
}`,
    testCases: [
      { id: "t1", name: "+ operatörü var mı?", description: "a + b ile toplama", expected: "+", pattern: "a\\s*\\+\\s*b" },
      { id: "t2", name: "Değişkenlere değer atandı mı?", description: "a ve b tanımlandı", expected: "int a = 5", pattern: "int\\s+a\\s*=\\s*5.*int\\s+b\\s*=\\s*3" },
      { id: "t3", name: "Sonuç yazdırılıyor mu?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-2",
    title: "Çıkarma Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Çıkarma (-) operatörünü kullanarak iki sayıyı çıkarın.",
    instructions: [
      "int a = 10; ve int b = 3; tanımlayın",
      "int sonuc = a - b; ile çıkarın",
      "Console.WriteLine ile sonucu yazdırın"
    ],
    hints: [
      "- operatörü çıkarma işlemi yapar",
      "Syntax: a - b",
      "Sonuç: 7"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        int b = 3;
        
    }
}`,
    testCases: [
      { id: "t1", name: "- operatörü var mı?", description: "a - b ile çıkarma", expected: "-", pattern: "a\\s*-\\s*b" },
      { id: "t2", name: "Değişkenlere değer atandı mı?", description: "a ve b tanımlandı", expected: "int a = 10", pattern: "int\\s+a\\s*=\\s*10.*int\\s+b\\s*=\\s*3" },
      { id: "t3", name: "Sonuç yazdırılıyor mu?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-3",
    title: "Çarpma Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Çarpma (*) operatörünü kullanarak iki sayıyı çarpın.",
    instructions: [
      "int a = 4; ve int b = 5; tanımlayın",
      "int sonuc = a * b; ile çarpın",
      "Console.WriteLine ile sonucu yazdırın"
    ],
    hints: [
      "* operatörü çarpma işlemi yapar",
      "Syntax: a * b",
      "Sonuç: 20"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 4;
        int b = 5;
        
    }
}`,
    testCases: [
      { id: "t1", name: "* operatörü var mı?", description: "a * b ile çarpma", expected: "*", pattern: "a\\s*\\*\\s*b" },
      { id: "t2", name: "Değişkenlere değer atandı mı?", description: "a ve b tanımlandı", expected: "int a = 4", pattern: "int\\s+a\\s*=\\s*4.*int\\s+b\\s*=\\s*5" },
      { id: "t3", name: "Sonuç yazdırılıyor mu?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-4",
    title: "Bölme Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Bölme (/) operatörünü kullanarak iki sayıyı bölün.",
    instructions: [
      "int a = 20; ve int b = 4; tanımlayın",
      "int sonuc = a / b; ile bölün",
      "Console.WriteLine ile sonucu yazdırın"
    ],
    hints: [
      "/ operatörü bölme işlemi yapar",
      "Syntax: a / b",
      "Sonuç: 5"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 20;
        int b = 4;
        
    }
}`,
    testCases: [
      { id: "t1", name: "/ operatörü var mı?", description: "a / b ile bölme", expected: "/", pattern: "a\\s*/\\s*b" },
      { id: "t2", name: "Değişkenlere değer atandı mı?", description: "a ve b tanımlandı", expected: "int a = 20", pattern: "int\\s+a\\s*=\\s*20.*int\\s+b\\s*=\\s*4" },
      { id: "t3", name: "Sonuç yazdırılıyor mu?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-5",
    title: "Mod Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Mod (%) operatörünü kullanarak kalanı bulun.",
    instructions: [
      "int a = 17; ve int b = 5; tanımlayın",
      "int sonuc = a % b; ile mod işlemi yapın",
      "Console.WriteLine ile sonucu yazdırın (2)"
    ],
    hints: [
      "% operatörü mod (kalan) işlemi yapar",
      "Syntax: a % b",
      "17 % 5 = 2"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 17;
        int b = 5;
        
    }
}`,
    testCases: [
      { id: "t1", name: "% operatörü var mı?", description: "a % b ile mod işlemi", expected: "%", pattern: "a\\s*%\\s*b" },
      { id: "t2", name: "Değişkenlere değer atandı mı?", description: "a ve b tanımlandı", expected: "int a = 17", pattern: "int\\s+a\\s*=\\s*17.*int\\s+b\\s*=\\s*5" },
      { id: "t3", name: "Sonuç yazdırılıyor mu?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-6",
    title: "Eşitlik Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "İki değerin eşit olup olmadığını kontrol edin (==).",
    instructions: [
      "int a = 5; ve int b = 5; tanımlayın",
      "bool sonuc = (a == b); ile kontrol edin",
      "Console.WriteLine ile sonucu yazdırın (true)"
    ],
    hints: [
      "== operatörü eşitlik kontrol eder",
      "Syntax: a == b",
      "Sonuç: true veya false"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 5;
        
    }
}`,
    testCases: [
      { id: "t1", name: "== operatörü var mı?", description: "a == b", expected: "==", pattern: "a\\s*==\\s*b" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a ve b = 5", expected: "5", pattern: "a\\s*=\\s*5.*b\\s*=\\s*5" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-7",
    title: "Eşit Değil Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "İki değerin eşit olmadığını kontrol edin (!=).",
    instructions: [
      "int a = 5; ve int b = 3; tanımlayın",
      "bool sonuc = (a != b); ile kontrol edin",
      "Console.WriteLine ile sonucu yazdırın (true)"
    ],
    hints: [
      "!= operatörü eşit olmama kontrol eder",
      "Syntax: a != b",
      "Sonuç: true"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 3;
        
    }
}`,
    testCases: [
      { id: "t1", name: "!= operatörü var mı?", description: "a != b", expected: "!=", pattern: "!=" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 5, b = 3", expected: "5", pattern: "a\\s*=\\s*5.*b\\s*=\\s*3" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-8",
    title: "Büyük Mü Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Bir sayının diğerinden büyük olup olmadığını kontrol edin (>).",
    instructions: [
      "int a = 10; ve int b = 3; tanımlayın",
      "bool sonuc = (a > b); ile kontrol edin",
      "Console.WriteLine ile sonucu yazdırın (true)"
    ],
    hints: [
      "> operatörü büyüklük kontrol eder",
      "Syntax: a > b",
      "Sonuç: true"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        int b = 3;
        
    }
}`,
    testCases: [
      { id: "t1", name: "> operatörü var mı?", description: "a > b", expected: ">", pattern: "a\\s*>\\s*b" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 10, b = 3", expected: "10", pattern: "a\\s*=\\s*10.*b\\s*=\\s*3" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-9",
    title: "Küçük Mü Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Bir sayının diğerinden küçük olup olmadığını kontrol edin (<).",
    instructions: [
      "int a = 3; ve int b = 10; tanımlayın",
      "bool sonuc = (a < b); ile kontrol edin",
      "Console.WriteLine ile sonucu yazdırın (true)"
    ],
    hints: [
      "< operatörü küçüklük kontrol eder",
      "Syntax: a < b",
      "Sonuç: true"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 3;
        int b = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: "< operatörü var mı?", description: "a < b", expected: "<", pattern: "a\\s*<\\s*b" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 3, b = 10", expected: "3", pattern: "a\\s*=\\s*3.*b\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-10",
    title: "Mantıksal VE Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "İki boolean koşulun her ikisinin de true olup olmadığını kontrol edin (&&).",
    instructions: [
      "bool a = true; ve bool b = false; tanımlayın",
      "bool sonuc = (a && b); ile kontrol edin",
      "Console.WriteLine ile sonucu yazdırın (false)"
    ],
    hints: [
      "&& operatörü mantıksal VE işlemi yapar",
      "Syntax: a && b",
      "Her ikisi true ise sonuç true'dir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        bool a = true;
        bool b = false;
        
    }
}`,
    testCases: [
      { id: "t1", name: "&& operatörü var mı?", description: "a && b", expected: "&&", pattern: "&&" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "bool a = true, b = false", expected: "true", pattern: "a\\s*=\\s*true.*b\\s*=\\s*false" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "cs-op-11",
    title: "Mantıksal VEYA Operatörü",
    category: "operators",
    difficulty: "Orta",
    description: "İki boolean koşuldan en az birinin true olup olmadığını kontrol edin (||).",
    instructions: [
      "bool a = true; ve bool b = false; tanımlayın",
      "bool sonuc = (a || b); ile kontrol edin",
      "Console.WriteLine ile sonucu yazdırın (true)"
    ],
    hints: [
      "|| operatörü mantıksal VEYA işlemi yapar",
      "Syntax: a || b",
      "En az biri true ise sonuç true'dir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        bool a = true;
        bool b = false;
        
    }
}`,
    testCases: [
      { id: "t1", name: "|| operatörü var mı?", description: "a || b", expected: "||", pattern: "\\|\\|" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "bool a = true, b = false", expected: "true", pattern: "a\\s*=\\s*true.*b\\s*=\\s*false" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-12",
    title: "Mantıksal DEĞİL Operatörü",
    category: "operators",
    difficulty: "Orta",
    description: "Boolean bir değerin tersini alın (!).",
    instructions: [
      "bool a = true; tanımlayın",
      "bool sonuc = !a; ile ters değeri alın",
      "Console.WriteLine ile sonucu yazdırın (false)"
    ],
    hints: [
      "! operatörü mantıksal DEĞİL işlemi yapar",
      "Syntax: !a",
      "true → false, false → true"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        bool a = true;
        
    }
}`,
    testCases: [
      { id: "t1", name: "! operatörü var mı?", description: "!a", expected: "!", pattern: "!a" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "bool a = true", expected: "true", pattern: "a\\s*=\\s*true" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-13",
    title: "Increment Operatörü (++))",
    category: "operators",
    difficulty: "Orta",
    description: "Bir değişkeni 1 arttırın (++).",
    instructions: [
      "int x = 5; tanımlayın",
      "x++; ile 1 arttırın",
      "Console.WriteLine ile sonucu yazdırın (6)"
    ],
    hints: [
      "++ operatörü değeri 1 arttırır",
      "x++; → x = x + 1;",
      "Prefix (++x) ve postfix (x++) farkları vardır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x = 5;
        
    }
}`,
    testCases: [
      { id: "t1", name: "++ var mı?", description: "x++", expected: "++", pattern: "\\+\\+" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int x = 5", expected: "5", pattern: "x\\s*=\\s*5" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-14",
    title: "Decrement Operatörü (--)",
    category: "operators",
    difficulty: "Orta",
    description: "Bir değişkeni 1 azaltın (--).",
    instructions: [
      "int x = 10; tanımlayın",
      "x--; ile 1 azaltın",
      "Console.WriteLine ile sonucu yazdırın (9)"
    ],
    hints: [
      "-- operatörü değeri 1 azaltır",
      "x--; → x = x - 1;",
      "Prefix (--x) ve postfix (x--) farkları vardır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: "-- var mı?", description: "x--", expected: "--", pattern: "--" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int x = 10", expected: "10", pattern: "x\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-15",
    title: "Atama Operatörü (+=)",
    category: "operators",
    difficulty: "Orta",
    description: "Değişkene değer ekleyerek ata (+=).",
    instructions: [
      "int x = 5; tanımlayın",
      "x += 3; ile 3 ekleyin",
      "Console.WriteLine ile sonucu yazdırın (8)"
    ],
    hints: [
      "+= operatörü toplama ve atama yapar",
      "x += 3; → x = x + 3;",
      "Diğer kombinasyonlar: -=, *=, /="
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x = 5;
        
    }
}`,
    testCases: [
      { id: "t1", name: "+= var mı?", description: "x += 3", expected: "+=", pattern: "\\+=" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int x = 5", expected: "5", pattern: "x\\s*=\\s*5" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-16",
    title: "Atama Operatörü (-=)",
    category: "operators",
    difficulty: "Orta",
    description: "Değişkenden değer çıkararak ata (-=).",
    instructions: [
      "int x = 10; tanımlayın",
      "x -= 3; ile 3 çıkarın",
      "Console.WriteLine ile sonucu yazdırın (7)"
    ],
    hints: [
      "-= operatörü çıkarma ve atama yapar",
      "x -= 3; → x = x - 3;",
      "Diğer kombinasyonlar: +=, *=, /="
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: "-= var mı?", description: "x -= 3", expected: "-=", pattern: "-=" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int x = 10", expected: "10", pattern: "x\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-17",
    title: "Atama Operatörü (*=)",
    category: "operators",
    difficulty: "Orta",
    description: "Değişkeni değerle çarparak ata (*=).",
    instructions: [
      "int x = 4; tanımlayın",
      "x *= 5; ile 5 ile çarpın",
      "Console.WriteLine ile sonucu yazdırın (20)"
    ],
    hints: [
      "*= operatörü çarpma ve atama yapar",
      "x *= 5; → x = x * 5;",
      "Diğer kombinasyonlar: +=, -=, /="
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x = 4;
        
    }
}`,
    testCases: [
      { id: "t1", name: "*= var mı?", description: "x *= 5", expected: "*=", pattern: "\\*=" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int x = 4", expected: "4", pattern: "x\\s*=\\s*4" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-18",
    title: "Atama Operatörü (/=)",
    category: "operators",
    difficulty: "Orta",
    description: "Değişkeni değere bölerek ata (/=).",
    instructions: [
      "int x = 20; tanımlayın",
      "x /= 4; ile 4 ile bölün",
      "Console.WriteLine ile sonucu yazdırın (5)"
    ],
    hints: [
      "/= operatörü bölme ve atama yapar",
      "x /= 4; → x = x / 4;",
      "Diğer kombinasyonlar: +=, -=, *="
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x = 20;
        
    }
}`,
    testCases: [
      { id: "t1", name: "/= var mı?", description: "x /= 4", expected: "/=", pattern: "/=" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int x = 20", expected: "20", pattern: "x\\s*=\\s*20" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-19",
    title: "Büyük Eşit Operatörü (>=)",
    category: "operators",
    difficulty: "Orta",
    description: "Bir değerin diğerinden büyük veya eşit olup olmadığını kontrol edin.",
    instructions: [
      "int a = 10; ve int b = 10; tanımlayın",
      "bool sonuc = (a >= b); ile kontrol edin",
      "Console.WriteLine ile sonucu yazdırın (true)"
    ],
    hints: [
      ">= operatörü büyük veya eşit kontrol eder",
      "Syntax: a >= b",
      "10 >= 10 → true"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        int b = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: ">= var mı?", description: "a >= b", expected: ">=", pattern: "a\\s*>=\\s*b" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 10, b = 10", expected: "10", pattern: "a\\s*=\\s*10.*b\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-20",
    title: "Küçük Eşit Operatörü (<=)",
    category: "operators",
    difficulty: "Orta",
    description: "Bir değerin diğerinden küçük veya eşit olup olmadığını kontrol edin.",
    instructions: [
      "int a = 5; ve int b = 10; tanımlayın",
      "bool sonuc = (a <= b); ile kontrol edin",
      "Console.WriteLine ile sonucu yazdırın (true)"
    ],
    hints: [
      "<= operatörü küçük veya eşit kontrol eder",
      "Syntax: a <= b",
      "5 <= 10 → true"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: "<= var mı?", description: "a <= b", expected: "<=", pattern: "a\\s*<=\\s*b" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 5, b = 10", expected: "5", pattern: "a\\s*=\\s*5.*b\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "cs-op-21",
    title: "Bitwise VE Operatörü (&)",
    category: "operators",
    difficulty: "Zor",
    description: "İki sayının bit düzeyinde VE işlemi.",
    instructions: [
      "int a = 12; (1100) ve int b = 10; (1010) tanımlayın",
      "int sonuc = a & b; ile bit VE yapın",
      "Console.WriteLine ile sonucu yazdırın (8)"
    ],
    hints: [
      "& operatörü bit bit VE işlemi yapar",
      "12 & 10 = 8 (1100 & 1010 = 1000)",
      "Her iki bitin de 1 olması gerekir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 12;
        int b = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: "& var mı?", description: "a & b", expected: "&", pattern: "a\\s*&\\s*b" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 12, b = 10", expected: "12", pattern: "a\\s*=\\s*12.*b\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-22",
    title: "Bitwise VEYA Operatörü (|)",
    category: "operators",
    difficulty: "Zor",
    description: "İki sayının bit düzeyinde VEYA işlemi.",
    instructions: [
      "int a = 12; (1100) ve int b = 10; (1010) tanımlayın",
      "int sonuc = a | b; ile bit VEYA yapın",
      "Console.WriteLine ile sonucu yazdırın (14)"
    ],
    hints: [
      "| operatörü bit bit VEYA işlemi yapar",
      "12 | 10 = 14 (1100 | 1010 = 1110)",
      "Herhangi bir bitin 1 olması yeterlidir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 12;
        int b = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: "| var mı?", description: "a | b", expected: "|", pattern: "a\\s*\\|\\s*b" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 12, b = 10", expected: "12", pattern: "a\\s*=\\s*12.*b\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-23",
    title: "Bitwise XOR Operatörü (^)",
    category: "operators",
    difficulty: "Zor",
    description: "İki sayının bit düzeyinde XOR işlemi.",
    instructions: [
      "int a = 12; (1100) ve int b = 10; (1010) tanımlayın",
      "int sonuc = a ^ b; ile bit XOR yapın",
      "Console.WriteLine ile sonucu yazdırın (6)"
    ],
    hints: [
      "^ operatörü bit bit XOR işlemi yapar",
      "12 ^ 10 = 6 (1100 ^ 1010 = 0110)",
      "Bitler farklı ise 1, aynı ise 0'dır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 12;
        int b = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: "^ var mı?", description: "a ^ b", expected: "^", pattern: "\\^" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 12, b = 10", expected: "12", pattern: "a\\s*=\\s*12.*b\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-24",
    title: "Bitwise Sol Kaydırma (<<)",
    category: "operators",
    difficulty: "Zor",
    description: "Bir sayının bitlerini sola kaydırın.",
    instructions: [
      "int a = 5; (0101) tanımlayın",
      "int sonuc = a << 2; ile 2 pozisyon sola kaydırın",
      "Console.WriteLine ile sonucu yazdırın (20)"
    ],
    hints: [
      "<< operatörü bitleri sola kaydırır",
      "5 << 2 = 20 (0101 → 10100)",
      "Her kaydırma 2 ile çarpma anlamına gelir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        
    }
}`,
    testCases: [
      { id: "t1", name: "<< var mı?", description: "a << 2", expected: "<<", pattern: "<<" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int a = 5", expected: "5", pattern: "a\\s*=\\s*5" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-op-25",
    title: "Bitwise Sağ Kaydırma (>>)",
    category: "operators",
    difficulty: "Zor",
    description: "Bir sayının bitlerini sağa kaydırın.",
    instructions: [
      "int a = 20; (10100) tanımlayın",
      "int sonuc = a >> 2; ile 2 pozisyon sağa kaydırın",
      "Console.WriteLine ile sonucu yazdırın (5)"
    ],
    hints: [
      ">> operatörü bitleri sağa kaydırır",
      "20 >> 2 = 5 (10100 → 0101)",
      "Her kaydırma 2 ile bölme anlamına gelir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 20;
        
    }
}`,
    testCases: [
      { id: "t1", name: ">> var mı?", description: "a >> 2", expected: ">>", pattern: ">>" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int a = 20", expected: "20", pattern: "a\\s*=\\s*20" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  }
];

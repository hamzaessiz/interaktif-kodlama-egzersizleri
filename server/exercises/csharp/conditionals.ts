import type { Exercise } from "@shared/schema";

export const conditionalsExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "cs-cond-1",
    title: "Basit If Koşulu",
    category: "conditionals",
    difficulty: "Kolay",
    description: "Temel if koşulu kullanarak kod bloğunu çalıştırın.",
    instructions: [
      "int sayi = 10; tanımlayın",
      "if koşulu ile sayi > 5 ise 'Beşten büyük' yazdırın"
    ],
    hints: [
      "Syntax: if (koşul) { /* kod */ }",
      "Koşul true ise blok çalışır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayi = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: "if koşulu var mı?", description: "if (sayi > 5)", expected: "if", pattern: "if\\s*\\(\\s*sayi\\s*>\\s*5\\s*\\)" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int sayi = 10", expected: "int sayi = 10", pattern: "int\\s+sayi\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-2",
    title: "If-Else Bloğu",
    category: "conditionals",
    difficulty: "Kolay",
    description: "if-else ile iki durumu ele alın.",
    instructions: [
      "int sayi = 3; tanımlayın",
      "Eğer sayi > 5 ise 'Büyük', değilse 'Küçük' yazdırın"
    ],
    hints: [
      "Syntax: if (koşul) { } else { }",
      "else bloğu if false ise çalışır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayi = 3;
        
    }
}`,
    testCases: [
      { id: "t1", name: "if koşulu var mı?", description: "if (sayi > 5)", expected: "if", pattern: "if\\s*\\(\\s*sayi\\s*>\\s*5\\s*\\)" },
      { id: "t2", name: "else bloğu var mı?", description: "else bloğu", expected: "else", pattern: "\\}\\s*else\\s*\\{" },
      { id: "t3", name: "Mesajlar yazdırılıyor mu?", description: "Console.WriteLine kullanımı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-3",
    title: "Sıfır Kontrol",
    category: "conditionals",
    difficulty: "Kolay",
    description: "Sayının sıfıra eşit olup olmadığını kontrol edin.",
    instructions: [
      "int sayi = 0; tanımlayın",
      "Eğer sayi == 0 ise 'Sıfıra eşit' yazdırın"
    ],
    hints: [
      "== operatörü eşitlik kontrol eder",
      "Tek = atama, çift == karşılaştırma"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayi = 0;
        
    }
}`,
    testCases: [
      { id: "t1", name: "== operatörü var mı?", description: "sayi == 0", expected: "==", pattern: "sayi\\s*==\\s*0" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int sayi = 0", expected: "int sayi = 0", pattern: "int\\s+sayi\\s*=\\s*0" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-4",
    title: "Pozitif-Negatif Kontrol",
    category: "conditionals",
    difficulty: "Kolay",
    description: "Sayının pozitif ya da negatif olup olmadığını kontrol edin.",
    instructions: [
      "int sayi = -5; tanımlayın",
      "Sayi > 0 ise 'Pozitif', < 0 ise 'Negatif' yazdırın"
    ],
    hints: [
      "> ve < operatörlerini kullanın",
      "if-else yapısı"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayi = -5;
        
    }
}`,
    testCases: [
      { id: "t1", name: "if-else koşulu var mı?", description: "if (sayi > 0) ... else", expected: "if", pattern: "if\\s*\\(\\s*sayi\\s*>\\s*0\\s*\\)" },
      { id: "t2", name: "else bloğu var mı?", description: "else bloğu", expected: "else", pattern: "\\}\\s*else" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine kullanımı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-5",
    title: "Yaş Kontrolü",
    category: "conditionals",
    difficulty: "Kolay",
    description: "Yaş kontrolü yaparak uygun mesaj gösterin.",
    instructions: [
      "int yas = 18; tanımlayın",
      "Yaş >= 18 ise 'Yetişkin' yazdırın"
    ],
    hints: [
      ">= operatörü 'büyük eşit' kontrol eder",
      "if koşulu ile kontrol yapın"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int yas = 18;
        
    }
}`,
    testCases: [
      { id: "t1", name: ">= operatörü var mı?", description: "yas >= 18", expected: ">=", pattern: "yas\\s*>=\\s*18" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int yas = 18", expected: "int yas = 18", pattern: "int\\s+yas\\s*=\\s*18" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-6",
    title: "String Eşitlik Kontrol",
    category: "conditionals",
    difficulty: "Kolay",
    description: "String değerleri karşılaştırın.",
    instructions: [
      "string isim = 'Ali'; tanımlayın",
      "Eğer isim == 'Ali' ise 'Merhaba Ali' yazdırın"
    ],
    hints: [
      "String karşılaştırması == ile yapılır",
      "Çift tırnak içinde yazılan metinler"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string isim = "Ali";
        
    }
}`,
    testCases: [
      { id: "t1", name: "string karşılaştırması var mı?", description: "==", expected: "==", pattern: "isim\\s*==" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "string isim = \"Ali\"", expected: "Ali", pattern: "isim\\s*=\\s*\"Ali\"" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-7",
    title: "Boolean Değer Kontrol",
    category: "conditionals",
    difficulty: "Kolay",
    description: "Boolean bir değeri kontrol edin.",
    instructions: [
      "bool aktif = true; tanımlayın",
      "Eğer aktif ise 'Aktif' yazdırın"
    ],
    hints: [
      "Boolean değeri doğrudan if içine yazabilirsiniz",
      "if (aktif) { } koşulu true ise çalışır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        bool aktif = true;
        
    }
}`,
    testCases: [
      { id: "t1", name: "if(aktif) var mı?", description: "if(aktif)", expected: "if", pattern: "if\\s*\\(\\s*aktif\\s*\\)" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "bool aktif = true", expected: "true", pattern: "aktif\\s*=\\s*true" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-8",
    title: "Mantıksal VE ile Kontrol",
    category: "conditionals",
    difficulty: "Kolay",
    description: "İki koşulun her ikisinin de doğru olup olmadığını kontrol edin.",
    instructions: [
      "int a = 5; int b = 10; tanımlayın",
      "Eğer a > 0 && b > 0 ise 'Her ikisi de pozitif' yazdırın"
    ],
    hints: [
      "&& operatörü mantıksal VE işlemi yapar",
      "Her iki koşul da true ise blok çalışır"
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
      { id: "t1", name: "&& var mı?", description: "&&", expected: "&&", pattern: "&&" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 5, b = 10", expected: "5", pattern: "a\\s*=\\s*5.*b\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-9",
    title: "Mantıksal VEYA ile Kontrol",
    category: "conditionals",
    difficulty: "Kolay",
    description: "İki koşuldan en az birinin doğru olup olmadığını kontrol edin.",
    instructions: [
      "int a = 0; int b = 10; tanımlayın",
      "Eğer a > 0 || b > 0 ise 'En az biri pozitif' yazdırın"
    ],
    hints: [
      "|| operatörü mantıksal VEYA işlemi yapar",
      "En az bir koşul true ise blok çalışır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 0;
        int b = 10;
        
    }
}`,
    testCases: [
      { id: "t1", name: "|| var mı?", description: "||", expected: "||", pattern: "\\|\\|" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 0, b = 10", expected: "10", pattern: "a\\s*=\\s*0.*b\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-10",
    title: "Değer Aralığı Kontrol",
    category: "conditionals",
    difficulty: "Kolay",
    description: "Bir değerin belirli bir aralıkta olup olmadığını kontrol edin.",
    instructions: [
      "int not = 75; tanımlayın",
      "Eğer not >= 60 && not < 80 ise 'Orta' yazdırın"
    ],
    hints: [
      "&& ile iki koşulu birleştirin",
      "Aralık: 60 <= not < 80"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int not = 75;
        
    }
}`,
    testCases: [
      { id: "t1", name: "iki koşul var mı?", description: "&&", expected: "&&", pattern: "&&" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int not = 75", expected: "75", pattern: "not\\s*=\\s*75" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "cs-cond-11",
    title: "If-Else If-Else Yapısı",
    category: "conditionals",
    difficulty: "Orta",
    description: "Çoklu koşulları else if ile kontrol edin.",
    instructions: [
      "int yas = 16; tanımlayın",
      "Yaş < 13 ise 'Çocuk', 13-18 ise 'Ergen', diğer ise 'Yetişkin' yazdırın"
    ],
    hints: [
      "Syntax: if (...) { } else if (...) { } else { }",
      "İlk true olan blok çalışır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int yas = 16;
        
    }
}`,
    testCases: [
      { id: "t1", name: "else if var mı?", description: "else if", expected: "else if", pattern: "else\\s+if" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int yas = 16", expected: "16", pattern: "yas\\s*=\\s*16" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-12",
    title: "Switch Bloğu",
    category: "conditionals",
    difficulty: "Orta",
    description: "Switch koşulu ile birden fazla durumu ele alın.",
    instructions: [
      "int gun = 3; tanımlayın",
      "Switch ile 1=Pazartesi, 2=Salı, 3=Çarşamba vs yazdırın"
    ],
    hints: [
      "Syntax: switch (degisken) { case deger: ... break; }",
      "default durumu da ekleyin"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int gun = 3;
        
    }
}`,
    testCases: [
      { id: "t1", name: "switch var mı?", description: "switch", expected: "switch", pattern: "switch\\s*\\(" },
      { id: "t2", name: "case var mı?", description: "case", expected: "case", pattern: "case" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-13",
    title: "Ternary Operatörü",
    category: "conditionals",
    difficulty: "Orta",
    description: "Ternary operatör ile kısa if-else yazın.",
    instructions: [
      "int sayi = 5; tanımlayın",
      "string sonuc = sayi > 0 ? 'Pozitif' : 'Negatif'; ile atayın"
    ],
    hints: [
      "Syntax: kosul ? degerTrue : degerFalse",
      "Tek satırda koşullu atama"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayi = 5;
        
    }
}`,
    testCases: [
      { id: "t1", name: "? var mı?", description: "?", expected: "?", pattern: "\\?" },
      { id: "t2", name: ": var mı?", description: ":", expected: ":", pattern: ":" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-14",
    title: "DEĞİL Operatörü",
    category: "conditionals",
    difficulty: "Orta",
    description: "Koşulu olumsuzlamak için ! operatörü kullanın.",
    instructions: [
      "bool aktif = false; tanımlayın",
      "if (!aktif) ile kontrol edin (aktif değilse)"
    ],
    hints: [
      "! operatörü boolean değeri tersine çevirir",
      "!true → false, !false → true"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        bool aktif = false;
        
    }
}`,
    testCases: [
      { id: "t1", name: "! var mı?", description: "!aktif", expected: "!", pattern: "!aktif" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "bool aktif = false", expected: "false", pattern: "aktif\\s*=\\s*false" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-15",
    title: "Eşit Olmama Kontrolü",
    category: "conditionals",
    difficulty: "Orta",
    description: "Değerlerin eşit olmadığını kontrol edin.",
    instructions: [
      "string sifre = 'gizli'; tanımlayın",
      "if (sifre != 'yanlis') ile kontrol edin"
    ],
    hints: [
      "!= operatörü eşit olmama kontrol eder",
      "Koşul true ise blok çalışır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string sifre = "gizli";
        
    }
}`,
    testCases: [
      { id: "t1", name: "!= var mı?", description: "!=", expected: "!=", pattern: "!=" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "string sifre", expected: "sifre", pattern: "sifre\\s*=" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-16",
    title: "Nested If Bloğu",
    category: "conditionals",
    difficulty: "Orta",
    description: "If bloğu içerisinde başka if bloğu yazın.",
    instructions: [
      "int a = 5; int b = 10; tanımlayın",
      "if (a > 0) içinde if (b > a) kontrol edin"
    ],
    hints: [
      "Nested if iç içe koşullar",
      "Girintileme okunabilirlik için önemli"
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
      { id: "t1", name: "iç if var mı?", description: "nested if", expected: "if", pattern: "if\\s*\\(" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 5, b = 10", expected: "5", pattern: "a\\s*=\\s*5.*b\\s*=\\s*10" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-17",
    title: "Sayıyı Gruplara Ayırmak",
    category: "conditionals",
    difficulty: "Orta",
    description: "Sayı aralığına göre gruplayın.",
    instructions: [
      "int sayi = 75; tanımlayın",
      "1-25: Çok Düşük, 26-50: Düşük, 51-75: Orta, 76-100: Yüksek"
    ],
    hints: [
      "Birden fazla koşul if-else if ile kontrol edin",
      "Aralık kontrolü: a <= x && x <= b"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayi = 75;
        
    }
}`,
    testCases: [
      { id: "t1", name: "else if var mı?", description: "else if", expected: "else if", pattern: "else\\s+if" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int sayi = 75", expected: "75", pattern: "sayi\\s*=\\s*75" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-18",
    title: "Harf Sınıflandırması",
    category: "conditionals",
    difficulty: "Orta",
    description: "Karakterin sesli ya da sessiz olup olmadığını kontrol edin.",
    instructions: [
      "char c = 'a'; tanımlayın",
      "Sesli harfler: a, e, ı, i, o, ö, u, ü"
    ],
    hints: [
      "Switch veya birden fazla || ile kontrol edin",
      "char karşılaştırması: c == 'a'"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        char c = 'a';
        
    }
}`,
    testCases: [
      { id: "t1", name: "koşul var mı?", description: "if", expected: "if", pattern: "if" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "char c = 'a'", expected: "a", pattern: "c\\s*=\\s*'a'" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-19",
    title: "Üçgenin Türünü Belirleme",
    category: "conditionals",
    difficulty: "Orta",
    description: "Üç kenar uzunluğuna göre üçgen türünü belirleyin.",
    instructions: [
      "int a = 5, b = 5, c = 5; tanımlayın",
      "a==b && b==c ise 'Eşkenar', a==b || b==c ise 'İkizkenar', diğer 'Çeşitkenar'"
    ],
    hints: [
      "Koşullar:  && ve || ile birleştirin",
      "Sıra önemli: önce eşkenar, sonra ikizkenar"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 5;
        int c = 5;
        
    }
}`,
    testCases: [
      { id: "t1", name: "== var mı?", description: "==", expected: "==", pattern: "==" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "a = 5, b = 5, c = 5", expected: "5", pattern: "a\\s*=\\s*5.*b\\s*=\\s*5.*c\\s*=\\s*5" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-20",
    title: "String Metodları ile Kontrol",
    category: "conditionals",
    difficulty: "Orta",
    description: "String metodlarını koşulu içinde kullanın.",
    instructions: [
      "string email = 'user@example.com'; tanımlayın",
      "if (email.Contains('@')) ile @ içerip içermediğini kontrol edin"
    ],
    hints: [
      "String metodları: Contains(), StartsWith(), EndsWith()",
      "Metod koşul içinde doğrudan kullanılabilir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string email = "user@example.com";
        
    }
}`,
    testCases: [
      { id: "t1", name: "Contains var mı?", description: "Contains", expected: "Contains", pattern: "Contains" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "string email", expected: "email", pattern: "email\\s*=" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "cs-cond-21",
    title: "Kompleks Mantıksal Koşullar",
    category: "conditionals",
    difficulty: "Zor",
    description: "Çok fazla koşulu && ve || ile birleştirin.",
    instructions: [
      "int age = 25; bool lisans = true; int para = 5000; tanımlayın",
      "Eğer (age >= 18 && lisans) && (para >= 1000 || para < 0 || lisans) ise 'Uygun'"
    ],
    hints: [
      "Parantezler operatör önceliğini kontrol eder",
      "Soldan sağa değerlendirilir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int age = 25;
        bool lisans = true;
        int para = 5000;
        
    }
}`,
    testCases: [
      { id: "t1", name: "&& ve || var mı?", description: "&&  ||", expected: "&&", pattern: "&&" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "age, lisans, para", expected: "age", pattern: "age\\s*=" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-22",
    title: "Enum ile Switch",
    category: "conditionals",
    difficulty: "Zor",
    description: "Enum ve switch kombinasyonu kullanın.",
    instructions: [
      "enum Gün { Pazartesi, Salı, Çarşamba, ... }",
      "Switch ile gün adını yazdırın (örnek: 1 = Pazartesi)"
    ],
    hints: [
      "Enum döngü değerleri sırayla numaralandırılır",
      "Case ifadeleri enum değerlerini kullanır"
    ],
    starterCode: `using System;

enum Gun
{
    Pazartesi = 1,
    Sali = 2,
    Carsamba = 3
}

class Program
{
    static void Main()
    {
        Gun gun = Gun.Sali;
        
    }
}`,
    testCases: [
      { id: "t1", name: "switch var mı?", description: "switch", expected: "switch", pattern: "switch" },
      { id: "t2", name: "case var mı?", description: "case", expected: "case", pattern: "case" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-23",
    title: "Pattern Matching (C# 7+)",
    category: "conditionals",
    difficulty: "Zor",
    description: "Pattern matching ile tür ve değer kontrol edin.",
    instructions: [
      "object obj = 42; tanımlayın",
      "if (obj is int sayi && sayi > 50) ile pattern matching yapın"
    ],
    hints: [
      "Syntax: if (obj is Tip degisken && kosul)",
      "C# 7.0+ özelliğidir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        object obj = 42;
        
    }
}`,
    testCases: [
      { id: "t1", name: "is pattern var mı?", description: "is", expected: "is", pattern: " is " },
      { id: "t2", name: "Değişken tanımlı mı?", description: "object obj = 42", expected: "object", pattern: "object\\s+obj" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-24",
    title: "Çoklu Ternary Operatör",
    category: "conditionals",
    difficulty: "Zor",
    description: "İç içe ternary operatörleri kullanın.",
    instructions: [
      "int not = 85; tanımlayın",
      "string harf = not >= 90 ? 'A' : not >= 80 ? 'B' : not >= 70 ? 'C' : 'F'; atayın"
    ],
    hints: [
      "İç içe ternary okunabilirlik için zor",
      "Soldan sağa değerlendirilir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int not = 85;
        
    }
}`,
    testCases: [
      { id: "t1", name: "ternary var mı?", description: "?", expected: "?", pattern: "\\?" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int not = 85", expected: "85", pattern: "not\\s*=\\s*85" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-cond-25",
    title: "Switch Expression (C# 8+)",
    category: "conditionals",
    difficulty: "Zor",
    description: "Yeni switch expression söz dizimi kullanın.",
    instructions: [
      "int gun = 3; tanımlayın",
      "string ad = gun switch { 1 => 'Pazartesi', 2 => 'Salı', 3 => 'Çarşamba', _ => 'Bilinmiyor' };"
    ],
    hints: [
      "Syntax: degisken switch { pattern => sonuc, ... }",
      "C# 8.0+ özelliğidir, çok temiz söz dizimi"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int gun = 3;
        
    }
}`,
    testCases: [
      { id: "t1", name: "switch expr var mı?", description: "=>", expected: "=>", pattern: "=>" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "int gun = 3", expected: "3", pattern: "gun\\s*=\\s*3" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  }
];

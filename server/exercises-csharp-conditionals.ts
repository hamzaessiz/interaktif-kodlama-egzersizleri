import type { Exercise } from "@shared/schema";

export const conditionalsExercises: Exercise[] = [
  // CONDITIONALS - 10 KOLAY
  {
    id: "cond-1",
    title: "İf Koşulu Temel",
    category: "conditionals",
    difficulty: "Kolay",
    description: "if koşulunun temelini öğrenin.",
    instructions: [
      "Bir int değişken tanımlayın: `sayi = 10`",
      "Eğer sayi 5'ten büyükse konsola \"Büyük\" yazdırın.",
    ],
    hints: [
      "if (koşul) { kod }",
      "> operatörü karşılaştırma için kullanılır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sayi = 10 olmalı", expected: "sayi", pattern: "sayi\\s*=\\s*10" },
      { id: "t2", name: "if var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if\\s*\\(" },
      { id: "t3", name: "Koşul doğru mu?", description: "> 5 karşılaştırması olmalı", expected: "> 5", pattern: ">\\s*5" },
    ],
    status: "locked",
  },
  {
    id: "cond-2",
    title: "If-Else Yapısı",
    category: "conditionals",
    difficulty: "Kolay",
    description: "if-else yapısını öğrenin.",
    instructions: [
      "Bir int değişken tanımlayın: `yas = 15`",
      "Yaş 18'den büyük veya eşitse \"Yetişkin\" yazın, aksi halde \"Çocuk\" yazın.",
    ],
    hints: [
      "if (koşul) { } else { }",
      ">= operatörü büyük veya eşit anlamına gelir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "yas = 15 olmalı", expected: "yas", pattern: "yas\\s*=\\s*15" },
      { id: "t2", name: "if-else var mı?", description: "if-else yapısı olmalı", expected: "if", pattern: "if.*else" },
      { id: "t3", name: "Koşul doğru mu?", description: ">= 18 olmalı", expected: ">= 18", pattern: ">=\\s*18" },
    ],
    status: "locked",
  },
  {
    id: "cond-3",
    title: "Eşitlik Kontrolü",
    category: "conditionals",
    difficulty: "Kolay",
    description: "== operatörü ile eşitlik kontrol edin.",
    instructions: [
      "Bir string değişken tanımlayın: `sifre = \"123\"\"",
      "Eğer sifre \"123\"e eşitse \"Doğru\" yazın, aksi halde \"Yanlış\" yazın.",
    ],
    hints: [
      "== operatörü eşitlik kontrol eder.",
      "!= operatörü eşit değil anlamına gelir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "String tanımlı mı?", description: "sifre değişkeni tanımlanmalı", expected: "sifre", pattern: 'sifre\\s*=\\s*"' },
      { id: "t2", name: "== operatörü var mı?", description: "== kullanılmalı", expected: "==", pattern: "==" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Console.WriteLine olmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "cond-4",
    title: "Mantıksal AND (&&)",
    category: "conditionals",
    difficulty: "Kolay",
    description: "AND operatörü ile birden fazla koşul kontrol edin.",
    instructions: [
      "Yaş ve diploma değişkenleri tanımlayın.",
      "Hem yaş >= 18 hem de diploma = true ise \"İşe başlayabilir\" yazın.",
    ],
    hints: [
      "&& her iki koşul da doğru olmalı diye kontrol eder.",
      "if (a && b) { } şekli kullanılır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişkenler tanımlı mı?", description: "Yaş ve diploma değişkenleri olmalı", expected: "int", pattern: "int" },
      { id: "t2", name: "&& operatörü var mı?", description: "AND operatörü olmalı", expected: "&&", pattern: "&&" },
      { id: "t3", name: "if koşulu var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
    ],
    status: "locked",
  },
  {
    id: "cond-5",
    title: "Mantıksal OR (||)",
    category: "conditionals",
    difficulty: "Kolay",
    description: "OR operatörü ile koşul kontrol edin.",
    instructions: [
      "Gün değişkeni tanımlayın: gün = \"Cumartesi\"",
      "Eğer gün \"Cumartesi\" veya \"Pazar\" ise \"Hafta sonu\" yazın.",
    ],
    hints: [
      "|| bir ya da diğer koşul doğru olmalı diye kontrol eder.",
      "if (a || b) { } şekli kullanılır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "String tanımlı mı?", description: "gün değişkeni tanımlanmalı", expected: "gün", pattern: "gün|gun" },
      { id: "t2", name: "|| operatörü var mı?", description: "OR operatörü olmalı", expected: "||", pattern: "\\|\\|" },
      { id: "t3", name: "if var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
    ],
    status: "locked",
  },
  {
    id: "cond-6",
    title: "NOT Operatörü (!)",
    category: "conditionals",
    difficulty: "Kolay",
    description: "NOT operatörü ile değil anlamında koşul yazın.",
    instructions: [
      "Bool değişken tanımlayın: aktif = false",
      "Eğer aktif değilse \"Kapalı\" yazın.",
    ],
    hints: [
      "! operatörü koşulu tersine çevirir.",
      "if (!degisken) { } şekli kullanılır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "bool tanımlı mı?", description: "aktif = false olmalı", expected: "false", pattern: "false" },
      { id: "t2", name: "! operatörü var mı?", description: "NOT operatörü olmalı", expected: "!", pattern: "!" },
      { id: "t3", name: "if var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
    ],
    status: "locked",
  },
  {
    id: "cond-7",
    title: "Switch Temel",
    category: "conditionals",
    difficulty: "Kolay",
    description: "switch-case yapısını öğrenin.",
    instructions: [
      "Gün numarası tanımlayın: gun = 1",
      "switch-case kullanarak gün adını yazın (1=Pazartesi).",
    ],
    hints: [
      "switch (degisken) { case value: ... break; }",
      "default case yazılabilir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "switch var mı?", description: "switch yapısı olmalı", expected: "switch", pattern: "switch\\s*\\(" },
      { id: "t2", name: "case var mı?", description: "case yapısı olmalı", expected: "case", pattern: "case" },
      { id: "t3", name: "break var mı?", description: "break statement olmalı", expected: "break", pattern: "break" },
    ],
    status: "locked",
  },
  {
    id: "cond-8",
    title: "Ternary Operatörü",
    category: "conditionals",
    difficulty: "Kolay",
    description: "Ternary operatörü (? :) kullanmayı öğrenin.",
    instructions: [
      "İki sayı tanımlayın: a = 5, b = 10",
      "Ternary operatörü kullanarak büyük olanı bulun.",
      "Sonucu yazın.",
    ],
    hints: [
      "koşul ? doğruysa : yanlışsa",
      "int max = (a > b) ? a : b;",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişkenler tanımlı mı?", description: "a ve b tanımlanmalı", expected: "=", pattern: "=" },
      { id: "t2", name: "? : var mı?", description: "Ternary operatörü olmalı", expected: "?", pattern: "\\?" },
      { id: "t3", name: "Sonuç yazılmış mı?", description: "Console.WriteLine olmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "cond-9",
    title: "İçiçe If Yapısı",
    category: "conditionals",
    difficulty: "Kolay",
    description: "İçiçe if koşullarını kullanmayı öğrenin.",
    instructions: [
      "Yaş ve ehliyet değişkenleri tanımlayın.",
      "Önce yaş >= 18 kontrol edin, ardından ehliyet kontrol edin.",
      "Her iki şart da sağlanırsa \"Araba sürülebilir\" yazın.",
    ],
    hints: [
      "if içinde başka bir if yazılabilir.",
      "İçiçe yapılar karmaşık koşullar için kullanılır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Dış if var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
      { id: "t2", name: "İç if var mı?", description: "İçiçe if olmalı", expected: "if", pattern: "if.*if" },
      { id: "t3", name: "Console.WriteLine var mı?", description: "Yazdırma işlemi olmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "cond-10",
    title: "Sıfır Kontrolü",
    category: "conditionals",
    difficulty: "Kolay",
    description: "Sayının sıfır olup olmadığını kontrol edin.",
    instructions: [
      "Bir int değişken tanımlayın.",
      "Sıfıra eşit mi kontrol edin.",
      "Eğer sıfırsa \"Sıfır\", değilse \"Sıfır değil\" yazın.",
    ],
    hints: [
      "== 0 ile kontrol edilir.",
      "!= 0 ile sıfır olmadığı kontrol edilir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "int tanımlı mı?", description: "int değişkeni olmalı", expected: "int", pattern: "int" },
      { id: "t2", name: "== 0 var mı?", description: "== 0 koşulu olmalı", expected: "== 0", pattern: "==\\s*0" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Yazı çıktısı olmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },

  // CONDITIONALS - 10 ORTA (continuing pattern...)
  {
    id: "cond-11",
    title: "Karşılaştırma Zincirleme",
    category: "conditionals",
    difficulty: "Orta",
    description: "Birden fazla karşılaştırma yapmayı öğrenin.",
    instructions: [
      "Bir int tanımlayın: puan = 75",
      "if (puan >= 90) \"A\", else if (puan >= 80) \"B\", else if (puan >= 70) \"C\", else \"F\"",
    ],
    hints: [
      "else if birden fazla koşul için kullanılır.",
      "Sondan başa doğru kontrol edilir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "puan tanımlı mı?", description: "puan = 75 olmalı", expected: "puan", pattern: "puan\\s*=\\s*75" },
      { id: "t2", name: "if-else if var mı?", description: "else if yapısı olmalı", expected: "else if", pattern: "else\\s+if" },
      { id: "t3", name: "else var mı?", description: "son else olmalı", expected: "else", pattern: "else" },
    ],
    status: "locked",
  },
  {
    id: "cond-12",
    title: "String Karşılaştırması",
    category: "conditionals",
    difficulty: "Orta",
    description: "String karşılaştırmasında Case sensitivity öğrenin.",
    instructions: [
      "String değişken tanımlayın: ad = \"Ali\"",
      "Karşılaştırmada \"Ali\", \"ali\" kontrolü yapın.",
      "String.Equals() kullanarak case-insensitive karşılaştırma yapın.",
    ],
    hints: [
      "== case-sensitive karşılaştırır.",
      "String.Equals(a, b, StringComparison.OrdinalIgnoreCase)",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "String tanımlı mı?", description: "ad = \"Ali\" olmalı", expected: "ali", pattern: '"[Aa]li"' },
      { id: "t2", name: "String.Equals var mı?", description: "String.Equals kullanılmalı", expected: "String.Equals", pattern: "String\\.Equals" },
      { id: "t3", name: "if var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
    ],
    status: "locked",
  },
  {
    id: "cond-13",
    title: "Aralık Kontrolü",
    category: "conditionals",
    difficulty: "Orta",
    description: "Sayının belirli bir aralıkta olup olmadığını kontrol edin.",
    instructions: [
      "Sıcaklık değişkeni tanımlayın: sicaklik = 25",
      "Eğer 20 <= sicaklik <= 30 ise \"Konforlu\" yazın.",
    ],
    hints: [
      "Aralık kontrolü: (a >= 20 && a <= 30)",
      "&& operatörü her iki koşulu da kontrol eder.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sicaklik = 25 olmalı", expected: "sicaklik", pattern: "sicaklik\\s*=\\s*25" },
      { id: "t2", name: "Aralık kontrolü var mı?", description: ">= ve <= var mı?", expected: ">=", pattern: ">=.*<=" },
      { id: "t3", name: "if var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
    ],
    status: "locked",
  },
  {
    id: "cond-14",
    title: "Dış Alanından Dinamik Koşul",
    category: "conditionals",
    difficulty: "Orta",
    description: "Kullanıcı girişi ile dinamik koşul yazın.",
    instructions: [
      "Console.ReadLine() ile kullanıcıdan input alın.",
      "Input'u int'e dönüştürün: int.Parse()",
      "Sayının pozitif/negatif/sıfır olup olmadığını kontrol edin.",
    ],
    hints: [
      "int.Parse() string'i int'e dönüştürür.",
      "TryParse() daha güvenlidir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "ReadLine var mı?", description: "Console.ReadLine() kullanılmalı", expected: "ReadLine", pattern: "ReadLine" },
      { id: "t2", name: "Parse var mı?", description: "int.Parse() veya TryParse olmalı", expected: "Parse", pattern: "Parse" },
      { id: "t3", name: "if-else var mı?", description: "Koşul kontrolü olmalı", expected: "if", pattern: "if" },
    ],
    status: "locked",
  },
  {
    id: "cond-15",
    title: "Bool Metodu Çağırma",
    category: "conditionals",
    difficulty: "Orta",
    description: "Boolean döndüren metodu kullanmayı öğrenin.",
    instructions: [
      "String.IsNullOrEmpty() metodunu kullanın.",
      "Boş string kontrolü yapın.",
      "String dolu ise yazdırın, boş ise hata mesajı yazın.",
    ],
    hints: [
      "String.IsNullOrEmpty(string) bool döndürür.",
      "if (String.IsNullOrEmpty(x)) { } şekli kullanılır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "IsNullOrEmpty var mı?", description: "String.IsNullOrEmpty kullanılmalı", expected: "IsNullOrEmpty", pattern: "IsNullOrEmpty" },
      { id: "t2", name: "if var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
      { id: "t3", name: "String yazılı mı?", description: "String değişkeni olmalı", expected: "string", pattern: "string" },
    ],
    status: "locked",
  },
  {
    id: "cond-16",
    title: "Karşılaştırma Operatörleri",
    category: "conditionals",
    difficulty: "Orta",
    description: "Tüm karşılaştırma operatörlerini pratik edin.",
    instructions: [
      "Farklı karşılaştırma operatörleri: ==, !=, <, >, <=, >=",
      "Her biri için if koşulu yazın.",
      "Sonuçları yazdırın.",
    ],
    hints: [
      "== eşit, != eşit değil, < küçük, > büyük",
      "<= küçük eşit, >= büyük eşit",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Karşılaştırma var mı?", description: "En az iki karşılaştırma olmalı", expected: ">", pattern: ">=|<=|==|!=" },
      { id: "t2", name: "if var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
      { id: "t3", name: "Yazı çıktısı var mı?", description: "Console.WriteLine olmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "cond-17",
    title: "Başlangıç/Sonuç Kontrolü",
    category: "conditionals",
    difficulty: "Orta",
    description: "String'in başlangıç/sonuçunu kontrol edin.",
    instructions: [
      "String değişken: mesaj = \"Merhaba Dünya\"",
      "StartsWith() ile başlayıp başlamadığını kontrol edin.",
      "EndsWith() ile bitmesini kontrol edin.",
    ],
    hints: [
      "StartsWith(\"prefix\") metodunu kullanın.",
      "EndsWith(\"suffix\") metodunu kullanın.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "String tanımlı mı?", description: "mesaj değişkeni olmalı", expected: "mesaj", pattern: 'mesaj\\s*=\\s*"' },
      { id: "t2", name: "StartsWith var mı?", description: "StartsWith() kullanılmalı", expected: "StartsWith", pattern: "StartsWith" },
      { id: "t3", name: "EndsWith var mı?", description: "EndsWith() kullanılmalı", expected: "EndsWith", pattern: "EndsWith" },
    ],
    status: "locked",
  },
  {
    id: "cond-18",
    title: "Hata Yönetimi (try-catch)",
    category: "conditionals",
    difficulty: "Orta",
    description: "try-catch ile hata ele almayı öğrenin.",
    instructions: [
      "Console.ReadLine() ile sayı alın.",
      "int.Parse() ile dönüştürmeyi deneyin.",
      "Hata durumunda uygun mesaj gösterin.",
    ],
    hints: [
      "try { } catch { } yapısı kullanılır.",
      "FormatException hatası catch edilebilir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "try var mı?", description: "try bloğu olmalı", expected: "try", pattern: "try\\s*{" },
      { id: "t2", name: "catch var mı?", description: "catch bloğu olmalı", expected: "catch", pattern: "catch" },
      { id: "t3", name: "Parse var mı?", description: "Parse işlemi olmalı", expected: "Parse", pattern: "Parse" },
    ],
    status: "locked",
  },
  {
    id: "cond-19",
    title: "Çoklu If Koşulları",
    category: "conditionals",
    difficulty: "Orta",
    description: "Kompleks koşul yazıyla pratik yapın.",
    instructions: [
      "Notun harf karşılığını bulun.",
      "90+ = A, 80+ = B, 70+ = C, 60+ = D, <60 = F",
      "Çalışan bir sistem yazın.",
    ],
    hints: [
      "else if kullanarak sıralı kontrol yapın.",
      "En yüksek değerden başlayın.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "int değişken var mı?", description: "not değişkeni olmalı", expected: "int", pattern: "int" },
      { id: "t2", name: "else if var mı?", description: "Birden fazla else if olmalı", expected: "else if", pattern: "else\\s+if" },
      { id: "t3", name: "Harf atama var mı?", description: "Harf yazılı olmalı", expected: "string", pattern: '"[A-F]"' },
    ],
    status: "locked",
  },
  {
    id: "cond-20",
    title: "LogicalException Kontrolü",
    category: "conditionals",
    difficulty: "Orta",
    description: "Mantıksal hatalardan kaçınmayı öğrenin.",
    instructions: [
      "Yaş kontrolü yapın.",
      "if (yas >= 18 && yas < 65) yazın - çalışan yaşı",
      "if (yas < 18 || yas >= 65) yazın - çalışmayan yaşı",
    ],
    hints: [
      "Mantıksal hataları test ederek bulun.",
      "Sınır değerlerini kontrol edin.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Yaş tanımlı mı?", description: "yas değişkeni olmalı", expected: "yas", pattern: "yas" },
      { id: "t2", name: "İf koşulu var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
      { id: "t3", name: "&& veya || var mı?", description: "Mantıksal operatör olmalı", expected: "&&", pattern: "&&|\\|\\|" },
    ],
    status: "locked",
  },

  // CONDITIONALS - 5 ZOR
  {
    id: "cond-21",
    title: "İçiçe Switch",
    category: "conditionals",
    difficulty: "Zor",
    description: "İçiçe switch yapısını kullanmayı öğrenin.",
    instructions: [
      "Ülke ve şehir seçmek için iki switch yazın.",
      "İlk switch: Ülke (Türkiye, İngiltere)",
      "İçteki switch: Şehir (İstanbul, Ankara, Londra, Manchester)",
    ],
    hints: [
      "switch içinde başka switch yazılabilir.",
      "Örnek seçim: Ülke -> Şehir",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "İlk switch var mı?", description: "Dış switch olmalı", expected: "switch", pattern: "switch" },
      { id: "t2", name: "İç switch var mı?", description: "İçiçe switch olmalı", expected: "switch", pattern: "switch.*switch" },
      { id: "t3", name: "case var mı?", description: "case yapısı olmalı", expected: "case", pattern: "case" },
    ],
    status: "locked",
  },
  {
    id: "cond-22",
    title: "Koşul Optimization",
    category: "conditionals",
    difficulty: "Zor",
    description: "Koşul yazıyla performans iyileştirmesini öğrenin.",
    instructions: [
      "if (isOpen && getStatus() && checkValid()) şeklinde koşul yazın.",
      "Kısa devre değerlendirmesini (short-circuit) anladığınızı gösterin.",
      "Yorum ekleyin.",
    ],
    hints: [
      "İlk yanlış değer bulunduğunda kontrol durur.",
      "Pahalı işlemler sona bırakılır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "bool tanımlı mı?", description: "bool değişkenleri olmalı", expected: "bool", pattern: "bool" },
      { id: "t2", name: "&& var mı?", description: "AND operatörü olmalı", expected: "&&", pattern: "&&" },
      { id: "t3", name: "if var mı?", description: "if koşulu olmalı", expected: "if", pattern: "if" },
    ],
    status: "locked",
  },
  {
    id: "cond-23",
    title: "Enum ile Koşul",
    category: "conditionals",
    difficulty: "Zor",
    description: "Enum ile güvenli koşul yazılışını öğrenin.",
    instructions: [
      "enum Status { Active, Inactive, Pending } tanımlayın.",
      "Status değişken oluşturun.",
      "Koşul kontrol edin: if (status == Status.Active)",
    ],
    hints: [
      "Enum güvenli tür kontrol sağlar.",
      "String yerine enum kullanılır.",
    ],
    starterCode: `using System;

class Program
{
    enum Status { Active, Inactive, Pending }
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "enum var mı?", description: "enum tanımlanmalı", expected: "enum", pattern: "enum\\s+Status" },
      { id: "t2", name: "Değişken atanmış mı?", description: "Status değişkeni olmalı", expected: "Status", pattern: "Status\\s+\\w+\\s*=" },
      { id: "t3", name: "== kontrol var mı?", description: "Enum karşılaştırması olmalı", expected: "Status.", pattern: "Status\\." },
    ],
    status: "locked",
  },
  {
    id: "cond-24",
    title: "Ternary Zincirleme",
    category: "conditionals",
    difficulty: "Zor",
    description: "Ternary operatörü ile zincirleme kontrol yapın.",
    instructions: [
      "Not not'a göre harf döndüren ternary yazın.",
      "90+ = A, 80+ = B, 70+ = C, else = F",
      "Zincirleme ternary: (not >= 90) ? \"A\" : (not >= 80) ? \"B\" : ...",
    ],
    hints: [
      "Ternary operatörler zincirlenerek kullanılabilir.",
      "if-else yerine daha kompakt yazılır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "? : var mı?", description: "Ternary operatörü olmalı", expected: "?", pattern: "\\?" },
      { id: "t2", name: "Zincirleme var mı?", description: "Birden fazla ? : olmalı", expected: "?", pattern: "\\?.*:\\s*\\(" },
      { id: "t3", name: "Çıktı yazılmış mı?", description: "Sonuç atanmalı", expected: "=", pattern: "=" },
    ],
    status: "locked",
  },
  {
    id: "cond-25",
    title: "Null Coalescing (??)",
    category: "conditionals",
    difficulty: "Zor",
    description: "Null coalescing operatörü kullanmayı öğrenin.",
    instructions: [
      "Nullable string: string? ad = null;",
      "Null coalescing: ad = ad ?? \"Bilinmeyen\";",
      "Sonucu yazdırın.",
    ],
    hints: [
      "?? operatörü null ise alternatif değer döndürür.",
      "Kısa yazıştır if-else yerine.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Nullable tanımlı mı?", description: "string? olmalı", expected: "?", pattern: "string\\?" },
      { id: "t2", name: "?? operatörü var mı?", description: "Null coalescing olmalı", expected: "??", pattern: "\\?\\?" },
      { id: "t3", name: "Atama var mı?", description: "= olmalı", expected: "=", pattern: "=" },
    ],
    status: "locked",
  },

];

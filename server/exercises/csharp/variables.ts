import type { Exercise } from "@shared/schema";

export const variablesExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "cs-var-1",
    title: "İlk Integer Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "C# dilinde integer (tam sayı) türünde bir değişken tanımlayın.",
    instructions: [
      "int türünde 'sayi' adlı bir değişken tanımlayın",
      "Değeri 42 ile başlatın",
      "Console.WriteLine ile ekrana yazdırın"
    ],
    hints: [
      "int anahtar kelimesi tam sayılar için kullanılır",
      "Syntax: int degiskenAdi = deger;",
      "Console.WriteLine(); fonksiyonu ekrana yazı yazdırır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "int türünde mi?", description: "int türü kullanıldı mı?", expected: "int", pattern: "int\\s+sayi" },
      { id: "t2", name: "42 değeri atandı mı?", description: "42 ile başlatıldı mı?", expected: "= 42", pattern: "sayi\\s*=\\s*42" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "in_progress"
  },
  {
    id: "cs-var-2",
    title: "String Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Metin (string) türünde bir değişken tanımlayın.",
    instructions: [
      "string türünde 'isim' adlı bir değişken tanımlayın",
      "Değeri \"Ahmet\" ile başlatın",
      "Console.WriteLine ile ekrana yazdırın"
    ],
    hints: [
      "string anahtar kelimesi metin için kullanılır",
      "Metinler çift tırnak içinde yazılır: \"metin\"",
      "Syntax: string degiskenAdi = \"deger\";"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "string türünde mi?", description: "string türü kullanıldı mı?", expected: "string", pattern: "string\\s+isim" },
      { id: "t2", name: "Ahmet değeri atandı mı?", description: "Ahmet değeri atandı mı?", expected: "Ahmet", pattern: "isim\\s*=\\s*\"Ahmet\"" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-3",
    title: "Double Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Ondalık sayılar için double türü kullanın.",
    instructions: [
      "double türünde 'fiyat' adlı bir değişken tanımlayın",
      "Değeri 19.99 ile başlatın",
      "Console.WriteLine ile ekrana yazdırın"
    ],
    hints: [
      "double anahtar kelimesi ondalık sayılar için kullanılır",
      "Ondalık sayılar nokta ile yazılır: 19.99",
      "Syntax: double degiskenAdi = 19.99;"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "double türünde mi?", description: "double türü kullanıldı mı?", expected: "double", pattern: "double\\s+fiyat" },
      { id: "t2", name: "19.99 değeri atandı mı?", description: "19.99 değeri atandı mı?", expected: "19.99", pattern: "fiyat\\s*=\\s*19\\.99" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-4",
    title: "Boolean Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Mantıksal değerler (true/false) için bool türü kullanın.",
    instructions: [
      "bool türünde 'aktif' adlı bir değişken tanımlayın",
      "Değeri true ile başlatın",
      "Console.WriteLine ile ekrana yazdırın"
    ],
    hints: [
      "bool anahtar kelimesi mantıksal değerler için kullanılır",
      "Değer sadece true veya false olabilir",
      "Syntax: bool degiskenAdi = true;"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "bool türünde mi?", description: "bool türü kullanıldı mı?", expected: "bool", pattern: "bool\\s+aktif" },
      { id: "t2", name: "true değeri atandı mı?", description: "true değeri atandı mı?", expected: "true", pattern: "aktif\\s*=\\s*true" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-5",
    title: "Char Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Tek bir karakter için char türü kullanın.",
    instructions: [
      "char türünde 'harf' adlı bir değişken tanımlayın",
      "Değeri 'A' ile başlatın (tek tırnak içinde)",
      "Console.WriteLine ile ekrana yazdırın"
    ],
    hints: [
      "char anahtar kelimesi tek karakter için kullanılır",
      "Karakterler tek tırnak içinde yazılır: 'A'",
      "Syntax: char degiskenAdi = 'A';"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "char türünde mi?", description: "char türü kullanıldı mı?", expected: "char", pattern: "char\\s+harf" },
      { id: "t2", name: "'A' değeri atandı mı?", description: "'A' değeri atandı mı?", expected: "'A'", pattern: "harf\\s*=\\s*'A'" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-6",
    title: "Başlangıç Değeri ile Tanımlama",
    category: "variables",
    difficulty: "Kolay",
    description: "Değişkeni tanımlarken hemen başlangıç değeri verin.",
    instructions: [
      "int türünde 'x' değişkenini 100 ile başlatın",
      "int türünde 'y' değişkenini 200 ile başlatın",
      "Her ikisini de topunu ekrana yazdırın"
    ],
    hints: [
      "Değişkeni tanımlamak ve değer atamak aynı satırda yapılabilir",
      "int x = 100; int y = 200;",
      "Sonra x + y işlemini yazdırabilirsiniz"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "x değişkeni atandı mı?", description: "x = 100", expected: "= 100", pattern: "x\\s*=\\s*100" },
      { id: "t2", name: "y değişkeni atandı mı?", description: "y = 200", expected: "= 200", pattern: "y\\s*=\\s*200" },
      { id: "t3", name: "Toplama yapıldı mı?", description: "x + y toplamı", expected: "+", pattern: "x\\s*\\+\\s*y" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-7",
    title: "Long Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Çok büyük tam sayılar için long türü kullanın.",
    instructions: [
      "long türünde 'buyuSayi' adlı bir değişken tanımlayın",
      "Değeri 9223372036854775807 ile başlatın",
      "Console.WriteLine ile ekrana yazdırın"
    ],
    hints: [
      "long anahtar kelimesi çok büyük tam sayılar için kullanılır",
      "long int'ten daha geniş bir aralığı destekler",
      "Syntax: long degiskenAdi = 9223372036854775807;"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "long türünde mi?", description: "long türü kullanıldı mı?", expected: "long", pattern: "long\\s+buyuSayi" },
      { id: "t2", name: "Değer atandı mı?", description: "Büyük sayı atandı mı?", expected: "9223372036854775807", pattern: "buyuSayi\\s*=\\s*9223372036854775807" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-8",
    title: "Float Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Ondalık sayılar için float türü kullanın (double'dan daha az kesin).",
    instructions: [
      "float türünde 'pi' adlı bir değişken tanımlayın",
      "Değeri 3.14f ile başlatın (f soneki önemli!)",
      "Console.WriteLine ile ekrana yazdırın"
    ],
    hints: [
      "float anahtar kelimesi ondalık sayılar için kullanılır",
      "Float değerler sonunda 'f' ile bitmelidir: 3.14f",
      "Syntax: float degiskenAdi = 3.14f;"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "float türünde mi?", description: "float türü kullanıldı mı?", expected: "float", pattern: "float\\s+pi" },
      { id: "t2", name: "3.14f değeri atandı mı?", description: "3.14f değeri atandı mı?", expected: "f", pattern: "pi\\s*=\\s*3\\.14f" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-9",
    title: "Byte Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "0-255 arasındaki değerler için byte türü kullanın.",
    instructions: [
      "byte türünde 'yas' adlı bir değişken tanımlayın",
      "Değeri 25 ile başlatın",
      "Console.WriteLine ile ekrana yazdırın"
    ],
    hints: [
      "byte anahtar kelimesi 0-255 arasındaki değerler için kullanılır",
      "Depolama alanı en az olan tam sayı türüdür",
      "Syntax: byte degiskenAdi = 25;"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "byte türünde mi?", description: "byte türü kullanıldı mı?", expected: "byte", pattern: "byte\\s+yas" },
      { id: "t2", name: "25 değeri atandı mı?", description: "25 değeri atandı mı?", expected: "25", pattern: "yas\\s*=\\s*25" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-10",
    title: "Birden Fazla Değişken Tanımlama",
    category: "variables",
    difficulty: "Kolay",
    description: "Aynı satırda birden fazla değişken tanımlayın.",
    instructions: [
      "int türünde üç değişken tanımlayın: a=5, b=10, c=15",
      "Hepsini topla ve ekrana yazdır",
      "Sonuç: 30"
    ],
    hints: [
      "Aynı türdeki değişkenler virgülle ayırarak tanımlanabilir",
      "int a = 5, b = 10, c = 15;",
      "a + b + c sonucunu yazdırabilirsiniz"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Üç değişken mi?", description: "a, b, c tanımlandı mı?", expected: ",", pattern: "[abc]\\s*=" },
      { id: "t2", name: "Virgülle ayrılmış mı?", description: "int a = 5, b = 10, c = 15", expected: ",", pattern: ",.*," },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "cs-var-11",
    title: "Değişkeni Yeniden Atama",
    category: "variables",
    difficulty: "Orta",
    description: "Bir değişkene yeni bir değer atayın (değeri değiştirin).",
    instructions: [
      "int x = 10; ile başlayın",
      "Sonra x = 20; ile değeri değiştirin",
      "Son değeri ekrana yazdırın"
    ],
    hints: [
      "Değişkenler oluşturulduktan sonra değerleri değiştirilebilir",
      "x = 10; daha sonra x = 20; yazabilirsiniz",
      "Yeniden atamada tür yazmanıza gerek yoktur"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "İlk atama var mı?", description: "x = 10", expected: "10", pattern: "x\\s*=\\s*10" },
      { id: "t2", name: "İkinci atama var mı?", description: "x = 20", expected: "20", pattern: "x\\s*=\\s*20" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-12",
    title: "Const (Sabit) Değişken",
    category: "variables",
    difficulty: "Orta",
    description: "const anahtar kelimesi ile değiştirilemeyen bir değer tanımlayın.",
    instructions: [
      "const double PI = 3.14159; ile PI sabitini tanımlayın",
      "Bunu bir hesaplamada kullanın (daire alanı: PI * r * r)",
      "Sonucu ekrana yazdırın"
    ],
    hints: [
      "const ile tanımlanan değerler değiştirilemez",
      "const int deger = 42; şeklinde yazılır",
      "Genellikle büyük harfle yazılır: PI, MAX_VALUE"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "const kullanıldı mı?", description: "const anahtar kelimesi var mı?", expected: "const", pattern: "const" },
      { id: "t2", name: "PI tanımlandı mı?", description: "PI = 3.14159", expected: "3.14159", pattern: "PI\\s*=\\s*3\\.14159" },
      { id: "t3", name: "Hesaplama yapıldı mı?", description: "PI ile hesaplama", expected: "*", pattern: "\\*" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-13",
    title: "Örtülü Tür Dönüşümü",
    category: "variables",
    difficulty: "Orta",
    description: "Daha küçük tür otomatik olarak büyük türe dönüştürülür.",
    instructions: [
      "int x = 10; tanımlayın",
      "double y = x; ile int'i double'a dönüştürün",
      "y değerini ekrana yazdırın"
    ],
    hints: [
      "byte → short → int → long → float → double otomatik dönüşür",
      "Daha küçük turden daha büyük türe güvenli dönüşümdür",
      "int x = 10; double y = x; geçerlidir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "int tanımlandı mı?", description: "int x", expected: "int", pattern: "int\\s+x" },
      { id: "t2", name: "double atama yapıldı mı?", description: "double y = x", expected: "double", pattern: "double\\s+y\\s*=\\s*x" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-14",
    title: "Açık Tür Dönüşümü (Cast)",
    category: "variables",
    difficulty: "Orta",
    description: "Veriyi daha küçük türe dönüştürmek için cast işlemi yapın.",
    instructions: [
      "double pi = 3.14159; tanımlayın",
      "int sonuc = (int)pi; ile cast yapın",
      "sonuc değerini ekrana yazdırın (3 olmalı)"
    ],
    hints: [
      "Syntax: (hedefTip)degisken",
      "(int)3.99 → 3 (ondalık kısım kesilir)",
      "(double)10 → 10.0"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "double tanımlandı mı?", description: "double pi", expected: "double", pattern: "double\\s+pi" },
      { id: "t2", name: "Cast yapıldı mı?", description: "(int)", expected: "(int)", pattern: "\\(int\\)" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-15",
    title: "Değişken Adlandırma Kuralları",
    category: "variables",
    difficulty: "Orta",
    description: "Doğru C# değişken adlandırma kurallarını öğrenin.",
    instructions: [
      "camelCase ile: ogrenciAdi, telefonNumarasi",
      "Başında sayı olamaz, sadece harf veya alt çizgi",
      "Ayrılan kelimeler büyük harfle yazılır"
    ],
    hints: [
      "Yanlış: 123isim, ogrenci-adi, ogrenci adi",
      "Doğru: ogrenciAdi, telefonNumarasi, _gizliDegisken",
      "C# değişkenleri case-sensitive'dir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "camelCase var mı?", description: "camelCase adlandırma", expected: "camelCase", pattern: "[a-z]+[A-Z][a-z]+" },
      { id: "t2", name: "Harf başlayan mı?", description: "Adlar harfle başlamalı", expected: "başla", pattern: "[a-zA-Z]" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-16",
    title: "Varsayılan Değerler",
    category: "variables",
    difficulty: "Orta",
    description: "Başlangıç değeri vermezsek ne olur?",
    instructions: [
      "int x; ve double y; tanımlayın (başlangıç değeri yok)",
      "Başlangıç değerleri: int → 0, double → 0.0",
      "Değerleri ekrana yazdırın"
    ],
    hints: [
      "Sayısal türler başlangıçta 0 olur",
      "bool başlangıçta false olur",
      "string başlangıçta null olur"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x;
        x = 0; // veya başka bir değer
        
    }
}`,
    testCases: [
      { id: "t1", name: "int tanımlı mı?", description: "int x", expected: "int", pattern: "int\\s+x" },
      { id: "t2", name: "double tanımlı mı?", description: "double y", expected: "double", pattern: "double\\s+y" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-17",
    title: "Değişken Kapsamı (Scope)",
    category: "variables",
    difficulty: "Orta",
    description: "Blok içinde tanımlanan değişkenlerin kapsamını anlayın.",
    instructions: [
      "Main içinde x = 10 tanımlayın",
      "if bloğu içinde y = 20 tanımlayın",
      "y'yi bloğun dışında kullanmaya çalışın (hata olmalı)"
    ],
    hints: [
      "Değişkenler tanımlandığı blokta kullanılabilir",
      "Blok dışında erişilemeyen değişkenler vardır",
      "Scope = erişim bölgesi"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int x = 10;
        if (x > 5)
        {
            
        }
    }
}`,
    testCases: [
      { id: "t1", name: "if bloğu var mı?", description: "if", expected: "if", pattern: "if\\s*\\(" },
      { id: "t2", name: "x = 10 tanımlandı mı?", description: "int x = 10", expected: "10", pattern: "x\\s*=\\s*10" },
      { id: "t3", name: "Blok içinde değişken mi?", description: "Blok içinde değişken tanımlama", expected: "{", pattern: "\\{" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-18",
    title: "Değişken Gölgelenmesi",
    category: "variables",
    difficulty: "Orta",
    description: "Dış ve iç kapsamda aynı adlı değişkenler.",
    instructions: [
      "int sayi = 5; (dış scope)",
      "if içinde int sayi = 10; (iç scope)",
      "Her iki değeri de yazdırın - ikinci 10 gösterir"
    ],
    hints: [
      "İç scope'taki değişken dış scope'takini gölgeler",
      "Blok dışında tekrar dış scope'taki değer görülür",
      "Kod karışıklaştırmak için tavsiye edilmez"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayi = 5;
        {
            
        }
    }
}`,
    testCases: [
      { id: "t1", name: "Dış değişken var mı?", description: "int sayi = 5", expected: "5", pattern: "sayi\\s*=\\s*5" },
      { id: "t2", name: "İç blok var mı?", description: "İç scope", expected: "{", pattern: "\\{" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-19",
    title: "var Anahtar Kelimesi",
    category: "variables",
    difficulty: "Orta",
    description: "Tür otomatik çıkarımı: var kullanarak tür otomatik belirlenir.",
    instructions: [
      "var x = 10; yazın (tür int'e çıkarılır)",
      "var isim = 'Ali'; yazın (tür string'e çıkarılır)",
      "Değerleri ekrana yazdırın"
    ],
    hints: [
      "var kullanıldığında tür sağ tarafından çıkarılır",
      "var x = 10; → int x = 10; ile aynı",
      "C# 3.0+ özelliğidir"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "var kullanıldı mı?", description: "var", expected: "var", pattern: "var\\s+" },
      { id: "t2", name: "Atama yapıldı mı?", description: "var x = 10", expected: "=", pattern: "=\\s*" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-20",
    title: "Referans Türüne Giriş",
    category: "variables",
    difficulty: "Orta",
    description: "string bir referans türüdür - değer türü değil.",
    instructions: [
      "string str1 = 'Merhaba';",
      "string str2 = str1;",
      "str1 değiştirin, str2 değişse de değişmez (immutable)"
    ],
    hints: [
      "Değer türleri: int, double, bool, char",
      "Referans türleri: string, class, array",
      "String immutable'dır (değiştirilmez)"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string str1 = "Merhaba";
        string str2 = str1;
        
    }
}`,
    testCases: [
      { id: "t1", name: "string tanımlandı mı?", description: "string", expected: "string", pattern: "string" },
      { id: "t2", name: "İki string var mı?", description: "str1 ve str2", expected: "str", pattern: "str[12]" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "cs-var-21",
    title: "Overflow İşlemi",
    category: "variables",
    difficulty: "Zor",
    description: "Bir türün maksimum değerini aşan tür dönüşümü.",
    instructions: [
      "int maxInt = int.MaxValue;",
      "long sonuc = (long)maxInt + 1;",
      "Sonucu yazdırın (overflow olmaz)"
    ],
    hints: [
      "int.MaxValue = 2147483647",
      "int.MinValue = -2147483648",
      "long daha geniş bir aralıktır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "MaxValue var mı?", description: "int.MaxValue", expected: "MaxValue", pattern: "int\\.MaxValue" },
      { id: "t2", name: "long kullanıldı mı?", description: "long türü", expected: "long", pattern: "long" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-22",
    title: "Nullable Türler",
    category: "variables",
    difficulty: "Zor",
    description: "Null değer tutabilen değer türleri: int?, double?, bool?",
    instructions: [
      "int? x = null; tanımlayın",
      "int? y = 42; tanımlayın",
      "Her ikisini de kontrol edin (HasValue özelliği)"
    ],
    hints: [
      "Soru işareti ile türü nullable yapar",
      "int? → int veya null",
      "HasValue ile null kontrol yapılır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Nullable türü var mı?", description: "?", expected: "?", pattern: "\\?" },
      { id: "t2", name: "null atama yapıldı mı?", description: "= null", expected: "null", pattern: "=\\s*null" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-23",
    title: "Dinamik Tür (dynamic)",
    category: "variables",
    difficulty: "Zor",
    description: "Tür kontrolü runtime'da yapılır.",
    instructions: [
      "dynamic x = 10; tanımlayın",
      "Sonra x = 'Merhaba'; atayın",
      "Tür değişimi gösterir"
    ],
    hints: [
      "dynamic ile tür runtime'da belirlenir",
      "Performans maliyeti vardır",
      "Genellikle C# önerisine karşıtır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "dynamic kullanıldı mı?", description: "dynamic", expected: "dynamic", pattern: "dynamic\\s+" },
      { id: "t2", name: "Atama yapıldı mı?", description: "dynamic x = 10", expected: "=", pattern: "=\\s*" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-24",
    title: "Yapı Parçalarına Atama (Destructuring)",
    category: "variables",
    difficulty: "Zor",
    description: "Tuple veya yapı elemanlarını ayrı değişkenlere atayın.",
    instructions: [
      "var (x, y) = (10, 20); ile destructuring yapın",
      "x ve y değerlerini yazdırın",
      "C# 7.0+ özelliği"
    ],
    hints: [
      "Syntax: var (a, b) = (deger1, deger2);",
      "Tuple kullanarak birden fazla değeri döndürebilirsiniz",
      "Destructuring okunabilirliği artırır"
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Destructuring var mı?", description: "var (x, y)", expected: "(", pattern: "\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\)" },
      { id: "t2", name: "Tuple ataması var mı?", description: "= (10, 20)", expected: "(", pattern: "=\\s*\\(\\s*\\d+" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-var-25",
    title: "Pattern Matching ile Tür Kontrolü",
    category: "variables",
    difficulty: "Zor",
    description: "Pattern matching kullanarak tür kontrolü ve değer atama.",
    instructions: [
      "object obj = 42; tanımlayın",
      "if (obj is int sayi) { } ile pattern matching yapın",
      "sayi değerini kullanın"
    ],
    hints: [
      "Syntax: if (obj is Tip degisken) { }",
      "C# 7.0+ özelliğidir",
      "Tür kontrolü ve dönüşüm aynı anda yapılır"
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
      { id: "t2", name: "object tanımlandı mı?", description: "object obj = 42", expected: "object", pattern: "object\\s+obj" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  }
];

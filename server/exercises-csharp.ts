import type { Exercise, TestCase } from "@shared/schema";

export const csharpExercises: Exercise[] = [
  // VARIABLES - 10 KOLAY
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
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sayi değişkeni int türünde tanımlanmalı", expected: "int sayi", pattern: "int\\s+sayi\\s*=" },
      { id: "t2", name: "Değer doğru mu?", description: "sayi değişkeni 42 değerine sahip olmalı", expected: "42", pattern: "sayi\\s*=\\s*42" },
      { id: "t3", name: "Çıktı doğru mu?", description: "Konsola sayi yazdırılmalı", expected: "Console.WriteLine(sayi)", pattern: "Console\\.WriteLine\\s*\\(\\s*sayi\\s*\\)" },
    ],
    status: "in_progress",
  },
  {
    id: "var-2",
    title: "String Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Metin türünde değişken kullanmayı öğrenin.",
    instructions: ["Bir `string` türünde değişken tanımlayın ve adını `mesaj` koyun.", 'Bu değişkene "Merhaba C#!" değerini atayın.', "Değişkeni konsola yazdırın."],
    hints: ["string anahtar kelimesi metinler için kullanılır.", 'Metinler çift tırnak içinde yazılır: "metin"'],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "mesaj değişkeni string türünde tanımlanmalı", expected: "string mesaj", pattern: "string\\s+mesaj\\s*=" },
      { id: "t2", name: "Değer doğru mu?", description: 'Değer "Merhaba C#!" olmalı', expected: '"Merhaba C#!"', pattern: '"Merhaba C#!"' },
      { id: "t3", name: "Çıktı doğru mu?", description: "Konsola mesaj yazdırılmalı", expected: "Console.WriteLine(mesaj)", pattern: "Console\\.WriteLine\\s*\\(\\s*mesaj\\s*\\)" },
    ],
    status: "in_progress",
  },
  {
    id: "var-3",
    title: "Double Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Ondalık sayıları kullanmayı öğrenin.",
    instructions: ["Bir `double` türünde değişken tanımlayın ve adını `fiyat` koyun.", "Bu değişkene `19.99` değerini atayın.", "Değişkeni konsola yazdırın."],
    hints: ["double türü ondalık sayılar için kullanılır.", "Ondalık sayılar nokta ile yazılır."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "fiyat değişkeni double türünde tanımlanmalı", expected: "double fiyat", pattern: "double\\s+fiyat\\s*=" },
      { id: "t2", name: "Değer doğru mu?", description: "fiyat değişkeni 19.99 değerine sahip olmalı", expected: "19.99", pattern: "19\\.99" },
      { id: "t3", name: "Çıktı doğru mu?", description: "Konsola fiyat yazdırılmalı", expected: "Console.WriteLine(fiyat)", pattern: "Console\\.WriteLine\\s*\\(\\s*fiyat\\s*\\)" },
    ],
    status: "locked",
  },
  {
    id: "var-4",
    title: "Boolean Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Doğru/yanlış değerlerini kullanmayı öğrenin.",
    instructions: ["Bir `bool` türünde değişken tanımlayın ve adını `aktif` koyun.", "Bu değişkene `true` değerini atayın.", "Değişkeni konsola yazdırın."],
    hints: ["bool türü true veya false değerini tutar.", "bool değişkenleri koşul kontrolü için kullanılır."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "aktif değişkeni bool türünde tanımlanmalı", expected: "bool aktif", pattern: "bool\\s+aktif\\s*=" },
      { id: "t2", name: "Değer doğru mu?", description: "aktif değişkeni true değerine sahip olmalı", expected: "true", pattern: "aktif\\s*=\\s*true" },
      { id: "t3", name: "Çıktı doğru mu?", description: "Konsola aktif yazdırılmalı", expected: "Console.WriteLine(aktif)", pattern: "Console\\.WriteLine\\s*\\(\\s*aktif\\s*\\)" },
    ],
    status: "locked",
  },
  {
    id: "var-5",
    title: "Birden Fazla Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Aynı türde birden fazla değişken tanımlayın.",
    instructions: ["İki `int` değişken tanımlayın: `x` ve `y`.", "x'e 10, y'ye 20 atayın.", "Her ikisini de konsola yazdırın."],
    hints: ["Birden fazla değişken virgülle ayrılabilir: int x = 10, y = 20;", "Veya ayrı satırlarda yazılabilirler."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "x tanımlı mı?", description: "x değişkeni tanımlanmalı", expected: "int x", pattern: "int\\s+x\\s*=" },
      { id: "t2", name: "y tanımlı mı?", description: "y değişkeni tanımlanmalı", expected: "int y", pattern: "int\\s+y\\s*=" },
      { id: "t3", name: "Çıktı doğru mu?", description: "x ve y yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine.*x.*Console\\.WriteLine.*y|Console\\.WriteLine.*y.*Console\\.WriteLine.*x" },
    ],
    status: "locked",
  },
  {
    id: "var-6",
    title: "Değişken Türü Değiştirme",
    category: "variables",
    difficulty: "Kolay",
    description: "Bir değişkenin türünü dönüştürmeyi öğrenin.",
    instructions: ["Bir `int` değişken tanımlayın ve 100 atayın.", "Bunu bir `double` değişkenine dönüştürün.", "Double değişkeni konsola yazdırın."],
    hints: ["int türü otomatik olarak double'a dönüştürülebilir.", "(double) casting operatörü kullanılabilir."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "int tanımlı mı?", description: "int değişkeni tanımlanmalı", expected: "int", pattern: "int\\s+\\w+\\s*=\\s*100" },
      { id: "t2", name: "double tanımlı mı?", description: "double değişkeni tanımlanmalı", expected: "double", pattern: "double" },
      { id: "t3", name: "Dönüşüm yapılmış mı?", description: "Dönüştürme yapılmalı", expected: "=", pattern: "double\\s+\\w+\\s*=" },
    ],
    status: "locked",
  },
  {
    id: "var-7",
    title: "Değişken Adlandırma",
    category: "variables",
    difficulty: "Kolay",
    description: "Doğru değişken adlandırma kurallarını öğrenin.",
    instructions: ["CamelCase stilinde bir değişken tanımlayın: `ogrenciAdi`.", "Buna bir isim atayın.", "Konsola yazdırın."],
    hints: ["CamelCase: İlk harf küçük, sonraki sözcükler büyük harfle başlar.", "Değişken adları harf, rakam veya _ içerebilir."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Adlandırma doğru mu?", description: "ogrenciAdi değişkeni tanımlanmalı", expected: "ogrenciAdi", pattern: "ogrenciAdi\\s*=" },
      { id: "t2", name: "String atanmış mı?", description: "String değeri atanmalı", expected: "string", pattern: '"[^"]*"' },
      { id: "t3", name: "Çıktı doğru mu?", description: "Konsola yazdırılmalı", expected: "Console.WriteLine(ogrenciAdi)", pattern: "Console\\.WriteLine\\s*\\(\\s*ogrenciAdi\\s*\\)" },
    ],
    status: "locked",
  },
  {
    id: "var-8",
    title: "Sabit Değişken (Constant)",
    category: "variables",
    difficulty: "Kolay",
    description: "Değişmeyen değişkenleri (constant) tanımlamayı öğrenin.",
    instructions: ["Pi sayısı için bir const tanımlayın: `const double PI = 3.14;`", "Bu sabiti kullanarak bir dairenin alanını hesaplayın (yarıçap = 5).", "Sonucu konsola yazdırın."],
    hints: ["const keyword ile değişken tanımlandığında sonra değiştirilmez.", "Math.PI veya manuel olarak 3.14 yazılabilir."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Const tanımlı mı?", description: "const double PI tanımlanmalı", expected: "const double PI", pattern: "const\\s+double\\s+PI" },
      { id: "t2", name: "Hesaplama yapılmış mı?", description: "Alan hesaplamada PI kullanılmalı", expected: "PI", pattern: "PI\\s*\\*" },
      { id: "t3", name: "Çıktı doğru mu?", description: "Sonuç yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "var-9",
    title: "Char Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Tek bir karakter depolayın.",
    instructions: ["Bir `char` türünde değişken tanımlayın ve adını `harf` koyun.", 'Buna \'A\' değerini atayın.', "Konsola yazdırın."],
    hints: ["char türü tek bir karakter tutar.", "Karakterler tek tırnak içinde yazılır: 'A'"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "char tanımlı mı?", description: "harf değişkeni char türünde tanımlanmalı", expected: "char harf", pattern: "char\\s+harf\\s*=" },
      { id: "t2", name: "Değer doğru mu?", description: "harf değişkeni 'A' değerine sahip olmalı", expected: "'A'", pattern: "'A'" },
      { id: "t3", name: "Çıktı doğru mu?", description: "Konsola harf yazdırılmalı", expected: "Console.WriteLine(harf)", pattern: "Console\\.WriteLine\\s*\\(\\s*harf\\s*\\)" },
    ],
    status: "locked",
  },
  {
    id: "var-10",
    title: "Değişken Başlatma",
    category: "variables",
    difficulty: "Kolay",
    description: "Değişken başlatma işlemini öğrenin.",
    instructions: ["Bir `int` değişken tanımlayın ve hemen 100 atayın.", "Bir `string` değişken tanımlayın ve hemen \"Test\" atayın.", "Her ikisini de konsola yazdırın."],
    hints: ["Değişken tanımlama ve atama aynı satırda yapılabilir.", "Başlatma deklarasyondan hemen sonra yapılabilir."],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "int başlatılmış mı?", description: "int değişkeni başlatılmalı", expected: "int", pattern: "int\\s+\\w+\\s*=\\s*100" },
      { id: "t2", name: "string başlatılmış mı?", description: "string değişkeni başlatılmalı", expected: "string", pattern: 'string\\s+\\w+\\s*=\\s*"Test"' },
      { id: "t3", name: "Çıktı doğru mu?", description: "Her ikisi de yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },

  // VARIABLES - 10 ORTA
  {
    id: "var-11",
    title: "String Birleştirme (Concatenation)",
    category: "variables",
    difficulty: "Orta",
    description: "String birleştirmeyi (concatenation) öğrenin.",
    instructions: [
      "İki string değişken tanımlayın: `isim` ve `soyisim`.",
      "`isim = \"Ahmet\"` ve `soyisim = \"Yilmaz\"`",
      "Bunları birleştirerek tam adı bir değişkene atayın.",
      "Sonucu konsola yazdırın.",
    ],
    hints: [
      "String birleştirme için + operatörü kullanılır.",
      "String interpolation ($\"...\") da kullanılabilir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "isim tanımlı mı?", description: "isim değişkeni tanımlanmalı", expected: "isim", pattern: "isim\\s*=" },
      { id: "t2", name: "soyisim tanımlı mı?", description: "soyisim değişkeni tanımlanmalı", expected: "soyisim", pattern: "soyisim\\s*=" },
      { id: "t3", name: "Birleştirme yapılmış mı?", description: "İki string birleştirilmeli", expected: "+", pattern: "\\+|\\$\\\"{" },
    ],
    status: "locked",
  },
  {
    id: "var-12",
    title: "Aritmetik İşlemler",
    category: "variables",
    difficulty: "Orta",
    description: "Değişkenlerle matematiksel işlem yapın.",
    instructions: [
      "Üç int değişken tanımlayın: `a`, `b`, `c`.",
      "`a = 50`, `b = 30` atayın.",
      "`c` değişkenine `a + b` işleminin sonucunu atayın.",
      "Sonucu konsola yazdırın.",
    ],
    hints: [
      "Matematiksel operatörler: +, -, *, /, %",
      "İşlem sırası: Çarpma/Bölme önce, Toplama/Çıkarma sonra.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "a tanımlı mı?", description: "a = 50 olmalı", expected: "a = 50", pattern: "a\\s*=\\s*50" },
      { id: "t2", name: "b tanımlı mı?", description: "b = 30 olmalı", expected: "b = 30", pattern: "b\\s*=\\s*30" },
      { id: "t3", name: "İşlem yapılmış mı?", description: "c = a + b olmalı", expected: "c = a + b", pattern: "c\\s*=\\s*a\\s*\\+\\s*b" },
    ],
    status: "locked",
  },
  {
    id: "var-13",
    title: "Değişken Artırma/Azaltma",
    category: "variables",
    difficulty: "Orta",
    description: "++ ve -- operatörlerini kullanmayı öğrenin.",
    instructions: [
      "Bir `int` değişken tanımlayın: `sayac = 0`",
      "++ operatörünü kullanarak sayacı 3 kez artırın.",
      "Her artırımdan sonra değerini yazdırın.",
    ],
    hints: [
      "++ operatörü değişkeni 1 artırır: sayac++",
      "Öncesi (++sayac) ve sonrası (sayac++) artırma vardır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "sayac tanımlı mı?", description: "sayac = 0 olmalı", expected: "sayac", pattern: "sayac\\s*=\\s*0" },
      { id: "t2", name: "++ kullanılmış mı?", description: "++ operatörü kullanılmalı", expected: "++", pattern: "\\+\\+" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Console.WriteLine kullanılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "var-14",
    title: "Değişken Değiş Tokuş (Swap)",
    category: "variables",
    difficulty: "Orta",
    description: "İki değişkenin değerlerini değiş tokuş edin.",
    instructions: [
      "İki int değişken tanımlayın: `x = 5`, `y = 10`",
      "Üçüncü bir geçici değişken kullanarak değerlerini değiş tokuş edin.",
      "Sonuçları yazdırın.",
    ],
    hints: [
      "Geçici bir değişken gereklidir: temp = x; x = y; y = temp;",
      "Ya da paralel atama yapılabilir (bazı dillerde).",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "x = 5 mi?", description: "x 5 ile başlamalı", expected: "x", pattern: "x\\s*=\\s*5" },
      { id: "t2", name: "y = 10 mu?", description: "y 10 ile başlamalı", expected: "y", pattern: "y\\s*=\\s*10" },
      { id: "t3", name: "Swap yapılmış mı?", description: "Geçici değişken veya atama olmalı", expected: "=", pattern: "=" },
    ],
    status: "locked",
  },
  {
    id: "var-15",
    title: "Tür Dönüşümü (Explicit)",
    category: "variables",
    difficulty: "Orta",
    description: "Açık tür dönüşümünü (explicit casting) öğrenin.",
    instructions: [
      "Bir `double` değişken tanımlayın: `pi = 3.14159`",
      "Bunu `int`'e dönüştürün ve yeni değişkene atayın.",
      "Hem orijinali hem de dönüştürülmüşü yazdırın.",
    ],
    hints: [
      "Explicit casting: (int)doubleVariable",
      "int'e dönüşürken ondalık kısım kaybolur.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "double tanımlı mı?", description: "double değişkeni tanımlanmalı", expected: "double", pattern: "double" },
      { id: "t2", name: "Cast yapılmış mı?", description: "(int) casting yapılmalı", expected: "(int)", pattern: "\\(int\\)" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Her ikisi de yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "var-16",
    title: "String.Length Özelliği",
    category: "variables",
    difficulty: "Orta",
    description: "String uzunluğunu öğrenin.",
    instructions: [
      "Bir string değişken tanımlayın: `metni = \"Merhaba\"`",
      ".Length özelliğini kullanarak uzunluğunu alın.",
      "Sonucu konsola yazdırın.",
    ],
    hints: [
      "String.Length özelliği karakterlerin sayısını döndürür.",
      "Boşluklar ve özel karakterler de sayılır.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "string tanımlı mı?", description: "string değişkeni tanımlanmalı", expected: "string", pattern: 'string\\s+\\w+\\s*=\\s*"' },
      { id: "t2", name: ".Length kullanılmış mı?", description: ".Length özelliği kullanılmalı", expected: ".Length", pattern: "\\.Length" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Console.WriteLine kullanılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "var-17",
    title: "Math.Abs Fonksiyonu",
    category: "variables",
    difficulty: "Orta",
    description: "Mutlak değeri hesaplamayı öğrenin.",
    instructions: [
      "Bir int değişken tanımlayın: `sayi = -15`",
      "Math.Abs() fonksiyonunu kullanarak mutlak değerini alın.",
      "Sonucu yazdırın.",
    ],
    hints: [
      "Math.Abs() negatif sayıları pozitif yapar.",
      "System namespace'i gerekli değildir (using System;)",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sayi = -15 olmalı", expected: "sayi", pattern: "sayi\\s*=\\s*-?15" },
      { id: "t2", name: "Math.Abs kullanılmış mı?", description: "Math.Abs() fonksiyonu kullanılmalı", expected: "Math.Abs", pattern: "Math\\.Abs" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Sonuç yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "var-18",
    title: "Mod (Remainder) Operatörü",
    category: "variables",
    difficulty: "Orta",
    description: "Bölme kalanını hesaplama öğrenin.",
    instructions: [
      "Bir int değişken tanımlayın: `bolen = 17`",
      "Mod operatörü (%) kullanarak 17 % 5 kalanını hesaplayın.",
      "Sonucu yazdırın.",
    ],
    hints: [
      "% operatörü bölüm işleminin kalanını döndürür.",
      "17 % 5 = 2 (çünkü 17 = 5 * 3 + 2)",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "bolen değişkeni tanımlanmalı", expected: "bolen", pattern: "bolen\\s*=" },
      { id: "t2", name: "% operatörü kullanılmış mı?", description: "Mod operatörü kullanılmalı", expected: "%", pattern: "%" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Sonuç yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "var-19",
    title: "Değişken Kapsam (Scope)",
    category: "variables",
    difficulty: "Orta",
    description: "Değişken kapsamını öğrenin.",
    instructions: [
      "Main metod dışında bir global değişken tanımlayın.",
      "Main metod içinde lokal bir değişken tanımlayın.",
      "Her ikisini de yazdırın.",
    ],
    hints: [
      "Global değişkenler class seviyesinde tanımlanır.",
      "Lokal değişkenler metod içinde tanımlanır.",
    ],
    starterCode: `using System;

class Program
{
    static int global = 100;
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Global değişken tanımlı mı?", description: "global değişkeni tanımlanmalı", expected: "static int global", pattern: "static\\s+int\\s+global" },
      { id: "t2", name: "Lokal değişken tanımlı mı?", description: "Lokal değişken tanımlanmalı", expected: "int", pattern: "int\\s+\\w+\\s*=" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Her ikisi de yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "var-20",
    title: "Değişkenleri Kullanarak Hesaplama",
    category: "variables",
    difficulty: "Orta",
    description: "Değişkenleri kullanarak dikdörtgen alanı hesaplayın.",
    instructions: [
      "Uzunluk ve genişlik için iki int değişken tanımlayın.",
      "`uzunluk = 10`, `genislik = 5`",
      "Alan = uzunluk * genislik olacak şekilde hesaplayın.",
      "Sonucu yazdırın.",
    ],
    hints: [
      "Alan hesaplama: uzunluk * genislik",
      "Sonucu başka bir değişkene atayın.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "uzunluk tanımlı mı?", description: "uzunluk = 10 olmalı", expected: "uzunluk", pattern: "uzunluk\\s*=\\s*10" },
      { id: "t2", name: "genislik tanımlı mı?", description: "genislik = 5 olmalı", expected: "genislik", pattern: "genislik\\s*=\\s*5" },
      { id: "t3", name: "Çarpma yapılmış mı?", description: "Çarpma işlemi yapılmalı", expected: "*", pattern: "\\*" },
    ],
    status: "locked",
  },

  // VARIABLES - 5 ZOR
  {
    id: "var-21",
    title: "Değişken Başlatmasız Hata",
    category: "variables",
    difficulty: "Zor",
    description: "Başlatılmamış değişkenleri ele almayı öğrenin.",
    instructions: [
      "Bir `int` değişken tanımlayın fakat başlatmayın: `int x;`",
      "Derleyici hatası alacaksınız.",
      "Sorunu çözmek için değişkeni başlatın.",
      "Sonuç yazdırın.",
    ],
    hints: [
      "C# değişkenlerin başlatılmasını zorunlu kılar.",
      "Tanımladıktan hemen sonra bir değer atayın.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken başlatılmış mı?", description: "x değişkeni başlatılmalı", expected: "int x =", pattern: "int\\s+x\\s*=" },
      { id: "t2", name: "Çıktı yapılmış mı?", description: "Değer yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
      { id: "t3", name: "Hata çözülmüş mü?", description: "Derleyici hatası olmamalı", expected: "=", pattern: "=" },
    ],
    status: "locked",
  },
  {
    id: "var-22",
    title: "İçteki String Alıntıları (Escaped Quotes)",
    category: "variables",
    difficulty: "Zor",
    description: "String içinde alıntı işaretlerini kullanmayı öğrenin.",
    instructions: [
      'String içinde çift tırnak olan bir metin yazın.',
      'Örnek: "Ali dedi: \\"Merhaba\\"" veya @"Ali dedi: \\"Merhaba\\""',
      "Sonucu yazdırın.",
    ],
    hints: [
      'Backslash ile kaçış: \\" veya @"..." verbatim string kullanın.',
      "Verbatim string: @\"-prefixli stringler.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "String tanımlı mı?", description: "String değişkeni tanımlanmalı", expected: "string", pattern: 'string|@"' },
      { id: "t2", name: "Kaçış yapılmış mı?", description: "Alıntı işareti kaçılmalı", expected: '\\"', pattern: '\\\\"' },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "var-23",
    title: "Nullable Türler",
    category: "variables",
    difficulty: "Zor",
    description: "Boş değer içerebilen değişkenler tanımlayın.",
    instructions: [
      "Nullable bir int tanımlayın: `int? sayi = null;`",
      "Değeri kontrol etmek için HasValue kullanın.",
      "Değer varsa yazdırın, yoksa \"Değer yok\" yazdırın.",
    ],
    hints: [
      "? işareti türü nullable yapar.",
      "HasValue özelliği null olup olmadığını kontrol eder.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Nullable tanımlı mı?", description: "int? tanımlanmalı", expected: "int?", pattern: "int\\?" },
      { id: "t2", name: "HasValue kullanılmış mı?", description: "HasValue kontrolü yapılmalı", expected: "HasValue", pattern: "HasValue" },
      { id: "t3", name: "if/else var mı?", description: "Koşul kontrol etmeli", expected: "if", pattern: "if" },
    ],
    status: "locked",
  },
  {
    id: "var-24",
    title: "Değişken Türünü Öğrenme (typeof)",
    category: "variables",
    difficulty: "Zor",
    description: "typeof operatörünü kullanarak türü öğrenin.",
    instructions: [
      "Farklı türde değişkenler tanımlayın.",
      "Her birinin türünü typeof kullanarak öğrenin.",
      "Sonuçları yazdırın.",
    ],
    hints: [
      "typeof(int) gibi kullanılır.",
      ".GetType() metodu da kullanılabilir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "En az bir değişken tanımlanmalı", expected: "=", pattern: "=" },
      { id: "t2", name: "typeof kullanılmış mı?", description: "typeof operatörü kullanılmalı", expected: "typeof", pattern: "typeof" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Sonuç yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },
  {
    id: "var-25",
    title: "Örtük Yazım (var Keyword)",
    category: "variables",
    difficulty: "Zor",
    description: "var keyword'ünü kullanarak tür çıkarımını öğrenin.",
    instructions: [
      "var kullanarak bazı değişkenler tanımlayın.",
      "var sayi = 42; (int olarak çıkarımlanır)",
      "var metni = \"Merhaba\"; (string olarak çıkarımlanır)",
      "Her birini yazdırın.",
    ],
    hints: [
      "var, değerin türünü otomatik olarak çıkarır.",
      "Compile-time'da türü belirlenirse tamamen güvenlidir.",
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "var kullanılmış mı?", description: "var keyword'ü kullanılmalı", expected: "var", pattern: "var\\s+\\w+\\s*=" },
      { id: "t2", name: "Değerler atanmış mı?", description: "var değişkenlerine değer atanmalı", expected: "=", pattern: "=" },
      { id: "t3", name: "Çıktı yapılmış mı?", description: "Yazdırılmalı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
    ],
    status: "locked",
  },

  // OPERATORS - 10 KOLAY
  {
    id: "op-1",
    title: "Toplama Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Toplama (+) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 5, b = 3", "a + b sonucunu Console.WriteLine() ile yazdırın"],
    hints: ["+ operatörü toplama işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 3;
        
    }
}`,
    testCases: [{ id: "t1", name: "Toplama yapıldı mı?", description: "a + b", expected: "+", pattern: "a\\s*\\+\\s*b" }],
    status: "locked",
  },
  {
    id: "op-2",
    title: "Çıkarma Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Çıkarma (-) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 10, b = 3", "a - b sonucunu yazdırın"],
    hints: ["- operatörü çıkarma işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        int b = 3;
        
    }
}`,
    testCases: [{ id: "t1", name: "Çıkarma yapıldı mı?", description: "a - b", expected: "-", pattern: "a\\s*-\\s*b" }],
    status: "locked",
  },
  {
    id: "op-3",
    title: "Çarpma Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Çarpma (*) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 4, b = 5", "a * b sonucunu yazdırın"],
    hints: ["* operatörü çarpma işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 4;
        int b = 5;
        
    }
}`,
    testCases: [{ id: "t1", name: "Çarpma yapıldı mı?", description: "a * b", expected: "*", pattern: "a\\s*\\*\\s*b" }],
    status: "locked",
  },
  {
    id: "op-4",
    title: "Bölme Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Bölme (/) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 20, b = 4", "a / b sonucunu yazdırın"],
    hints: ["/ operatörü bölme işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 20;
        int b = 4;
        
    }
}`,
    testCases: [{ id: "t1", name: "Bölme yapıldı mı?", description: "a / b", expected: "/", pattern: "a\\s*/\\s*b" }],
    status: "locked",
  },
  {
    id: "op-5",
    title: "Mod Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Mod (%) operatörü ile kalan bulun.",
    instructions: ["Değişkenler: a = 17, b = 5", "a % b sonucunu yazdırın"],
    hints: ["% operatörü mod işlemi yapar (kalan)"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 17;
        int b = 5;
        
    }
}`,
    testCases: [{ id: "t1", name: "Mod yapıldı mı?", description: "a % b", expected: "%", pattern: "a\\s*%\\s*b" }],
    status: "locked",
  },
  {
    id: "op-6",
    title: "Eşit Mi Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Eşitlik (==) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 5, b = 5", "a == b sonucunu yazdırın"],
    hints: ["== operatörü eşitlik karşılaştırması yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 5;
        
    }
}`,
    testCases: [{ id: "t1", name: "Eşitlik yapıldı mı?", description: "a == b", expected: "==", pattern: "a\\s*==\\s*b" }],
    status: "locked",
  },
  {
    id: "op-7",
    title: "Eşit Değil Mi Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Eşit değil (!=) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 5, b = 3", "a != b sonucunu yazdırın"],
    hints: ["!= operatörü eşit değil karşılaştırması yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 3;
        
    }
}`,
    testCases: [{ id: "t1", name: "Eşit değil yapıldı mı?", description: "a != b", expected: "!=", pattern: "!=" }],
    status: "locked",
  },
  {
    id: "op-8",
    title: "Büyük Mü Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Büyük mü (>) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 10, b = 3", "a > b sonucunu yazdırın"],
    hints: ["> operatörü büyük mü karşılaştırması yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        int b = 3;
        
    }
}`,
    testCases: [{ id: "t1", name: "Büyük mü yapıldı mı?", description: "a > b", expected: ">", pattern: "a\\s*>\\s*b" }],
    status: "locked",
  },
  {
    id: "op-9",
    title: "Küçük Mü Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Küçük mü (<) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 3, b = 10", "a < b sonucunu yazdırın"],
    hints: ["< operatörü küçük mü karşılaştırması yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 3;
        int b = 10;
        
    }
}`,
    testCases: [{ id: "t1", name: "Küçük mü yapıldı mı?", description: "a < b", expected: "<", pattern: "a\\s*<\\s*b" }],
    status: "locked",
  },
  {
    id: "op-10",
    title: "Büyük Eşit Operatörü",
    category: "operators",
    difficulty: "Kolay",
    description: "Büyük eşit (>=) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 10, b = 10", "a >= b sonucunu yazdırın"],
    hints: [">= operatörü büyük eşit karşılaştırması yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        int b = 10;
        
    }
}`,
    testCases: [{ id: "t1", name: "Büyük eşit yapıldı mı?", description: "a >= b", expected: ">=", pattern: "a\\s*>=\\s*b" }],
    status: "locked",
  },

  // OPERATORS - 10 ORTA
  {
    id: "op-11",
    title: "Küçük Eşit Operatörü",
    category: "operators",
    difficulty: "Orta",
    description: "Küçük eşit (<=) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 5, b = 10", "a <= b sonucunu yazdırın"],
    hints: ["<= operatörü küçük eşit karşılaştırması yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        int b = 10;
        
    }
}`,
    testCases: [{ id: "t1", name: "Küçük eşit yapıldı mı?", description: "a <= b", expected: "<=", pattern: "a\\s*<=\\s*b" }],
    status: "locked",
  },
  {
    id: "op-12",
    title: "Mantıksal VE (&&)",
    category: "operators",
    difficulty: "Orta",
    description: "AND (&&) operatörünü kullanın.",
    instructions: ["Değişkenler: a = true, b = false", "a && b sonucunu yazdırın"],
    hints: ["&& operatörü mantıksal VE işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        bool a = true;
        bool b = false;
        
    }
}`,
    testCases: [{ id: "t1", name: "AND yapıldı mı?", description: "a && b", expected: "&&", pattern: "&&" }],
    status: "locked",
  },
  {
    id: "op-13",
    title: "Mantıksal VEYA (||)",
    category: "operators",
    difficulty: "Orta",
    description: "OR (||) operatörünü kullanın.",
    instructions: ["Değişkenler: a = true, b = false", "a || b sonucunu yazdırın"],
    hints: ["|| operatörü mantıksal VEYA işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        bool a = true;
        bool b = false;
        
    }
}`,
    testCases: [{ id: "t1", name: "OR yapıldı mı?", description: "a || b", expected: "||", pattern: "\\|\\|" }],
    status: "locked",
  },
  {
    id: "op-14",
    title: "Mantıksal DEĞİL (!)",
    category: "operators",
    difficulty: "Orta",
    description: "NOT (!) operatörünü kullanın.",
    instructions: ["Değişken: a = true", "!a sonucunu yazdırın"],
    hints: ["! operatörü mantıksal DEĞİL işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        bool a = true;
        
    }
}`,
    testCases: [{ id: "t1", name: "NOT yapıldı mı?", description: "!a", expected: "!", pattern: "!" }],
    status: "locked",
  },
  {
    id: "op-15",
    title: "Increment Operatörü",
    category: "operators",
    difficulty: "Orta",
    description: "Increment (++) operatörünü kullanın.",
    instructions: ["Değişken: a = 5", "a++ ile 1 arttırın", "Sonucu yazdırın"],
    hints: ["++ operatörü 1 arttırır"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        
    }
}`,
    testCases: [{ id: "t1", name: "Increment yapıldı mı?", description: "a++", expected: "++", pattern: "\\+\\+" }],
    status: "locked",
  },
  {
    id: "op-16",
    title: "Decrement Operatörü",
    category: "operators",
    difficulty: "Orta",
    description: "Decrement (--) operatörünü kullanın.",
    instructions: ["Değişken: a = 5", "a-- ile 1 azaltın", "Sonucu yazdırın"],
    hints: ["-- operatörü 1 azaltır"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        
    }
}`,
    testCases: [{ id: "t1", name: "Decrement yapıldı mı?", description: "a--", expected: "--", pattern: "--" }],
    status: "locked",
  },
  {
    id: "op-17",
    title: "Atama Operatörü +=",
    category: "operators",
    difficulty: "Orta",
    description: "+= operatörünü kullanın.",
    instructions: ["Değişken: a = 5", "a += 3 ile a'ya 3 ekleyin", "Sonucu yazdırın"],
    hints: ["a += b eşdeğer a = a + b"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        
    }
}`,
    testCases: [{ id: "t1", name: "+= yapıldı mı?", description: "a += 3", expected: "+=", pattern: "\\+=" }],
    status: "locked",
  },
  {
    id: "op-18",
    title: "Atama Operatörü -=",
    category: "operators",
    difficulty: "Orta",
    description: "-= operatörünü kullanın.",
    instructions: ["Değişken: a = 10", "a -= 3 ile a'dan 3 çıkarın", "Sonucu yazdırın"],
    hints: ["a -= b eşdeğer a = a - b"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        
    }
}`,
    testCases: [{ id: "t1", name: "-= yapıldı mı?", description: "a -= 3", expected: "-=", pattern: "-=" }],
    status: "locked",
  },
  {
    id: "op-19",
    title: "Atama Operatörü *=",
    category: "operators",
    difficulty: "Orta",
    description: "*= operatörünü kullanın.",
    instructions: ["Değişken: a = 4", "a *= 5 ile a'yı 5 ile çarpın", "Sonucu yazdırın"],
    hints: ["a *= b eşdeğer a = a * b"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 4;
        
    }
}`,
    testCases: [{ id: "t1", name: "*= yapıldı mı?", description: "a *= 5", expected: "*=", pattern: "\\*=" }],
    status: "locked",
  },
  {
    id: "op-20",
    title: "Atama Operatörü /=",
    category: "operators",
    difficulty: "Orta",
    description: "/= operatörünü kullanın.",
    instructions: ["Değişken: a = 20", "a /= 4 ile a'yı 4 ile bölün", "Sonucu yazdırın"],
    hints: ["a /= b eşdeğer a = a / b"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 20;
        
    }
}`,
    testCases: [{ id: "t1", name: "/= yapıldı mı?", description: "a /= 4", expected: "/=", pattern: "/=" }],
    status: "locked",
  },

  // OPERATORS - 5 ZOR
  {
    id: "op-21",
    title: "Bitwise VE Operatörü",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise VE (&) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 12 (1100), b = 10 (1010)", "a & b sonucunu yazdırın"],
    hints: ["& operatörü bit bit VE işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 12;
        int b = 10;
        
    }
}`,
    testCases: [{ id: "t1", name: "Bitwise VE var mı?", description: "&", expected: "&", pattern: "a\\s*&\\s*b" }],
    status: "locked",
  },
  {
    id: "op-22",
    title: "Bitwise VEYA Operatörü",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise VEYA (|) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 12 (1100), b = 10 (1010)", "a | b sonucunu yazdırın"],
    hints: ["| operatörü bit bit VEYA işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 12;
        int b = 10;
        
    }
}`,
    testCases: [{ id: "t1", name: "Bitwise VEYA var mı?", description: "|", expected: "|", pattern: "a\\s*\\|\\s*b" }],
    status: "locked",
  },
  {
    id: "op-23",
    title: "Bitwise XOR Operatörü",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise XOR (^) operatörünü kullanın.",
    instructions: ["Değişkenler: a = 12 (1100), b = 10 (1010)", "a ^ b sonucunu yazdırın"],
    hints: ["^ operatörü bit bit XOR işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 12;
        int b = 10;
        
    }
}`,
    testCases: [{ id: "t1", name: "Bitwise XOR var mı?", description: "^", expected: "^", pattern: "\\^" }],
    status: "locked",
  },
  {
    id: "op-24",
    title: "Bitwise Kaydırma Operatörü (Sol)",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise kaydırma (<< sola) operatörünü kullanın.",
    instructions: ["Değişken: a = 5", "a << 2 ile sola 2 kaydırın", "Sonucu yazdırın"],
    hints: ["<< operatörü bitleri sola kaydırır"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        
    }
}`,
    testCases: [{ id: "t1", name: "Sol kaydırma var mı?", description: "<<", expected: "<<", pattern: "<<" }],
    status: "locked",
  },
  {
    id: "op-25",
    title: "Bitwise Kaydırma Operatörü (Sağ)",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise kaydırma (>> sağa) operatörünü kullanın.",
    instructions: ["Değişken: a = 5", "a >> 1 ile sağa 1 kaydırın", "Sonucu yazdırın"],
    hints: [">> operatörü bitleri sağa kaydırır"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        
    }
}`,
    testCases: [{ id: "t1", name: "Sağ kaydırma var mı?", description: ">>", expected: ">>", pattern: ">>" }],
    status: "locked",
  },
        Console.WriteLine(!a);
    }
}`,
    testCases: [{ id: "t1", name: "NOT yapıldı mı?", description: "!a", expected: "!", pattern: "!" }],
    status: "locked",
  },
  {
    id: "op-15",
    title: "Increment Operatörü",
    category: "operators",
    difficulty: "Orta",
    description: "Increment (++) operatörünü kullanın.",
    instructions: ["a = 5", "a++ ile 1 arttırın", "Sonucu yazdırın"],
    hints: ["++ operatörü 1 arttırır"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        a++;
        Console.WriteLine(a);
    }
}`,
    testCases: [{ id: "t1", name: "Increment yapıldı mı?", description: "a++", expected: "++", pattern: "\\+\\+" }],
    status: "locked",
  },
  {
    id: "op-16",
    title: "Decrement Operatörü",
    category: "operators",
    difficulty: "Orta",
    description: "Decrement (--) operatörünü kullanın.",
    instructions: ["a = 5", "a-- ile 1 azaltın", "Sonucu yazdırın"],
    hints: ["-- operatörü 1 azaltır"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        a--;
        Console.WriteLine(a);
    }
}`,
    testCases: [{ id: "t1", name: "Decrement yapıldı mı?", description: "a--", expected: "--", pattern: "--" }],
    status: "locked",
  },
  {
    id: "op-17",
    title: "Atama Operatörü +=",
    category: "operators",
    difficulty: "Orta",
    description: "+= operatörünü kullanın.",
    instructions: ["a = 5", "a += 3 ile a'ya 3 ekleyin", "Sonucu yazdırın"],
    hints: ["a += b eşdeğer a = a + b"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        a += 3;
        Console.WriteLine(a);
    }
}`,
    testCases: [{ id: "t1", name: "+= yapıldı mı?", description: "a += 3", expected: "+=", pattern: "\\+=" }],
    status: "locked",
  },
  {
    id: "op-18",
    title: "Atama Operatörü -=",
    category: "operators",
    difficulty: "Orta",
    description: "-= operatörünü kullanın.",
    instructions: ["a = 10", "a -= 3 ile a'dan 3 çıkarın", "Sonucu yazdırın"],
    hints: ["a -= b eşdeğer a = a - b"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 10;
        a -= 3;
        Console.WriteLine(a);
    }
}`,
    testCases: [{ id: "t1", name: "-= yapıldı mı?", description: "a -= 3", expected: "-=", pattern: "-=" }],
    status: "locked",
  },
  {
    id: "op-19",
    title: "Atama Operatörü *=",
    category: "operators",
    difficulty: "Orta",
    description: "*= operatörünü kullanın.",
    instructions: ["a = 4", "a *= 5 ile a'yı 5 ile çarpın", "Sonucu yazdırın"],
    hints: ["a *= b eşdeğer a = a * b"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 4;
        a *= 5;
        Console.WriteLine(a);
    }
}`,
    testCases: [{ id: "t1", name: "*= yapıldı mı?", description: "a *= 5", expected: "*=", pattern: "\\*=" }],
    status: "locked",
  },
  {
    id: "op-20",
    title: "Atama Operatörü /=",
    category: "operators",
    difficulty: "Orta",
    description: "/= operatörünü kullanın.",
    instructions: ["a = 20", "a /= 4 ile a'yı 4 ile bölün", "Sonucu yazdırın"],
    hints: ["a /= b eşdeğer a = a / b"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 20;
        a /= 4;
        Console.WriteLine(a);
    }
}`,
    testCases: [{ id: "t1", name: "/= yapıldı mı?", description: "a /= 4", expected: "/=", pattern: "/=" }],
    status: "locked",
  },

  // OPERATORS - 5 ZOR
  {
    id: "op-21",
    title: "Bitwise VE Operatörü",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise VE (&) operatörünü kullanın.",
    instructions: ["a = 12 (1100)", "b = 10 (1010)", "a & b sonucunu yazdırın"],
    hints: ["& operatörü bit bit VE işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 12;
        int b = 10;
        Console.WriteLine(a & b);
    }
}`,
    testCases: [{ id: "t1", name: "Bitwise VE var mı?", description: "&", expected: "&", pattern: "a\\s*&\\s*b" }],
    status: "locked",
  },
  {
    id: "op-22",
    title: "Bitwise VEYA Operatörü",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise VEYA (|) operatörünü kullanın.",
    instructions: ["a = 12 (1100)", "b = 10 (1010)", "a | b sonucunu yazdırın"],
    hints: ["| operatörü bit bit VEYA işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 12;
        int b = 10;
        Console.WriteLine(a | b);
    }
}`,
    testCases: [{ id: "t1", name: "Bitwise VEYA var mı?", description: "|", expected: "|", pattern: "a\\s*\\|\\s*b" }],
    status: "locked",
  },
  {
    id: "op-23",
    title: "Bitwise XOR Operatörü",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise XOR (^) operatörünü kullanın.",
    instructions: ["a = 12 (1100)", "b = 10 (1010)", "a ^ b sonucunu yazdırın"],
    hints: ["^ operatörü bit bit XOR işlemi yapar"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 12;
        int b = 10;
        Console.WriteLine(a ^ b);
    }
}`,
    testCases: [{ id: "t1", name: "Bitwise XOR var mı?", description: "^", expected: "^", pattern: "\\^" }],
    status: "locked",
  },
  {
    id: "op-24",
    title: "Bitwise Kaydırma Operatörü (Sol)",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise kaydırma (<< sola) operatörünü kullanın.",
    instructions: ["a = 5", "a << 2 ile sola 2 kaydırın", "Sonucu yazdırın"],
    hints: ["<< operatörü bitleri sola kaydırır"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        Console.WriteLine(a << 2);
    }
}`,
    testCases: [{ id: "t1", name: "Sol kaydırma var mı?", description: "<<", expected: "<<", pattern: "<<" }],
    status: "locked",
  },
  {
    id: "op-25",
    title: "Bitwise Kaydırma Operatörü (Sağ)",
    category: "operators",
    difficulty: "Zor",
    description: "Bitwise kaydırma (>> sağa) operatörünü kullanın.",
    instructions: ["a = 5", "a >> 1 ile sağa 1 kaydırın", "Sonucu yazdırın"],
    hints: [">> operatörü bitleri sağa kaydırır"],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int a = 5;
        Console.WriteLine(a >> 1);
    }
}`,
    testCases: [{ id: "t1", name: "Sağ kaydırma var mı?", description: ">>", expected: ">>", pattern: ">>" }],
    status: "locked",
  },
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

// LOOPS - 10 KOLAY
  {
    id: "loop-1",
    title: "For Döngüsü Temel",
    category: "loops",
    difficulty: "Kolay",
    description: "for döngüsünün temelini öğrenin.",
    instructions: ["for (int i = 1; i <= 5; i++) ile 1'den 5'e kadar yazdırın"],
    hints: ["for (başlangıç; koşul; artış)"],
    starterCode: `for (int i = 1; i <= 5; i++)
{
    Console.WriteLine(i);
}`,
    testCases: [{ id: "t1", name: "for var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-2",
    title: "While Döngüsü Temel",
    category: "loops",
    difficulty: "Kolay",
    description: "while döngüsünün temelini öğrenin.",
    instructions: ["int i = 1; ile başla", "while (i <= 5) ile 1'den 5'e kadar yazdırın", "i++ ile arttır"],
    hints: ["while (koşul) { kod }"],
    starterCode: `int i = 1;
while (i <= 5)
{
    Console.WriteLine(i);
    i++;
}`,
    testCases: [{ id: "t1", name: "while var mı?", description: "while döngüsü", expected: "while", pattern: "while\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-3",
    title: "Do-While Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "do-while döngüsünü öğrenin.",
    instructions: ["do-while ile en az bir kez çalışan döngü yapın", "1'den 3'e kadar yazdırın"],
    hints: ["do { kod } while (koşul);"],
    starterCode: `int i = 1;
do
{
    Console.WriteLine(i);
    i++;
} while (i <= 3);`,
    testCases: [{ id: "t1", name: "do-while var mı?", description: "do-while", expected: "do", pattern: "do\\s*\\{" }],
    status: "locked",
  },
  {
    id: "loop-4",
    title: "Dizide For Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "Dizi elemanlarını for ile yazdırın.",
    instructions: ["int[] sayilar = {1, 2, 3} oluşturun", "for döngüsü ile tüm elemanları yazdırın"],
    hints: ["for (int i = 0; i < array.Length; i++)"],
    starterCode: `int[] sayilar = {1, 2, 3};
for (int i = 0; i < sayilar.Length; i++)
{
    Console.WriteLine(sayilar[i]);
}`,
    testCases: [{ id: "t1", name: "Dizi var mı?", description: "array", expected: "[]", pattern: "\\[" }],
    status: "locked",
  },
  {
    id: "loop-5",
    title: "Foreach Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "foreach ile kolayca dizi yazdırın.",
    instructions: ["int[] sayilar = {10, 20, 30}", "foreach (int sayi in sayilar) ile yazdırın"],
    hints: ["foreach (type variable in collection)"],
    starterCode: `int[] sayilar = {10, 20, 30};
foreach (int sayi in sayilar)
{
    Console.WriteLine(sayi);
}`,
    testCases: [{ id: "t1", name: "foreach var mı?", description: "foreach", expected: "foreach", pattern: "foreach\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-6",
    title: "İç İçe For Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "İç içe döngülerle tabloyu yazdırın.",
    instructions: ["Dış döngü: 3 satır", "İç döngü: 3 sütun", "Toplam 9 yıldız yazdırın"],
    hints: ["İç içe döngü pattern"],
    starterCode: `for (int i = 0; i < 3; i++)
{
    for (int j = 0; j < 3; j++)
    {
        Console.Write("* ");
    }
    Console.WriteLine();
}`,
    testCases: [{ id: "t1", name: "İç for var mı?", description: "nested for", expected: "for", pattern: "for\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-7",
    title: "Toplam Hesaplama",
    category: "loops",
    difficulty: "Kolay",
    description: "Döngü ile sayıları toplayın.",
    instructions: ["for (int i = 1; i <= 10; i++) ile 1'den 10'a kadar topla", "Sonucu yazdırın"],
    hints: ["sum += i"],
    starterCode: `int sum = 0;
for (int i = 1; i <= 10; i++)
{
    sum += i;
}
Console.WriteLine(sum);`,
    testCases: [{ id: "t1", name: "sum var mı?", description: "toplam", expected: "sum", pattern: "sum\\s*=" }],
    status: "locked",
  },
  {
    id: "loop-8",
    title: "Sayıları Sayma",
    category: "loops",
    difficulty: "Kolay",
    description: "Döngü ile eleman sayısını bulun.",
    instructions: ["int[] nums = {5, 10, 15, 20, 25}", "Eleman sayısını bulun ve yazdırın"],
    hints: ["array.Length"],
    starterCode: `int[] nums = {5, 10, 15, 20, 25};
int count = 0;
for (int i = 0; i < nums.Length; i++)
{
    count++;
}
Console.WriteLine(count);`,
    testCases: [{ id: "t1", name: "count var mı?", description: "sayaç", expected: "count", pattern: "count" }],
    status: "locked",
  },
  {
    id: "loop-9",
    title: "Şartlı Döngü İçeriği",
    category: "loops",
    difficulty: "Kolay",
    description: "Döngü içinde if koşulu kullanın.",
    instructions: ["1'den 10'a kadar", "Çift sayıları yazdırın", "if (i % 2 == 0) kullanın"],
    hints: ["Döngü içine if koşulu yazılabilir"],
    starterCode: `for (int i = 1; i <= 10; i++)
{
    if (i % 2 == 0)
    {
        Console.WriteLine(i);
    }
}`,
    testCases: [{ id: "t1", name: "if var mı?", description: "koşul", expected: "if", pattern: "if\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-10",
    title: "String Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "String karakterlerini döngüyle yazdırın.",
    instructions: ["string s = \"Merhaba\"", "foreach ile tüm karakterleri yazdırın"],
    hints: ["foreach (char c in string)"],
    starterCode: `string s = "Merhaba";
foreach (char c in s)
{
    Console.WriteLine(c);
}`,
    testCases: [{ id: "t1", name: "char var mı?", description: "character", expected: "char", pattern: "char" }],
    status: "locked",
  },
  // LOOPS - 10 ORTA
  {
    id: "loop-11",
    title: "Break Komutu",
    category: "loops",
    difficulty: "Orta",
    description: "break ile döngüden çıkın.",
    instructions: ["for (int i = 1; i <= 10; i++)", "i == 5 olunca break ile çıkın", "1'den 4'e kadar yazdırın"],
    hints: ["break; döngüyü sonlandırır"],
    starterCode: `for (int i = 1; i <= 10; i++)
{
    if (i == 5)
        break;
    Console.WriteLine(i);
}`,
    testCases: [{ id: "t1", name: "break var mı?", description: "break", expected: "break", pattern: "break" }],
    status: "locked",
  },
  {
    id: "loop-12",
    title: "Continue Komutu",
    category: "loops",
    difficulty: "Orta",
    description: "continue ile iterasyonu atla.",
    instructions: ["1'den 10'a kadar", "Tek sayıları atla", "Sadece çift sayıları yazdırın"],
    hints: ["continue; sonraki iterasyona geç"],
    starterCode: `for (int i = 1; i <= 10; i++)
{
    if (i % 2 == 1)
        continue;
    Console.WriteLine(i);
}`,
    testCases: [{ id: "t1", name: "continue var mı?", description: "continue", expected: "continue", pattern: "continue" }],
    status: "locked",
  },
  {
    id: "loop-13",
    title: "Arama Döngüsü",
    category: "loops",
    difficulty: "Orta",
    description: "Döngüde belirli değeri bulun.",
    instructions: ["int[] sayilar = {3, 7, 12, 15, 20}", "20 değerini bulup indeksini yazdırın"],
    hints: ["if (sayilar[i] == 20) break;"],
    starterCode: `int[] sayilar = {3, 7, 12, 15, 20};
for (int i = 0; i < sayilar.Length; i++)
{
    if (sayilar[i] == 20)
    {
        Console.WriteLine(i);
        break;
    }
}`,
    testCases: [{ id: "t1", name: "break var mı?", description: "break", expected: "break", pattern: "break" }],
    status: "locked",
  },
  {
    id: "loop-14",
    title: "Ters Sırada Döngü",
    category: "loops",
    difficulty: "Orta",
    description: "Geriye doğru döngü yapın.",
    instructions: ["10'dan 1'e kadar ters sırada yazdırın", "for (int i = 10; i >= 1; i--)"],
    hints: ["Başlangıç değer büyük, koşul >=, artış negatif"],
    starterCode: `for (int i = 10; i >= 1; i--)
{
    Console.WriteLine(i);
}`,
    testCases: [{ id: "t1", name: "i-- var mı?", description: "decrement", expected: "--", pattern: "--" }],
    status: "locked",
  },
  {
    id: "loop-15",
    title: "Faktöriyel Hesaplama",
    category: "loops",
    difficulty: "Orta",
    description: "5! (5 faktöriyel) hesaplayın.",
    instructions: ["5! = 5 × 4 × 3 × 2 × 1", "Döngü ile hesaplayın", "Sonuç: 120"],
    hints: ["int fakt = 1; fakt *= i;"],
    starterCode: `int fakt = 1;
for (int i = 5; i >= 1; i--)
{
    fakt *= i;
}
Console.WriteLine(fakt);`,
    testCases: [{ id: "t1", name: "fakt var mı?", description: "factorial", expected: "fakt", pattern: "fakt" }],
    status: "locked",
  },
  {
    id: "loop-16",
    title: "Maksimum Bulma",
    category: "loops",
    difficulty: "Orta",
    description: "Dizideki en büyük sayıyı bulun.",
    instructions: ["int[] sayilar = {15, 8, 23, 12, 19}", "Döngüyle max bulun"],
    hints: ["if (sayilar[i] > max) max = sayilar[i];"],
    starterCode: `int[] sayilar = {15, 8, 23, 12, 19};
int max = sayilar[0];
for (int i = 1; i < sayilar.Length; i++)
{
    if (sayilar[i] > max)
        max = sayilar[i];
}
Console.WriteLine(max);`,
    testCases: [{ id: "t1", name: "max var mı?", description: "maximum", expected: "max", pattern: "max" }],
    status: "locked",
  },
  {
    id: "loop-17",
    title: "Minimum Bulma",
    category: "loops",
    difficulty: "Orta",
    description: "Dizideki en küçük sayıyı bulun.",
    instructions: ["int[] sayilar = {15, 8, 23, 12, 19}", "Döngüyle min bulun"],
    hints: ["if (sayilar[i] < min) min = sayilar[i];"],
    starterCode: `int[] sayilar = {15, 8, 23, 12, 19};
int min = sayilar[0];
for (int i = 1; i < sayilar.Length; i++)
{
    if (sayilar[i] < min)
        min = sayilar[i];
}
Console.WriteLine(min);`,
    testCases: [{ id: "t1", name: "min var mı?", description: "minimum", expected: "min", pattern: "min" }],
    status: "locked",
  },
  {
    id: "loop-18",
    title: "Ortalama Hesaplama",
    category: "loops",
    difficulty: "Orta",
    description: "Dizinin ortalamasını hesaplayın.",
    instructions: ["int[] sayilar = {10, 20, 30, 40, 50}", "Döngüyle toplamı bulun", "Ortalamayı hesaplayın"],
    hints: ["double ort = sum / sayilar.Length;"],
    starterCode: `int[] sayilar = {10, 20, 30, 40, 50};
int sum = 0;
for (int i = 0; i < sayilar.Length; i++)
    sum += sayilar[i];
double ort = (double)sum / sayilar.Length;
Console.WriteLine(ort);`,
    testCases: [{ id: "t1", name: "sum var mı?", description: "toplam", expected: "sum", pattern: "sum" }],
    status: "locked",
  },
  {
    id: "loop-19",
    title: "Dış İçi Döngü Matris",
    category: "loops",
    difficulty: "Orta",
    description: "2D dizi (matris) yazdırın.",
    instructions: ["int[,] matrix = {{1,2,3}, {4,5,6}}", "İç içe döngü ile yazdırın"],
    hints: ["for (int i = 0; i < 2; i++)", "for (int j = 0; j < 3; j++)"],
    starterCode: `int[,] matrix = {{1,2,3}, {4,5,6}};
for (int i = 0; i < 2; i++)
{
    for (int j = 0; j < 3; j++)
    {
        Console.Write(matrix[i,j] + " ");
    }
    Console.WriteLine();
}`,
    testCases: [{ id: "t1", name: "matrix var mı?", description: "2D array", expected: "[,]", pattern: "\\[," }],
    status: "locked",
  },
  {
    id: "loop-20",
    title: "While ile Sayma",
    category: "loops",
    difficulty: "Orta",
    description: "While döngüsü ile 1-100 arası toplayin.",
    instructions: ["int i = 1, sum = 0", "while (i <= 100) ile toplayın", "Sonuç: 5050"],
    hints: ["while ile for yerine kullanılabilir"],
    starterCode: `int i = 1, sum = 0;
while (i <= 100)
{
    sum += i;
    i++;
}
Console.WriteLine(sum);`,
    testCases: [{ id: "t1", name: "while var mı?", description: "while", expected: "while", pattern: "while" }],
    status: "locked",
  },
  // LOOPS - 5 ZOR
  {
    id: "loop-21",
    title: "Tribonacci Serisi",
    category: "loops",
    difficulty: "Zor",
    description: "Tribonacci serisini (fib olan+3) döngü ile oluşturun.",
    instructions: ["Tribonacci: Her sayı önceki 3 sayının toplamı", "Ilk 10 terimi yazdırın"],
    hints: ["t[i] = t[i-1] + t[i-2] + t[i-3]"],
    starterCode: `int[] trib = new int[10];
trib[0] = 0; trib[1] = 1; trib[2] = 1;
for (int i = 3; i < 10; i++)
    trib[i] = trib[i-1] + trib[i-2] + trib[i-3];
foreach (int num in trib)
    Console.WriteLine(num);`,
    testCases: [{ id: "t1", name: "Diziye erişim var mı?", description: "array access", expected: "[i]", pattern: "\\[i\\]" }],
    status: "locked",
  },
  {
    id: "loop-22",
    title: "Asal Sayıları Bulma",
    category: "loops",
    difficulty: "Zor",
    description: "1-50 arası asal sayıları bulun.",
    instructions: ["Dış döngü: 2-50", "İç döngü: 2'den karekök(n)'ye kadar bölenle kontrol et"],
    hints: ["Asal sayı: 1 ve kendisine bölünür"],
    starterCode: `for (int n = 2; n <= 50; n++)
{
    bool isPrime = true;
    for (int i = 2; i * i <= n; i++)
    {
        if (n % i == 0)
            isPrime = false;
    }
    if (isPrime)
        Console.WriteLine(n);
}`,
    testCases: [{ id: "t1", name: "isPrime var mı?", description: "boolean", expected: "isPrime", pattern: "isPrime" }],
    status: "locked",
  },
  {
    id: "loop-23",
    title: "Tersine Yazma",
    category: "loops",
    difficulty: "Zor",
    description: "Sayının rakamlarını tersine çevirin.",
    instructions: ["int n = 12345", "Rakamları tersine çevirerek 54321 yapın"],
    hints: ["n % 10 ile son rakamı al, n /= 10 ile bir rakam sil"],
    starterCode: `int n = 12345;
int reversed = 0;
while (n > 0)
{
    reversed = reversed * 10 + n % 10;
    n /= 10;
}
Console.WriteLine(reversed);`,
    testCases: [{ id: "t1", name: "reversed var mı?", description: "tersine", expected: "reversed", pattern: "reversed" }],
    status: "locked",
  },
  {
    id: "loop-24",
    title: "Piramit Çizme",
    category: "loops",
    difficulty: "Zor",
    description: "Piramit şekli çizin.",
    instructions: ["5 satırlı piramit", "Her satırda artan sayıda yıldız (*)", "* 1, ** 2, *** 3 vs"],
    hints: ["Dış döngü: satır sayısı", "İç döngü: her satırda yıldız sayısı"],
    starterCode: `for (int i = 1; i <= 5; i++)
{
    for (int j = 0; j < i; j++)
        Console.Write("* ");
    Console.WriteLine();
}`,
    testCases: [{ id: "t1", name: "İç döngü var mı?", description: "nested", expected: "for", pattern: "for\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-25",
    title: "Do-While Validation",
    category: "loops",
    difficulty: "Zor",
    description: "do-while ile girdi doğrulaması yapın.",
    instructions: ["Kullanıcıdan 1-10 arası sayı isteyin", "do-while ile yeniden sormaya devam edin"],
    hints: ["do { ... } while (sayı < 1 || sayı > 10);"],
    starterCode: `int num = 0;
do
{
    Console.WriteLine("1-10 arasi sayi girin:");
    num = int.Parse(Console.ReadLine());
} while (num < 1 || num > 10);
Console.WriteLine("Gecerli sayi: " + num);`,
    testCases: [{ id: "t1", name: "do-while var mı?", description: "do-while", expected: "do", pattern: "do\\s*\\{" }],
    status: "locked",
  },
];

export function validateCode(exerciseId: string, code: string): TestCase[] {
  const results: TestCase[] = [];
  
  const exercise = csharpExercises.find(e => e.id === exerciseId);
  if (!exercise) return results;
  
  for (const testCase of exercise.testCases) {
    if (!testCase.pattern) continue;
    const regex = new RegExp(testCase.pattern);
    const passed = regex.test(code);
    results.push({
      ...testCase,
      passed,
    });
  }
  
  return results;
}

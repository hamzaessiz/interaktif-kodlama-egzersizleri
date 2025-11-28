import type { Exercise } from "@shared/schema";

export const variablesExercises: Exercise[] = [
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


];

import type { Exercise } from "@shared/schema";

export const functionsExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "cs-func-1",
    title: "Basit Fonksiyon Tanımlama",
    category: "functions",
    difficulty: "Kolay",
    description: "Basit bir fonksiyon tanımlayın ve çağırın.",
    instructions: [
      "Selamla adında bir fonksiyon oluşturun",
      "Fonksiyon 'Merhaba' yazacak şekilde yazın",
      "Main fonksiyonu içinden çağırın"
    ],
    hints: [
      "Syntax: static void FonksiyonAdi() { }",
      "void dönüş değeri olmadığı anlamına gelir"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "static void var mı?", description: "static void Selamla()", expected: "static void", pattern: "static\\s+void\\s+Selamla" },
      { id: "t2", name: "Fonksiyon çağrılıyor mu?", description: "Selamla() çağrısı", expected: "Selamla()", pattern: "Selamla\\s*\\(\\s*\\)" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-2",
    title: "Parameterli Fonksiyon",
    category: "functions",
    difficulty: "Kolay",
    description: "Bir parametre alan fonksiyon oluşturun.",
    instructions: [
      "Adını parametre olarak alan bir fonksiyon oluşturun",
      "Gelen adı ekrana yazdırın",
      "Main içinden çağırın"
    ],
    hints: [
      "Syntax: static void FonksiyonAdi(tip parametre) { }",
      "Parametre türü belirtilmeli"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "parametre var mı?", description: "string parametre", expected: "string", pattern: "\\(\\s*string\\s+\\w+" },
      { id: "t2", name: "Fonksiyon çağrılıyor mu?", description: "Fonksiyon çağrısı", expected: "(", pattern: "\\(\\s*\"" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile yazdırma", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-3",
    title: "Dönüş Değerli Fonksiyon",
    category: "functions",
    difficulty: "Kolay",
    description: "Bir değer döndüren fonksiyon oluşturun.",
    instructions: [
      "İki sayıyı toplayan bir fonksiyon oluşturun",
      "Toplamı int olarak döndürün",
      "Main içinden çağırın ve sonucu yazdırın"
    ],
    hints: [
      "return ifadesi değer döndürür",
      "Dönüş türü void yerine int yazılmalı"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "return var mı?", description: "return ile toplam döndürme", expected: "return", pattern: "return" },
      { id: "t2", name: "int dönüş türü var mı?", description: "Toplama operatörü", expected: "+", pattern: "\\+|return\\s+\\w+\\s*\\+" },
      { id: "t3", name: "Fonksiyon çağrılıyor mu?", description: "Main'de fonksiyon çağrısı", expected: "(", pattern: "\\(.*\\)" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-4",
    title: "Çoklu Parametreli Fonksiyon",
    category: "functions",
    difficulty: "Kolay",
    description: "Birden fazla parametre alan fonksiyon oluşturun.",
    instructions: [
      "Üç sayıyı parametre olarak alan bir fonksiyon oluşturun",
      "Ortalamasını hesaplayıp döndürün",
      "Main içinden çağırın"
    ],
    hints: [
      "Parametreler virgülle ayrılır",
      "Syntax: (int a, int b, int c)"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "virgülle ayrılmış 3 parametre var mı?", description: "int a, int b, int c", expected: ",", pattern: ",\\s*int\\s+\\w+\\s*," },
      { id: "t2", name: "Ortalama hesaplanıyor mu?", description: "Ortalama işlemi", expected: "/", pattern: "\\/" },
      { id: "t3", name: "return var mı?", description: "Sonuç döndürülmeli", expected: "return", pattern: "return" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-5",
    title: "String Parametreli Fonksiyon",
    category: "functions",
    difficulty: "Kolay",
    description: "String parametre alan bir fonksiyon oluşturun.",
    instructions: [
      "Bir string kabul eden fonksiyon yazın",
      "String uzunluğunu döndürün",
      "Main içinden test edin"
    ],
    hints: [
      "string.Length uzunluğu verir",
      "return int değeri döndürmeli"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "string parametre var mı?", description: "string parametre", expected: "string", pattern: "string\\s+" },
      { id: "t2", name: "Length var mı?", description: "string.Length", expected: "Length", pattern: "\\.Length" },
      { id: "t3", name: "return var mı?", description: "Uzunluk döndürülmeli", expected: "return", pattern: "return" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-6",
    title: "Fonksiyonda Koşul",
    category: "functions",
    difficulty: "Kolay",
    description: "Fonksiyon içinde if koşulu kullanın.",
    instructions: [
      "Bir sayı alan fonksiyon yazın",
      "Pozitif ise pozitif, negatif ise negatif döndürün",
      "Main içinden test edin"
    ],
    hints: [
      "Fonksiyon içinde if-else kullanabilirsiniz",
      "Farklı değerler döndür"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "if var mı?", description: "if", expected: "if", pattern: "if\\s*\\(" },
      { id: "t2", name: "return var mı?", description: "return", expected: "return", pattern: "return" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-7",
    title: "Fonksiyonda Döngü",
    category: "functions",
    difficulty: "Kolay",
    description: "Fonksiyon içinde for döngüsü kullanın.",
    instructions: [
      "Bir sayıyı parametre olarak alan fonksiyon yazın",
      "1'den o sayıya kadar topla",
      "Toplam değerini döndür"
    ],
    hints: [
      "For döngüsü ile sayıları toplayın",
      "Sonucu döndürün"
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
      { id: "t2", name: "return var mı?", description: "return", expected: "return", pattern: "return" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-8",
    title: "Boolean Döndüren Fonksiyon",
    category: "functions",
    difficulty: "Kolay",
    description: "Boolean değer döndüren bir fonksiyon oluşturun.",
    instructions: [
      "Bir sayı alan fonksiyon yazın",
      "Sayı asal ise true, değilse false döndürün",
      "Main içinden test edin"
    ],
    hints: [
      "Boolean dönüş türü: bool",
      "true veya false döndürün"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "bool var mı?", description: "bool", expected: "bool", pattern: "bool" },
      { id: "t2", name: "return true/false var mı?", description: "return ile boolean", expected: "return", pattern: "return\\s*(true|false)" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-9",
    title: "Array Parametreli Fonksiyon",
    category: "functions",
    difficulty: "Kolay",
    description: "Array parametre alan bir fonksiyon oluşturun.",
    instructions: [
      "Array kabul eden fonksiyon yazın",
      "Array'deki en büyük sayıyı döndürün",
      "Main içinde array oluşturup test edin"
    ],
    hints: [
      "Syntax: (int[] dizi)",
      "Math.Max() veya karşılaştırma ile bulun"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "int[] var mı?", description: "int[]", expected: "[]", pattern: "\\[\\]" },
      { id: "t2", name: "return var mı?", description: "return ile dönüş", expected: "return", pattern: "return" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-10",
    title: "Void Fonksiyon Çağırma",
    category: "functions",
    difficulty: "Kolay",
    description: "Void döndüren bir fonksiyonu çoğu kez çağırın.",
    instructions: [
      "Mesaj yazdıran bir fonksiyon yazın",
      "Main içinden 3 kez çağırın",
      "Her çağrıda farklı mesaj yazacak şekilde ayarlayın"
    ],
    hints: [
      "Void fonksiyonlar değer döndürmez",
      "Sadece yan etkiler yaratır (yazma gibi)"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "void var mı?", description: "void", expected: "void", pattern: "void" },
      { id: "t2", name: "Fonksiyon çağrısı var mı?", description: "Fonksiyon çağrısı", expected: "(", pattern: "\\(\\s*\\)" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile mesaj", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "cs-func-11",
    title: "Fonksiyon Overloading",
    category: "functions",
    difficulty: "Orta",
    description: "Aynı adla farklı parametreli fonksiyonlar oluşturun.",
    instructions: [
      "Adı Topla olan iki fonksiyon oluşturun",
      "Birincisi iki int, ikincisi iki double alan olsun",
      "Her ikisini de çağırıp test edin"
    ],
    hints: [
      "Aynı ad, farklı parametre türleri",
      "C# parametre türüne göre doğru fonksiyonu seçer"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "static var mı?", description: "static", expected: "static", pattern: "static" },
      { id: "t2", name: "Overload fonksiyonlar var mı?", description: "Aynı ad farklı parametre", expected: "(", pattern: "\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-12",
    title: "Özyinelemeli Fonksiyon",
    category: "functions",
    difficulty: "Orta",
    description: "Kendisini çağıran bir fonksiyon (recursion) oluşturun.",
    instructions: [
      "Sayının faktöriyelini hesaplayan özyinelemeli fonksiyon yazın",
      "Temel durum (base case) belirleyin",
      "Testleri yapın"
    ],
    hints: [
      "Fonksiyon kendisini çağırır",
      "Sonsuz döngüyü önlemek için base case gerekli"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "return var mı?", description: "return", expected: "return", pattern: "return" },
      { id: "t2", name: "Fonksiyon kendini çağırıyor mu?", description: "recursion", expected: "fonksiyon adı", pattern: "\\(" },
      { id: "t3", name: "if koşulu var mı?", description: "base case", expected: "if", pattern: "if\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-13",
    title: "Opsiyonel Parametreler",
    category: "functions",
    difficulty: "Orta",
    description: "Opsiyonel parametreleri olan bir fonksiyon oluşturun.",
    instructions: [
      "Bir sayı ve opsiyonel bir çarpan parametresi alan fonksiyon yazın",
      "Varsayılan çarpan 2 olsun",
      "Her iki şekilde de çağırıp test edin"
    ],
    hints: [
      "Syntax: (int sayi, int carpan = 2)",
      "Parametre atlanabilir"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "= kullanılmış mı?", description: "default", expected: "=", pattern: "=" },
      { id: "t2", name: "Parametre var mı?", description: "fonksiyon parametresi", expected: "(", pattern: "\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-14",
    title: "Named Parameters",
    category: "functions",
    difficulty: "Orta",
    description: "Adlandırılmış parametreler kullanarak fonksiyon çağırın.",
    instructions: [
      "Bir fonksiyon tanımlayın (üç parametre)",
      "Main içinden adlandırılmış parametrelerle çağırın",
      "Parametre sırasını değiştirerek çağırın"
    ],
    hints: [
      "Syntax: FonksiyonAdi(ad: deger)",
      "Parametre sırası değişebilir"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "parametre var mı?", description: "parameter", expected: "parameter", pattern: "\\(" },
      { id: "t2", name: "Adlandırılmış parametre var mı?", description: "ad: değer", expected: ":", pattern: ":\\s*" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-15",
    title: "Bir Array Değiştiren Fonksiyon",
    category: "functions",
    difficulty: "Orta",
    description: "Array referansını değiştiren bir fonksiyon oluşturun.",
    instructions: [
      "Array alan ve her elemanını 2 ile çarpan fonksiyon yazın",
      "Main içinde array oluşturup çağırın",
      "Değişimi kontrol edin"
    ],
    hints: [
      "Array referans türüdür",
      "Fonksiyon içinde değişiklik orijinal array'i etkiler"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "int[] var mı?", description: "int[]", expected: "[]", pattern: "\\[\\]" },
      { id: "t2", name: "for döngüsü var mı?", description: "array değiştirme", expected: "for", pattern: "for\\s*\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-16",
    title: "Out Parametresi",
    category: "functions",
    difficulty: "Orta",
    description: "Out parametresi kullanarak bir fonksiyon oluşturun.",
    instructions: [
      "İki int döndüren bir fonksiyon yazın (out kullanarak)",
      "Bölüm ve kalansını döndürün",
      "Main içinden çağırıp sonuçları yazdırın"
    ],
    hints: [
      "Syntax: (int a, int b, out int bolum, out int kalan)",
      "Out parametreleri zorunlu olarak set edilmeli"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "out var mı?", description: "out", expected: "out", pattern: "out" },
      { id: "t2", name: "Parametre atama var mı?", description: "out parametreler set", expected: "=", pattern: "=" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-17",
    title: "String Döndüren Fonksiyon",
    category: "functions",
    difficulty: "Orta",
    description: "String döndüren bir fonksiyon oluşturun.",
    instructions: [
      "Tam adı (isim + soyisim) döndüren fonksiyon yazın",
      "Main içinden farklı adlarla çağırın",
      "Sonuçları yazdırın"
    ],
    hints: [
      "Dönüş türü: string",
      "String birleştirme yapabilirsiniz"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "string dönüş var mı?", description: "string", expected: "string", pattern: "return\\s+\"" },
      { id: "t2", name: "String birleştirme var mı?", description: "+", expected: "+", pattern: "\\+" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-18",
    title: "Alanı Hesaplayan Fonksiyon",
    category: "functions",
    difficulty: "Orta",
    description: "Geometrik şekillerin alanı hesaplayan fonksiyonlar oluşturun.",
    instructions: [
      "Dikdörtgen alanını hesaplayan fonksiyon yazın",
      "Daire alanını hesaplayan fonksiyon yazın",
      "Main içinden her ikisini test edin"
    ],
    hints: [
      "Dikdörtgen: genişlik * yükseklik",
      "Daire: Math.PI * r * r"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Math.PI var mı?", description: "double", expected: "double", pattern: "double" },
      { id: "t2", name: "Çarpım işlemi var mı?", description: "*", expected: "*", pattern: "\\*" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-19",
    title: "Karşılaştıran Fonksiyon",
    category: "functions",
    difficulty: "Orta",
    description: "İki sayıyı karşılaştıran bir fonksiyon oluşturun.",
    instructions: [
      "En büyük sayıyı döndüren fonksiyon yazın",
      "Dönüş: büyük, eşit veya 'a büyük' gibi string",
      "Main içinden test edin"
    ],
    hints: [
      "İf-else ile karşılaştırın",
      "String döndürün"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "if var mı?", description: "if", expected: "if", pattern: "if" },
      { id: "t2", name: "return var mı?", description: "return", expected: "return", pattern: "return" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-20",
    title: "Params Anahtar Sözcüğü",
    category: "functions",
    difficulty: "Orta",
    description: "Params kullanarak değişken sayıda parametreler alın.",
    instructions: [
      "Kaç tane sayı alan fonksiyon yazın",
      "Params int[] kullanın",
      "Tüm sayıların toplamını döndürün"
    ],
    hints: [
      "Syntax: params int[] sayilar",
      "Herhangi sayıda parametre geçilebilir"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "params var mı?", description: "params", expected: "params", pattern: "params" },
      { id: "t2", name: "for döngüsü var mı?", description: "array döngüsü", expected: "for", pattern: "for\\s*\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "cs-func-21",
    title: "Fibonacci Fonksiyonu",
    category: "functions",
    difficulty: "Zor",
    description: "Fibonacci sayıları hesaplayan özyinelemeli fonksiyon oluşturun.",
    instructions: [
      "Özyinelemeli Fibonacci fonksiyonu yazın",
      "Temel durumları belirleyin",
      "Main içinden test edin"
    ],
    hints: [
      "Base case: n <= 1",
      "Recursive case: fib(n-1) + fib(n-2)"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "return var mı?", description: "return", expected: "return", pattern: "return" },
      { id: "t2", name: "if koşulu var mı?", description: "base case kontrol", expected: "if", pattern: "if\\s*\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-22",
    title: "Prefix ve Postfix Operatörleri",
    category: "functions",
    difficulty: "Zor",
    description: "Prefix ve postfix operatörleri farkını gösteren bir fonksiyon yazın.",
    instructions: [
      "Değişken döndüren iki fonksiyon oluşturun",
      "Birinde ++x, diğerinde x++ kullanın",
      "Farkı gösteren çıktı yazdırın"
    ],
    hints: [
      "++x: önce arttır, sonra döndür",
      "x++: önce döndür, sonra arttır"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "int değişken var mı?", description: "int", expected: "int", pattern: "int" },
      { id: "t2", name: "++ ve -- operatörleri var mı?", description: "++ veya --", expected: "++", pattern: "\\+\\+|--" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-23",
    title: "Delegat ve Callback",
    category: "functions",
    difficulty: "Zor",
    description: "Delegat kullanarak callback fonksiyonu oluşturun.",
    instructions: [
      "Delegat türünü tanımlayın",
      "Callback fonksiyonu alan bir fonksiyon yazın",
      "Callback'i uygun yerde çağırın"
    ],
    hints: [
      "delegate keyword kullanın",
      "Fonksiyon referansı geçilebilir"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "delegate var mı?", description: "delegate", expected: "delegate", pattern: "delegate" },
      { id: "t2", name: "Fonksiyon referansı var mı?", description: "callback", expected: "(", pattern: "\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-24",
    title: "Ref Parametresi",
    category: "functions",
    difficulty: "Zor",
    description: "Ref parametresi kullanarak değişkeni değiştirin.",
    instructions: [
      "Ref parametresi alan bir fonksiyon oluşturun",
      "Değişkenin değerini döngü ile değiştirin",
      "Main içinde çağırıp değişimi gözleyin"
    ],
    hints: [
      "Syntax: ref int degisken",
      "Orijinal değişkeni etkileyecek şekilde ref kullanın"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "ref var mı?", description: "ref", expected: "ref", pattern: "ref" },
      { id: "t2", name: "Döngü var mı?", description: "for veya while", expected: "for", pattern: "for\\s*\\(|while\\s*\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-func-25",
    title: "Lambda Fonksiyonu",
    category: "functions",
    difficulty: "Zor",
    description: "Lambda fonksiyonu kullanarak basit hesaplama yapın.",
    instructions: [
      "Lambda fonksiyonu tanımlayın",
      "Basit bir işlem yapacak şekilde yazın (örn: toplama)",
      "Main içinden çağırıp test edin"
    ],
    hints: [
      "Syntax: (parametreler) => ifade",
      "Anonim fonksiyon"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "=> var mı?", description: "lambda", expected: "=>", pattern: "=>" },
      { id: "t2", name: "Parametre var mı?", description: "lambda parametresi", expected: "(", pattern: "\\(" },
      { id: "t3", name: "Çıktı var mı?", description: "Console.WriteLine ile sonuç", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  }
];

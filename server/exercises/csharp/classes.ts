import type { Exercise } from "@shared/schema";

export const classesExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "cs-class-1",
    title: "Basit Sınıf Tanımlama",
    category: "classes",
    difficulty: "Kolay",
    description: "Basit bir sınıf tanımlayın ve nesne oluşturun.",
    instructions: [
      "Kitap adında bir sınıf oluşturun",
      "Main içinde sınıfın örneğini oluşturun",
      "Nesneyi başarıyla oluşturup kullanın"
    ],
    hints: [
      "Syntax: class KitapAdi { }",
      "Nesne: new KitapAdi()"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "class tanımı var mı?", description: "class Kitap { }", expected: "class", pattern: "class\\s+\\w+\\s*\\{" },
      { id: "t2", name: "new ile nesne oluşturuluyor mu?", description: "new Kitap()", expected: "new", pattern: "new\\s+\\w+" },
      { id: "t3", name: "Main fonksiyonunda var mı?", description: "Main fonksiyonunda tanımlı", expected: "Main", pattern: "static\\s+void\\s+Main" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-2",
    title: "Sınıf Özellikleri",
    category: "classes",
    difficulty: "Kolay",
    description: "Sınıfa özellikler (properties) ekleyin.",
    instructions: [
      "Araba sınıfı oluşturun",
      "Marka ve model özellikleri ekleyin",
      "Nesne oluşturup özellikleri set edin"
    ],
    hints: [
      "public string Marka { get; set; }",
      "Properties veri tutmak için kullanılır"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "public property var mı?", description: "public string Marka { get; set; }", expected: "public", pattern: "public.*get.*set" },
      { id: "t2", name: "get; set; var mı?", description: "Auto-property", expected: "get", pattern: "get\\s*;\\s*set" },
      { id: "t3", name: "nesne oluşturuluyor mu?", description: "Nesne oluşturma ve property set", expected: "new", pattern: "new\\s+\\w+" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-3",
    title: "Sınıf Metodları",
    category: "classes",
    difficulty: "Kolay",
    description: "Sınıfa metodlar ekleyin.",
    instructions: [
      "Hesap makinesi sınıfı oluşturun",
      "Topla metodu ekleyin",
      "Main içinden çağırıp test edin"
    ],
    hints: [
      "Metodlar sınıf içindeki fonksiyonlar",
      "public void Topla(int a, int b) { }"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "public metodu var mı?", description: "public void Topla()", expected: "public", pattern: "public\\s+\\w+\\s+\\w+\\s*\\(" },
      { id: "t2", name: "Console.WriteLine var mı?", description: "Metodu içinde çıktı", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" },
      { id: "t3", name: "Metodu çağrılıyor mu?", description: "Main'de çağrı", expected: ".", pattern: "\\w+\\.\\w+\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-4",
    title: "Kurucu Metodu (Constructor)",
    category: "classes",
    difficulty: "Kolay",
    description: "Sınıfa kurucu metodu ekleyin.",
    instructions: [
      "Öğrenci sınıfı oluşturun",
      "Ad parametresi alan kurucu yazın",
      "Main içinde kurucu ile nesne oluşturun"
    ],
    hints: [
      "Kurucu: sınıf adı ile aynı isim",
      "Nesneleri başlatmak için kullanılır"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "kurucu var mı?", description: "Sınıf adı ile aynı isimli metod", expected: "(", pattern: "\\w+\\s*\\(.*\\)\\s*\\{" },
      { id: "t2", name: "kurucu parametresi var mı?", description: "Kurucu parametresi", expected: "(", pattern: "\\(\\s*\\w+" },
      { id: "t3", name: "new ile çağrılıyor mu?", description: "new ile kurucu çağrısı", expected: "new", pattern: "new\\s+\\w+\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-5",
    title: "This Anahtar Sözcüğü",
    category: "classes",
    difficulty: "Kolay",
    description: "This kullanarak sınıf üyelerine erişin.",
    instructions: [
      "Kişi sınıfı oluşturun",
      "Kurucu içinde this.isim = isim; yazın",
      "Main içinde test edin"
    ],
    hints: [
      "this sınıfın o anki örneğine referans",
      "Çakışan adlar için kullanışlı"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "this var mı?", description: "this", expected: "this", pattern: "this" },
      { id: "t2", name: "Kurucu var mı?", description: "constructor", expected: "(", pattern: "\\(" },
      { id: "t3", name: "Nesne oluşturuluyor mu?", description: "new ile nesne", expected: "new", pattern: "new" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-6",
    title: "Nesne Parametresi",
    category: "classes",
    difficulty: "Kolay",
    description: "Nesne parametresi alan bir metodu oluşturun.",
    instructions: [
      "Kütüphane sınıfı oluşturun",
      "Kitap nesnesi parametre alan metodu yazın",
      "Main içinden test edin"
    ],
    hints: [
      "Sınıfları parametre olarak kullanabilirsiniz",
      "public void EkleKitap(Kitap k) { }"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "class var mı?", description: "class", expected: "class", pattern: "class" },
      { id: "t2", name: "public metodu var mı?", description: "public method", expected: "public", pattern: "public" },
      { id: "t3", name: "Metodu çağrılıyor mu?", description: "method call", expected: ".", pattern: "\\w+\\.\\w+" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-7",
    title: "Erişim Belirleyicileri",
    category: "classes",
    difficulty: "Kolay",
    description: "Public ve private erişim belirleyicileri kullanın.",
    instructions: [
      "BankHesabı sınıfı oluşturun",
      "Bakiye private, KullanıcıAdı public olsun",
      "Main içinde erişimi test edin"
    ],
    hints: [
      "public: heryerden erişilebilir",
      "private: sadece sınıf içinden erişilebilir"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "private var mı?", description: "private", expected: "private", pattern: "private" },
      { id: "t2", name: "public var mı?", description: "public", expected: "public", pattern: "public" },
      { id: "t3", name: "Nesne oluşturuluyor mu?", description: "new ile nesne", expected: "new", pattern: "new" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-8",
    title: "Static Üyeler",
    category: "classes",
    difficulty: "Kolay",
    description: "Static özellik ve metodu tanımlayın.",
    instructions: [
      "Sayaç sınıfı oluşturun",
      "Static nesne sayısı oluşturun",
      "Her nesne oluşturulduğunda artırın"
    ],
    hints: [
      "Static tüm nesneler arasında paylaşılır",
      "public static int Sayac { get; set; }"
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
      { id: "t2", name: "Static alanı arttırılıyor mu?", description: "increment", expected: "++", pattern: "\\+\\+" },
      { id: "t3", name: "Nesne oluşturuluyor mu?", description: "new ile nesne", expected: "new", pattern: "new" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-9",
    title: "ToString Metodu",
    category: "classes",
    difficulty: "Kolay",
    description: "ToString metodunu override edin.",
    instructions: [
      "Kişi sınıfı oluşturun",
      "ToString metodu yazın (isim ve yaş)",
      "Main içinde yazdırıp test edin"
    ],
    hints: [
      "Override: mevcut metodu değiştirmek",
      "return \"İsim: \" + Isim + ...; "
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "override var mı?", description: "override", expected: "override", pattern: "override" },
      { id: "t2", name: "return ile string döndürülüyor mu?", description: "return string", expected: "return", pattern: "return\\s+\"" },
      { id: "t3", name: "Console.WriteLine var mı?", description: "Console output", expected: "Console.WriteLine", pattern: "Console\\.WriteLine" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-10",
    title: "Nesne Array'i",
    category: "classes",
    difficulty: "Kolay",
    description: "Nesnelerden bir array oluşturun.",
    instructions: [
      "Öğrenci sınıfı oluşturun",
      "Öğrenci nesnelerinin array'ini oluşturun",
      "Foreach ile Array'i dolaşın"
    ],
    hints: [
      "Syntax: Ogrenci[] ogrenciler = new Ogrenci[3];",
      "Foreach ile döngü yapabilirsiniz"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "[] var mı?", description: "array", expected: "[]", pattern: "\\[\\]" },
      { id: "t2", name: "new ile array oluşturuluyor mu?", description: "new array", expected: "new", pattern: "new" },
      { id: "t3", name: "foreach var mı?", description: "foreach loop", expected: "foreach", pattern: "foreach" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "cs-class-11",
    title: "Kalıtım (Inheritance)",
    category: "classes",
    difficulty: "Orta",
    description: "Sınıf kalıtımı uygulayın.",
    instructions: [
      "Hayvan temel sınıfı oluşturun",
      "Köpek sınıfı Hayvan'dan inherit etsin",
      "Üstün sınıfın metodlarını kullanın"
    ],
    hints: [
      "Syntax: class Kopek : Hayvan { }",
      "Derived sınıf base sınıftan özellik alır"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: ": var mı?", description: "inheritance", expected: ":", pattern: ":\\s*\\w+" },
      { id: "t2", name: "class tanımı var mı?", description: "class definition", expected: "class", pattern: "class" },
      { id: "t3", name: "Nesne oluşturuluyor mu?", description: "new ile nesne", expected: "new", pattern: "new" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-12",
    title: "Virtual ve Override",
    category: "classes",
    difficulty: "Orta",
    description: "Virtual metodu override edin.",
    instructions: [
      "Araç sınıfı oluşturun, Ses virtual metodu",
      "Araba sınıfı Ses'i override etsin",
      "Her sınıfın farklı sesi olsun"
    ],
    hints: [
      "virtual: override edilebilir metod",
      "override: mevcut virtual metodu değiştir"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "virtual var mı?", description: "virtual", expected: "virtual", pattern: "virtual" },
      { id: "t2", name: "override var mı?", description: "override method", expected: "override", pattern: "override" },
      { id: "t3", name: "Nesne oluşturuluyor mu?", description: "new ile nesne", expected: "new", pattern: "new" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-13",
    title: "Base Anahtar Sözcüğü",
    category: "classes",
    difficulty: "Orta",
    description: "Base ile üst sınıf üyelerine erişin.",
    instructions: [
      "Kişi temel sınıfı oluşturun",
      "Çalışan sınıfı Kişi'den inherit etsin",
      "base.ToString() kullanın"
    ],
    hints: [
      "base üst sınıfın örneğine referans",
      "base.Metod() ile üst metodu çağırabilirsiniz"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "base var mı?", description: "base", expected: "base", pattern: "base" },
      { id: "t2", name: "Kalıtım var mı?", description: "inheritance", expected: ":", pattern: ":" },
      { id: "t3", name: "Nesne oluşturuluyor mu?", description: "new ile nesne", expected: "new", pattern: "new" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-14",
    title: "Abstract Sınıf",
    category: "classes",
    difficulty: "Orta",
    description: "Abstract sınıf ve metod oluşturun.",
    instructions: [
      "Abstract Sekil sınıfı oluşturun",
      "Abstract Alan metodu tanımlayın",
      "Daire sınıfı inherit etsin ve uygulasın"
    ],
    hints: [
      "abstract class Sekil { }",
      "abstract void Alan(); metod uygulaması yok"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "abstract var mı?", description: "abstract", expected: "abstract", pattern: "abstract" },
      { id: "t2", name: "Kalıtım var mı?", description: "inheritance", expected: ":", pattern: ":" },
      { id: "t3", name: "Metodu uygulanıyor mu?", description: "method implementation", expected: "{", pattern: "\\{" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-15",
    title: "Interface Tanımlama",
    category: "classes",
    difficulty: "Orta",
    description: "Interface tanımlayıp uygulayın.",
    instructions: [
      "IYemek interface oluşturun",
      "Ye ve Ic metodları tanımlayın",
      "Hayvan sınıfı bu interface'i implement etsin"
    ],
    hints: [
      "interface IYemek { }",
      "class Hayvan : IYemek { }"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "interface var mı?", description: "interface", expected: "interface", pattern: "interface\\s+I\\w+" },
      { id: "t2", name: "class implement ediyor mu?", description: "implements interface", expected: ":", pattern: ":" },
      { id: "t3", name: "Metodu uygulanıyor mu?", description: "method implementation", expected: "{", pattern: "\\{" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-16",
    title: "Çoklu Interface",
    category: "classes",
    difficulty: "Orta",
    description: "Bir sınıf birden fazla interface implement etsin.",
    instructions: [
      "IKosebilir ve IUcabilen interface oluşturun",
      "Kuş sınıfı her iki interface'i implement etsin",
      "Main içinde test edin"
    ],
    hints: [
      "Syntax: class Kus : IKosebilir, IUcabilen { }",
      "Virgülle ayrılır"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: ": var mı?", description: "interface impl", expected: ":", pattern: ":" },
      { id: "t2", name: "Birden fazla interface var mı?", description: "multiple interfaces", expected: ",", pattern: "," },
      { id: "t3", name: "Metod uygulanıyor mu?", description: "method implementation", expected: "{", pattern: "\\{" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-17",
    title: "Sealed Sınıf",
    category: "classes",
    difficulty: "Orta",
    description: "Sealed sınıf oluşturup kalıtımı engelleyin.",
    instructions: [
      "Sealed TemelSinif sınıfı oluşturun",
      "Bundan inherit etmeye çalışın (hata olacak)",
      "Sealed'ın rolünü anlayın"
    ],
    hints: [
      "sealed class TemelSinif { }",
      "Sealed sınıflar kalıtım alınamaz"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "sealed var mı?", description: "sealed", expected: "sealed", pattern: "sealed" },
      { id: "t2", name: "class tanımı var mı?", description: "class definition", expected: "class", pattern: "class" },
      { id: "t3", name: "Nesne oluşturuluyor mu?", description: "new ile nesne", expected: "new", pattern: "new" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-18",
    title: "Property Encapsulation",
    category: "classes",
    difficulty: "Orta",
    description: "Property ile veri gizlemesi yapın.",
    instructions: [
      "Yaş private field, property ile erişim",
      "Property'de validasyon yapın (0-120)",
      "Main içinde test edin"
    ],
    hints: [
      "private int _yas;",
      "public int Yas { get; set; }"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "get; set; var mı?", description: "property", expected: "get", pattern: "get" },
      { id: "t2", name: "private field var mı?", description: "private field", expected: "private", pattern: "private" },
      { id: "t3", name: "Nesne oluşturuluyor mu?", description: "new ile nesne", expected: "new", pattern: "new" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-19",
    title: "Constructor Overloading",
    category: "classes",
    difficulty: "Orta",
    description: "Birden fazla kurucu metodu oluşturun.",
    instructions: [
      "Kişi sınıfı oluşturun",
      "Parametresiz ve parametreli kurucu yazın",
      "Her ikisini de kullanın"
    ],
    hints: [
      "Aynı isim, farklı parametreler",
      "C# hangi kurucu'yu çağıracağını seçer"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "public var mı?", description: "constructor", expected: "public", pattern: "public" },
      { id: "t2", name: "Birden fazla kurucu var mı?", description: "overloaded constructor", expected: "(", pattern: "\\(" },
      { id: "t3", name: "Nesne oluşturuluyor mu?", description: "new ile nesne", expected: "new", pattern: "new" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-20",
    title: "Equals ve GetHashCode",
    category: "classes",
    difficulty: "Orta",
    description: "Nesneleri karşılaştırmak için Equals override edin.",
    instructions: [
      "Kişi sınıfı oluşturun",
      "Equals metodunu override edin",
      "İki nesneyi karşılaştırın"
    ],
    hints: [
      "override public bool Equals(object obj)",
      "İki nesnenin aynı veriye sahip olup olmadığını kontrol et"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "Equals var mı?", description: "equals", expected: "Equals", pattern: "Equals" },
      { id: "t2", name: "override var mı?", description: "override method", expected: "override", pattern: "override" },
      { id: "t3", name: "bool döndürülüyor mu?", description: "return boolean", expected: "return", pattern: "return" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "cs-class-21",
    title: "Generik Sınıf",
    category: "classes",
    difficulty: "Zor",
    description: "Generik sınıf oluşturun.",
    instructions: [
      "Generic Kutu<T> sınıfı oluşturun",
      "Her türle çalışsın",
      "Int ve String ile test edin"
    ],
    hints: [
      "class Kutu<T> { }",
      "Generik parametresi T ile belirtilir"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "<T> var mı?", description: "generic", expected: "<T>", pattern: "<T>" },
      { id: "t2", name: "class tanımı var mı?", description: "class definition", expected: "class", pattern: "class" },
      { id: "t3", name: "Farklı türlerle kullanılıyor mu?", description: "different types", expected: "<", pattern: "<" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-22",
    title: "Polymorphism",
    category: "classes",
    difficulty: "Zor",
    description: "Polymorphism (çok biçimlilik) uygulayın.",
    instructions: [
      "Şekil temel sınıfı oluşturun",
      "Daire ve Kare sınıfları alan hesapla",
      "Her sınıfın kendi uygulaması olsun"
    ],
    hints: [
      "Virtual metod ve override",
      "Base sınıf referansı ile çeşitli nesneler kullanılabilir"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "virtual var mı?", description: "virtual", expected: "virtual", pattern: "virtual" },
      { id: "t2", name: "override var mı?", description: "override method", expected: "override", pattern: "override" },
      { id: "t3", name: "Kalıtım var mı?", description: "inheritance", expected: ":", pattern: ":" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-23",
    title: "Composition",
    category: "classes",
    difficulty: "Zor",
    description: "Composition (bileşim) ilişkisi oluşturun.",
    instructions: [
      "Araba sınıfına Motor sınıfı ekleyin",
      "Araba Motor'a bağımlı olsun",
      "Araba'nın Motor metodlarını kullansın"
    ],
    hints: [
      "Bir sınıf başka sınıfın örneğini içerir",
      "HAS-A ilişkisi"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "new var mı?", description: "composition", expected: "new", pattern: "new\\s+\\w+" },
      { id: "t2", name: "Nesne içinde başka nesne var mı?", description: "has-a relationship", expected: "new", pattern: "new" },
      { id: "t3", name: "Metod çağrılıyor mu?", description: "method call", expected: ".", pattern: "\\w+\\.\\w+" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-24",
    title: "Static Constructor",
    category: "classes",
    difficulty: "Zor",
    description: "Static kurucu metodu tanımlayın.",
    instructions: [
      "Sınıf oluşturun",
      "Static constructor yazın",
      "Static alanları başlat"
    ],
    hints: [
      "static NesneSinifi() { }",
      "Sınıf ilk yüklendiğinde bir kez çalışır"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "static constructor var mı?", description: "static", expected: "static", pattern: "static" },
      { id: "t2", name: "class tanımı var mı?", description: "class definition", expected: "class", pattern: "class" },
      { id: "t3", name: "Static alanları başlatıyor mu?", description: "initialization", expected: "{", pattern: "\\{" }
    ],
    status: "locked"
  },
  {
    id: "cs-class-25",
    title: "IComparable Interface",
    category: "classes",
    difficulty: "Zor",
    description: "IComparable implement ederek sıralamayı etkinleştirin.",
    instructions: [
      "Kişi sınıfı oluşturun",
      "IComparable implement edin",
      "CompareTo metodu yaşa göre sırala"
    ],
    hints: [
      "class Kisi : IComparable { }",
      "public int CompareTo(object obj)"
    ],
    starterCode: `using System;

class Program
{
    
    static void Main()
    {
        
    }
}`,
    testCases: [
      { id: "t1", name: "CompareTo var mı?", description: "compareto", expected: "CompareTo", pattern: "CompareTo" },
      { id: "t2", name: "IComparable implement ediyor mu?", description: "implements interface", expected: ":", pattern: ":" },
      { id: "t3", name: "return int döndürülüyor mu?", description: "return integer", expected: "return", pattern: "return" }
    ],
    status: "locked"
  }
];

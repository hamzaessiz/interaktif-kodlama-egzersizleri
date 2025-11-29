import type { Exercise } from "@shared/schema";

export const pythonVariablesExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "py-var-1",
    title: "İlk Integer Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Python dilinde integer (tam sayı) türünde bir değişken tanımlayın.",
    instructions: [
      "sayi adında bir değişken oluşturun",
      "Buna 42 değerini atayın",
      "print() ile yazdırın"
    ],
    hints: [
      "sayi = 42",
      "Python'da tür belirtmek gerekmez",
      "print(sayi)"
    ],
    starterCode: `# Python değişken tanımlama
sayi = 

print(sayi)`,
    testCases: [
      { id: "t1", name: "sayi değişkeni var mı?", description: "sayi", expected: "sayi", pattern: "sayi\\s*=" }
    ],
    status: "locked"
  },
  {
    id: "py-var-2",
    title: "Float Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Ondalıklı (float) sayıyı değişkene atayın.",
    instructions: [
      "pi adında bir değişken oluşturun",
      "3.14 değerini atayın",
      "Ekrana yazdırın"
    ],
    hints: [
      "pi = 3.14",
      "Float: ondalıklı sayılar",
      "print(pi)"
    ],
    starterCode: `# Float değişken
pi = 

print(pi)`,
    testCases: [
      { id: "t1", name: "pi değişkeni var mı?", description: "pi", expected: "pi", pattern: "pi\\s*=" }
    ],
    status: "locked"
  },
  {
    id: "py-var-3",
    title: "String Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "Metin (string) değişkenini tanımlayın.",
    instructions: [
      "isim adında bir değişken oluşturun",
      "'Ali' metin değerini atayın",
      "Yazdırın"
    ],
    hints: [
      "isim = 'Ali' veya \"Ali\"",
      "String: tırnak içinde yazılan metinler",
      "print(isim)"
    ],
    starterCode: `# String değişken
isim = 

print(isim)`,
    testCases: [
      { id: "t1", name: "isim değişkeni var mı?", description: "isim", expected: "isim", pattern: "isim\\s*=" }
    ],
    status: "locked"
  },
  {
    id: "py-var-4",
    title: "Boolean Değişken",
    category: "variables",
    difficulty: "Kolay",
    description: "True/False (boolean) değişkenini tanımlayın.",
    instructions: [
      "aktif adında bir değişken oluşturun",
      "True değerini atayın",
      "Yazdırın"
    ],
    hints: [
      "aktif = True",
      "Boolean: True veya False (büyük harfle)",
      "print(aktif)"
    ],
    starterCode: `# Boolean değişken
aktif = 

print(aktif)`,
    testCases: [
      { id: "t1", name: "aktif değişkeni var mı?", description: "aktif", expected: "aktif", pattern: "aktif\\s*=" }
    ],
    status: "locked"
  },
  {
    id: "py-var-5",
    title: "List Oluşturma",
    category: "variables",
    difficulty: "Kolay",
    description: "Liste (list) oluşturun ve değer atayın.",
    instructions: [
      "sayilar adında bir liste oluşturun",
      "[1, 2, 3, 4, 5] değerlerini atayın",
      "Yazdırın"
    ],
    hints: [
      "sayilar = [1, 2, 3, 4, 5]",
      "List: köşeli parantez içinde değerler",
      "print(sayilar)"
    ],
    starterCode: `# List oluşturma
sayilar = 

print(sayilar)`,
    testCases: [
      { id: "t1", name: "köşeli parantez var mı?", description: "list", expected: "[]", pattern: "\\[" }
    ],
    status: "locked"
  },
  {
    id: "py-var-6",
    title: "Tuple Oluşturma",
    category: "variables",
    difficulty: "Kolay",
    description: "Demet (tuple) oluşturun.",
    instructions: [
      "renkler adında bir tuple oluşturun",
      "('kırmızı', 'yeşil', 'mavi') değerlerini atayın",
      "Yazdırın"
    ],
    hints: [
      "renkler = ('kırmızı', 'yeşil', 'mavi')",
      "Tuple: parantez içinde, değiştirilemiyor",
      "print(renkler)"
    ],
    starterCode: `# Tuple oluşturma
renkler = 

print(renkler)`,
    testCases: [
      { id: "t1", name: "parantez var mı?", description: "tuple", expected: "()", pattern: "\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-7",
    title: "Dictionary Oluşturma",
    category: "variables",
    difficulty: "Kolay",
    description: "Sözlük (dictionary) oluşturun.",
    instructions: [
      "kisi adında bir dictionary oluşturun",
      "{'isim': 'Ali', 'yas': 25} değerlerini atayın",
      "Yazdırın"
    ],
    hints: [
      "kisi = {'isim': 'Ali', 'yas': 25}",
      "Dictionary: süslü parantez, anahtar: değer",
      "print(kisi)"
    ],
    starterCode: `# Dictionary oluşturma
kisi = 

print(kisi)`,
    testCases: [
      { id: "t1", name: "süslü parantez var mı?", description: "dict", expected: "{}", pattern: "\\{" }
    ],
    status: "locked"
  },
  {
    id: "py-var-8",
    title: "Değişken Atama",
    category: "variables",
    difficulty: "Kolay",
    description: "Bir değişkene başka değişkenin değerini atayın.",
    instructions: [
      "a değişkenine 10 atayın",
      "b adında başka bir değişken oluşturun",
      "b = a yazarak a'nın değerini b'ye kopyalayın"
    ],
    hints: [
      "a = 10",
      "b = a",
      "Artık b de 10'a sahip"
    ],
    starterCode: `# Değişken atama
a = 

b = 

print(b)`,
    testCases: [
      { id: "t1", name: "b = a var mı?", description: "assignment", expected: "=", pattern: "b\\s*=\\s*a" }
    ],
    status: "locked"
  },
  {
    id: "py-var-9",
    title: "Çoklu Atama",
    category: "variables",
    difficulty: "Kolay",
    description: "Birden fazla değişkene aynı anda değer atayın.",
    instructions: [
      "x, y, z = 1, 2, 3 şeklinde çoklu atama yapın",
      "Değişkenleri yazdırın",
      "Her biri kendi değerine sahip olacak"
    ],
    hints: [
      "x, y, z = 1, 2, 3",
      "Python çoklu atamayı destekler",
      "print(x, y, z)"
    ],
    starterCode: `# Çoklu atama
x, y, z = 

print(x, y, z)`,
    testCases: [
      { id: "t1", name: "virgül var mı?", description: "multiple", expected: ",", pattern: "," }
    ],
    status: "locked"
  },
  {
    id: "py-var-10",
    title: "None Değeri",
    category: "variables",
    difficulty: "Kolay",
    description: "None (boş) değerini kullanın.",
    instructions: [
      "degisken adında bir değişken oluşturun",
      "Başlangıçta None atayın",
      "Yazdırın"
    ],
    hints: [
      "degisken = None",
      "None: değer yok anlamına gelir",
      "print(degisken)"
    ],
    starterCode: `# None değeri
degisken = 

print(degisken)`,
    testCases: [
      { id: "t1", name: "None var mı?", description: "none", expected: "None", pattern: "None" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "py-var-11",
    title: "Tip Dönüşümü int'e",
    category: "variables",
    difficulty: "Orta",
    description: "String'i int'e dönüştürün.",
    instructions: [
      "sayi_str = '123' bir string",
      "int() ile integer'e dönüştürün",
      "Sonucu yazdırın"
    ],
    hints: [
      "int() tip dönüştürme fonksiyonu",
      "sayi = int(sayi_str)",
      "Tür kontrol et: type(sayi)"
    ],
    starterCode: `# String'i int'e dönüştür
sayi_str = '123'
sayi = 

print(sayi, type(sayi))`,
    testCases: [
      { id: "t1", name: "int() fonksiyonu var mı?", description: "int", expected: "int", pattern: "int\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-12",
    title: "Tip Dönüşümü float'a",
    category: "variables",
    difficulty: "Orta",
    description: "String'i float'a dönüştürün.",
    instructions: [
      "pi_str = '3.14' bir string",
      "float() ile float'a dönüştürün",
      "Sonucu yazdırın"
    ],
    hints: [
      "float() fonksiyonu",
      "pi = float(pi_str)",
      "float: ondalıklı sayı türü"
    ],
    starterCode: `# String'i float'a dönüştür
pi_str = '3.14'
pi = 

print(pi, type(pi))`,
    testCases: [
      { id: "t1", name: "float() fonksiyonu var mı?", description: "float", expected: "float", pattern: "float\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-13",
    title: "Tip Dönüşümü String'e",
    category: "variables",
    difficulty: "Orta",
    description: "Sayıyı string'e dönüştürün.",
    instructions: [
      "sayi = 42 bir integer",
      "str() ile string'e dönüştürün",
      "Sonucu yazdırın"
    ],
    hints: [
      "str() fonksiyonu",
      "metin = str(sayi)",
      "str: metin tipine dönüştür"
    ],
    starterCode: `# Sayıyı string'e dönüştür
sayi = 42
metin = 

print(metin, type(metin))`,
    testCases: [
      { id: "t1", name: "str() fonksiyonu var mı?", description: "str", expected: "str", pattern: "str\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-14",
    title: "String Birleştirme",
    category: "variables",
    difficulty: "Orta",
    description: "Stringleri birleştirin.",
    instructions: [
      "ad = 'Ali' ve soyad = 'Yılmaz' tanımlayın",
      "tam_ad = ad + ' ' + soyad ile birleştirin",
      "Yazdırın"
    ],
    hints: [
      "+ operatörü stringleri birleştirir",
      "Sonuç: 'Ali Yılmaz'",
      "print(tam_ad)"
    ],
    starterCode: `# String birleştirme
ad = 'Ali'
soyad = 'Yılmaz'
tam_ad = 

print(tam_ad)`,
    testCases: [
      { id: "t1", name: "+ operatörü var mı?", description: "+", expected: "+", pattern: "\\+" }
    ],
    status: "locked"
  },
  {
    id: "py-var-15",
    title: "List İndeksleme",
    category: "variables",
    difficulty: "Orta",
    description: "List'in belirli elemanına erişin.",
    instructions: [
      "sayilar = [10, 20, 30, 40, 50] listesi",
      "İlk elemanı (10) alın: sayilar[0]",
      "Yazdırın"
    ],
    hints: [
      "Python 0'dan başlar (0-indexed)",
      "sayilar[0] = 10",
      "Negatif indeks: sayilar[-1] = 50"
    ],
    starterCode: `# List indeksleme
sayilar = [10, 20, 30, 40, 50]
ilk = 

print(ilk)`,
    testCases: [
      { id: "t1", name: "köşeli parantez var mı?", description: "indexing", expected: "[]", pattern: "\\[" }
    ],
    status: "locked"
  },
  {
    id: "py-var-16",
    title: "List Dilimleme",
    category: "variables",
    difficulty: "Orta",
    description: "List'in bir bölümünü alın (slicing).",
    instructions: [
      "sayilar = [1, 2, 3, 4, 5] listesi",
      "sayilar[1:4] ile 2, 3, 4'ü alın",
      "Yazdırın"
    ],
    hints: [
      "Slicing: [başlangıç:bitiş]",
      "Bitiş değeri dahil değildir",
      "sayilar[1:4] = [2, 3, 4]"
    ],
    starterCode: `# List dilimleme
sayilar = [1, 2, 3, 4, 5]
bolum = 

print(bolum)`,
    testCases: [
      { id: "t1", name: "iki nokta (:) var mı?", description: "slicing", expected: ":", pattern: ":" }
    ],
    status: "locked"
  },
  {
    id: "py-var-17",
    title: "Dictionary Erişim",
    category: "variables",
    difficulty: "Orta",
    description: "Dictionary'den değer almak.",
    instructions: [
      "kisi = {'isim': 'Ali', 'yas': 25} sözlüğü",
      "kisi['isim'] ile 'Ali'yi alın",
      "Yazdırın"
    ],
    hints: [
      "Dictionary erişim: ['anahtar']",
      "kisi['isim'] = 'Ali'",
      "Anahtar yoksa hata verir"
    ],
    starterCode: `# Dictionary erişim
kisi = {'isim': 'Ali', 'yas': 25}
isim = 

print(isim)`,
    testCases: [
      { id: "t1", name: "köşeli parantez var mı?", description: "dict access", expected: "[]", pattern: "\\[" }
    ],
    status: "locked"
  },
  {
    id: "py-var-18",
    title: "Len Fonksiyonu",
    category: "variables",
    difficulty: "Orta",
    description: "Koleksiyonun uzunluğunu bulun.",
    instructions: [
      "sayilar = [1, 2, 3, 4, 5] listesi",
      "len(sayilar) ile uzunluğu alın",
      "Yazdırın"
    ],
    hints: [
      "len() fonksiyonu uzunluğu verir",
      "String, list, tuple, dict ile çalışır",
      "len(sayilar) = 5"
    ],
    starterCode: `# Len fonksiyonu
sayilar = [1, 2, 3, 4, 5]
uzunluk = 

print(uzunluk)`,
    testCases: [
      { id: "t1", name: "len() var mı?", description: "len", expected: "len", pattern: "len\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-19",
    title: "Type Fonksiyonu",
    category: "variables",
    difficulty: "Orta",
    description: "Değişkenin türünü öğrenin.",
    instructions: [
      "Farklı türde değişkenler oluşturun",
      "type() ile türlerini kontrol edin",
      "Sonuçları yazdırın"
    ],
    hints: [
      "type() değişkenin türünü döndürür",
      "type(42) = <class 'int'>",
      "type('Ali') = <class 'str'>"
    ],
    starterCode: `# Type fonksiyonu
a = 42
b = 'Ali'
c = [1, 2, 3]

print(type(a), type(b), type(c))`,
    testCases: [
      { id: "t1", name: "type() var mı?", description: "type", expected: "type", pattern: "type\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-20",
    title: "Değişken Adlandırması",
    category: "variables",
    difficulty: "Orta",
    description: "Python adlandırma kurallarını takip edin.",
    instructions: [
      "dogru_isim, _basta_tire, isim2 örnekleri",
      "Kurallara uygun isimler kulllanın",
      "Yanlış isimleri deneyin (hata vericek)"
    ],
    hints: [
      "snake_case tercih edilir",
      "Sayı ile başlayamaz: 2isim X",
      "Özel karakterler yasak: isim-1 X"
    ],
    starterCode: `# Değişken adlandırması
dogru_isim = 'Ali'
_private = 42
sayi2 = 100

print(dogru_isim, _private, sayi2)`,
    testCases: [
      { id: "t1", name: "= var mı?", description: "assignment", expected: "=", pattern: "=" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "py-var-21",
    title: "Set Oluşturma",
    category: "variables",
    difficulty: "Zor",
    description: "Küme (set) oluşturun.",
    instructions: [
      "benzersiz = {1, 2, 3, 2, 1} kümesi",
      "Set duplikat değerleri kaldırır",
      "Sonucu yazdırın"
    ],
    hints: [
      "Set: süslü parantez, {değer1, değer2}",
      "Duplikatlar otomatik kaldırılır",
      "Sıra önemsiz değil"
    ],
    starterCode: `# Set oluşturma
benzersiz = 

print(benzersiz)`,
    testCases: [
      { id: "t1", name: "süslü parantez var mı?", description: "set", expected: "{}", pattern: "\\{" }
    ],
    status: "locked"
  },
  {
    id: "py-var-22",
    title: "Type Hints",
    category: "variables",
    difficulty: "Zor",
    description: "Değişkene tür belirtisi ekleyin.",
    instructions: [
      "sayi: int = 42 şeklinde tür belirtin",
      "isim: str = 'Ali' şeklinde string",
      "Yazdırın"
    ],
    hints: [
      "Type hints: degisken: tür = değer",
      "Python 3.5+ özelliği",
      "Runtime'da zorunlu değildir"
    ],
    starterCode: `# Type hints
sayi: int = 

isim: str = 

print(sayi, isim)`,
    testCases: [
      { id: "t1", name: ": var mı?", description: "type hint", expected: ":", pattern: ":" }
    ],
    status: "locked"
  },
  {
    id: "py-var-23",
    title: "Unpacking",
    category: "variables",
    difficulty: "Zor",
    description: "List veya tuple'ı değişkenlere açın.",
    instructions: [
      "koordinat = (10, 20, 30) tuple'ı",
      "x, y, z = koordinat ile açın",
      "Değişkenleri yazdırın"
    ],
    hints: [
      "Unpacking: a, b, c = [1, 2, 3]",
      "Eleman sayısı eşleşmeli",
      "Tuple veya list ile çalışır"
    ],
    starterCode: `# Unpacking
koordinat = (10, 20, 30)
x, y, z = 

print(x, y, z)`,
    testCases: [
      { id: "t1", name: "virgül var mı?", description: "unpacking", expected: ",", pattern: "," }
    ],
    status: "locked"
  },
  {
    id: "py-var-24",
    title: "F-String Formatlaması",
    category: "variables",
    difficulty: "Zor",
    description: "F-string ile değişken içerebilir string oluşturun.",
    instructions: [
      "isim = 'Ali', yas = 25",
      "f'İsim: {isim}, Yaş: {yas}' yazın",
      "Yazdırın"
    ],
    hints: [
      "F-string: f'...'",
      "Küme parantez içinde {degisken}",
      "Python 3.6+ özelliği"
    ],
    starterCode: `# F-string formatlaması
isim = 'Ali'
yas = 25
mesaj = 

print(mesaj)`,
    testCases: [
      { id: "t1", name: "f' var mı?", description: "f-string", expected: "f'", pattern: "f'" }
    ],
    status: "locked"
  },
  {
    id: "py-var-25",
    title: "Globals ve Locals",
    category: "variables",
    difficulty: "Zor",
    description: "Global ve yerel değişkenleri anlayın.",
    instructions: [
      "Global değişken oluşturun",
      "Bir fonksiyon içinde yerel değişken oluşturun",
      "Farkı gösteren çıktı yazdırın"
    ],
    hints: [
      "globals() global değişkenleri döndürür",
      "locals() yerel değişkenleri döndürür",
      "Fonksiyon dışı = global, içi = local"
    ],
    starterCode: `# Global ve local değişkenler
global_var = 'Global'

def fonksiyon():
    local_var = 'Yerel'
    print(local_var)

fonksiyon()
print(global_var)`,
    testCases: [
      { id: "t1", name: "def var mı?", description: "function", expected: "def", pattern: "def" }
    ],
    status: "locked"
  }
];

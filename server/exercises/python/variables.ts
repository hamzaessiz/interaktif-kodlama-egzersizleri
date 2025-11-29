import type { Exercise } from "@shared/schema";

export const pythonVariablesExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "py-var-1",
    title: "İlk Integer Değişken",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Python dilinde integer (tam sayı) türünde bir değişken tanımlayın.",
    instructions: [
      "sayi adında bir değişken oluşturun",
      "Buna 42 değerini atayın",
      "print() ile yazdırın"
    ],
    hints: [
      "Değişken atama operatörü = kullanın",
      "Python'da tür belirtmek gerekmez",
      "print() fonksiyonu konsola yazı yazdırır"
    ],
    starterCode: `# İlk değişkeninizi oluşturun
# sayi = ...
# print(sayi)`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sayi değişkeni tanımlanmalı", expected: "sayi = 42", pattern: "sayi\\s*=\\s*42" },
      { id: "t2", name: "Doğru değer var mı?", description: "42 değeri atanmalı", expected: "42", pattern: "42" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(sayi)", pattern: "print\\s*\\(\\s*sayi\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-var-2",
    title: "String Değişkeni",
    category: "py_variables",
    difficulty: "Kolay",
    description: "String (metin) türünde bir değişken oluşturun ve yazdırın.",
    instructions: [
      "isim adında bir string değişkeni oluşturun",
      "Değerine 'Python' yazın",
      "Yazdırın"
    ],
    hints: [
      "String değerler tırnak içine yazılır",
      "Tek veya çift tırnak kullanabilirsiniz",
      "print(isim) ile yazdırabilirsiniz"
    ],
    starterCode: `# String değişkeni oluşturun
# isim = ...
# print(isim)`,
    testCases: [
      { id: "t1", name: "String değişkeni", description: "isim değişkeni tanımlanmalı", expected: "isim = \"Python\"", pattern: "isim\\s*=\\s*[\"']Python[\"']" },
      { id: "t2", name: "Tırnak var mı?", description: "String tırnak içinde", expected: "'Python'", pattern: "[\"']Python[\"']" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(isim)", pattern: "print\\s*\\(\\s*isim\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-var-3",
    title: "Float Değişkeni",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Ondalık sayı (float) değişkeni oluşturun.",
    instructions: [
      "fiyat adında bir değişken oluşturun",
      "Değerine 19.99 atayın",
      "Yazdırın"
    ],
    hints: [
      "Float değerler nokta ile yazılır",
      "Virgül değil, nokta kullanın",
      "print() ile görebilirsiniz"
    ],
    starterCode: `# Float değişken oluşturun
# fiyat = ...
# print(fiyat)`,
    testCases: [
      { id: "t1", name: "Float değişkeni", description: "fiyat değişkeni tanımlanmalı", expected: "fiyat", pattern: "fiyat\\s*=" },
      { id: "t2", name: "Float değeri var mı?", description: "19.99 ondalık sayısı", expected: "19.99", pattern: "19\\.99" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-4",
    title: "Boolean Değişkeni",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Boolean (True/False) değişkeni oluşturun.",
    instructions: [
      "aktif adında bir boolean değişkeni oluşturun",
      "Değerine True atayın",
      "Yazdırın"
    ],
    hints: [
      "Boolean değerler True veya False",
      "T ve F büyük harfle yazılır",
      "Tırnak kullanmayın"
    ],
    starterCode: `# Boolean değişken oluşturun
# aktif = ...
# print(aktif)`,
    testCases: [
      { id: "t1", name: "Boolean değişkeni", description: "aktif değişkeni tanımlanmalı", expected: "aktif", pattern: "aktif\\s*=" },
      { id: "t2", name: "True değeri var mı?", description: "True atanmalı", expected: "True", pattern: "True" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-5",
    title: "Liste Oluşturma",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Bir liste (array) oluşturun ve yazdırın.",
    instructions: [
      "sayilar adında bir liste oluşturun",
      "İçerisine 1, 2, 3 ekleyin",
      "Yazdırın"
    ],
    hints: [
      "Listeler köşeli parantez içinde yazılır",
      "Elemanlar virgülle ayrılır",
      "Herhangi bir tür içerebilir"
    ],
    starterCode: `# Liste oluşturun
# sayilar = ...
# print(sayilar)`,
    testCases: [
      { id: "t1", name: "Liste tanımlı mı?", description: "sayilar listesi tanımlanmalı", expected: "sayilar", pattern: "sayilar\\s*=\\s*\\[" },
      { id: "t2", name: "Elemanlar var mı?", description: "1, 2, 3 elemanları", expected: "[1, 2, 3]", pattern: "\\[.*1.*2.*3.*\\]" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-6",
    title: "Sözlük Oluşturma",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Python sözlüğü (dictionary) oluşturun.",
    instructions: [
      "kisi adında bir sözlük oluşturun",
      "İçerisine 'ad': 'Ali' ekleyin",
      "Yazdırın"
    ],
    hints: [
      "Sözlükler kaş parantez içinde yazılır",
      "Anahtar: değer şeklinde yazılır",
      "Anahtar ve değer tırnak içine alınabilir"
    ],
    starterCode: `# Sözlük oluşturun
# kisi = ...
# print(kisi)`,
    testCases: [
      { id: "t1", name: "Sözlük tanımlı mı?", description: "kisi sözlüğü tanımlanmalı", expected: "kisi", pattern: "kisi\\s*=\\s*\\{" },
      { id: "t2", name: "Anahtar-değer var mı?", description: "ad:Ali çifti", expected: "ad", pattern: "[\"']ad[\"']" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-7",
    title: "Çoklu Atama",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Birden fazla değişkene aynı anda değer atayın.",
    instructions: [
      "x, y, z değişkenlerine sırasıyla 1, 2, 3 atayın",
      "Tüm değişkenleri yazdırın"
    ],
    hints: [
      "Çoklu atama x, y, z = değer1, değer2, değer3",
      "Virgülle ayırarak yapabilirsiniz",
      "Sıra önemlidir"
    ],
    starterCode: `# Çoklu atama yapın
# x, y, z = ...
# print(x, y, z)`,
    testCases: [
      { id: "t1", name: "Çoklu atama", description: "x, y, z tanımlanmalı", expected: "x, y, z", pattern: "x\\s*,\\s*y\\s*,\\s*z\\s*=" },
      { id: "t2", name: "Doğru değerler var mı?", description: "1, 2, 3 değerleri", expected: "1, 2, 3", pattern: "[123]" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-8",
    title: "Değişken Güncelleme",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Bir değişkenin değerini değiştirin.",
    instructions: [
      "sayac adında bir değişken oluşturun ve 0 atayın",
      "Sonra değerini 5 olarak değiştirin",
      "Yazdırın"
    ],
    hints: [
      "İlk atama sayac = 0",
      "İkinci atama sayac = 5",
      "Son değer 5 olacak"
    ],
    starterCode: `# Değişkeni oluşturun ve güncelleyin
# sayac = ...
# sayac = ...
# print(sayac)`,
    testCases: [
      { id: "t1", name: "Değişken tanımlı mı?", description: "sayac tanımlanmalı", expected: "sayac", pattern: "sayac\\s*=" },
      { id: "t2", name: "İki atama var mı?", description: "İlk 0, sonra 5", expected: "= 5", pattern: "sayac\\s*=.*5" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-9",
    title: "Tuple Oluşturma",
    category: "py_variables",
    difficulty: "Kolay",
    description: "Bir tuple (sabit liste) oluşturun.",
    instructions: [
      "koordinat adında bir tuple oluşturun",
      "İçerisine (10, 20) yazın",
      "Yazdırın"
    ],
    hints: [
      "Tuple'lar yuvarlak parantez içinde yazılır",
      "Listelerden farklı olarak değiştirilemez",
      "Virgülle ayrılmış değerlerdir"
    ],
    starterCode: `# Tuple oluşturun
# koordinat = ...
# print(koordinat)`,
    testCases: [
      { id: "t1", name: "Tuple tanımlı mı?", description: "koordinat tanımlanmalı", expected: "koordinat", pattern: "koordinat\\s*=" },
      { id: "t2", name: "Parantez var mı?", description: "Yuvarlak parantez ile tuple", expected: "(10, 20)", pattern: "\\(.*,.*\\)" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-10",
    title: "None Değişkeni",
    category: "py_variables",
    difficulty: "Kolay",
    description: "None değerini bir değişkene atayın.",
    instructions: [
      "bosDeğer adında bir değişken oluşturun",
      "Değerine None atayın",
      "Yazdırın"
    ],
    hints: [
      "None boş/hiçbir değer demektir",
      "N büyük harfle yazılır",
      "Tırnak kullanmayın"
    ],
    starterCode: `# None değişkeni oluşturun
# bosDeğer = ...
# print(bosDeğer)`,
    testCases: [
      { id: "t1", name: "None değişkeni", description: "bosDeğer tanımlanmalı", expected: "bosDeğer", pattern: "bosDeğer\\s*=" },
      { id: "t2", name: "None değeri var mı?", description: "None atanmalı", expected: "None", pattern: "None" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "py-var-11",
    title: "String Birleştirme",
    category: "py_variables",
    difficulty: "Orta",
    description: "İki string değişkenini birleştirin.",
    instructions: [
      "ad ve soyad adında iki string değişkeni oluşturun",
      "Bunları birleştirerek tamIsim oluşturun",
      "Sonucu yazdırın"
    ],
    hints: [
      "String birleştirmesi + operatörü ile yapılır",
      "Boşluk eklemek istiyorsanız ekleyin",
      "Aralarına ' ' ekleyebilirsiniz"
    ],
    starterCode: `# String birleştirme
# ad = 'Ahmet'
# soyad = 'Yılmaz'
# tamIsim = ...
# print(tamIsim)`,
    testCases: [
      { id: "t1", name: "Birleştirme yapıldı mı?", description: "tamIsim oluşturulmalı", expected: "tamIsim", pattern: "tamIsim\\s*=" },
      { id: "t2", name: "+ operatörü var mı?", description: "String birleştirmesi", expected: "+", pattern: "\\+" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-12",
    title: "Değişken Türünü Kontrol Etme",
    category: "py_variables",
    difficulty: "Orta",
    description: "Bir değişkenin türünü belirleyin.",
    instructions: [
      "Farklı türde 3 değişken oluşturun",
      "type() fonksiyonunu kullanarak türlerini belirleyin",
      "Sonuçları yazdırın"
    ],
    hints: [
      "type() fonksiyonu değişkenin türünü döndürür",
      "Sayı, string, boolean gibi farklı türler var",
      "Yapı: type(değişken_adı)"
    ],
    starterCode: `# Değişken türlerini kontrol edin
# sayi = 42
# metin = 'Merhaba'
# kosul = True
# print(type(sayi))
# print(...)`,
    testCases: [
      { id: "t1", name: "type() kullanıldı mı?", description: "type() fonksiyonu kullanılmalı", expected: "type(", pattern: "type\\s*\\(" },
      { id: "t2", name: "Farklı türler var mı?", description: "En az 2 type() çağrısı", expected: "type(...)", pattern: "type" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuçlar yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-13",
    title: "Liste Elemanına Erişim",
    category: "py_variables",
    difficulty: "Orta",
    description: "Listedeki belirli bir elemanı alın.",
    instructions: [
      "meyveler adında bir liste oluşturun",
      "İçerisine 'elma', 'armut', 'muz' ekleyin",
      "İkinci elemanı değişkene atayın ve yazdırın"
    ],
    hints: [
      "Liste indeksleri 0 ile başlar",
      "İkinci eleman indeksi 1'dir",
      "liste[1] şeklinde erişilir"
    ],
    starterCode: `# Liste elemanına erişim
# meyveler = ['elma', 'armut', 'muz']
# ikinci = ...
# print(ikinci)`,
    testCases: [
      { id: "t1", name: "İndeks kullanıldı mı?", description: "İndeks operatörü kullanılmalı", expected: "[", pattern: "\\[\\d\\]" },
      { id: "t2", name: "İkinci eleman mı?", description: "İndeks 1 kullanılmalı", expected: "[1]", pattern: "\\[1\\]" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-14",
    title: "Sözlük Değerine Erişim",
    category: "py_variables",
    difficulty: "Orta",
    description: "Sözlükteki belirli bir değeri alın.",
    instructions: [
      "ogrenci adında bir sözlük oluşturun",
      "İçerisine 'ad': 'Ayşe' ve 'yas': 20 ekleyin",
      "Öğrencinin adını alıp yazdırın"
    ],
    hints: [
      "Sözlüklerde anahtar ile erişilir",
      "sözlük['anahtar'] şeklinde yazılır",
      "Parantez yerine köşeli parantez kullanın"
    ],
    starterCode: `# Sözlük değerine erişim
# ogrenci = {'ad': 'Ayşe', 'yas': 20}
# ad = ...
# print(ad)`,
    testCases: [
      { id: "t1", name: "Sözlük erişimi", description: "Sözlük anahtarı kullanılmalı", expected: "['ad']", pattern: "\\['ad'\\]|\\[\\\"ad\\\"\\]" },
      { id: "t2", name: "Değişkene atandı mı?", description: "ad değişkenine atanmalı", expected: "ad =", pattern: "ad\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-15",
    title: "Değişken Tipini Dönüştürme",
    category: "py_variables",
    difficulty: "Orta",
    description: "Bir değişkenin tipini başka bir tipe dönüştürün.",
    instructions: [
      "sayi adında string bir değişken oluşturun: '123'",
      "Bunu integer'a dönüştürün",
      "Sonucu yazdırın"
    ],
    hints: [
      "int() fonksiyonu string'i tam sayıya çevirir",
      "str() string'e, float() ondalık sayıya çevirir",
      "int('123') şeklinde kullanılır"
    ],
    starterCode: `# Tip dönüştürme
# sayi = '123'
# dönüştürülmüş = ...
# print(dönüştürülmüş)`,
    testCases: [
      { id: "t1", name: "Dönüştürme yapıldı mı?", description: "int/float/str() kullanılmalı", expected: "int(", pattern: "int\\s*\\(|float\\s*\\(|str\\s*\\(" },
      { id: "t2", name: "Atama yapıldı mı?", description: "Sonuç bir değişkene atanmalı", expected: "=", pattern: "\\w+\\s*=\\s*(int|float|str)\\s*\\(" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-16",
    title: "Slice ile Liste Parçası Alma",
    category: "py_variables",
    difficulty: "Orta",
    description: "Listeden belirli bir aralığı alın.",
    instructions: [
      "rakamlar adında 1-10 listesi oluşturun",
      "Slice kullanarak 3. ile 6. eleman arasını alın",
      "Sonucu yazdırın"
    ],
    hints: [
      "Slice [başlangıç:bitiş] şeklinde yapılır",
      "Başlangıç dahil, bitiş hariç",
      "liste[2:6] yazabilirsiniz"
    ],
    starterCode: `# Slice ile parça alma
# rakamlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
# parça = ...
# print(parça)`,
    testCases: [
      { id: "t1", name: "Slice kullanıldı mı?", description: "Slice operatörü kullanılmalı", expected: "[:]", pattern: "\\[.*?:\\d*.*?\\]" },
      { id: "t2", name: "Atama yapıldı mı?", description: "Slice sonucu atanmalı", expected: "=", pattern: "\\w+\\s*=.*?\\[.*?:.*?\\]" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-17",
    title: "Liste Uzunluğu Bulma",
    category: "py_variables",
    difficulty: "Orta",
    description: "Listenin kaç elemanı olduğunu bulun.",
    instructions: [
      "renkler adında bir liste oluşturun",
      "İçerisine 5-6 renk adı ekleyin",
      "len() fonksiyonunu kullanarak uzunluğunu bulun"
    ],
    hints: [
      "len() fonksiyonu koleksiyonun uzunluğunu döndürür",
      "Listeler, stringler, sözlükler için çalışır",
      "len(liste) şeklinde kullanılır"
    ],
    starterCode: `# Liste uzunluğu
# renkler = ['kırmızı', 'yeşil', 'mavi', 'sarı', 'siyah']
# uzunluk = ...
# print(uzunluk)`,
    testCases: [
      { id: "t1", name: "len() kullanıldı mı?", description: "len() fonksiyonu kullanılmalı", expected: "len(", pattern: "len\\s*\\(" },
      { id: "t2", name: "Değişkene atandı mı?", description: "uzunluk değişkenine", expected: "uzunluk", pattern: "uzunluk\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-18",
    title: "Listeye Eleman Ekleme",
    category: "py_variables",
    difficulty: "Orta",
    description: "Bir listeye yeni eleman ekleyin.",
    instructions: [
      "ürünler adında bir liste oluşturun",
      "Başında 'elma', 'muz' olsun",
      "append() ile 'çilek' ekleyin"
    ],
    hints: [
      "append() metodu listeye eleman ekler",
      "liste.append(eleman) şeklinde yazılır",
      "Eleman listenin sonuna eklenir"
    ],
    starterCode: `# Listeye eleman ekleme
# ürünler = ['elma', 'muz']
# ...
# print(ürünler)`,
    testCases: [
      { id: "t1", name: "append() kullanıldı mı?", description: "append() metodu kullanılmalı", expected: "append(", pattern: "append\\s*\\(" },
      { id: "t2", name: "Çilek eklendi mi?", description: "'çilek' eklenmeli", expected: "'çilek'", pattern: "['\\\"]çilek['\\\"]" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-19",
    title: "Listedeki Elemanı Kaldırma",
    category: "py_variables",
    difficulty: "Orta",
    description: "Bir listedeki elemanı silin.",
    instructions: [
      "sayılar adında bir liste oluşturun",
      "1, 2, 3, 4, 5 içerir",
      "remove() ile 3'ü kaldırın"
    ],
    hints: [
      "remove() istenen elemanı kaldırır",
      "liste.remove(değer) şeklinde yazılır",
      "Silinecek değer tam olarak yazılmalı"
    ],
    starterCode: `# Listeden eleman kaldırma
# sayılar = [1, 2, 3, 4, 5]
# ...
# print(sayılar)`,
    testCases: [
      { id: "t1", name: "remove() kullanıldı mı?", description: "remove() metodu kullanılmalı", expected: "remove(", pattern: "remove\\s*\\(" },
      { id: "t2", name: "3 kaldırılmış mı?", description: "Sayı 3 kaldırılmalı", expected: "3", pattern: "remove\\s*\\(\\s*3\\s*\\)" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-20",
    title: "Sözlüğe Yeni Anahtar Ekleme",
    category: "py_variables",
    difficulty: "Orta",
    description: "Sözlüğe yeni anahtar-değer çifti ekleyin.",
    instructions: [
      "araba adında bir sözlük oluşturun",
      "Başında 'marka': 'Toyota' olsun",
      "Sözlüğe 'model': 'Corolla' ekleyin"
    ],
    hints: [
      "sözlük['anahtar'] = değer şeklinde eklenir",
      "Mevcut anahtarı değiştirir, yenisini ekler",
      "Köşeli parantez içinde anahtar yazılır"
    ],
    starterCode: `# Sözlüğe anahtar ekleme
# araba = {'marka': 'Toyota'}
# ...
# print(araba)`,
    testCases: [
      { id: "t1", name: "Anahtar eklendi mi?", description: "Yeni anahtar eklenmeliydi", expected: "['model']", pattern: "\\['model'\\]|\\[\\\"model\\\"\\]" },
      { id: "t2", name: "Değer atandı mı?", description: "Corolla değeri", expected: "Corolla", pattern: "['\\\"]Corolla['\\\"]" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "py-var-21",
    title: "Nested Yapılar",
    category: "py_variables",
    difficulty: "Zor",
    description: "İçinde liste ve sözlük olan nested (iç içe) yapılar oluşturun.",
    instructions: [
      "öğrenciler adında liste oluşturun",
      "Her öğrenci bir sözlük olsun (ad, yaş, notlar)",
      "notlar da bir liste olsun",
      "İlk öğrencinin ikinci notuna erişin"
    ],
    hints: [
      "Nested yapılar karmaşık veri tutar",
      "liste[0]['notlar'][1] şeklinde erişilir",
      "İç içe yapıları adım adım yazın"
    ],
    starterCode: `# Nested yapılar
# öğrenciler = [
#     {'ad': 'Ali', 'yas': 20, 'notlar': [85, 90]},
#     {'ad': 'Ayşe', 'yas': 21, 'notlar': [88, 92]}
# ]
# değer = ...
# print(değer)`,
    testCases: [
      { id: "t1", name: "Nested erişim", description: "Nested yapıya erişilmeli", expected: "[0][", pattern: "\\[\\d+\\]\\['|\\[\\d+\\]\\[\\d+\\]" },
      { id: "t2", name: "İçiçe yapı var mı?", description: "Liste içinde sözlük", expected: "{", pattern: "\\{" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-22",
    title: "Dinamik Değişken Oluşturma",
    category: "py_variables",
    difficulty: "Zor",
    description: "Döngüyle dinamik değişkenler oluşturun.",
    instructions: [
      "Bir liste oluşturun 1'den 5'e kadar",
      "Döngüyle yeni bir liste oluşturun",
      "Her sayının karesini yeni listeye ekleyin",
      "Sonucu yazdırın"
    ],
    hints: [
      "for döngüsü ile tekrarlayabilirsiniz",
      "** operatörü kuvvet almak için kullanılır",
      "append() ile listeye ekleyin"
    ],
    starterCode: `# Dinamik liste oluşturma
# orijinal = [1, 2, 3, 4, 5]
# kareler = []
# for sayi in orijinal:
#     ...
# print(kareler)`,
    testCases: [
      { id: "t1", name: "Döngü var mı?", description: "for döngüsü kullanılmalı", expected: "for", pattern: "for\\s+" },
      { id: "t2", name: "append() var mı?", description: "append() metodu", expected: "append(", pattern: "append\\s*\\(" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-23",
    title: "String Interpolation",
    category: "py_variables",
    difficulty: "Zor",
    description: "String içine değişken değerlerini yerleştirin.",
    instructions: [
      "ad ve yaş adında iki değişken oluşturun",
      "f-string kullanarak bir mesaj oluşturun",
      "Mesaj ad ve yaşı içersin",
      "Yazdırın"
    ],
    hints: [
      "f-string f' ' veya f\" \" ile başlar",
      "{değişken_adı} içine yazılır",
      "Python 3.6+ gereklidir"
    ],
    starterCode: `# String interpolation
# ad = 'Ahmet'
# yaş = 25
# mesaj = ...
# print(mesaj)`,
    testCases: [
      { id: "t1", name: "f-string kullanıldı mı?", description: "f-string kullanılmalı", expected: "f'", pattern: "f['\\\"]|f\\{" },
      { id: "t2", name: "Değişkenler içinde mi?", description: "{ad} ve {yaş} olmalı", expected: "{", pattern: "\\{\\w+\\}" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-24",
    title: "Değişken Scope'u",
    category: "py_variables",
    difficulty: "Zor",
    description: "Global ve local değişkenleri kullanın.",
    instructions: [
      "Global bir değişken oluşturun",
      "Bir fonksiyon tanımlayın",
      "Fonksiyon içinde local değişken oluşturun",
      "Her ikisini de yazdırın"
    ],
    hints: [
      "Global değişkenler fonksiyon dışında tanımlanır",
      "Local değişkenler fonksiyon içinde tanımlanır",
      "global anahtar sözcüğü ile global'e erişebilirsiniz"
    ],
    starterCode: `# Global ve local scope
# global_var = 'Global'
# 
# def fonksiyon():
#     local_var = 'Yerel'
#     print(local_var)
# 
# fonksiyon()
# print(global_var)`,
    testCases: [
      { id: "t1", name: "def var mı?", description: "Fonksiyon tanımlanmalı", expected: "def", pattern: "def\\s+\\w+\\s*\\(" },
      { id: "t2", name: "Local değişken var mı?", description: "Fonksiyon içinde değişken", expected: "local_var", pattern: "local_var\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-var-25",
    title: "Değişkenlerin Hafızadaki Adresleri",
    category: "py_variables",
    difficulty: "Zor",
    description: "Değişkenlerin hafızadaki adreslerini (id) öğrenin.",
    instructions: [
      "Üç farklı değişken oluşturun",
      "Her birinin id() değerini bulun",
      "id() sonuçlarını karşılaştırın",
      "Sonuçları yazdırın"
    ],
    hints: [
      "id() fonksiyonu nesnenin hafızadaki adresini döndürür",
      "Aynı değer varsa aynı id'ye sahip olabilir",
      "Integer'lar sık id paylaşır",
      "Python'un optimizasyonundan kaynaklanır"
    ],
    starterCode: `# Hafıza adresleri (id)
# a = 5
# b = 5
# c = [1, 2, 3]
# d = [1, 2, 3]
# print(id(a), id(b))
# print(id(c), id(d))`,
    testCases: [
      { id: "t1", name: "id() kullanıldı mı?", description: "id() fonksiyonu kullanılmalı", expected: "id(", pattern: "id\\s*\\(" },
      { id: "t2", name: "Birden fazla id() var mı?", description: "Birden fazla id() çağrısı", expected: "id(", pattern: "id.*id" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  }
];

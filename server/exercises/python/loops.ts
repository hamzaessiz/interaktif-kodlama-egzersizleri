import type { Exercise } from "@shared/schema";

export const pythonLoopsExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "py-loop-1",
    title: "for Döngüsü - Basit",
    category: "py_loops",
    difficulty: "Kolay",
    description: "for döngüsü kullanarak liste üzerinde döngü yapın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "for döngüsü kullanarak her sayıyı yazdırın"
    ],
    hints: [
      "for eleman in liste:",
      "Kalın (colon) kullanın",
      "İndentation önemli"
    ],
    starterCode: `# for döngüsü
# sayılar = [1, 2, 3, 4, 5]
# for sayi in sayılar:
#     print(sayi)`,
    testCases: [
      { id: "t1", name: "for kullanıldı mı?", description: "for döngüsü kullanılmalı", expected: "for", pattern: "for\\s+" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sayılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-2",
    title: "range() Fonksiyonu",
    category: "py_loops",
    difficulty: "Kolay",
    description: "range() ile sayılar üzerinde döngü yapın.",
    instructions: [
      "range() kullanarak 1-5 arası sayıları yazdırın",
      "for i in range(1, 6): yapısını kullanın"
    ],
    hints: [
      "range(başlangıç, bitiş) - bitiş dahil değil",
      "range(1, 6) 1-5 üretir",
      "range(5) 0-4 üretir"
    ],
    starterCode: `# range() fonksiyonu
# for i in range(1, 6):
#     print(i)`,
    testCases: [
      { id: "t1", name: "range kullanıldı mı?", description: "range() fonksiyonu kullanılmalı", expected: "range(", pattern: "range\\s*\\(" },
      { id: "t2", name: "for var mı?", description: "for döngüsü kullanılmalı", expected: "for", pattern: "for\\s+" },
      { id: "t3", name: "print() var mı?", description: "Sayılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-3",
    title: "while Döngüsü",
    category: "py_loops",
    difficulty: "Kolay",
    description: "while döngüsü kullanarak koşul kontrol edin.",
    instructions: [
      "sayac = 0 değişkenini oluşturun",
      "while sayac < 5: yapısı ile 5 kez döngü yapın",
      "Her turda sayacı 1 artırın"
    ],
    hints: [
      "while koşul: sağlanıdığı müddetçe çalışır",
      "sayac += 1 ile artırın",
      "Sonsuz döngüyü engellemek önemli"
    ],
    starterCode: `# while döngüsü
# sayac = 0
# while sayac < 5:
#     print(sayac)
#     sayac += 1`,
    testCases: [
      { id: "t1", name: "while kullanıldı mı?", description: "while döngüsü kullanılmalı", expected: "while", pattern: "while\\s+" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "sayac değişkeni tanımlanmalı", expected: "sayac = 0", pattern: "sayac\\s*=\\s*0" },
      { id: "t3", name: "print() var mı?", description: "Sayı yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-4",
    title: "enumerate() Fonksiyonu",
    category: "py_loops",
    difficulty: "Kolay",
    description: "enumerate() ile indeks ve değer al.",
    instructions: [
      "meyveler = ['elma', 'muz', 'mango'] listesini oluşturun",
      "enumerate() kullanarak indeks ve değeri yazdırın"
    ],
    hints: [
      "enumerate() indeks ve değer çiftleri döndürür",
      "for i, meyve in enumerate(meyveler):",
      "İndeks 0 ile başlar"
    ],
    starterCode: `# enumerate() fonksiyonu
# meyveler = ['elma', 'muz', 'mango']
# for i, meyve in enumerate(meyveler):
#     print(i, meyve)`,
    testCases: [
      { id: "t1", name: "enumerate kullanıldı mı?", description: "enumerate() kullanılmalı", expected: "enumerate(", pattern: "enumerate\\s*\\(" },
      { id: "t2", name: "Liste tanımlı mı?", description: "meyveler listesi tanımlanmalı", expected: "meyveler", pattern: "meyveler\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Çıktı yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-5",
    title: "Sözlük Üzerinde Döngü",
    category: "py_loops",
    difficulty: "Kolay",
    description: "Sözlüğün anahtarları üzerinde döngü yapın.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'} sözlüğünü oluşturun",
      "for döngüsü kullanarak anahtarları yazdırın"
    ],
    hints: [
      "for anahtar in sözlük:",
      "Sadece anahtarları döndürür",
      ".values() ile değerleri alalabilirsiniz"
    ],
    starterCode: `# Sözlük üzerinde döngü
# kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}
# for anahtar in kişi:
#     print(anahtar)`,
    testCases: [
      { id: "t1", name: "for kullanıldı mı?", description: "for döngüsü kullanılmalı", expected: "for", pattern: "for" },
      { id: "t2", name: "Sözlük tanımlı mı?", description: "kişi sözlüğü tanımlanmalı", expected: "kişi", pattern: "kişi\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Çıktı yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-6",
    title: "Sözlük values ve items",
    category: "py_loops",
    difficulty: "Kolay",
    description: "Sözlüğün değerlerini ve anahtar-değer çiftlerini al.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25} sözlüğünü oluşturun",
      ".items() kullanarak anahtar-değer çiftlerini yazdırın"
    ],
    hints: [
      ".items() anahtar-değer çiftleri döndürür",
      ".values() sadece değerleri döndürür",
      "for anahtar, değer in sözlük.items():"
    ],
    starterCode: `# Sözlük .items()
# kişi = {'ad': 'Ali', 'yaş': 25}
# for anahtar, değer in kişi.items():
#     print(anahtar, değer)`,
    testCases: [
      { id: "t1", name: "items() kullanıldı mı?", description: "items() metodu kullanılmalı", expected: "items(", pattern: "items\\s*\\(" },
      { id: "t2", name: "Sözlük tanımlı mı?", description: "kişi sözlüğü tanımlanmalı", expected: "kişi", pattern: "kişi\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Çıktı yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-7",
    title: "String Üzerinde Döngü",
    category: "py_loops",
    difficulty: "Kolay",
    description: "String karakterleri üzerinde döngü yapın.",
    instructions: [
      "metin = 'Python' değişkenini oluşturun",
      "for döngüsü kullanarak her karakteri yazdırın"
    ],
    hints: [
      "String'ler karakterleri döngü yapılabilir",
      "for karakter in metin:",
      "Boşluk dahil her karakter döngü yapılır"
    ],
    starterCode: `# String üzerinde döngü
# metin = 'Python'
# for karakter in metin:
#     print(karakter)`,
    testCases: [
      { id: "t1", name: "for kullanıldı mı?", description: "for döngüsü kullanılmalı", expected: "for", pattern: "for" },
      { id: "t2", name: "String tanımlı mı?", description: "metin değişkeni tanımlanmalı", expected: "metin", pattern: "metin\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Karakterler yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-8",
    title: "break İfadesi",
    category: "py_loops",
    difficulty: "Kolay",
    description: "break kullanarak döngüyü kırın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "3'e ulaşınca break ile döngüyü çıkın"
    ],
    hints: [
      "break döngüyü anında durduruyor",
      "if koşul: break",
      "İç döngüyü kırır"
    ],
    starterCode: `# break ifadesi
# sayılar = [1, 2, 3, 4, 5]
# for sayi in sayılar:
#     if sayi == 3:
#         break
#     print(sayi)`,
    testCases: [
      { id: "t1", name: "break kullanıldı mı?", description: "break ifadesi kullanılmalı", expected: "break", pattern: "break" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sayılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-9",
    title: "continue İfadesi",
    category: "py_loops",
    difficulty: "Kolay",
    description: "continue kullanarak döngüyü atla.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "Eğer sayı 2 ise continue ile atla, else yazdır"
    ],
    hints: [
      "continue güncel iterasyonu atlar",
      "if koşul: continue",
      "Döngü devam eder"
    ],
    starterCode: `# continue ifadesi
# sayılar = [1, 2, 3, 4, 5]
# for sayi in sayılar:
#     if sayi == 2:
#         continue
#     print(sayi)`,
    testCases: [
      { id: "t1", name: "continue kullanıldı mı?", description: "continue ifadesi kullanılmalı", expected: "continue", pattern: "continue" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sayılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-10",
    title: "else ile Döngü",
    category: "py_loops",
    difficulty: "Kolay",
    description: "for-else yapısı kullanın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "Döngü bitirse else bloğu çalışır"
    ],
    hints: [
      "else döngü normal olarak biterse çalışır",
      "break ile çıkılırsa else çalışmaz",
      "for...else Python özelliği"
    ],
    starterCode: `# for-else
# sayılar = [1, 2, 3, 4, 5]
# for sayi in sayılar:
#     print(sayi)
# else:
#     print('Döngü bitti')`,
    testCases: [
      { id: "t1", name: "else kullanıldı mı?", description: "else ifadesi kullanılmalı", expected: "else:", pattern: "else:" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "py-loop-11",
    title: "İçiçe Döngüler",
    category: "py_loops",
    difficulty: "Orta",
    description: "İçiçe for döngüleri kullanın.",
    instructions: [
      "Dış döngü 1-3, iç döngü 1-3 arasında döngü yapın",
      "İçiçe döngüler kullanarak tüm kombinasyonları yazdırın"
    ],
    hints: [
      "for i in range(1, 4): for j in range(1, 4):",
      "İndentation iki seviye olur",
      "Dış döngü tamamlanmadan iç döngü bitir"
    ],
    starterCode: `# İçiçe döngüler
# for i in range(1, 4):
#     for j in range(1, 4):
#         print(f'{i}-{j}')`,
    testCases: [
      { id: "t1", name: "İçiçe for var mı?", description: "İçiçe döngü olmalı", expected: "for", pattern: "for.*for" },
      { id: "t2", name: "range kullanıldı mı?", description: "range() fonksiyonu olmalı", expected: "range", pattern: "range\\s*\\(" },
      { id: "t3", name: "print() var mı?", description: "Çıktı yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-12",
    title: "zip() Fonksiyonu",
    category: "py_loops",
    difficulty: "Orta",
    description: "zip() kullanarak iki listeyi birleştirin.",
    instructions: [
      "adlar = ['Ali', 'Ayşe', 'Can'] ve yaşlar = [25, 23, 26] listelerini oluşturun",
      "zip() kullanarak eş zamanl döngü yapın"
    ],
    hints: [
      "zip() iki listeyi birleştirir",
      "for ad, yaş in zip(adlar, yaşlar):",
      "Eşit uzunlukta değilse daha kısasının sonunda durur"
    ],
    starterCode: `# zip() fonksiyonu
# adlar = ['Ali', 'Ayşe', 'Can']
# yaşlar = [25, 23, 26]
# for ad, yaş in zip(adlar, yaşlar):
#     print(ad, yaş)`,
    testCases: [
      { id: "t1", name: "zip kullanıldı mı?", description: "zip() fonksiyonu kullanılmalı", expected: "zip(", pattern: "zip\\s*\\(" },
      { id: "t2", name: "Listeler tanımlı mı?", description: "adlar ve yaşlar tanımlanmalı", expected: "adlar", pattern: "adlar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Çıktı yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-13",
    title: "List Comprehension - Basit",
    category: "py_loops",
    difficulty: "Orta",
    description: "List comprehension kullanarak yeni liste oluşturun.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "List comprehension kullanarak kareleri yeni listeye ekleyin"
    ],
    hints: [
      "[eleman**2 for eleman in liste]",
      "Döngüyü bir satırda yazılı",
      "Daha Pythonic"
    ],
    starterCode: `# List comprehension
# sayılar = [1, 2, 3, 4, 5]
# kareler = [x**2 for x in sayılar]
# print(kareler)`,
    testCases: [
      { id: "t1", name: "List comprehension var mı?", description: "List comprehension kullanılmalı", expected: "[", pattern: "\\[.*for.*\\]" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-14",
    title: "List Comprehension - Koşul",
    category: "py_loops",
    difficulty: "Orta",
    description: "Koşul ile list comprehension yazın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5, 6, 7, 8] listesini oluşturun",
      "Çift sayıları filtreleyin"
    ],
    hints: [
      "[x for x in liste if x % 2 == 0]",
      "Şart list comprehension'a eklenir",
      "Orijinal listeyi değiştirmez"
    ],
    starterCode: `# List comprehension - koşul
# sayılar = [1, 2, 3, 4, 5, 6, 7, 8]
# çiftler = [x for x in sayılar if x % 2 == 0]
# print(çiftler)`,
    testCases: [
      { id: "t1", name: "if var mı?", description: "Koşul içermelidir", expected: "if", pattern: "\\[.*if.*\\]" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-15",
    title: "while-else",
    category: "py_loops",
    difficulty: "Orta",
    description: "while döngüsü ile else kullanın.",
    instructions: [
      "sayac = 0 değişkenini oluşturun",
      "while sayac < 5: ile döngü yapın",
      "Döngü biterse 'Tamamlandı' yazdırın"
    ],
    hints: [
      "while koşul: ... else: yapısı",
      "else döngü normal biterse çalışır",
      "break ile çıkılırsa çalışmaz"
    ],
    starterCode: `# while-else
# sayac = 0
# while sayac < 5:
#     print(sayac)
#     sayac += 1
# else:
#     print('Tamamlandı')`,
    testCases: [
      { id: "t1", name: "else var mı?", description: "else yapısı kullanılmalı", expected: "else:", pattern: "else:" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "sayac değişkeni tanımlanmalı", expected: "sayac = 0", pattern: "sayac\\s*=\\s*0" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-16",
    title: "Dictionary Comprehension",
    category: "py_loops",
    difficulty: "Orta",
    description: "Dict comprehension kullanarak sözlük oluşturun.",
    instructions: [
      "sayılar = [1, 2, 3, 4] listesini oluşturun",
      "Dict comprehension kullanarak {sayı: sayı**2} yapısı oluşturun"
    ],
    hints: [
      "{anahtar: değer for eleman in liste}",
      "{x: x**2 for x in sayılar}",
      "List'e benzer ama kapaklı parantez"
    ],
    starterCode: `# Dictionary comprehension
# sayılar = [1, 2, 3, 4]
# kareler_dict = {x: x**2 for x in sayılar}
# print(kareler_dict)`,
    testCases: [
      { id: "t1", name: "Dict comprehension var mı?", description: "Dict comprehension olmalı", expected: "{", pattern: "\\{.*:.*for" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-17",
    title: "sorted() Döngü",
    category: "py_loops",
    difficulty: "Orta",
    description: "sorted() ile listeyi sıralayarak döngü yapın.",
    instructions: [
      "sayılar = [3, 1, 4, 1, 5, 9, 2] listesini oluşturun",
      "sorted() kullanarak sıralı döngü yapın"
    ],
    hints: [
      "sorted(liste) sıralanmış listeyi döndürür",
      "for sayi in sorted(sayılar):",
      "Orijinal liste değişmez"
    ],
    starterCode: `# sorted() döngü
# sayılar = [3, 1, 4, 1, 5, 9, 2]
# for sayi in sorted(sayılar):
#     print(sayi)`,
    testCases: [
      { id: "t1", name: "sorted kullanıldı mı?", description: "sorted() fonksiyonu kullanılmalı", expected: "sorted(", pattern: "sorted\\s*\\(" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sayılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-18",
    title: "reversed() Döngü",
    category: "py_loops",
    difficulty: "Orta",
    description: "reversed() ile listeyi tersine çevirip döngü yapın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "reversed() kullanarak tersine döngü yapın"
    ],
    hints: [
      "reversed(liste) tersine sıralı döngü sağlar",
      "for sayi in reversed(sayılar):",
      "Orijinal liste değişmez"
    ],
    starterCode: `# reversed() döngü
# sayılar = [1, 2, 3, 4, 5]
# for sayi in reversed(sayılar):
#     print(sayi)`,
    testCases: [
      { id: "t1", name: "reversed kullanıldı mı?", description: "reversed() fonksiyonu kullanılmalı", expected: "reversed(", pattern: "reversed\\s*\\(" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sayılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-19",
    title: "filter() Fonksiyonu",
    category: "py_loops",
    difficulty: "Orta",
    description: "filter() kullanarak döngü yapın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5, 6] listesini oluşturun",
      "filter() ile çift sayıları seçin"
    ],
    hints: [
      "filter(koşul, liste)",
      "lambda kullanabilirsiniz",
      "Orijinal liste değişmez"
    ],
    starterCode: `# filter() fonksiyonu
# sayılar = [1, 2, 3, 4, 5, 6]
# çiftler = filter(lambda x: x % 2 == 0, sayılar)
# for sayi in çiftler:
#     print(sayi)`,
    testCases: [
      { id: "t1", name: "filter kullanıldı mı?", description: "filter() fonksiyonu kullanılmalı", expected: "filter(", pattern: "filter\\s*\\(" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sayılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-20",
    title: "map() Fonksiyonu",
    category: "py_loops",
    difficulty: "Orta",
    description: "map() kullanarak her elemana işlem yapın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "map() ile her sayıyı 2 ile çarpın"
    ],
    hints: [
      "map(fonksiyon, liste)",
      "lambda kullanabilirsiniz",
      "Orijinal liste değişmez"
    ],
    starterCode: `# map() fonksiyonu
# sayılar = [1, 2, 3, 4, 5]
# iki_katlar = map(lambda x: x * 2, sayılar)
# for sayi in iki_katlar:
#     print(sayi)`,
    testCases: [
      { id: "t1", name: "map kullanıldı mı?", description: "map() fonksiyonu kullanılmalı", expected: "map(", pattern: "map\\s*\\(" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sayılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "py-loop-21",
    title: "Generator Fonksiyon",
    category: "py_loops",
    difficulty: "Zor",
    description: "yield kullanarak generator yazın.",
    instructions: [
      "def sayılar_oluştur(n): fonksiyonunu yazın",
      "for i in range(n): döngüsü içinde yield i yapın"
    ],
    hints: [
      "yield sonuç döndürür ama fonksiyon durur",
      "Bellek verimli",
      "Generator objesi döner"
    ],
    starterCode: `# Generator fonksiyon
# def sayılar_oluştur(n):
#     for i in range(n):
#         yield i
#
# for sayi in sayılar_oluştur(5):
#     print(sayi)`,
    testCases: [
      { id: "t1", name: "yield kullanıldı mı?", description: "yield ifadesi kullanılmalı", expected: "yield", pattern: "yield" },
      { id: "t2", name: "def var mı?", description: "Fonksiyon tanımlanmalı", expected: "def", pattern: "def\\s+" },
      { id: "t3", name: "print() var mı?", description: "Çıktı yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-22",
    title: "Lambda ile Döngü",
    category: "py_loops",
    difficulty: "Zor",
    description: "Lambda fonksiyon kullanarak döngü yapın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "Lambda ile 2 ile çarpıp map() ile döngü yapın"
    ],
    hints: [
      "lambda x: x * 2 anonimleşme",
      "İfade döndürür",
      "Bir satırlık fonksiyon"
    ],
    starterCode: `# Lambda ile döngü
# sayılar = [1, 2, 3, 4, 5]
# sonuclar = list(map(lambda x: x * 2, sayılar))
# for sonuc in sonuclar:
#     print(sonuc)`,
    testCases: [
      { id: "t1", name: "lambda kullanıldı mı?", description: "lambda fonksiyonu kullanılmalı", expected: "lambda", pattern: "lambda" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sonuçlar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-23",
    title: "all() ve any()",
    category: "py_loops",
    difficulty: "Zor",
    description: "all() ve any() fonksiyonlarını kullanın.",
    instructions: [
      "sayılar = [2, 4, 6, 8] listesini oluşturun",
      "all() ile tüm sayıları 2 ile bölünüyor mu kontrol edin"
    ],
    hints: [
      "all() tüm elemanlarda koşul doğruysa true",
      "any() en az bir elemanda doğruysa true",
      "all(x % 2 == 0 for x in sayılar)"
    ],
    starterCode: `# all() ve any()
# sayılar = [2, 4, 6, 8]
# if all(x % 2 == 0 for x in sayılar):
#     print('Tümü çift')
# if any(x % 2 == 0 for x in sayılar):
#     print('En az biri çift')`,
    testCases: [
      { id: "t1", name: "all/any kullanıldı mı?", description: "all() veya any() kullanılmalı", expected: "all", pattern: "all\\s*\\(|any\\s*\\(" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-24",
    title: "Döngü ile Kümülatif Topla",
    category: "py_loops",
    difficulty: "Zor",
    description: "Döngü kullanarak kümülatif toplam hesaplayın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "Döngü ile kümülatif toplamı hesaplayıp yazdırın"
    ],
    hints: [
      "toplam = 0 ile başlayın",
      "for sayı in sayılar: toplam += sayı",
      "Her adımda yazdırabilirsiniz"
    ],
    starterCode: `# Kümülatif toplam
# sayılar = [1, 2, 3, 4, 5]
# toplam = 0
# for sayı in sayılar:
#     toplam += sayı
#     print(toplam)`,
    testCases: [
      { id: "t1", name: "for var mı?", description: "for döngüsü kullanılmalı", expected: "for", pattern: "for" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi tanımlanmalı", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Toplam yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-loop-25",
    title: "Tablo Yazdırma",
    category: "py_loops",
    difficulty: "Zor",
    description: "İçiçe döngü ile tablo yazdırın.",
    instructions: [
      "İçiçe döngü kullanarak 5x5 çarpım tablosu yazdırın",
      "Biçimlendirme yaparak düzgün bir tablo oluşturun"
    ],
    hints: [
      "Dış döngü satırlar için",
      "İç döngü sütunlar için",
      "f-string ile biçimlendirin"
    ],
    starterCode: `# Tablo yazdırma
# for i in range(1, 6):
#     for j in range(1, 6):
#         print(f'{i*j:3}', end=' ')
#     print()`,
    testCases: [
      { id: "t1", name: "İçiçe for var mı?", description: "İçiçe döngü olmalı", expected: "for", pattern: "for.*for" },
      { id: "t2", name: "range var mı?", description: "range() fonksiyonu olmalı", expected: "range", pattern: "range\\s*\\(" },
      { id: "t3", name: "print() var mı?", description: "Çıktı yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  }
];

import type { Exercise } from "@shared/schema";

export const pythonDictionariesExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "py-dict-1",
    title: "Sözlük Oluşturma",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "Basit bir sözlük oluşturun.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}",
      "Sözlüğü yazdırın"
    ],
    hints: [
      "Kaş parantez kullanın",
      "Anahtar: değer şeklinde",
      "Anahtar genelde string"
    ],
    starterCode: `# Sözlük oluşturma
# kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}
# print(kişi)`,
    testCases: [
      { id: "t1", name: "Sözlük oluşturuldu mu?", description: "Anahtar-değer çiftleri olmalı", expected: "{", pattern: "\\{\\s*['\\\"]ad['\\\"]\\s*:\\s*['\\\"]Ali['\\\"]" },
      { id: "t2", name: "Değişkene atandı mı?", description: "kişi değişkenine atanmalı", expected: "kişi =", pattern: "kişi\\s*=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(kişi)", pattern: "print\\s*\\(\\s*kişi\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-2",
    title: "Sözlüğe Erişme",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "Sözlük anahtarına erişin.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25}",
      "kişi['ad'] ile 'Ali'ye erişin",
      "Değeri yazdırın"
    ],
    hints: [
      "sözlük['anahtar']",
      "Köşeli parantez kullanın",
      "Anahtar yoksa hata verir"
    ],
    starterCode: `# Sözlüğe erişme
# kişi = {'ad': 'Ali', 'yaş': 25}
# print(kişi['ad'])`,
    testCases: [
      { id: "t1", name: "Anahtara erişim var mı?", description: "['ad'] ile erişim", expected: "['ad']", pattern: "kişi\\s*\\[\\s*['\\\"]ad['\\\"]\\s*\\]" },
      { id: "t2", name: "Sözlük tanımlı mı?", description: "kişi sözlüğü olmalı", expected: "kişi =", pattern: "kişi\\s*=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-3",
    title: "get() - Güvenli Erişme",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "get() ile güvenli erişim sağlayın.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25}",
      "get('telefon', 'Bilinmiyor') ile telefon alın",
      "Varsayılan değer dönderilsin"
    ],
    hints: [
      "sözlük.get(anahtar, varsayılan)",
      "Anahtar yoksa varsayılan döndürür",
      "Hata vermez"
    ],
    starterCode: `# get()
# kişi = {'ad': 'Ali', 'yaş': 25}
# telefon = kişi.get('telefon', 'Bilinmiyor')
# print(telefon)`,
    testCases: [
      { id: "t1", name: "get() metodu var mı?", description: "get() ile güvenli erişim", expected: "get('telefon', 'Bilinmiyor')", pattern: "get\\s*\\(\\s*['\\\"]telefon['\\\"]\\s*,\\s*['\\\"]Bilinmiyor['\\\"]\\s*\\)" },
      { id: "t2", name: "Değişken atandı mı?", description: "telefon değişkenine atanmalı", expected: "telefon =", pattern: "telefon\\s*=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(telefon)", pattern: "print\\s*\\(\\s*telefon\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-4",
    title: "Sözlüğe Eleman Ekleme",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "Sözlüğe yeni anahtar-değer çifti ekleyin.",
    instructions: [
      "kişi = {'ad': 'Ali'}",
      "kişi['yaş'] = 25 ile yaş ekleyin",
      "Sözlüğü yazdırın"
    ],
    hints: [
      "sözlük['yeni_anahtar'] = değer",
      "Yoksa ekler, varsa değiştirir",
      "Yüzeysel atama"
    ],
    starterCode: `# Sözlüğe eleman ekleme
# kişi = {'ad': 'Ali'}
# kişi['yaş'] = 25
# print(kişi)`,
    testCases: [
      { id: "t1", name: "Eleman eklendi mi?", description: "kişi['yaş'] = 25 atanmalı", expected: "kişi['yaş'] = 25", pattern: "kişi\\s*\\[\\s*['\\\"]yaş['\\\"]\\s*\\]\\s*=\\s*25" },
      { id: "t2", name: "Sözlük tanımlı mı?", description: "kişi sözlüğü olmalı", expected: "kişi =", pattern: "kişi\\s*=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(kişi)", pattern: "print\\s*\\(\\s*kişi\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-5",
    title: "Sözlükten Eleman Silme",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "del ile sözlükten eleman silin.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}",
      "del kişi['yaş'] ile yaş silin"
    ],
    hints: [
      "del sözlük['anahtar']",
      "Anahtar yoksa hata",
      "pop() de kullanılabilir"
    ],
    starterCode: `# del - silme
# kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}
# del kişi['yaş']
# print(kişi)`,
    testCases: [
      { id: "t1", name: "del kullanıldı mı?", description: "del ifadesi", expected: "del", pattern: "del\\s+" },
      { id: "t2", name: "Silinecek anahtar var mı?", description: "Silinecek anahtar", expected: "yaş", pattern: "['\\\"]yaş['\\\"]" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-6",
    title: "pop() - Silip Döndürme",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "pop() ile eleman silin ve döndürün.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25}",
      "yaş = kişi.pop('yaş') ile yaş silin ve al"
    ],
    hints: [
      "sözlük.pop(anahtar, varsayılan)",
      "Silinen değeri döndürür",
      "Anahtar yoksa varsayılan döndürür"
    ],
    starterCode: `# pop()
# kişi = {'ad': 'Ali', 'yaş': 25}
# yaş = kişi.pop('yaş')
# print(yaş, kişi)`,
    testCases: [
      { id: "t1", name: "pop kullanıldı mı?", description: "pop() metodu", expected: "pop(", pattern: "pop\\s*\\(" },
      { id: "t2", name: "Silinecek anahtar var mı?", description: "Silinecek anahtar", expected: "yaş", pattern: "['\\\"]yaş['\\\"]" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-7",
    title: "keys() - Tüm Anahtarlar",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "keys() ile tüm anahtarları alın.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}",
      "keys() ile anahtarları alıp döngü yapın"
    ],
    hints: [
      "sözlük.keys()",
      "Tüm anahtarları döndürür",
      "for döngüsü ile kullanılabilir"
    ],
    starterCode: `# keys()
# kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}
# for anahtar in kişi.keys():
#     print(anahtar)`,
    testCases: [
      { id: "t1", name: "keys() kullanıldı mı?", description: "keys() metodu", expected: "keys(", pattern: "keys\\s*\\(" },
      { id: "t2", name: "for döngüsü var mı?", description: "Anahtarları döngü", expected: "for", pattern: "for\\s+" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-8",
    title: "values() - Tüm Değerler",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "values() ile tüm değerleri alın.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}",
      "values() ile değerleri alıp döngü yapın"
    ],
    hints: [
      "sözlük.values()",
      "Tüm değerleri döndürür",
      "Anahtarlar yoktur"
    ],
    starterCode: `# values()
# kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}
# for değer in kişi.values():
#     print(değer)`,
    testCases: [
      { id: "t1", name: "values() kullanıldı mı?", description: "values() metodu", expected: "values(", pattern: "values\\s*\\(" },
      { id: "t2", name: "for döngüsü var mı?", description: "Değerleri döngü", expected: "for", pattern: "for\\s+" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-9",
    title: "items() - Anahtar-Değer Çiftleri",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "items() ile anahtar-değer çiftleri alın.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25}",
      "items() ile çiftleri alıp döngü yapın"
    ],
    hints: [
      "sözlük.items()",
      "for k, v in sözlük.items():",
      "Çiftler tuple şeklinde"
    ],
    starterCode: `# items()
# kişi = {'ad': 'Ali', 'yaş': 25}
# for anahtar, değer in kişi.items():
#     print(f'{anahtar}: {değer}')`,
    testCases: [
      { id: "t1", name: "items() kullanıldı mı?", description: "items() metodu", expected: "items(", pattern: "items\\s*\\(" },
      { id: "t2", name: "for döngüsü var mı?", description: "Çiftleri döngü (k, v)", expected: "for", pattern: "for\\s+.*,\\s*" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-10",
    title: "update() - Sözlüğü Güncelleme",
    category: "py_dictionaries",
    difficulty: "Kolay",
    description: "update() ile başka sözlüğü birleştirin.",
    instructions: [
      "d1 = {'a': 1, 'b': 2}",
      "d2 = {'c': 3, 'd': 4}",
      "update() ile d2'yi d1'e ekleyin"
    ],
    hints: [
      "sözlük1.update(sözlük2)",
      "sözlük1 değişir",
      "Çakışan anahtarı üzerine yazar"
    ],
    starterCode: `# update()
# d1 = {'a': 1, 'b': 2}
# d2 = {'c': 3, 'd': 4}
# d1.update(d2)
# print(d1)`,
    testCases: [
      { id: "t1", name: "update() kullanıldı mı?", description: "update() metodu", expected: "update(", pattern: "update\\s*\\(" },
      { id: "t2", name: "İki sözlük var mı?", description: "d1 ve d2", expected: "d2", pattern: "d2\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "py-dict-11",
    title: "setdefault() - Varsayılan Değer",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "setdefault() ile varsayılan değer ayarlayın.",
    instructions: [
      "kişi = {'ad': 'Ali'}",
      "setdefault('yaş', 25) ile yaş 25 varsa ekle"
    ],
    hints: [
      "sözlük.setdefault(anahtar, varsayılan)",
      "Yoksa ekler ve döndürür",
      "Varsa değeri döndürür"
    ],
    starterCode: `# setdefault()
# kişi = {'ad': 'Ali'}
# yaş = kişi.setdefault('yaş', 25)
# print(yaş, kişi)`,
    testCases: [
      { id: "t1", name: "setdefault() kullanıldı mı?", description: "setdefault() metodu", expected: "setdefault(", pattern: "setdefault\\s*\\(" },
      { id: "t2", name: "Varsayılan değer var mı?", description: "Varsayılan değer", expected: "25", pattern: "25" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-12",
    title: "in Operatörü - Anahtar Kontrolü",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "in ile anahtar kontrolü yapın.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25}",
      "if 'ad' in kişi: ile 'ad' var mı kontrol edin"
    ],
    hints: [
      "if anahtar in sözlük:",
      "Değerler için in 'values()'e gerekli",
      "Boolean döndürür"
    ],
    starterCode: `# in operatörü
# kişi = {'ad': 'Ali', 'yaş': 25}
# if 'ad' in kişi:
#     print('ad anahtarı var')
# if 'Ali' in kişi.values():
#     print('Ali değeri var')`,
    testCases: [
      { id: "t1", name: "in kullanıldı mı?", description: "in operatörü", expected: "in", pattern: "in\\s+" },
      { id: "t2", name: "if koşulu var mı?", description: "Koşulu kontrol", expected: "if", pattern: "if\\s+" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-13",
    title: "clear() - Sözlüğü Temizleme",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "clear() ile sözlüğü tamamen boşaltın.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25}",
      "clear() ile tüm elemanları silin"
    ],
    hints: [
      "sözlük.clear()",
      "Tüm anahtar-değer çiftleri silinir",
      "Boş sözlük kalır"
    ],
    starterCode: `# clear()
# kişi = {'ad': 'Ali', 'yaş': 25}
# kişi.clear()
# print(kişi)`,
    testCases: [
      { id: "t1", name: "clear() kullanıldı mı?", description: "clear() metodu", expected: "clear(", pattern: "clear\\s*\\(" },
      { id: "t2", name: "Sözlük tanımlı mı?", description: "kişi sözlüğü", expected: "kişi", pattern: "kişi\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-14",
    title: "copy() - Sözlüğü Kopyalama",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "copy() ile sözlüğü kopyalayın.",
    instructions: [
      "d1 = {'a': 1, 'b': 2}",
      "d2 = d1.copy() ile kopyalayın",
      "Bağımsız kopy oluşturun"
    ],
    hints: [
      "sözlük.copy()",
      "Yüzeysel kopyalama",
      "= referans oluşturur"
    ],
    starterCode: `# copy()
# d1 = {'a': 1, 'b': 2}
# d2 = d1.copy()
# d2['c'] = 3
# print(d1, d2)`,
    testCases: [
      { id: "t1", name: "copy() kullanıldı mı?", description: "copy() metodu", expected: "copy(", pattern: "copy\\s*\\(" },
      { id: "t2", name: "İki sözlük var mı?", description: "d1 ve d2", expected: "d2", pattern: "d2\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-15",
    title: "Dict Comprehension - Oluşturma",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "Dict comprehension ile sözlük oluşturun.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5]",
      "{x: x**2 for x in sayılar}",
      "Kareleri sözlüğe alın"
    ],
    hints: [
      "{anahtar: değer for ... in ...}",
      "Listeye benzer ama kaş parantez",
      "Koşul da eklenebilir"
    ],
    starterCode: `# Dict comprehension
# sayılar = [1, 2, 3, 4, 5]
# kareleri = {x: x**2 for x in sayılar}
# print(kareleri)`,
    testCases: [
      { id: "t1", name: "Dict comprehension var mı?", description: "Dict comprehension", expected: "{", pattern: "\\{.*:.*for" },
      { id: "t2", name: "Dönüştürme var mı?", description: "Kareleme işlemi", expected: "**2", pattern: "\\*\\*2" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-16",
    title: "Dict Comprehension - Koşulu ile",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "Koşulu ile dict comprehension yazın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5, 6]",
      "Sadece çift sayıların kareleri",
      "{x: x**2 for x in sayılar if x % 2 == 0}"
    ],
    hints: [
      "{k: v for ... if koşul}",
      "Koşul sonunda",
      "Filtre işlevi görür"
    ],
    starterCode: `# Dict comprehension - koşul
# sayılar = [1, 2, 3, 4, 5, 6]
# çift_kareler = {x: x**2 for x in sayılar if x % 2 == 0}
# print(çift_kareler)`,
    testCases: [
      { id: "t1", name: "if var mı?", description: "Koşul olmalı", expected: "if", pattern: "\\{.*if.*\\}" },
      { id: "t2", name: "Koşul doğru mu?", description: "% 2 == 0 çift sayısı", expected: "%", pattern: "%\\s*2\\s*==\\s*0" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-17",
    title: "Nested Dictionary - İçiçe Sözlük",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "İçiçe sözlükleri oluşturun ve kullanın.",
    instructions: [
      "Öğrenciler sözlüğü oluşturun",
      "Her öğrenci kendi sözlüğü olsun (ad, yaş, not)",
      "Belirli öğrenciye erişin"
    ],
    hints: [
      "sözlük['anahtar']['iç_anahtar']",
      "İçiçe yapılar güçlüdür",
      "JSON benzeri"
    ],
    starterCode: `# Nested dictionary
# öğrenciler = {
#     'ali': {'yaş': 20, 'not': 85},
#     'ayşe': {'yaş': 21, 'not': 92}
# }
# print(öğrenciler['ali']['not'])`,
    testCases: [
      { id: "t1", name: "İçiçe erişim var mı?", description: "Nested dict", expected: "['ali']['not']", pattern: "\\['\\w+'\\]\\['\\w+'\\]" },
      { id: "t2", name: "Nested sözlük var mı?", description: "İçiçe yapı", expected: "{", pattern: "\\{.*\\{" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-18",
    title: "Sözlüğü JSON Benzeri Görmek",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "Sözlüğü formatlanmış yazdırın.",
    instructions: [
      "import json",
      "Sözlüğü json.dumps() ile güzelleştirin",
      "json.dumps(sözlük, indent=2, ensure_ascii=False)"
    ],
    hints: [
      "json.dumps() string'e çevirir",
      "indent parametresi hizalama sağlar",
      "ensure_ascii=False Türkçe yazı ile"
    ],
    starterCode: `# JSON formatı
# import json
# kişi = {'ad': 'Ali', 'yaş': 25, 'şehir': 'İstanbul'}
# print(json.dumps(kişi, indent=2, ensure_ascii=False))`,
    testCases: [
      { id: "t1", name: "json kullanıldı mı?", description: "json modülü", expected: "json", pattern: "import json|json\\.dumps" },
      { id: "t2", name: "indent var mı?", description: "Hizalama parametresi", expected: "indent", pattern: "indent\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-19",
    title: "defaultdict - Varsayılan Değer Tipi",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "defaultdict kullanarak varsayılan değer tipi belirleyin.",
    instructions: [
      "from collections import defaultdict",
      "dd = defaultdict(list) oluşturun",
      "Yoksa liste oluşturur"
    ],
    hints: [
      "defaultdict(tip) kullanın",
      "Anahtar yoksa varsayılan tip oluşturur",
      "İstatistik yaparken faydalı"
    ],
    starterCode: `# defaultdict
# from collections import defaultdict
# dd = defaultdict(list)
# dd['a'].append(1)
# dd['a'].append(2)
# print(dict(dd))`,
    testCases: [
      { id: "t1", name: "defaultdict kullanıldı mı?", description: "defaultdict", expected: "defaultdict", pattern: "defaultdict" },
      { id: "t2", name: "import var mı?", description: "collections'dan import", expected: "from collections", pattern: "from\\s+collections" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-20",
    title: "Sözlük Sıralama",
    category: "py_dictionaries",
    difficulty: "Orta",
    description: "Sözlüğü anahtara veya değere göre sıralayın.",
    instructions: [
      "d = {'c': 3, 'a': 1, 'b': 2}",
      "sorted(d.items()) anahtara göre sırala",
      "sorted(d.items(), key=...) değere göre sırala"
    ],
    hints: [
      "sorted(sözlük) anahtarları sıralar",
      "sorted(sözlük.items()) çiftleri sıralar",
      "key=lambda x: x[1] değere göre"
    ],
    starterCode: `# Sözlük sıralama
# d = {'c': 3, 'a': 1, 'b': 2}
# print(sorted(d.items()))
# print(sorted(d.items(), key=lambda x: x[1]))`,
    testCases: [
      { id: "t1", name: "sorted kullanıldı mı?", description: "sorted() fonksiyonu", expected: "sorted(", pattern: "sorted\\s*\\(" },
      { id: "t2", name: "items() var mı?", description: "items() ile çiftler", expected: "items(", pattern: "items\\s*\\(" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "py-dict-21",
    title: "Counter - Eleman Sayısı",
    category: "py_dictionaries",
    difficulty: "Zor",
    description: "Counter kullanarak elemanları sayın.",
    instructions: [
      "from collections import Counter",
      "liste = ['a', 'b', 'a', 'c', 'b', 'a']",
      "Counter(liste) ile sayı hesaplayın"
    ],
    hints: [
      "Counter(iterable)",
      "Tüm elemanları sayan sözlük",
      "most_common(n) en çok n'i döndürür"
    ],
    starterCode: `# Counter
# from collections import Counter
# liste = ['a', 'b', 'a', 'c', 'b', 'a']
# sayaç = Counter(liste)
# print(sayaç)
# print(sayaç.most_common(2))`,
    testCases: [
      { id: "t1", name: "Counter kullanıldı mı?", description: "Counter sınıfı", expected: "Counter", pattern: "Counter" },
      { id: "t2", name: "import var mı?", description: "collections'dan import", expected: "from collections", pattern: "from\\s+collections" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-22",
    title: "OrderedDict - Sıralı Sözlük",
    category: "py_dictionaries",
    difficulty: "Zor",
    description: "OrderedDict ile sıralı sözlük oluşturun.",
    instructions: [
      "from collections import OrderedDict",
      "Ekleme sırasını koruyan sözlük",
      "Python 3.7+ de dict de korur ama açıkça göstermek için"
    ],
    hints: [
      "OrderedDict() kullanın",
      "Ekleme sırasını korur",
      "move_to_end() ile sıra değiştirebilirsiniz"
    ],
    starterCode: `# OrderedDict
# from collections import OrderedDict
# od = OrderedDict([('a', 1), ('b', 2), ('c', 3)])
# print(od)`,
    testCases: [
      { id: "t1", name: "OrderedDict kullanıldı mı?", description: "OrderedDict sınıfı", expected: "OrderedDict", pattern: "OrderedDict" },
      { id: "t2", name: "import var mı?", description: "collections'dan import", expected: "from collections", pattern: "from\\s+collections" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-23",
    title: "Sözlük Birleştirme - Çakışma Çözümü",
    category: "py_dictionaries",
    difficulty: "Zor",
    description: "İki sözlüğü çakışmaları çözerek birleştirin.",
    instructions: [
      "d1 = {'a': 1, 'b': 2}",
      "d2 = {'b': 3, 'c': 4}",
      "Çakışan anahtarları nasıl çözeceğiz?"
    ],
    hints: [
      "d1 | d2 son değeri alır",
      "{**d1, **d2} ile unpacking",
      "Fark birleştirme mantığında"
    ],
    starterCode: `# Sözlük birleştirme
# d1 = {'a': 1, 'b': 2}
# d2 = {'b': 3, 'c': 4}
# d3 = {**d1, **d2}
# print(d3)`,
    testCases: [
      { id: "t1", name: "Unpacking var mı?", description: "Unpacking operatörü", expected: "**", pattern: "\\*\\*" },
      { id: "t2", name: "İki sözlük var mı?", description: "d1 ve d2", expected: "d2", pattern: "d2\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-24",
    title: "Sözlükteki Değerleri Dönüştürme",
    category: "py_dictionaries",
    difficulty: "Zor",
    description: "Dict comprehension ile değerleri dönüştürün.",
    instructions: [
      "d = {'a': 1, 'b': 2, 'c': 3}",
      "Tüm değerleri 2 ile çarpın",
      "{k: v * 2 for k, v in d.items()}"
    ],
    hints: [
      "Dict comprehension ile işlem yapılabilir",
      ".items() anahtar-değer çiftleri verir",
      "Yeni sözlük oluşturulur"
    ],
    starterCode: `# Değer dönüştürme
# d = {'a': 1, 'b': 2, 'c': 3}
# d_yeni = {k: v * 2 for k, v in d.items()}
# print(d_yeni)`,
    testCases: [
      { id: "t1", name: "items() var mı?", description: "items() kullanılmalı", expected: "items(", pattern: "items\\s*\\(" },
      { id: "t2", name: "Dict comprehension var mı?", description: "Comprehension olmalı", expected: "{", pattern: "\\{.*for" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-dict-25",
    title: "Sözlüğü Ters Çevirme",
    category: "py_dictionaries",
    difficulty: "Zor",
    description: "Sözlüğün anahtarları ve değerlerini değiş tokuş edin.",
    instructions: [
      "d = {'a': 1, 'b': 2, 'c': 3}",
      "Anahtar ve değerleri ters çevirin",
      "{v: k for k, v in d.items()}"
    ],
    hints: [
      "Anahtar ve değer yer değişir",
      "Değerler unique olmalı",
      "Ters mapping oluşturur"
    ],
    starterCode: `# Sözlüğü ters çevirme
# d = {'a': 1, 'b': 2, 'c': 3}
# d_ters = {v: k for k, v in d.items()}
# print(d_ters)`,
    testCases: [
      { id: "t1", name: "Ters çevirme var mı?", description: "v: k sırası", expected: "v: k", pattern: "\\{.*v.*:.*k" },
      { id: "t2", name: "Dict comprehension var mı?", description: "Comprehension olmalı", expected: "{", pattern: "\\{.*for" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  }
];

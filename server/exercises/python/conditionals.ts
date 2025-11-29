import type { Exercise } from "@shared/schema";

export const pythonConditionalsExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "py-cond-1",
    title: "if İfadesi",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "Basit bir if ifadesi yazın.",
    instructions: [
      "yas = 18 değişkenini oluşturun",
      "if ifadesi kullanarak yas 18'den büyük veya eşit ise 'Yetişkin' yazdırın"
    ],
    hints: [
      "if yapısı: if koşul:",
      "İçeri girme (indentation) önemlidir",
      "Virgül yerine iki nokta (colon) kullanın"
    ],
    starterCode: `# if ifadesi
# yas = 18
# if yas >= 18:
#     print('Yetişkin')`,
    testCases: [
      { id: "t1", name: "if kullanıldı mı?", description: "if ifadesi kullanılmalı", expected: "if", pattern: "if\\s+" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "yas değişkeni tanımlanmalı", expected: "yas = 18", pattern: "yas\\s*=\\s*18" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print('Yetişkin')", pattern: "print\\s*\\(['\"]Yetişkin['\"]\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-2",
    title: "if-else İfadesi",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "if-else ifadesi kullanın.",
    instructions: [
      "not = 45 değişkenini oluşturun",
      "if-else kullanarak 50'den büyükse 'Geçti', değilse 'Kaldı' yazdırın"
    ],
    hints: [
      "else koşulsuz alternatif sağlar",
      "if koşul: ... else: ...",
      "İndentation tutarlı olmalı"
    ],
    starterCode: `# if-else ifadesi
# not = 45
# if not >= 50:
#     print('Geçti')
# else:
#     print('Kaldı')`,
    testCases: [
      { id: "t1", name: "else kullanıldı mı?", description: "else yapısı kullanılmalı", expected: "else:", pattern: "else:" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "not değişkeni tanımlanmalı", expected: "not = 45", pattern: "not\\s*=\\s*45" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-3",
    title: "elif İfadesi",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "elif kullanarak birden fazla koşul kontrol edin.",
    instructions: [
      "sayi = 5 değişkenini oluşturun",
      "elif kullanarak sayı 0'dan küçükse 'Negatif', sıfırsa 'Sıfır', pozitifse 'Pozitif' yazdırın"
    ],
    hints: [
      "elif başka if anlamına gelir",
      "if... elif... else yapısı birden fazla koşul sağlar",
      "Bir elif çalışırsa diğerleri kontrol edilmez"
    ],
    starterCode: `# elif ifadesi
# sayi = 5
# if sayi < 0:
#     print('Negatif')
# elif sayi == 0:
#     print('Sıfır')
# else:
#     print('Pozitif')`,
    testCases: [
      { id: "t1", name: "elif kullanıldı mı?", description: "elif ifadesi kullanılmalı", expected: "elif", pattern: "elif\\s+" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "sayi değişkeni tanımlanmalı", expected: "sayi = 5", pattern: "sayi\\s*=\\s*5" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-4",
    title: "Çoklu Koşullar (and)",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "and operatörü kullanarak birden fazla koşulu kontrol edin.",
    instructions: [
      "yas = 25 ve lisans = True değişkenlerini oluşturun",
      "and kullanarak her ikisi doğruysa 'İşe Alınabilir' yazdırın"
    ],
    hints: [
      "and her iki koşulun da doğru olmasını gerektirir",
      "if koşul1 and koşul2:",
      "Herhangi biri yanlışsa blok çalışmaz"
    ],
    starterCode: `# and operatörü
# yas = 25
# lisans = True
# if yas >= 18 and lisans:
#     print('İşe Alınabilir')`,
    testCases: [
      { id: "t1", name: "and kullanıldı mı?", description: "and operatörü kullanılmalı", expected: "and", pattern: "and" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "yas ve lisans tanımlanmalı", expected: "yas = 25", pattern: "yas\\s*=\\s*25" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-5",
    title: "Çoklu Koşullar (or)",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "or operatörü kullanarak birden fazla koşulu kontrol edin.",
    instructions: [
      "gün = 'Cumartesi' değişkenini oluşturun",
      "or kullanarak gün Cumartesi veya Pazar ise 'Hafta Sonu' yazdırın"
    ],
    hints: [
      "or herhangi biri doğruysa doğru döndürür",
      "if koşul1 or koşul2:",
      "Her iki koşul da yanlışsa blok çalışmaz"
    ],
    starterCode: `# or operatörü
# gün = 'Cumartesi'
# if gün == 'Cumartesi' or gün == 'Pazar':
#     print('Hafta Sonu')`,
    testCases: [
      { id: "t1", name: "or kullanıldı mı?", description: "or operatörü kullanılmalı", expected: "or", pattern: "or" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "gün değişkeni tanımlanmalı", expected: "gün", pattern: "gün\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-6",
    title: "not Operatörü",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "not operatörü kullanarak koşulu tersine çevirin.",
    instructions: [
      "yagmurlu = False değişkenini oluşturun",
      "not kullanarak yagmurlu değilse 'Dışarı Çıkabilirim' yazdırın"
    ],
    hints: [
      "not koşulu tersine çevirir",
      "if not koşul:",
      "Okunabilirliği artırır"
    ],
    starterCode: `# not operatörü
# yagmurlu = False
# if not yagmurlu:
#     print('Dışarı Çıkabilirim')`,
    testCases: [
      { id: "t1", name: "not kullanıldı mı?", description: "not operatörü kullanılmalı", expected: "not", pattern: "not\\s+" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "yagmurlu değişkeni tanımlanmalı", expected: "yagmurlu = False", pattern: "yagmurlu\\s*=\\s*False" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-7",
    title: "in Operatörü",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "in operatörü kullanarak üyelik kontrol edin.",
    instructions: [
      "meyveler = ['elma', 'muz', 'mango'] listesini oluşturun",
      "in kullanarak 'elma' listede varsa 'Bulundu' yazdırın"
    ],
    hints: [
      "in bir elementin koleksiyonda olup olmadığını kontrol eder",
      "if eleman in liste:",
      "String ve liste için çalışır"
    ],
    starterCode: `# in operatörü
# meyveler = ['elma', 'muz', 'mango']
# if 'elma' in meyveler:
#     print('Bulundu')`,
    testCases: [
      { id: "t1", name: "in kullanıldı mı?", description: "in operatörü kullanılmalı", expected: "in", pattern: "in" },
      { id: "t2", name: "Liste tanımlı mı?", description: "meyveler listesi tanımlanmalı", expected: "meyveler", pattern: "meyveler\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-8",
    title: "İçiçe if",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "İçiçe if ifadesi kullanın.",
    instructions: [
      "x = 10, y = 20 değişkenlerini oluşturun",
      "x > 5 ise ve y > 15 ise 'Her ikisi de doğru' yazdırın"
    ],
    hints: [
      "if içinde başka if yazılabilir",
      "İndentation iki seviye olur",
      "Daha karmaşık mantık yazılabilir"
    ],
    starterCode: `# İçiçe if
# x = 10
# y = 20
# if x > 5:
#     if y > 15:
#         print('Her ikisi de doğru')`,
    testCases: [
      { id: "t1", name: "İçiçe if var mı?", description: "İçiçe if yapısı olmalı", expected: "if", pattern: "if.*if" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "x ve y tanımlanmalı", expected: "x = 10", pattern: "x\\s*=\\s*10" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-9",
    title: "Ternary if-else",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "Ternary if-else yapısını kullanın.",
    instructions: [
      "a = 15 değişkenini oluşturun",
      "Ternary kullanarak a > 10 ise 'Büyük' değilse 'Küçük' yazdırın"
    ],
    hints: [
      "Python'da: value_if_true if condition else value_if_false",
      "Tek satırlık koşul kontrolü",
      "Atama için de kullanılabilir"
    ],
    starterCode: `# Ternary if-else
# a = 15
# sonuc = 'Büyük' if a > 10 else 'Küçük'
# print(sonuc)`,
    testCases: [
      { id: "t1", name: "if-else var mı?", description: "if-else yapısı kullanılmalı", expected: "if", pattern: "if.*else" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "a değişkeni tanımlanmalı", expected: "a = 15", pattern: "a\\s*=\\s*15" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-10",
    title: "pass İfadesi",
    category: "py_conditionals",
    difficulty: "Kolay",
    description: "pass ifadesini kullanın.",
    instructions: [
      "x = 5 değişkenini oluşturun",
      "if x > 3: sonra pass yazın",
      "Şimdilik hiçbir şey yapmayan blok oluşturun"
    ],
    hints: [
      "pass boş bir blok oluşturur",
      "Daha sonra kodu yazabilirsiniz",
      "Hata oluşmasını engeller"
    ],
    starterCode: `# pass ifadesi
# x = 5
# if x > 3:
#     pass
# print('Devam ediyor')`,
    testCases: [
      { id: "t1", name: "pass kullanıldı mı?", description: "pass ifadesi kullanılmalı", expected: "pass", pattern: "pass" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "x değişkeni tanımlanmalı", expected: "x = 5", pattern: "x\\s*=\\s*5" },
      { id: "t3", name: "print() var mı?", description: "Yazı yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "py-cond-11",
    title: "String Karşılaştırması",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "String değerleri karşılaştırın.",
    instructions: [
      "sifre = 'python123' değişkenini oluşturun",
      "if kullanarak şifre eğer 'python123'se 'Doğru Şifre' yazdırın"
    ],
    hints: [
      "String'ler == operatörü ile karşılaştırılır",
      "Harf duyarlı karşılaştırmadır",
      "Büyük ve küçük harf farklı sayılır"
    ],
    starterCode: `# String karşılaştırması
# sifre = 'python123'
# if sifre == 'python123':
#     print('Doğru Şifre')
# else:
#     print('Yanlış Şifre')`,
    testCases: [
      { id: "t1", name: "== kullanıldı mı?", description: "== operatörü kullanılmalı", expected: "==", pattern: "==" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "sifre değişkeni tanımlanmalı", expected: "sifre", pattern: "sifre\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-12",
    title: "Aralık Kontrolü",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "Sayının belirli bir aralıkta olup olmadığını kontrol edin.",
    instructions: [
      "puan = 75 değişkenini oluşturun",
      "Eğer puan 50 ile 100 arasındaysa 'Kabul' yazdırın"
    ],
    hints: [
      "50 <= puan <= 100 şeklinde yazabilirsiniz",
      "Python chained comparison destekler",
      "and operatörü de kullanılabilir"
    ],
    starterCode: `# Aralık kontrolü
# puan = 75
# if 50 <= puan <= 100:
#     print('Kabul')`,
    testCases: [
      { id: "t1", name: "Karşılaştırma operatörü", description: "Karşılaştırma operatörleri kullanılmalı", expected: "<=", pattern: "<=" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "puan değişkeni tanımlanmalı", expected: "puan = 75", pattern: "puan\\s*=\\s*75" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-13",
    title: "Türü Kontrol Etme",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "Değişkenin türünü kontrol edin.",
    instructions: [
      "deger = 42 değişkenini oluşturun",
      "type() kullanarak sayı mı kontrol edin",
      "Eğer int ise 'Tam Sayı' yazdırın"
    ],
    hints: [
      "type() fonksiyonu değişkenin türünü döndürür",
      "type(deger) == int",
      "isinstance() daha iyi bir seçenektir"
    ],
    starterCode: `# Türü kontrol etme
# deger = 42
# if type(deger) == int:
#     print('Tam Sayı')`,
    testCases: [
      { id: "t1", name: "type() kullanıldı mı?", description: "type() fonksiyonu kullanılmalı", expected: "type(", pattern: "type\\s*\\(" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "deger değişkeni tanımlanmalı", expected: "deger = 42", pattern: "deger\\s*=\\s*42" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-14",
    title: "Boş Kontrol",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "String veya liste boş mu kontrol edin.",
    instructions: [
      "metin = '' değişkenini oluşturun",
      "if kullanarak metin boş ise 'Boş' yazdırın"
    ],
    hints: [
      "if not metin: boş kontrol eder",
      "Boş string False değerine eşdeğerdir",
      "Boş liste, dict de aynı şekilde çalışır"
    ],
    starterCode: `# Boş kontrol
# metin = ''
# if not metin:
#     print('Boş')
# else:
#     print('Dolu')`,
    testCases: [
      { id: "t1", name: "not kullanıldı mı?", description: "not ifadesi kullanılmalı", expected: "not", pattern: "not" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "metin değişkeni tanımlanmalı", expected: "metin =", pattern: "metin\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-15",
    title: "Multiple Conditions",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "Birden fazla koşu kombinasyonunu kontrol edin.",
    instructions: [
      "yas = 20, lisans = True, tecrube = False değişkenlerini oluşturun",
      "yas >= 18 AND lisans ise 'İşe Alınabilir' yazdırın"
    ],
    hints: [
      "and operatörleri kombinleyebilirsiniz",
      "Parantez okunabilirliği artırır",
      "(yas >= 18 and lisans) or tecrube"
    ],
    starterCode: `# Multiple conditions
# yas = 20
# lisans = True
# tecrube = False
# if yas >= 18 and lisans:
#     print('İşe Alınabilir')`,
    testCases: [
      { id: "t1", name: "and kullanıldı mı?", description: "and operatörü kullanılmalı", expected: "and", pattern: "and" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "Değişkenler tanımlanmalı", expected: "yas = 20", pattern: "yas\\s*=\\s*20" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-16",
    title: "List Elemanı Kontrol",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "Listenin belirli bir elemanı içerip içermediğini kontrol edin.",
    instructions: [
      "yasak_kelimeler = ['yazık', 'kötü', 'berbat'] listesi oluşturun",
      "in kullanarak 'yazık' yasak mı kontrol edin"
    ],
    hints: [
      "in operatörü liste üzerinde çalışır",
      "if kelime in yasak_kelimeler:",
      "not in de kullanılabilir"
    ],
    starterCode: `# List elemanı kontrol
# yasak_kelimeler = ['yazık', 'kötü', 'berbat']
# if 'yazık' in yasak_kelimeler:
#     print('Yasak kelime!')`,
    testCases: [
      { id: "t1", name: "in kullanıldı mı?", description: "in operatörü kullanılmalı", expected: "in", pattern: "in" },
      { id: "t2", name: "Liste tanımlı mı?", description: "yasak_kelimeler listesi tanımlanmalı", expected: "yasak_kelimeler", pattern: "yasak_kelimeler\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-17",
    title: "Sözlük Anahtarı Kontrol",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "Sözlükte belirli bir anahtar olup olmadığını kontrol edin.",
    instructions: [
      "kişi = {'ad': 'Ali', 'yaş': 25} sözlüğü oluşturun",
      "'telefon' sözlükte varsa 'Telefon Kaydı Var' yazdırın"
    ],
    hints: [
      "in sözlük anahtarlarını kontrol eder",
      "if 'telefon' in kişi:",
      "Sözlük başında . get() kullanılabilir"
    ],
    starterCode: `# Sözlük anahtarı kontrol
# kişi = {'ad': 'Ali', 'yaş': 25}
# if 'telefon' in kişi:
#     print('Telefon Kaydı Var')
# else:
#     print('Telefon Kaydı Yok')`,
    testCases: [
      { id: "t1", name: "in kullanıldı mı?", description: "in operatörü kullanılmalı", expected: "in", pattern: "in" },
      { id: "t2", name: "Sözlük tanımlı mı?", description: "kişi sözlüğü tanımlanmalı", expected: "kişi", pattern: "kişi\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-18",
    title: "Modulo Kullanarak Çiftlik",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "Sayının çift mi tek mi olduğunu belirleyin.",
    instructions: [
      "sayi = 7 değişkenini oluşturun",
      "sayi % 2 == 0 ise 'Çift' değilse 'Tek' yazdırın"
    ],
    hints: [
      "Çift sayılar % 2 == 0 döndürür",
      "Tek sayılar % 2 == 1 döndürür",
      "Modulo operatörü kalanı bulur"
    ],
    starterCode: `# Modulo kullanarak çiftlik
# sayi = 7
# if sayi % 2 == 0:
#     print('Çift')
# else:
#     print('Tek')`,
    testCases: [
      { id: "t1", name: "% kullanıldı mı?", description: "Modulo operatörü kullanılmalı", expected: "%", pattern: "%" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "sayi değişkeni tanımlanmalı", expected: "sayi = 7", pattern: "sayi\\s*=\\s*7" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-19",
    title: "Boolean Değişken Kontrol",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "Boolean değişkeni doğrudan if içinde kontrol edin.",
    instructions: [
      "aktif = True değişkenini oluşturun",
      "if aktif: kullanarak 'Sistem Açık' yazdırın"
    ],
    hints: [
      "Boolean değişkenler doğrudan if içinde kullanılabilir",
      "if aktif: aynı if aktif == True: demektir",
      "Daha okunabilir"
    ],
    starterCode: `# Boolean değişken kontrol
# aktif = True
# if aktif:
#     print('Sistem Açık')
# else:
#     print('Sistem Kapalı')`,
    testCases: [
      { id: "t1", name: "if kullanıldı mı?", description: "if ifadesi kullanılmalı", expected: "if", pattern: "if" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "aktif değişkeni tanımlanmalı", expected: "aktif = True", pattern: "aktif\\s*=\\s*True" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-20",
    title: "Uzunluk Kontrol",
    category: "py_conditionals",
    difficulty: "Orta",
    description: "String veya liste uzunluğunu kontrol edin.",
    instructions: [
      "şifre = 'pass123' değişkenini oluşturun",
      "len() kullanarak şifre 6 karakterden uzun mu kontrol edin"
    ],
    hints: [
      "len() koleksiyonun uzunluğunu döndürür",
      "if len(şifre) > 6:",
      "String ve liste için çalışır"
    ],
    starterCode: `# Uzunluk kontrol
# şifre = 'pass123'
# if len(şifre) >= 6:
#     print('Güvenli Şifre')
# else:
#     print('Kısıtlı Şifre')`,
    testCases: [
      { id: "t1", name: "len() kullanıldı mı?", description: "len() fonksiyonu kullanılmalı", expected: "len(", pattern: "len\\s*\\(" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "şifre değişkeni tanımlanmalı", expected: "şifre", pattern: "şifre\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "py-cond-21",
    title: "Switch-Case Benzeri (dict)",
    category: "py_conditionals",
    difficulty: "Zor",
    description: "Sözlük kullanarak switch-case benzeri yapı oluşturun.",
    instructions: [
      "ay = 3 değişkenini oluşturun",
      "Sözlük ve get() kullanarak ay adını bulun"
    ],
    hints: [
      "aylar = {1: 'Ocak', 2: 'Şubat', ...}",
      "aylar.get(ay, 'Bilinmiyor')",
      "Switch-case yerine sözlük kullanılır"
    ],
    starterCode: `# Switch-case benzeri
# ay = 3
# aylar = {1: 'Ocak', 2: 'Şubat', 3: 'Mart', 4: 'Nisan'}
# ay_adı = aylar.get(ay, 'Bilinmiyor')
# print(ay_adı)`,
    testCases: [
      { id: "t1", name: "get() kullanıldı mı?", description: "get() metodu kullanılmalı", expected: "get(", pattern: "get\\s*\\(" },
      { id: "t2", name: "Sözlük tanımlı mı?", description: "aylar sözlüğü tanımlanmalı", expected: "aylar", pattern: "aylar\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-22",
    title: "Short-Circuit Evaluation",
    category: "py_conditionals",
    difficulty: "Zor",
    description: "Short-circuit evaluation özelliğini kullanın.",
    instructions: [
      "liste = [] değişkenini oluşturun",
      "if liste and liste[0] > 5: yazarak IndexError'dan kaçının"
    ],
    hints: [
      "and operatörü yalnızca gerekirse ikinci koşulu kontrol eder",
      "Boş liste false kabul edilir",
      "İlk koşul false ise ikincisi kontrol edilmez"
    ],
    starterCode: `# Short-circuit evaluation
# liste = []
# if liste and liste[0] > 5:
#     print('Büyük')
# else:
#     print('Küçük veya Boş')`,
    testCases: [
      { id: "t1", name: "and kullanıldı mı?", description: "and operatörü kullanılmalı", expected: "and", pattern: "and" },
      { id: "t2", name: "Liste tanımlı mı?", description: "liste değişkeni tanımlanmalı", expected: "liste =", pattern: "liste\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-23",
    title: "Üyelik Kontrol (not in)",
    category: "py_conditionals",
    difficulty: "Zor",
    description: "not in operatörü kullanarak negatif kontrol edin.",
    instructions: [
      "kara_liste = ['spam', 'advertisements'] listesi oluşturun",
      "mesaj = 'hello' değişkenini oluşturun",
      "mesaj kara_listede yoksa 'İzin Verildi' yazdırın"
    ],
    hints: [
      "not in üyelik kontolünün tersidir",
      "if mesaj not in kara_liste:",
      "Daha okunabilir kod üretir"
    ],
    starterCode: `# not in operatörü
# kara_liste = ['spam', 'advertisements']
# mesaj = 'hello'
# if mesaj not in kara_liste:
#     print('İzin Verildi')
# else:
#     print('Yasak!')`,
    testCases: [
      { id: "t1", name: "not in kullanıldı mı?", description: "not in operatörü kullanılmalı", expected: "not in", pattern: "not\\s+in" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "Değişkenler tanımlanmalı", expected: "kara_liste", pattern: "kara_liste\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-24",
    title: "Kompleks Mantık",
    category: "py_conditionals",
    difficulty: "Zor",
    description: "Kompleks koşulları parantez ile organize edin.",
    instructions: [
      "yaş = 25, lisans = True, tecrübe = 3, ücret_beklentisi = 5000",
      "(yaş >= 18 and lisans) and (tecrübe >= 2 or ücret_beklentisi <= 6000) ise 'Uygun' yazdırın"
    ],
    hints: [
      "Parantez önceliği belirtir",
      "and operatörü or'dan önce çalışır",
      "Okunabilirlik için parantez kullanın"
    ],
    starterCode: `# Kompleks mantık
# yaş = 25
# lisans = True
# tecrübe = 3
# ücret_beklentisi = 5000
# if (yaş >= 18 and lisans) and (tecrübe >= 2 or ücret_beklentisi <= 6000):
#     print('Uygun')`,
    testCases: [
      { id: "t1", name: "and/or kullanıldı mı?", description: "Kompleks koşul olmalı", expected: "and", pattern: "and.*and|or.*and" },
      { id: "t2", name: "Değişkenler tanımlı mı?", description: "Değişkenler tanımlanmalı", expected: "yaş = 25", pattern: "yaş\\s*=\\s*25" },
      { id: "t3", name: "print() var mı?", description: "Sonuç yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-cond-25",
    title: "Regex Benzeri Kontrol (startswith/endswith)",
    category: "py_conditionals",
    difficulty: "Zor",
    description: "String startswith/endswith metotlarını kullanın.",
    instructions: [
      "dosya = 'belge.pdf' değişkenini oluşturun",
      "startswith() ve endswith() kullanarak '.pdf' ile bitip bitmediğini kontrol edin"
    ],
    hints: [
      "startswith() string'in başını kontrol eder",
      "endswith() string'in sonunu kontrol eder",
      "dosya.endswith('.pdf')"
    ],
    starterCode: `# startswith/endswith
# dosya = 'belge.pdf'
# if dosya.endswith('.pdf'):
#     print('PDF Dosyası')
# elif dosya.startswith('belge'):
#     print('Belge Dosyası')`,
    testCases: [
      { id: "t1", name: "endswith kullanıldı mı?", description: "endswith() metodu kullanılmalı", expected: "endswith(", pattern: "endswith\\s*\\(" },
      { id: "t2", name: "Değişken tanımlı mı?", description: "dosya değişkeni tanımlanmalı", expected: "dosya", pattern: "dosya\\s*=" },
      { id: "t3", name: "print() var mı?", description: "Yazılar yazdırılmalı", expected: "print", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  }
];

import type { Exercise } from "@shared/schema";

export const pythonOperatorsExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "py-op-1",
    title: "Toplama Operatörü",
    category: "py_operators",
    difficulty: "Kolay",
    description: "İki sayıyı toplamak için toplama operatörünü kullanın.",
    instructions: [
      "a = 10 ve b = 20 değişkenlerini oluşturun",
      "Bunları toplamak için + operatörünü kullanın",
      "Sonucu toplam adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "+ operatörü iki sayıyı toplar",
      "toplam = a + b",
      "Sonuç 30 olacak"
    ],
    starterCode: `# Toplama operatörü
# a = 10
# b = 20
# toplam = ...
# print(toplam)`,
    testCases: [
      { id: "t1", name: "Toplama yapıldı mı?", description: "Toplama operatörü kullanılmalı", expected: "toplam = a + b", pattern: "toplam\\s*=.*a\\s*\\+\\s*b" },
      { id: "t2", name: "+ operatörü var mı?", description: "Toplama operatörü", expected: "+", pattern: "\\+" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(toplam)", pattern: "print\\s*\\(\\s*toplam\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-2",
    title: "Çıkarma Operatörü",
    category: "py_operators",
    difficulty: "Kolay",
    description: "İki sayıyı çıkarmak için çıkarma operatörünü kullanın.",
    instructions: [
      "a = 50 ve b = 30 değişkenlerini oluşturun",
      "b'yi a'dan çıkarmak için - operatörünü kullanın",
      "Sonucu fark adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "- operatörü çıkarma yapar",
      "fark = a - b",
      "Sonuç 20 olacak"
    ],
    starterCode: `# Çıkarma operatörü
# a = 50
# b = 30
# fark = ...
# print(fark)`,
    testCases: [
      { id: "t1", name: "Çıkarma yapıldı mı?", description: "Çıkarma operatörü kullanılmalı", expected: "fark = a - b", pattern: "fark\\s*=.*a\\s*-\\s*b" },
      { id: "t2", name: "- operatörü var mı?", description: "Çıkarma operatörü", expected: "-", pattern: "\\s-\\s" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(fark)", pattern: "print\\s*\\(\\s*fark\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-3",
    title: "Çarpma Operatörü",
    category: "py_operators",
    difficulty: "Kolay",
    description: "İki sayıyı çarpmak için çarpma operatörünü kullanın.",
    instructions: [
      "a = 5 ve b = 6 değişkenlerini oluşturun",
      "Bunları çarpmak için * operatörünü kullanın",
      "Sonucu carpim adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "* operatörü çarpma yapar",
      "carpim = a * b",
      "Sonuç 30 olacak"
    ],
    starterCode: `# Çarpma operatörü
# a = 5
# b = 6
# carpim = ...
# print(carpim)`,
    testCases: [
      { id: "t1", name: "Çarpma yapıldı mı?", description: "Çarpma operatörü kullanılmalı", expected: "carpim = a * b", pattern: "carpim\\s*=.*a\\s*\\*\\s*b" },
      { id: "t2", name: "* operatörü var mı?", description: "Çarpma operatörü", expected: "*", pattern: "\\*" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(carpim)", pattern: "print\\s*\\(\\s*carpim\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-4",
    title: "Bölme Operatörü",
    category: "py_operators",
    difficulty: "Kolay",
    description: "İki sayıyı bölmek için bölme operatörünü kullanın.",
    instructions: [
      "a = 100 ve b = 5 değişkenlerini oluşturun",
      "a'yı b'ye bölmek için / operatörünü kullanın",
      "Sonucu bolum adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "/ operatörü bölme yapar",
      "bolum = a / b",
      "Sonuç 20.0 olacak"
    ],
    starterCode: `# Bölme operatörü
# a = 100
# b = 5
# bolum = ...
# print(bolum)`,
    testCases: [
      { id: "t1", name: "Bölme yapıldı mı?", description: "Bölme operatörü kullanılmalı", expected: "bolum = a / b", pattern: "bolum\\s*=.*a\\s*/\\s*b" },
      { id: "t2", name: "/ operatörü var mı?", description: "Bölme operatörü", expected: "/", pattern: "/" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(bolum)", pattern: "print\\s*\\(\\s*bolum\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-5",
    title: "Tam Bölme Operatörü",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Tam bölme operatörünü (// ) kullanın.",
    instructions: [
      "a = 25 ve b = 3 değişkenlerini oluşturun",
      "a'yı b'ye tam olarak bölmek için // operatörünü kullanın",
      "Sonucu tamBolum adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "// operatörü tam bölme yapar",
      "tamBolum = a // b",
      "Sonuç 8 olacak (virgülden sonrası atılır)"
    ],
    starterCode: `# Tam bölme operatörü
# a = 25
# b = 3
# tamBolum = ...
# print(tamBolum)`,
    testCases: [
      { id: "t1", name: "Tam bölme yapıldı mı?", description: "Tam bölme operatörü kullanılmalı", expected: "tamBolum = a // b", pattern: "tamBolum\\s*=.*a\\s*//\\s*b" },
      { id: "t2", name: "// operatörü var mı?", description: "Tam bölme operatörü", expected: "//", pattern: "//" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(tamBolum)", pattern: "print\\s*\\(\\s*tamBolum\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-6",
    title: "Modulo Operatörü",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Modulo (kalan) operatörünü (%) kullanın.",
    instructions: [
      "a = 17 ve b = 5 değişkenlerini oluşturun",
      "a'nın b'ye bölümündeki kalanı bulun",
      "Sonucu kalan adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "% operatörü kalanı bulur",
      "kalan = a % b",
      "Sonuç 2 olacak"
    ],
    starterCode: `# Modulo operatörü
# a = 17
# b = 5
# kalan = ...
# print(kalan)`,
    testCases: [
      { id: "t1", name: "Modulo yapıldı mı?", description: "Modulo operatörü kullanılmalı", expected: "kalan = a % b", pattern: "kalan\\s*=.*a\\s*%\\s*b" },
      { id: "t2", name: "% operatörü var mı?", description: "Modulo operatörü", expected: "%", pattern: "%" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(kalan)", pattern: "print\\s*\\(\\s*kalan\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-7",
    title: "Üs Alma Operatörü",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Üs alma operatörünü (**) kullanın.",
    instructions: [
      "a = 2 ve b = 8 değişkenlerini oluşturun",
      "a'nın b'inci kuvvetini hesaplayın",
      "Sonucu us adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "** operatörü üs alma yapar",
      "us = a ** b",
      "Sonuç 256 olacak"
    ],
    starterCode: `# Üs alma operatörü
# a = 2
# b = 8
# us = ...
# print(us)`,
    testCases: [
      { id: "t1", name: "Üs alma yapıldı mı?", description: "Üs alma operatörü kullanılmalı", expected: "us = a ** b", pattern: "us\\s*=.*a\\s*\\*\\*\\s*b" },
      { id: "t2", name: "** operatörü var mı?", description: "Üs alma operatörü", expected: "**", pattern: "\\*\\*" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(us)", pattern: "print\\s*\\(\\s*us\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-8",
    title: "Karşılaştırma: Eşit Mi?",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Karşılaştırma operatörü (==) kullanarak eşitlik kontrol edin.",
    instructions: [
      "a = 10 ve b = 10 değişkenlerini oluşturun",
      "a == b operatörünü kullanarak eşit olup olmadığını kontrol edin",
      "Sonucu esitMi adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "== operatörü eşitliği kontrol eder",
      "esitMi = a == b",
      "Sonuç True olacak"
    ],
    starterCode: `# Eşitlik kontrolü
# a = 10
# b = 10
# esitMi = ...
# print(esitMi)`,
    testCases: [
      { id: "t1", name: "Eşitlik kontrol yapıldı mı?", description: "== operatörü kullanılmalı", expected: "esitMi = a == b", pattern: "esitMi\\s*=.*a\\s*==\\s*b" },
      { id: "t2", name: "== operatörü var mı?", description: "Eşitlik operatörü", expected: "==", pattern: "==" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(esitMi)", pattern: "print\\s*\\(\\s*esitMi\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-9",
    title: "Karşılaştırma: Eşit Değil Mi?",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Eşit değil (!=) operatörünü kullanın.",
    instructions: [
      "a = 5 ve b = 10 değişkenlerini oluşturun",
      "a != b operatörünü kullanarak farklı olup olmadığını kontrol edin",
      "Sonucu farklıMı adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "!= operatörü eşit olmadığını kontrol eder",
      "farklıMı = a != b",
      "Sonuç True olacak"
    ],
    starterCode: `# Eşit olmama kontrolü
# a = 5
# b = 10
# farklıMı = ...
# print(farklıMı)`,
    testCases: [
      { id: "t1", name: "Eşit olmama kontrol yapıldı mı?", description: "!= operatörü kullanılmalı", expected: "farklıMı = a != b", pattern: "farklıMı\\s*=.*a\\s*!=\\s*b" },
      { id: "t2", name: "!= operatörü var mı?", description: "Eşit olmama operatörü", expected: "!=", pattern: "!=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(farklıMı)", pattern: "print\\s*\\(\\s*farklıMı\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-10",
    title: "Karşılaştırma: Büyüktür",
    category: "py_operators",
    difficulty: "Kolay",
    description: "Büyüktür (>) operatörünü kullanın.",
    instructions: [
      "a = 20 ve b = 15 değişkenlerini oluşturun",
      "a > b operatörünü kullanarak kontrol edin",
      "Sonucu buyukMu adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "> operatörü büyüklüğü kontrol eder",
      "buyukMu = a > b",
      "Sonuç True olacak"
    ],
    starterCode: `# Büyüktür kontrolü
# a = 20
# b = 15
# buyukMu = ...
# print(buyukMu)`,
    testCases: [
      { id: "t1", name: "Büyüktür kontrol yapıldı mı?", description: "> operatörü kullanılmalı", expected: "buyukMu = a > b", pattern: "buyukMu\\s*=.*a\\s*>\\s*b" },
      { id: "t2", name: "> operatörü var mı?", description: "Büyüktür operatörü", expected: ">", pattern: ">" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(buyukMu)", pattern: "print\\s*\\(\\s*buyukMu\\s*\\)" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "py-op-11",
    title: "Karşılaştırma: Küçüktür",
    category: "py_operators",
    difficulty: "Orta",
    description: "Küçüktür (<) operatörünü kullanın.",
    instructions: [
      "a = 8 ve b = 15 değişkenlerini oluşturun",
      "a < b operatörünü kullanarak kontrol edin",
      "Sonucu kucukMu adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "< operatörü küçüklüğü kontrol eder",
      "kucukMu = a < b",
      "Sonuç True olacak"
    ],
    starterCode: `# Küçüktür kontrolü
# a = 8
# b = 15
# kucukMu = ...
# print(kucukMu)`,
    testCases: [
      { id: "t1", name: "Küçüktür kontrol yapıldı mı?", description: "< operatörü kullanılmalı", expected: "kucukMu = a < b", pattern: "kucukMu\\s*=.*a\\s*<\\s*b" },
      { id: "t2", name: "< operatörü var mı?", description: "Küçüktür operatörü", expected: "<", pattern: "<" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(kucukMu)", pattern: "print\\s*\\(\\s*kucukMu\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-12",
    title: "Karşılaştırma: Büyük Eşit",
    category: "py_operators",
    difficulty: "Orta",
    description: "Büyük ya da eşit (>=) operatörünü kullanın.",
    instructions: [
      "a = 20 ve b = 20 değişkenlerini oluşturun",
      "a >= b operatörünü kontrol edin",
      "Sonucu buyukEsitMi adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      ">= operatörü büyük ya da eşitliği kontrol eder",
      "buyukEsitMi = a >= b",
      "Sonuç True olacak"
    ],
    starterCode: `# Büyük eşit kontrolü
# a = 20
# b = 20
# buyukEsitMi = ...
# print(buyukEsitMi)`,
    testCases: [
      { id: "t1", name: "Büyük eşit kontrol yapıldı mı?", description: ">= operatörü kullanılmalı", expected: "buyukEsitMi = a >= b", pattern: "buyukEsitMi\\s*=.*a\\s*>=\\s*b" },
      { id: "t2", name: ">= operatörü var mı?", description: "Büyük eşit operatörü", expected: ">=", pattern: ">=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(buyukEsitMi)", pattern: "print\\s*\\(\\s*buyukEsitMi\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-13",
    title: "Karşılaştırma: Küçük Eşit",
    category: "py_operators",
    difficulty: "Orta",
    description: "Küçük ya da eşit (<=) operatörünü kullanın.",
    instructions: [
      "a = 10 ve b = 15 değişkenlerini oluşturun",
      "a <= b operatörünü kontrol edin",
      "Sonucu kucukEsitMi adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "<= operatörü küçük ya da eşitliği kontrol eder",
      "kucukEsitMi = a <= b",
      "Sonuç True olacak"
    ],
    starterCode: `# Küçük eşit kontrolü
# a = 10
# b = 15
# kucukEsitMi = ...
# print(kucukEsitMi)`,
    testCases: [
      { id: "t1", name: "Küçük eşit kontrol yapıldı mı?", description: "<= operatörü kullanılmalı", expected: "kucukEsitMi = a <= b", pattern: "kucukEsitMi\\s*=.*a\\s*<=\\s*b" },
      { id: "t2", name: "<= operatörü var mı?", description: "Küçük eşit operatörü", expected: "<=", pattern: "<=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(kucukEsitMi)", pattern: "print\\s*\\(\\s*kucukEsitMi\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-14",
    title: "Mantıksal AND Operatörü",
    category: "py_operators",
    difficulty: "Orta",
    description: "AND mantıksal operatörünü kullanın.",
    instructions: [
      "a = True ve b = True değişkenlerini oluşturun",
      "a and b operatörünü kullanarak kontrol edin",
      "Sonucu sonuc adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "and operatörü her iki koşul true ise true döndürür",
      "sonuc = a and b",
      "Sonuç True olacak"
    ],
    starterCode: `# AND mantıksal operatörü
# a = True
# b = True
# sonuc = ...
# print(sonuc)`,
    testCases: [
      { id: "t1", name: "AND operatörü kullanıldı mı?", description: "and operatörü kullanılmalı", expected: "sonuc = a and b", pattern: "sonuc\\s*=.*a\\s+and\\s+b" },
      { id: "t2", name: "and anahtar sözcüğü var mı?", description: "and mantıksal operatörü", expected: "and", pattern: "\\band\\b" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(sonuc)", pattern: "print\\s*\\(\\s*sonuc\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-15",
    title: "Mantıksal OR Operatörü",
    category: "py_operators",
    difficulty: "Orta",
    description: "OR mantıksal operatörünü kullanın.",
    instructions: [
      "a = False ve b = True değişkenlerini oluşturun",
      "a or b operatörünü kullanarak kontrol edin",
      "Sonucu sonuc adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "or operatörü herhangi biri true ise true döndürür",
      "sonuc = a or b",
      "Sonuç True olacak"
    ],
    starterCode: `# OR mantıksal operatörü
# a = False
# b = True
# sonuc = ...
# print(sonuc)`,
    testCases: [
      { id: "t1", name: "OR operatörü kullanıldı mı?", description: "or operatörü kullanılmalı", expected: "sonuc = a or b", pattern: "sonuc\\s*=.*a\\s+or\\s+b" },
      { id: "t2", name: "or anahtar sözcüğü var mı?", description: "or mantıksal operatörü", expected: "or", pattern: "\\bor\\b" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(sonuc)", pattern: "print\\s*\\(\\s*sonuc\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-16",
    title: "Mantıksal NOT Operatörü",
    category: "py_operators",
    difficulty: "Orta",
    description: "NOT mantıksal operatörünü kullanın.",
    instructions: [
      "a = True değişkenini oluşturun",
      "not a operatörünü kullanarak tersi alın",
      "Sonucu tersine adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "not operatörü true'yu false'a, false'u true'ya çevirir",
      "tersine = not a",
      "Sonuç False olacak"
    ],
    starterCode: `# NOT mantıksal operatörü
# a = True
# tersine = ...
# print(tersine)`,
    testCases: [
      { id: "t1", name: "NOT operatörü kullanıldı mı?", description: "not operatörü kullanılmalı", expected: "tersine = not a", pattern: "tersine\\s*=.*not\\s+a" },
      { id: "t2", name: "not anahtar sözcüğü var mı?", description: "not mantıksal operatörü", expected: "not", pattern: "\\bnot\\b" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(tersine)", pattern: "print\\s*\\(\\s*tersine\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-17",
    title: "Atama Operatörü",
    category: "py_operators",
    difficulty: "Orta",
    description: "Basit atama operatörü (=) kullanarak değişken tanımlayın.",
    instructions: [
      "isim adında bir değişken oluşturun",
      "'Ali' değerini atayın",
      "yaş adında bir değişken oluşturun",
      "25 değerini atayın",
      "Her ikisini de yazdırın"
    ],
    hints: [
      "= operatörü değer atar",
      "isim = 'Ali'",
      "yaş = 25"
    ],
    starterCode: `# Atama operatörü
# isim = ...
# yaş = ...
# print(isim, yaş)`,
    testCases: [
      { id: "t1", name: "Atama yapıldı mı?", description: "Her iki değişken tanımlanmalı", expected: "isim = 'Ali' ve yaş = 25", pattern: "isim\\s*=.*['\\\"]Ali['\\\"].*yaş\\s*=\\s*25" },
      { id: "t2", name: "= operatörü var mı?", description: "Atama operatörü", expected: "=", pattern: "=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(isim, yaş)", pattern: "print\\s*\\(\\s*isim\\s*,\\s*yaş\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-18",
    title: "Bileşik Atama: +=",
    category: "py_operators",
    difficulty: "Orta",
    description: "Bileşik atama operatörü (+=) kullanın.",
    instructions: [
      "sayac = 5 değişkenini oluşturun",
      "+= operatörünü kullanarak 3 ekleyin",
      "Sonucu yazdırın"
    ],
    hints: [
      "+= operatörü değere değer ekler",
      "sayac += 3 aynı sayac = sayac + 3 demektir",
      "Sonuç 8 olacak"
    ],
    starterCode: `# Bileşik atama +=
# sayac = 5
# sayac += 3
# print(sayac)`,
    testCases: [
      { id: "t1", name: "+= operatörü kullanıldı mı?", description: "+= operatörü kullanılmalı", expected: "sayac += 3", pattern: "sayac\\s*\\+\\=\\s*3" },
      { id: "t2", name: "Sayı eklendi mi?", description: "3 eklenmeli", expected: "3", pattern: "3" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(sayac)", pattern: "print\\s*\\(\\s*sayac\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-19",
    title: "Bileşik Atama: -=",
    category: "py_operators",
    difficulty: "Orta",
    description: "Bileşik atama operatörü (-=) kullanın.",
    instructions: [
      "deger = 20 değişkenini oluşturun",
      "-= operatörünü kullanarak 8 çıkarın",
      "Sonucu yazdırın"
    ],
    hints: [
      "-= operatörü değerden değer çıkarır",
      "deger -= 8 aynı deger = deger - 8 demektir",
      "Sonuç 12 olacak"
    ],
    starterCode: `# Bileşik atama -=
# deger = 20
# deger -= 8
# print(deger)`,
    testCases: [
      { id: "t1", name: "-= operatörü kullanıldı mı?", description: "-= operatörü kullanılmalı", expected: "deger -= 8", pattern: "deger\\s*-\\=\\s*8" },
      { id: "t2", name: "Sayı çıkarıldı mı?", description: "8 çıkarılmalı", expected: "8", pattern: "8" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(deger)", pattern: "print\\s*\\(\\s*deger\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-20",
    title: "Bileşik Atama: *=",
    category: "py_operators",
    difficulty: "Orta",
    description: "Bileşik atama operatörü (*=) kullanın.",
    instructions: [
      "carpan = 4 değişkenini oluşturun",
      "*= operatörünü kullanarak 5 ile çarpın",
      "Sonucu yazdırın"
    ],
    hints: [
      "*= operatörü değeri çarpar",
      "carpan *= 5 aynı carpan = carpan * 5 demektir",
      "Sonuç 20 olacak"
    ],
    starterCode: `# Bileşik atama *=
# carpan = 4
# carpan *= 5
# print(carpan)`,
    testCases: [
      { id: "t1", name: "*= operatörü kullanıldı mı?", description: "*= operatörü kullanılmalı", expected: "carpan *= 5", pattern: "carpan\\s*\\*\\=\\s*5" },
      { id: "t2", name: "Sayı çarpıldı mı?", description: "5 ile çarpılmalı", expected: "5", pattern: "5" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(carpan)", pattern: "print\\s*\\(\\s*carpan\\s*\\)" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "py-op-21",
    title: "Ternary (Üçlü) Operatör",
    category: "py_operators",
    difficulty: "Zor",
    description: "Ternary operatörü (koşul ? değer1 : değer2) kullanın.",
    instructions: [
      "a = 15 ve b = 10 değişkenlerini oluşturun",
      "Ternary operatörü kullanarak en büyüğü bulun",
      "Sonucu max_val adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "Python'da ternary: value_if_true if condition else value_if_false",
      "max_val = a if a > b else b",
      "Sonuç 15 olacak"
    ],
    starterCode: `# Ternary operatörü
# a = 15
# b = 10
# max_val = ...
# print(max_val)`,
    testCases: [
      { id: "t1", name: "if-else kullanıldı mı?", description: "if-else yazılmalı", expected: "max_val = a if a > b else b", pattern: "max_val\\s*=.*\\bif\\b.*\\belse\\b" },
      { id: "t2", name: "Karşılaştırma var mı?", description: "> operatörü olmalı", expected: ">", pattern: ">" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(max_val)", pattern: "print\\s*\\(\\s*max_val\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-22",
    title: "Üyelik Operatörü: in",
    category: "py_operators",
    difficulty: "Zor",
    description: "Üyelik operatörü (in) kullanarak eleman kontrol edin.",
    instructions: [
      "sayilar = [1, 2, 3, 4, 5] listesini oluşturun",
      "in operatörünü kullanarak 3 içinde mi diye kontrol edin",
      "Sonucu icerideMi adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "in operatörü elementin koleksiyonda olup olmadığını kontrol eder",
      "icerideMi = 3 in sayilar",
      "Sonuç True olacak"
    ],
    starterCode: `# Üyelik operatörü: in
# sayilar = [1, 2, 3, 4, 5]
# icerideMi = ...
# print(icerideMi)`,
    testCases: [
      { id: "t1", name: "in operatörü kullanıldı mı?", description: "in operatörü kullanılmalı", expected: "icerideMi = 3 in sayilar", pattern: "icerideMi\\s*=.*3\\s+in\\s+sayilar" },
      { id: "t2", name: "in anahtar sözcüğü var mı?", description: "in üyelik operatörü", expected: "in", pattern: "\\bin\\b" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(icerideMi)", pattern: "print\\s*\\(\\s*icerideMi\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-23",
    title: "Üyelik Operatörü: not in",
    category: "py_operators",
    difficulty: "Zor",
    description: "Not in operatörü kullanarak eleman olmadığını kontrol edin.",
    instructions: [
      "meyveler = ['elma', 'muz', 'kivi'] listesini oluşturun",
      "not in operatörünü kullanarak 'portakal' olup olmadığını kontrol edin",
      "Sonucu yoMu adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "not in operatörü elementin koleksiyonda olmadığını kontrol eder",
      "yoMu = 'portakal' not in meyveler",
      "Sonuç True olacak"
    ],
    starterCode: `# Üyelik operatörü: not in
# meyveler = ['elma', 'muz', 'kivi']
# yoMu = ...
# print(yoMu)`,
    testCases: [
      { id: "t1", name: "not in operatörü kullanıldı mı?", description: "not in operatörü kullanılmalı", expected: "yoMu = 'portakal' not in meyveler", pattern: "yoMu\\s*=.*['\\\"]portakal['\\\"]\\s+not\\s+in\\s+meyveler" },
      { id: "t2", name: "not in var mı?", description: "not in üyelik operatörü", expected: "not in", pattern: "not\\s+in" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(yoMu)", pattern: "print\\s*\\(\\s*yoMu\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-24",
    title: "Kimlik Operatörü: is",
    category: "py_operators",
    difficulty: "Zor",
    description: "Kimlik operatörü (is) kullanarak aynı nesne olup olmadığını kontrol edin.",
    instructions: [
      "a = [1, 2, 3] değişkenini oluşturun",
      "b = a değişkenini oluşturun",
      "is operatörünü kullanarak aynı nesne olup olmadığını kontrol edin",
      "Sonucu aynıMı adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "is operatörü kimliğini kontrol eder",
      "aynıMı = a is b",
      "Sonuç True olacak"
    ],
    starterCode: `# Kimlik operatörü: is
# a = [1, 2, 3]
# b = a
# aynıMı = ...
# print(aynıMı)`,
    testCases: [
      { id: "t1", name: "is operatörü kullanıldı mı?", description: "is operatörü kullanılmalı", expected: "aynıMı = a is b", pattern: "aynıMı\\s*=.*a\\s+is\\s+b" },
      { id: "t2", name: "is anahtar sözcüğü var mı?", description: "is kimlik operatörü", expected: "is", pattern: "\\bis\\b" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(aynıMı)", pattern: "print\\s*\\(\\s*aynıMı\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-op-25",
    title: "Bitwise AND Operatörü",
    category: "py_operators",
    difficulty: "Zor",
    description: "Bitwise AND (&) operatörünü kullanın.",
    instructions: [
      "a = 12 (binary: 1100) ve b = 10 (binary: 1010) değişkenlerini oluşturun",
      "& operatörünü kullanarak bitwise AND işlemini yapın",
      "Sonucu sonuc adında bir değişkene atayın",
      "Yazdırın"
    ],
    hints: [
      "& operatörü bitwise AND işlemini yapar",
      "sonuc = a & b",
      "1100 AND 1010 = 1000 (8 in decimal)"
    ],
    starterCode: `# Bitwise AND operatörü
# a = 12
# b = 10
# sonuc = ...
# print(sonuc)`,
    testCases: [
      { id: "t1", name: "Bitwise AND kullanıldı mı?", description: "Bitwise AND operatörü kullanılmalı", expected: "sonuc = a & b", pattern: "sonuc\\s*=.*a\\s*&\\s*b" },
      { id: "t2", name: "& operatörü var mı?", description: "Bitwise AND operatörü", expected: "&", pattern: "&" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(sonuc)", pattern: "print\\s*\\(\\s*sonuc\\s*\\)" }
    ],
    status: "locked"
  }
];

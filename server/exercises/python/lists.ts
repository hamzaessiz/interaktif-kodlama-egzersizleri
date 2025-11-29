import type { Exercise } from "@shared/schema";

export const pythonListsExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "py-list-1",
    title: "Liste Oluşturma",
    category: "py_lists",
    difficulty: "Kolay",
    description: "Basit bir liste oluşturun.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5] listesini oluşturun",
      "Listeyi yazdırın"
    ],
    hints: [
      "Köşeli parantez kullanın",
      "Elemanları virgülle ayırın",
      "Herhangi türde olabilirler"
    ],
    starterCode: `# Liste oluşturma
# sayılar = [1, 2, 3, 4, 5]
# print(sayılar)`,
    testCases: [
      { id: "t1", name: "Liste oluşturuldu mu?", description: "Liste olmalı", expected: "[1, 2, 3, 4, 5]", pattern: "\\[\\s*1\\s*,\\s*2\\s*,\\s*3\\s*,\\s*4\\s*,\\s*5\\s*\\]" },
      { id: "t2", name: "Değişken atandı mı?", description: "sayılar değişkenine atanmalı", expected: "sayılar =", pattern: "sayılar\\s*=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(sayılar)", pattern: "print\\s*\\(\\s*sayılar\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-list-2",
    title: "Liste Elemanına Erişme",
    category: "py_lists",
    difficulty: "Kolay",
    description: "Liste elemanına indeks ile erişin.",
    instructions: [
      "meyveler = ['elma', 'muz', 'mango']",
      "İlk elemanı (indeks 0) alıp yazdırın",
      "Son elemanı (indeks -1) alıp yazdırın"
    ],
    hints: [
      "liste[0] ilk elemanı döndürür",
      "liste[-1] son elemanı döndürür",
      "İndeksler 0 ile başlar"
    ],
    starterCode: `# Liste elemanına erişme
# meyveler = ['elma', 'muz', 'mango']
# print(meyveler[0])
# print(meyveler[-1])`,
    testCases: [
      { id: "t1", name: "İlk eleman erişim var mı?", description: "[0] ile ilk erişim", expected: "meyveler[0]", pattern: "meyveler\\s*\\[\\s*0\\s*\\]" },
      { id: "t2", name: "Son eleman erişim var mı?", description: "[-1] ile son erişim", expected: "meyveler[-1]", pattern: "meyveler\\s*\\[\\s*-1\\s*\\]" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuçlar yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-3",
    title: "Liste Slicing",
    category: "py_lists",
    difficulty: "Kolay",
    description: "Liste slicing kullanarak kısım alın.",
    instructions: [
      "rakamlar = [1, 2, 3, 4, 5, 6]",
      "rakamlar[1:4] kullanarak 2, 3, 4 alın"
    ],
    hints: [
      "[başlangıç:bitiş] şeklinde yazılır",
      "Başlangıç dahil, bitiş hariç",
      "[1:4] indeks 1, 2, 3 döndürür"
    ],
    starterCode: `# Liste slicing
# rakamlar = [1, 2, 3, 4, 5, 6]
# parça = rakamlar[1:4]
# print(parça)`,
    testCases: [
      { id: "t1", name: "Slice operatörü var mı?", description: "[1:4] slicing olmalı", expected: "[1:4]", pattern: "\\[\\s*1\\s*:\\s*4\\s*\\]" },
      { id: "t2", name: "Değişkene atandı mı?", description: "parça değişkenine atanmalı", expected: "parça =", pattern: "parça\\s*=" },
      { id: "t3", name: "Yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(parça)", pattern: "print\\s*\\(\\s*parça\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-list-4",
    title: "append() - Eleman Ekleme",
    category: "py_lists",
    difficulty: "Kolay",
    description: "append() ile listeye eleman ekleyin.",
    instructions: [
      "renkler = ['kırmızı', 'yeşil'] listesi oluşturun",
      "append() ile 'mavi' ekleyin",
      "Sonuç listesi yazdırın"
    ],
    hints: [
      "liste.append(eleman)",
      "Elemanı listenin sonuna ekler",
      "Listeyi değiştirir"
    ],
    starterCode: `# append()
# renkler = ['kırmızı', 'yeşil']
# renkler.append('mavi')
# print(renkler)`,
    testCases: [
      { id: "t1", name: "append metodu var mı?", description: "append() ile eleman eklenmeli", expected: "append('mavi')", pattern: "append\\s*\\(\\s*['\\\"]mavi['\\\"]\\s*\\)" },
      { id: "t2", name: "Liste tanımlı mı?", description: "renkler listesi olmalı", expected: "renkler =", pattern: "renkler\\s*=" },
      { id: "t3", name: "Sonuç yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(renkler)", pattern: "print\\s*\\(\\s*renkler\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-list-5",
    title: "extend() - Birden Fazla Eleman",
    category: "py_lists",
    difficulty: "Kolay",
    description: "extend() ile birden fazla eleman ekleyin.",
    instructions: [
      "liste1 = [1, 2, 3]",
      "liste2 = [4, 5, 6]",
      "extend() ile liste2'yi liste1'e ekleyin"
    ],
    hints: [
      "liste1.extend(liste2)",
      "Tüm elemanları birbirine ekler",
      "append() tek eleman ekler"
    ],
    starterCode: `# extend()
# liste1 = [1, 2, 3]
# liste2 = [4, 5, 6]
# liste1.extend(liste2)
# print(liste1)`,
    testCases: [
      { id: "t1", name: "extend metodu var mı?", description: "extend() ile liste birleştirilmeli", expected: "extend(liste2)", pattern: "extend\\s*\\(\\s*liste2\\s*\\)" },
      { id: "t2", name: "İki liste tanımlı mı?", description: "liste1 ve liste2 olmalı", expected: "liste1 =", pattern: "liste1\\s*=.*liste2\\s*=" },
      { id: "t3", name: "Sonuç yazdırılıyor mu?", description: "print() ile yazdırılmalı", expected: "print(liste1)", pattern: "print\\s*\\(\\s*liste1\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-list-6",
    title: "insert() - Pozisyona Ekleme",
    category: "py_lists",
    difficulty: "Kolay",
    description: "insert() ile belirli pozisyona eleman ekleyin.",
    instructions: [
      "harfler = ['a', 'b', 'd']",
      "insert(2, 'c') ile pozisyon 2'ye 'c' ekleyin"
    ],
    hints: [
      "liste.insert(indeks, eleman)",
      "Belirli konuma yerleştirir",
      "Sonraki elemanları ileri kaydırır"
    ],
    starterCode: `# insert()
# harfler = ['a', 'b', 'd']
# harfler.insert(2, 'c')
# print(harfler)`,
    testCases: [
      { id: "t1", name: "insert kullanıldı mı?", description: "insert() metodu", expected: "insert(", pattern: "insert\\s*\\(" },
      { id: "t2", name: "İndeks var mı?", description: "Pozisyon belirtilmeli", expected: "2", pattern: "insert\\s*\\(\\s*2\\s*," },
      { id: "t3", name: "Eleman var mı?", description: "Eklenecek eleman", expected: "'c'", pattern: "['\\\"]c['\\\"]" }
    ],
    status: "locked"
  },
  {
    id: "py-list-7",
    title: "remove() - Eleman Kaldırma",
    category: "py_lists",
    difficulty: "Kolay",
    description: "remove() ile eleman kaldırın.",
    instructions: [
      "meyveler = ['elma', 'muz', 'mango']",
      "remove('muz') ile 'muz'ı kaldırın"
    ],
    hints: [
      "liste.remove(değer)",
      "İlk eşleşmeyi kaldırır",
      "Değer yoksa hata verir"
    ],
    starterCode: `# remove()
# meyveler = ['elma', 'muz', 'mango']
# meyveler.remove('muz')
# print(meyveler)`,
    testCases: [
      { id: "t1", name: "remove kullanıldı mı?", description: "remove() metodu", expected: "remove(", pattern: "remove\\s*\\(" },
      { id: "t2", name: "Kaldırılacak eleman var mı?", description: "'muz' kaldırılmalı", expected: "'muz'", pattern: "['\\\"]muz['\\\"]" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-8",
    title: "pop() - İndekse Göre Kaldırma",
    category: "py_lists",
    difficulty: "Kolay",
    description: "pop() ile indekse göre eleman kaldırın.",
    instructions: [
      "sayılar = [10, 20, 30, 40]",
      "pop(2) ile indeks 2'deki 30'u kaldırıp döndürün"
    ],
    hints: [
      "liste.pop(indeks)",
      "Son eleman pop() yalnız olarak çağrılınca",
      "Silinen elemanı döndürür"
    ],
    starterCode: `# pop()
# sayılar = [10, 20, 30, 40]
# çıkarılan = sayılar.pop(2)
# print(çıkarılan)
# print(sayılar)`,
    testCases: [
      { id: "t1", name: "pop kullanıldı mı?", description: "pop() metodu", expected: "pop(", pattern: "pop\\s*\\(" },
      { id: "t2", name: "İndeks var mı?", description: "Silinecek indeks", expected: "2", pattern: "pop\\s*\\(\\s*2\\s*\\)" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-9",
    title: "index() - Elemana Göre İndeks",
    category: "py_lists",
    difficulty: "Kolay",
    description: "index() ile elemanın indeksini bulun.",
    instructions: [
      "renkler = ['kırmızı', 'yeşil', 'mavi']",
      "index('yeşil') ile 'yeşil'in indeksini bulun"
    ],
    hints: [
      "liste.index(değer)",
      "İlk eşleşmenin indeksini döndürür",
      "Yoksa hata verir"
    ],
    starterCode: `# index()
# renkler = ['kırmızı', 'yeşil', 'mavi']
# indeks = renkler.index('yeşil')
# print(indeks)`,
    testCases: [
      { id: "t1", name: "index kullanıldı mı?", description: "index() metodu", expected: "index(", pattern: "index\\s*\\(" },
      { id: "t2", name: "Aranacak eleman var mı?", description: "'yeşil' aranmalı", expected: "'yeşil'", pattern: "['\\\"]yeşil['\\\"]" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-10",
    title: "sort() - Listeyi Sıralama",
    category: "py_lists",
    difficulty: "Kolay",
    description: "sort() ile listeyi sıralayın.",
    instructions: [
      "sayılar = [3, 1, 4, 1, 5, 9]",
      "sort() ile listeyi sıralayın (küçükten büyüğe)"
    ],
    hints: [
      "liste.sort()",
      "Listeyi değiştirir",
      "sorted() yeni liste döndürür"
    ],
    starterCode: `# sort()
# sayılar = [3, 1, 4, 1, 5, 9]
# sayılar.sort()
# print(sayılar)`,
    testCases: [
      { id: "t1", name: "sort kullanıldı mı?", description: "sort() metodu", expected: "sort(", pattern: "sort\\s*\\(" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "py-list-11",
    title: "reverse() - Listeyi Tersine Çevirme",
    category: "py_lists",
    difficulty: "Orta",
    description: "reverse() ile listeyi tersine çevirin.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5]",
      "reverse() ile listeyi tersine çevirin"
    ],
    hints: [
      "liste.reverse()",
      "Listeyi değiştirir",
      "reversed() iterator döndürür"
    ],
    starterCode: `# reverse()
# sayılar = [1, 2, 3, 4, 5]
# sayılar.reverse()
# print(sayılar)`,
    testCases: [
      { id: "t1", name: "reverse kullanıldı mı?", description: "reverse() metodu", expected: "reverse(", pattern: "reverse\\s*\\(" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-12",
    title: "count() - Eleman Sayısı",
    category: "py_lists",
    difficulty: "Orta",
    description: "count() ile eleman sayısını bulun.",
    instructions: [
      "sayılar = [1, 2, 2, 3, 2, 4]",
      "count(2) ile 2'nin kaç kez tekrarlandığını bulun"
    ],
    hints: [
      "liste.count(değer)",
      "Belirli elemanın kaç kez geçtiğini döndürür",
      "Yoksa 0 döndürür"
    ],
    starterCode: `# count()
# sayılar = [1, 2, 2, 3, 2, 4]
# tekrar = sayılar.count(2)
# print(tekrar)`,
    testCases: [
      { id: "t1", name: "count kullanıldı mı?", description: "count() metodu", expected: "count(", pattern: "count\\s*\\(" },
      { id: "t2", name: "Sayılan eleman var mı?", description: "2 sayılmalı", expected: "count(2)", pattern: "count\\s*\\(\\s*2\\s*\\)" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-13",
    title: "clear() - Listeyi Temizleme",
    category: "py_lists",
    difficulty: "Orta",
    description: "clear() ile listeyi tamamen boşaltın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5]",
      "clear() ile tüm elemanları kaldırın"
    ],
    hints: [
      "liste.clear()",
      "Tüm elemanları siler",
      "Boş liste kalır"
    ],
    starterCode: `# clear()
# sayılar = [1, 2, 3, 4, 5]
# sayılar.clear()
# print(sayılar)`,
    testCases: [
      { id: "t1", name: "clear kullanıldı mı?", description: "clear() metodu", expected: "clear(", pattern: "clear\\s*\\(" },
      { id: "t2", name: "Liste tanımlı mı?", description: "sayılar listesi", expected: "sayılar", pattern: "sayılar\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-14",
    title: "copy() - Listeyi Kopyalama",
    category: "py_lists",
    difficulty: "Orta",
    description: "copy() ile listeyi kopyalayın.",
    instructions: [
      "liste1 = [1, 2, 3]",
      "liste2 = liste1.copy() ile kopyalayın",
      "Bağımsız bir kopya oluşturun"
    ],
    hints: [
      "liste.copy()",
      "Derin kopyalama değildir",
      "= operatörü referans oluşturur"
    ],
    starterCode: `# copy()
# liste1 = [1, 2, 3]
# liste2 = liste1.copy()
# liste2.append(4)
# print(liste1, liste2)`,
    testCases: [
      { id: "t1", name: "copy kullanıldı mı?", description: "copy() metodu", expected: "copy(", pattern: "copy\\s*\\(" },
      { id: "t2", name: "İki liste var mı?", description: "liste1 ve liste2", expected: "liste2", pattern: "liste2\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-15",
    title: "List Comprehension - Dönüştürme",
    category: "py_lists",
    difficulty: "Orta",
    description: "List comprehension ile listeyi dönüştürün.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5]",
      "Kareleri yeni listeye ekleyin",
      "[x**2 for x in liste] yapısını kullanın"
    ],
    hints: [
      "[ifade for eleman in liste]",
      "Döngüyü tek satırda yazılı",
      "Orijinal listeyi değiştirmez"
    ],
    starterCode: `# List comprehension
# sayılar = [1, 2, 3, 4, 5]
# kareler = [x**2 for x in sayılar]
# print(kareler)`,
    testCases: [
      { id: "t1", name: "List comprehension var mı?", description: "Comprehension olmalı", expected: "[", pattern: "\\[.*for.*\\]" },
      { id: "t2", name: "Dönüştürme var mı?", description: "x**2 ile kare alma", expected: "**2", pattern: "\\*\\*2|\\^2" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-16",
    title: "List Comprehension - Koşulu ile",
    category: "py_lists",
    difficulty: "Orta",
    description: "Koşulu ile list comprehension kullanın.",
    instructions: [
      "sayılar = [1, 2, 3, 4, 5, 6, 7, 8]",
      "Sadece çift sayıları seçin",
      "[x for x in liste if x % 2 == 0]"
    ],
    hints: [
      "[ifade for eleman in liste if koşul]",
      "Koşulu sonuna eklenir",
      "Filtre işlevi yapar"
    ],
    starterCode: `# List comprehension - koşul
# sayılar = [1, 2, 3, 4, 5, 6, 7, 8]
# çiftler = [x for x in sayılar if x % 2 == 0]
# print(çiftler)`,
    testCases: [
      { id: "t1", name: "if var mı?", description: "Koşul olmalı", expected: "if", pattern: "\\[.*if.*\\]" },
      { id: "t2", name: "Koşul doğru mu?", description: "% 2 == 0 çift sayısı", expected: "%", pattern: "%\\s*2\\s*==\\s*0" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-17",
    title: "zip() - Listeleri Birleştirme",
    category: "py_lists",
    difficulty: "Orta",
    description: "zip() ile iki listeyi eşleştirin.",
    instructions: [
      "adlar = ['Ali', 'Ayşe', 'Can']",
      "yaşlar = [25, 23, 26]",
      "zip() ile çiftler oluşturun"
    ],
    hints: [
      "list(zip(liste1, liste2))",
      "Eş zamanl oğeler birleştirir",
      "Daha kısa list'te durur"
    ],
    starterCode: `# zip()
# adlar = ['Ali', 'Ayşe', 'Can']
# yaşlar = [25, 23, 26]
# çiftler = list(zip(adlar, yaşlar))
# print(çiftler)`,
    testCases: [
      { id: "t1", name: "zip kullanıldı mı?", description: "zip() fonksiyonu", expected: "zip(", pattern: "zip\\s*\\(" },
      { id: "t2", name: "İki liste var mı?", description: "adlar ve yaşlar", expected: "adlar", pattern: "adlar\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-18",
    title: "all() ve any() - Liste Kontrolü",
    category: "py_lists",
    difficulty: "Orta",
    description: "all() ve any() ile liste kontrol edin.",
    instructions: [
      "çiftler = [2, 4, 6, 8]",
      "all(x % 2 == 0) tüm çift mi?",
      "any(x % 2 == 1) en az biri tek mi?"
    ],
    hints: [
      "all(koşul for x in liste)",
      "any(koşul for x in liste)",
      "Boolean döndürür"
    ],
    starterCode: `# all() ve any()
# çiftler = [2, 4, 6, 8]
# print(all(x % 2 == 0 for x in çiftler))
# print(any(x % 2 == 1 for x in çiftler))`,
    testCases: [
      { id: "t1", name: "all veya any kullanıldı mı?", description: "Kontrol fonksiyonu", expected: "all", pattern: "all\\s*\\(|any\\s*\\(" },
      { id: "t2", name: "Generator expression var mı?", description: "for x in liste", expected: "for", pattern: "for\\s+" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-19",
    title: "sum(), min(), max()",
    category: "py_lists",
    difficulty: "Orta",
    description: "sum(), min(), max() fonksiyonlarını kullanın.",
    instructions: [
      "sayılar = [5, 2, 8, 1, 9]",
      "sum() ile topla",
      "min() ve max() ile min ve max bul"
    ],
    hints: [
      "sum(liste) tümünü toplar",
      "min(liste) en küçüğü döndürür",
      "max(liste) en büyüğü döndürür"
    ],
    starterCode: `# sum(), min(), max()
# sayılar = [5, 2, 8, 1, 9]
# print(sum(sayılar))
# print(min(sayılar))
# print(max(sayılar))`,
    testCases: [
      { id: "t1", name: "sum kullanıldı mı?", description: "sum() fonksiyonu", expected: "sum(", pattern: "sum\\s*\\(" },
      { id: "t2", name: "min() ve max() var mı?", description: "min() ve max() fonksiyonları", expected: "min", pattern: "min\\s*\\(|max\\s*\\(" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-20",
    title: "Nested List - İçiçe Listeler",
    category: "py_lists",
    difficulty: "Orta",
    description: "İçiçe listeler oluşturun ve erişin.",
    instructions: [
      "matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]",
      "[0][1] ile 2'ye erişin",
      "Tüm elemanları yazdırın"
    ],
    hints: [
      "liste[satır][sütun] şeklinde",
      "İçiçe döngü ile tümü erişilebilir",
      "2D array benzeri"
    ],
    starterCode: `# Nested list
# matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
# print(matrix[0][1])
# for satır in matrix:
#     for hücre in satır:
#         print(hücre, end=' ')`,
    testCases: [
      { id: "t1", name: "Nested erişim var mı?", description: "İçiçe erişim", expected: "[[", pattern: "\\[\\d+\\]\\[\\d+\\]" },
      { id: "t2", name: "İçiçe döngü var mı?", description: "for döngüsü", expected: "for", pattern: "for.*for" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "py-list-21",
    title: "Listelerin Derin Kopyası",
    category: "py_lists",
    difficulty: "Zor",
    description: "Derin kopyalama (deep copy) yapın.",
    instructions: [
      "import copy",
      "matrix = [[1, 2], [3, 4]]",
      "copy.deepcopy() ile derin kopyalayın"
    ],
    hints: [
      "copy.copy() yüzeysel kopyalama",
      "copy.deepcopy() derin kopyalama",
      "İçiçe yapılarda önemli"
    ],
    starterCode: `# Deep copy
# import copy
# matrix = [[1, 2], [3, 4]]
# matrix_kopya = copy.deepcopy(matrix)
# matrix_kopya[0][0] = 99
# print(matrix, matrix_kopya)`,
    testCases: [
      { id: "t1", name: "deepcopy kullanıldı mı?", description: "deepcopy() metodu", expected: "deepcopy", pattern: "deepcopy" },
      { id: "t2", name: "import var mı?", description: "copy modülü import", expected: "import copy", pattern: "import\\s+copy" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-22",
    title: "List Slicing İleri Seviye",
    category: "py_lists",
    difficulty: "Zor",
    description: "İleri seviye slicing yapın.",
    instructions: [
      "liste = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]",
      "liste[::2] adım2 ile al",
      "liste[::-1] tersini al"
    ],
    hints: [
      "[başlangıç:bitiş:adım]",
      "[::2] çift indekslileri",
      "[::-1] tersini alır"
    ],
    starterCode: `# Advanced slicing
# liste = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
# print(liste[::2])
# print(liste[::-1])
# print(liste[1:7:2])`,
    testCases: [
      { id: "t1", name: "Adım var mı?", description: "Slice adımı olmalı", expected: ":", pattern: ":\\d+\\]|::-" },
      { id: "t2", name: "Negatif indeks var mı?", description: "[::-1] ters alma", expected: "::-1", pattern: "::-1" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-23",
    title: "List'i Düzleştirme",
    category: "py_lists",
    difficulty: "Zor",
    description: "İçiçe listeyi düzleştirin.",
    instructions: [
      "matrix = [[1, 2], [3, 4], [5, 6]]",
      "Tüm elemanları tek listeye koyun",
      "List comprehension kullanın"
    ],
    hints: [
      "[x for satır in matrix for x in satır]",
      "İçiçe comprehension",
      "Dış döngü önce"
    ],
    starterCode: `# Listeleri düzleştirme
# matrix = [[1, 2], [3, 4], [5, 6]]
# düz = [x for satır in matrix for x in satır]
# print(düz)`,
    testCases: [
      { id: "t1", name: "İçiçe for var mı?", description: "İçiçe comprehension", expected: "for", pattern: "for.*for" },
      { id: "t2", name: "matrix var mı?", description: "İçiçe liste", expected: "matrix", pattern: "matrix\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-24",
    title: "Listeyi Sıralama - Özel Anahtar",
    category: "py_lists",
    difficulty: "Zor",
    description: "Özel anahtar ile listeyi sıralayın.",
    instructions: [
      "isimler = ['Ali', 'Can', 'Ayşe']",
      "sorted() ile uzunluğa göre sıralayın",
      "key=len kullanın"
    ],
    hints: [
      "sorted(liste, key=fonksiyon)",
      "key belirtir nasıl karşılaştırılacağını",
      "Lambda da kullanılabilir"
    ],
    starterCode: `# Sıralama - özel anahtar
# isimler = ['Ali', 'Can', 'Ayşe']
# sıralı = sorted(isimler, key=len)
# print(sıralı)`,
    testCases: [
      { id: "t1", name: "key kullanıldı mı?", description: "key parametresi", expected: "key", pattern: "key\\s*=" },
      { id: "t2", name: "sorted() var mı?", description: "sorted() fonksiyonu", expected: "sorted(", pattern: "sorted\\s*\\(" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-list-25",
    title: "List ile Veri Filtreleme",
    category: "py_lists",
    difficulty: "Zor",
    description: "Listeyi filter() ve lambda ile işleyin.",
    instructions: [
      "veri = [1, 2, 3, 4, 5, 6, 7, 8]",
      "filter() ile 4'den büyük olanları al",
      "List comprehension ile de dene"
    ],
    hints: [
      "list(filter(lambda x: x > 4, liste))",
      "[x for x in liste if x > 4]",
      "İkisi eşdeğer"
    ],
    starterCode: `# Filtreleme
# veri = [1, 2, 3, 4, 5, 6, 7, 8]
# büyükler = list(filter(lambda x: x > 4, veri))
# print(büyükler)`,
    testCases: [
      { id: "t1", name: "filter kullanıldı mı?", description: "filter() fonksiyonu", expected: "filter", pattern: "filter" },
      { id: "t2", name: "lambda var mı?", description: "lambda fonksiyonu", expected: "lambda", pattern: "lambda" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  }
];

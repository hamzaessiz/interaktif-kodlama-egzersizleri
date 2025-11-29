import type { Exercise } from "@shared/schema";

export const pythonFunctionsExercises: Exercise[] = [
  // KOLAY (EASY) - 10 exercises
  {
    id: "py-func-1",
    title: "Basit Fonksiyon",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Basit bir fonksiyon tanımlayın.",
    instructions: [
      "merhaba() adında bir fonksiyon oluşturun",
      "Fonksiyon 'Merhaba' yazdırsın",
      "Fonksiyonu çağırın"
    ],
    hints: [
      "def fonksiyon_adı():",
      "İçeriyi yazın",
      "Fonksiyonu çağırmak için adını yazın ve () ekleyin"
    ],
    starterCode: `# Basit fonksiyon
# def merhaba():
#     print('Merhaba')
#
# merhaba()`,
    testCases: [
      { id: "t1", name: "def tanımı var mı?", description: "def ile merhaba fonksiyonu tanımlanmalı", expected: "def merhaba", pattern: "def\\s+merhaba" },
      { id: "t2", name: "Fonksiyon çağrılıyor mu?", description: "merhaba() ile çağırılmalı", expected: "merhaba()", pattern: "merhaba\\s*\\(\\s*\\)" },
      { id: "t3", name: "print kullanılıyor mu?", description: "print ile çıktı olmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-2",
    title: "Parametre ile Fonksiyon",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Parametre alan bir fonksiyon yazın.",
    instructions: [
      "topla(a, b) fonksiyonunu oluşturun",
      "İki parametre alır",
      "Parametre sayılarını toplayıp yazdırın"
    ],
    hints: [
      "def topla(a, b):",
      "Parametreler virgülle ayrılır",
      "print(a + b)"
    ],
    starterCode: `# Parametre ile fonksiyon
# def topla(a, b):
#     print(a + b)
#
# topla(5, 3)`,
    testCases: [
      { id: "t1", name: "Parametre var mı?", description: "İki parametre (a, b) olmalı", expected: "def topla(a, b)", pattern: "def\\s+topla\\s*\\(\\s*a\\s*,\\s*b\\s*\\)" },
      { id: "t2", name: "Fonksiyon çağrılıyor mu?", description: "topla() ile çağırılmalı", expected: "topla(", pattern: "topla\\s*\\(" },
      { id: "t3", name: "Toplama işlemi var mı?", description: "a + b toplanmalı", expected: "+", pattern: "a\\s*\\+\\s*b" }
    ],
    status: "locked"
  },
  {
    id: "py-func-3",
    title: "return İfadesi",
    category: "py_functions",
    difficulty: "Kolay",
    description: "return kullanarak değer döndürün.",
    instructions: [
      "çarp(x, y) fonksiyonunu oluşturun",
      "x * y'yi return ile döndürün",
      "Sonucu değişkene atayıp yazdırın"
    ],
    hints: [
      "return sonucu döndürür",
      "sonuc = çarp(4, 5)",
      "print(sonuc)"
    ],
    starterCode: `# return ifadesi
# def çarp(x, y):
#     return x * y
#
# sonuc = çarp(4, 5)
# print(sonuc)`,
    testCases: [
      { id: "t1", name: "return var mı?", description: "return ile sonuç döndürülmeli", expected: "return", pattern: "return\\s+x\\s*\\*\\s*y" },
      { id: "t2", name: "Fonksiyon çağrılıyor mu?", description: "çarp() çağrılmalı", expected: "çarp(", pattern: "çarp\\s*\\(" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-4",
    title: "Varsayılan Parametre",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Varsayılan parametre değeri belirleyin.",
    instructions: [
      "selamla(isim='Dünya') fonksiyonunu oluşturun",
      "Parametrenin varsayılan değeri 'Dünya'",
      "Farklı parametre ile çağırın"
    ],
    hints: [
      "def selamla(isim='Dünya'):",
      "Parametre belirtilmezse varsayılan kullanılır",
      "selamla() ve selamla('Ali')"
    ],
    starterCode: `# Varsayılan parametre
# def selamla(isim='Dünya'):
#     print(f'Merhaba {isim}')
#
# selamla()
# selamla('Ali')`,
    testCases: [
      { id: "t1", name: "Varsayılan değer var mı?", description: "Varsayılan parametre olmalı", expected: "isim='Dünya'", pattern: "isim\\s*=\\s*['\\\"]Dünya['\\\"]" },
      { id: "t2", name: "Fonksiyon çağrılıyor mu?", description: "selamla() ve selamla('Ali') ile çağrılmalı", expected: "selamla(", pattern: "selamla\\s*\\(" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-5",
    title: "Çoklu return",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Birden fazla değer return edin.",
    instructions: [
      "topla_çıkar(a, b) fonksiyonunu oluşturun",
      "Toplamı ve farkı return edin",
      "Tuple şeklinde döndürün"
    ],
    hints: [
      "return a + b, a - b",
      "Tuple olarak döner",
      "t, ç = topla_çıkar(10, 3)"
    ],
    starterCode: `# Çoklu return
# def topla_çıkar(a, b):
#     return a + b, a - b
#
# toplam, fark = topla_çıkar(10, 3)
# print(toplam, fark)`,
    testCases: [
      { id: "t1", name: "return ile çoklu değer var mı?", description: "return a + b, a - b şeklinde olmalı", expected: "return", pattern: "return\\s+a\\s*\\+\\s*b\\s*,\\s*a\\s*-\\s*b" },
      { id: "t2", name: "Tuple unpacking var mı?", description: "toplam, fark = ... şeklinde atama olmalı", expected: "toplam, fark =", pattern: "toplam\\s*,\\s*fark\\s*=" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-6",
    title: "Fonksiyon içinde Fonksiyon Çağırma",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Bir fonksiyondan başka fonksiyon çağırın.",
    instructions: [
      "get_square(x) fonksiyonunu oluşturun",
      "İçinde multiply(x, x) çağırın",
      "multiply() fonksiyonunu da tanımlayın"
    ],
    hints: [
      "def multiply(a, b): return a * b",
      "def get_square(x): return multiply(x, x)",
      "Fonksiyonlar birbirini çağırabilir"
    ],
    starterCode: `# Fonksiyon içinde fonksiyon
# def multiply(a, b):
#     return a * b
#
# def get_square(x):
#     return multiply(x, x)
#
# print(get_square(5))`,
    testCases: [
      { id: "t1", name: "Fonksiyon çağırılıyor mu?", description: "Fonksiyon içinden çağrı", expected: "multiply(", pattern: "multiply\\s*\\(" },
      { id: "t2", name: "def multiply var mı?", description: "multiply fonksiyonu tanımlı", expected: "def multiply", pattern: "def\\s+multiply" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-7",
    title: "*args - Değişken Sayıda Parametre",
    category: "py_functions",
    difficulty: "Kolay",
    description: "*args kullanarak değişken sayıda parametre alın.",
    instructions: [
      "topla_hepsi(*args) fonksiyonunu oluşturun",
      "Tüm parametreleri toplayan fonksiyon",
      "sum(args) kullanın"
    ],
    hints: [
      "*args değişken sayıda parametre",
      "def topla_hepsi(*args):",
      "sum(args) tümünü toplar"
    ],
    starterCode: `# *args
# def topla_hepsi(*args):
#     return sum(args)
#
# print(topla_hepsi(1, 2, 3, 4, 5))`,
    testCases: [
      { id: "t1", name: "*args kullanıldı mı?", description: "*args olmalı", expected: "*", pattern: "\\*args" },
      { id: "t2", name: "sum() fonksiyonu var mı?", description: "sum ile toplama", expected: "sum(", pattern: "sum\\s*\\(" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-8",
    title: "**kwargs - Anahtar Parametreler",
    category: "py_functions",
    difficulty: "Kolay",
    description: "**kwargs kullanarak anahtar parametreler alın.",
    instructions: [
      "yazdir_bilgi(**kwargs) fonksiyonunu oluşturun",
      "kwargs sözlüğündeki anahtarları ve değerleri yazdırın",
      "for k, v in kwargs.items(): yapısı kullanın"
    ],
    hints: [
      "**kwargs anahtar parametreleri sözlük olarak alır",
      "for anahtar, değer in kwargs.items():",
      "yazdir_bilgi(ad='Ali', yaş=25)"
    ],
    starterCode: `# **kwargs
# def yazdir_bilgi(**kwargs):
#     for k, v in kwargs.items():
#         print(f'{k}: {v}')
#
# yazdir_bilgi(ad='Ali', yaş=25)`,
    testCases: [
      { id: "t1", name: "**kwargs kullanıldı mı?", description: "**kwargs olmalı", expected: "**", pattern: "\\*\\*kwargs" },
      { id: "t2", name: "for döngüsü var mı?", description: "kwargs.items() ile döngü", expected: "for", pattern: "for.*items" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Çıktı yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-9",
    title: "Docstring - Fonksiyon Belgesi",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Docstring yazarak fonksiyon belgesi oluşturun.",
    instructions: [
      "Bir fonksiyon oluşturun",
      "Docstring ekleyin ('''...''')",
      "Ne yaptığını açıklayın"
    ],
    hints: [
      "\"\"\"Docstring buraya\"\"\"",
      "Fonksiyonun hemen altına yazılır",
      "help(fonksiyon) ile görüntülenebilir"
    ],
    starterCode: `# Docstring
# def bölme(a, b):
#     \"\"\"İki sayıyı bölen fonksiyon\"\"\"
#     return a / b
#
# help(bölme)`,
    testCases: [
      { id: "t1", name: "Docstring var mı?", description: "Docstring olmalı", expected: "\"\"\"", pattern: "\"\"\"" },
      { id: "t2", name: "return var mı?", description: "Sonuç döndürülmeli", expected: "return", pattern: "return" },
      { id: "t3", name: "help() var mı?", description: "help() ile belgeler", expected: "help(", pattern: "help\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-10",
    title: "Lambda Fonksiyonu",
    category: "py_functions",
    difficulty: "Kolay",
    description: "Lambda fonksiyon yazın.",
    instructions: [
      "Lambda ile basit bir fonksiyon oluşturun",
      "lambda x: x * 2 yapısı",
      "Sonucu değişkene atayıp çağırın"
    ],
    hints: [
      "lambda parametreler: ifade",
      "Tek satırlık anonim fonksiyon",
      "kare = lambda x: x ** 2"
    ],
    starterCode: `# Lambda fonksiyonu
# kare = lambda x: x ** 2
# print(kare(5))`,
    testCases: [
      { id: "t1", name: "lambda kullanıldı mı?", description: "lambda olmalı", expected: "lambda", pattern: "lambda" },
      { id: "t2", name: "Değişkene atanıyor mu?", description: "kare = lambda", expected: "=", pattern: "=\\s*lambda" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ORTA (MEDIUM) - 10 exercises
  {
    id: "py-func-11",
    title: "Recursive Fonksiyon",
    category: "py_functions",
    difficulty: "Orta",
    description: "Recursive (özyinelemeli) fonksiyon yazın.",
    instructions: [
      "faktöryel(n) fonksiyonunu oluşturun",
      "Kendini çağırarak faktöryeli hesaplayın",
      "Base case: n == 1 return 1"
    ],
    hints: [
      "if n == 1: return 1",
      "else: return n * faktöryel(n-1)",
      "Sonsuz döngüyü önlemek için base case gerekli"
    ],
    starterCode: `# Recursive fonksiyon
# def faktöryel(n):
#     if n == 1:
#         return 1
#     else:
#         return n * faktöryel(n - 1)
#
# print(faktöryel(5))`,
    testCases: [
      { id: "t1", name: "Özyineleme var mı?", description: "Kendini çağırmalı", expected: "faktöryel(", pattern: "faktöryel\\s*\\(" },
      { id: "t2", name: "if koşulu var mı?", description: "Base case (n == 1)", expected: "if", pattern: "if\\s+n\\s*==" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-12",
    title: "Decorator - Temel",
    category: "py_functions",
    difficulty: "Orta",
    description: "Basit bir decorator yazın.",
    instructions: [
      "@dekoratör şeklinde bir fonksiyon yazın",
      "Başka fonksiyonu sarmalayın",
      "Çalışmadan önce ve sonra mesaj yazdırın"
    ],
    hints: [
      "def dekoratör(func):",
      "def wrapper(*args, **kwargs):",
      "@dekoratör kullanarak uygulanır"
    ],
    starterCode: `# Decorator
# def dekoratör(func):
#     def wrapper(*args, **kwargs):
#         print('Başlıyor...')
#         result = func(*args, **kwargs)
#         print('Bitti!')
#         return result
#     return wrapper
#
# @dekoratör
# def merhaba():
#     print('Merhaba')
#
# merhaba()`,
    testCases: [
      { id: "t1", name: "Decorator var mı?", description: "@ ile decorator", expected: "@", pattern: "@" },
      { id: "t2", name: "def wrapper var mı?", description: "Wrapper fonksiyonu", expected: "def wrapper", pattern: "def\\s+wrapper" },
      { id: "t3", name: "return func var mı?", description: "wrapper döndürülmeli", expected: "return", pattern: "return" }
    ],
    status: "locked"
  },
  {
    id: "py-func-13",
    title: "Closure - Fonksiyonları Birleştirme",
    category: "py_functions",
    difficulty: "Orta",
    description: "Closure kullanarak fonksiyon oluşturun.",
    instructions: [
      "dış_fonksiyon(x) oluşturun",
      "İç fonksiyon iç_fonksiyon(y) oluşturun",
      "İç fonksiyon x'e erişebilsin (closure)"
    ],
    hints: [
      "def dış(x):",
      "    def iç(y):",
      "        return x + y",
      "    return iç"
    ],
    starterCode: `# Closure
# def dış(x):
#     def iç(y):
#         return x + y
#     return iç
#
# toplama_5 = dış(5)
# print(toplama_5(3))`,
    testCases: [
      { id: "t1", name: "İç fonksiyon var mı?", description: "Iç içe fonksiyon", expected: "def iç", pattern: "def\\s+\\w+.*def" },
      { id: "t2", name: "dış fonksiyon parametresi kullanıyor mu?", description: "Closure mekanizması", expected: "return", pattern: "return" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-14",
    title: "Generator - yield",
    category: "py_functions",
    difficulty: "Orta",
    description: "yield kullanarak generator yazın.",
    instructions: [
      "sayılar(n) generatörü oluşturun",
      "1'den n'e kadar sayıları yield edin",
      "for döngüsü ile kullanın"
    ],
    hints: [
      "def sayılar(n):",
      "    for i in range(1, n+1):",
      "        yield i"
    ],
    starterCode: `# Generator
# def sayılar(n):
#     for i in range(1, n+1):
#         yield i
#
# for sayi in sayılar(5):
#     print(sayi)`,
    testCases: [
      { id: "t1", name: "yield var mı?", description: "yield ifadesi", expected: "yield", pattern: "yield" },
      { id: "t2", name: "for döngüsü var mı?", description: "Generator çağırma", expected: "for", pattern: "for\\s+\\w+\\s+in" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-15",
    title: "Map Fonksiyonu",
    category: "py_functions",
    difficulty: "Orta",
    description: "map() fonksiyonunu kullanın.",
    instructions: [
      "liste = [1, 2, 3, 4]",
      "map() ile her sayıyı 2 ile çarpın",
      "list() ile listeye çevirelim"
    ],
    hints: [
      "map(fonksiyon, liste)",
      "Lambda kullanabilirsiniz",
      "Sonuç iterator'dür"
    ],
    starterCode: `# Map fonksiyonu
# liste = [1, 2, 3, 4]
# iki_katlar = list(map(lambda x: x * 2, liste))
# print(iki_katlar)`,
    testCases: [
      { id: "t1", name: "map kullanıldı mı?", description: "map() olmalı", expected: "map(", pattern: "map\\s*\\(" },
      { id: "t2", name: "lambda var mı?", description: "Lambda fonksiyonu", expected: "lambda", pattern: "lambda" },
      { id: "t3", name: "list() var mı?", description: "list'e çevirme", expected: "list(", pattern: "list\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-16",
    title: "Filter Fonksiyonu",
    category: "py_functions",
    difficulty: "Orta",
    description: "filter() fonksiyonunu kullanın.",
    instructions: [
      "liste = [1, 2, 3, 4, 5, 6]",
      "filter() ile çift sayıları filtreleyin",
      "list() ile listeye çevirelim"
    ],
    hints: [
      "filter(koşul, liste)",
      "Lambda ile koşul yazabilirsiniz",
      "Sadece doğru olanları geçirir"
    ],
    starterCode: `# Filter fonksiyonu
# liste = [1, 2, 3, 4, 5, 6]
# çiftler = list(filter(lambda x: x % 2 == 0, liste))
# print(çiftler)`,
    testCases: [
      { id: "t1", name: "filter kullanıldı mı?", description: "filter() olmalı", expected: "filter(", pattern: "filter\\s*\\(" },
      { id: "t2", name: "lambda var mı?", description: "Lambda fonksiyonu", expected: "lambda", pattern: "lambda" },
      { id: "t3", name: "list() var mı?", description: "list'e çevirme", expected: "list(", pattern: "list\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-17",
    title: "Reduce Fonksiyonu",
    category: "py_functions",
    difficulty: "Orta",
    description: "functools.reduce() kullanın.",
    instructions: [
      "from functools import reduce",
      "liste = [1, 2, 3, 4]",
      "reduce() ile tüm sayıları toplayın"
    ],
    hints: [
      "reduce(fonksiyon, liste)",
      "lambda x, y: x + y",
      "from functools import reduce"
    ],
    starterCode: `# Reduce fonksiyonu
# from functools import reduce
# liste = [1, 2, 3, 4]
# toplam = reduce(lambda x, y: x + y, liste)
# print(toplam)`,
    testCases: [
      { id: "t1", name: "reduce kullanıldı mı?", description: "reduce() olmalı", expected: "reduce", pattern: "reduce" },
      { id: "t2", name: "import var mı?", description: "functools'tan import", expected: "from functools", pattern: "from\\s+functools" },
      { id: "t3", name: "lambda var mı?", description: "Lambda fonksiyonu", expected: "lambda", pattern: "lambda" }
    ],
    status: "locked"
  },
  {
    id: "py-func-18",
    title: "Variable Scope - Global",
    category: "py_functions",
    difficulty: "Orta",
    description: "Global değişkeni fonksiyonda kullanın.",
    instructions: [
      "global sayac = 0 değişkenini oluşturun",
      "Fonksiyon içinde global ile değiştirin",
      "Fonksiyon çağırıp sayacı artırın"
    ],
    hints: [
      "global değişken_adı",
      "Fonksiyon içinde global ile bildirin",
      "Ardından değişiklik yapabilirsiniz"
    ],
    starterCode: `# Global scope
# sayac = 0
#
# def artır():
#     global sayac
#     sayac += 1
#     print(sayac)
#
# artır()
# artır()`,
    testCases: [
      { id: "t1", name: "global kullanıldı mı?", description: "global ifadesi", expected: "global", pattern: "global" },
      { id: "t2", name: "+= operatörü var mı?", description: "Değişkeni artırma", expected: "+=", pattern: "\\+=" },
      { id: "t3", name: "Fonksiyon çağrılıyor mu?", description: "Fonksiyon çağrısı", expected: "(", pattern: "\\(\\s*\\)" }
    ],
    status: "locked"
  },
  {
    id: "py-func-19",
    title: "Annotation - Type Hints",
    category: "py_functions",
    difficulty: "Orta",
    description: "Type hints ekleyerek fonksiyon yazın.",
    instructions: [
      "def topla(a: int, b: int) -> int:",
      "Parametre ve dönüş türlerini belirtin",
      "Fonksiyonun amacını açıklayın"
    ],
    hints: [
      ": tür şeklinde parametre",
      "-> dönüş_türü",
      "int, str, float, list, dict vs."
    ],
    starterCode: `# Type hints
# def topla(a: int, b: int) -> int:
#     return a + b
#
# print(topla(5, 3))`,
    testCases: [
      { id: "t1", name: "Type hint var mı?", description: "Type hint olmalı", expected: ":", pattern: ": int|: str" },
      { id: "t2", name: "-> dönüş türü var mı?", description: "Return type hint", expected: "->", pattern: "->" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-20",
    title: "List Comprehension ile Fonksiyon",
    category: "py_functions",
    difficulty: "Orta",
    description: "Fonksiyon içinde list comprehension kullanın.",
    instructions: [
      "sayılar(n) fonksiyonunu oluşturun",
      "1'den n'e kadar kareleri döndürün",
      "List comprehension kullanın"
    ],
    hints: [
      "return [x**2 for x in range(1, n+1)]",
      "Tek satırda yapabilirsiniz",
      "Daha Pythonic"
    ],
    starterCode: `# List comprehension ile fonksiyon
# def kareleri_üret(n):
#     return [x**2 for x in range(1, n+1)]
#
# print(kareleri_üret(5))`,
    testCases: [
      { id: "t1", name: "List comprehension var mı?", description: "Comprehension olmalı", expected: "[", pattern: "\\[.*for.*\\]" },
      { id: "t2", name: "return var mı?", description: "Sonuç döndürülmeli", expected: "return", pattern: "return" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },

  // ZOR (HARD) - 5 exercises
  {
    id: "py-func-21",
    title: "Memoization - Özyineleme Optimizasyonu",
    category: "py_functions",
    difficulty: "Zor",
    description: "Memoization ile özyineleme hızlandırın.",
    instructions: [
      "fib(n) fibonacci fonksiyonunu oluşturun",
      "Sonuçları cache'de sakla",
      "Tekrarlayan hesaplamalardan kaçın"
    ],
    hints: [
      "cache = {}",
      "if n in cache: return cache[n]",
      "Sonucu cache'e kaydedin"
    ],
    starterCode: `# Memoization
# def fib(n, cache={}):
#     if n in cache:
#         return cache[n]
#     if n <= 1:
#         return n
#     result = fib(n-1, cache) + fib(n-2, cache)
#     cache[n] = result
#     return result`,
    testCases: [
      { id: "t1", name: "Cache kullanıldı mı?", description: "Cache mekanizması", expected: "cache", pattern: "cache" },
      { id: "t2", name: "if koşulu var mı?", description: "Cache kontrolü (if n in cache)", expected: "if", pattern: "if.*in.*cache" },
      { id: "t3", name: "return var mı?", description: "Sonuç döndürülmeli", expected: "return", pattern: "return" }
    ],
    status: "locked"
  },
  {
    id: "py-func-22",
    title: "Context Manager - with İfadesi",
    category: "py_functions",
    difficulty: "Zor",
    description: "Context manager yazarak with kullanın.",
    instructions: [
      "__enter__ ve __exit__ metotları yazın",
      "Dosya açma-kapama operasyonunu yönetin",
      "with ifadesi ile kullanın"
    ],
    hints: [
      "class MyContext:",
      "def __enter__(self): return self",
      "def __exit__(self, *args): pass"
    ],
    starterCode: `# Context manager
# class MyFile:
#     def __init__(self, name):
#         self.name = name
#     def __enter__(self):
#         print(f'{self.name} açılıyor')
#         return self
#     def __exit__(self, *args):
#         print(f'{self.name} kapatılıyor')
#
# with MyFile('test.txt') as f:
#     pass`,
    testCases: [
      { id: "t1", name: "__enter__ var mı?", description: "__enter__ metodu olmalı", expected: "__enter__", pattern: "__enter__" },
      { id: "t2", name: "__exit__ var mı?", description: "__exit__ metodu olmalı", expected: "__exit__", pattern: "__exit__" },
      { id: "t3", name: "with kullanıldı mı?", description: "with ifadesi", expected: "with", pattern: "with\\s+" }
    ],
    status: "locked"
  },
  {
    id: "py-func-23",
    title: "Varargs ile Dinamik Fonksiyon",
    category: "py_functions",
    difficulty: "Zor",
    description: "*args ve **kwargs ile dinamik fonksiyon yazın.",
    instructions: [
      "flexible(x, *args, **kwargs) oluşturun",
      "Hem positional hem de keyword parametreler al",
      "Tüm parametreleri işleyin"
    ],
    hints: [
      "*args = tuple, **kwargs = dict",
      "for arg in args: process(arg)",
      "for k, v in kwargs.items(): handle(k, v)"
    ],
    starterCode: `# Varargs
# def flexible(x, *args, **kwargs):
#     print(f'x: {x}')
#     print(f'args: {args}')
#     print(f'kwargs: {kwargs}')
#
# flexible(1, 2, 3, 4, ad='Ali', yaş=25)`,
    testCases: [
      { id: "t1", name: "*args ve **kwargs var mı?", description: "Varargs olmalı", expected: "*", pattern: "\\*args.*\\*\\*kwargs|\\*\\*kwargs.*\\*args" },
      { id: "t2", name: "for döngüsü var mı?", description: "Parametreleri işleme", expected: "for", pattern: "for\\s+" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-24",
    title: "Partial Function",
    category: "py_functions",
    difficulty: "Zor",
    description: "functools.partial kullanın.",
    instructions: [
      "from functools import partial",
      "çarpımı_iki = partial(çarp, 2) oluşturun",
      "Bazı parametreleri sabitleyerek yeni fonksiyon oluşturun"
    ],
    hints: [
      "partial(fonksiyon, sabit_parametreler)",
      "Bazı parametreleri önceden ayarlayın",
      "Kalan parametreleri çağrıda geçin"
    ],
    starterCode: `# Partial function
# from functools import partial
#
# def çarp(a, b):
#     return a * b
#
# çarpımı_iki = partial(çarp, 2)
# print(çarpımı_iki(5))`,
    testCases: [
      { id: "t1", name: "partial kullanıldı mı?", description: "partial olmalı", expected: "partial", pattern: "partial" },
      { id: "t2", name: "import var mı?", description: "functools'tan import", expected: "from functools", pattern: "from\\s+functools" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  },
  {
    id: "py-func-25",
    title: "Function Composition",
    category: "py_functions",
    difficulty: "Zor",
    description: "Fonksiyonları birleştirerek yeni fonksiyon oluşturun.",
    instructions: [
      "compose(f, g) fonksiyonunu oluşturun",
      "f(g(x)) işlemini yapan fonksiyon dönderir",
      "Fonksiyonları zincir yapabilirsiniz"
    ],
    hints: [
      "def compose(f, g):",
      "    return lambda x: f(g(x))",
      "f ve g başka fonksiyonlardır"
    ],
    starterCode: `# Function composition
# def compose(f, g):
#     return lambda x: f(g(x))
#
# add_one = lambda x: x + 1
# square = lambda x: x ** 2
#
# add_one_then_square = compose(square, add_one)
# print(add_one_then_square(5))`,
    testCases: [
      { id: "t1", name: "Lambda var mı?", description: "Lambda composing", expected: "lambda", pattern: "lambda.*lambda" },
      { id: "t2", name: "compose fonksiyonu var mı?", description: "Composition fonksiyonu", expected: "def compose", pattern: "def\\s+compose" },
      { id: "t3", name: "print kullanılıyor mu?", description: "Sonuç yazdırılmalı", expected: "print(", pattern: "print\\s*\\(" }
    ],
    status: "locked"
  }
];

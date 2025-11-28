import type { Exercise } from "@shared/schema";

export const loopsExercises: Exercise[] = [
  {
    id: "loop-1",
    title: "For Döngüsü Temel",
    category: "loops",
    difficulty: "Kolay",
    description: "for döngüsünün temelini öğrenin.",
    instructions: ["for (int i = 1; i <= 5; i++) ile 1'den 5'e kadar yazdırın"],
    hints: ["for (başlangıç; koşul; artış)"],
    starterCode: `for (int i = 1; i <= 5; i++)
{
    Console.WriteLine(i);
    testCases: [{ id: "t1", name: "for var mı?", description: "for döngüsü", expected: "for", pattern: "for\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-2",
    title: "While Döngüsü Temel",
    category: "loops",
    difficulty: "Kolay",
    description: "while döngüsünün temelini öğrenin.",
    instructions: ["int i = 1; ile başla", "while (i <= 5) ile 1'den 5'e kadar yazdırın", "i++ ile arttır"],
    hints: ["while (koşul) { kod }"],
    starterCode: `int i = 1;
while (i <= 5)
{
    Console.WriteLine(i);
    i++;
    testCases: [{ id: "t1", name: "while var mı?", description: "while döngüsü", expected: "while", pattern: "while\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-3",
    title: "Do-While Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "do-while döngüsünü öğrenin.",
    instructions: ["do-while ile en az bir kez çalışan döngü yapın", "1'den 3'e kadar yazdırın"],
    hints: ["do { kod } while (koşul);"],
    starterCode: `int i = 1;
do
{
    Console.WriteLine(i);
    i++;
    testCases: [{ id: "t1", name: "do-while var mı?", description: "do-while", expected: "do", pattern: "do\\s*\\{" }],
    status: "locked",
  },
  {
    id: "loop-4",
    title: "Dizide For Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "Dizi elemanlarını for ile yazdırın.",
    instructions: ["int[] sayilar = {1, 2, 3} oluşturun", "for döngüsü ile tüm elemanları yazdırın"],
    hints: ["for (int i = 0; i < array.Length; i++)"],
    starterCode: `int[] sayilar = {1, 2, 3};
for (int i = 0; i < sayilar.Length; i++)
{
    Console.WriteLine(sayilar[i]);
    testCases: [{ id: "t1", name: "Dizi var mı?", description: "array", expected: "[]", pattern: "\\[" }],
    status: "locked",
  },
  {
    id: "loop-5",
    title: "Foreach Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "foreach ile kolayca dizi yazdırın.",
    instructions: ["int[] sayilar = {10, 20, 30}", "foreach (int sayi in sayilar) ile yazdırın"],
    hints: ["foreach (type variable in collection)"],
    starterCode: `int[] sayilar = {10, 20, 30};
foreach (int sayi in sayilar)
{
    Console.WriteLine(sayi);
    testCases: [{ id: "t1", name: "foreach var mı?", description: "foreach", expected: "foreach", pattern: "foreach\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-6",
    title: "İç İçe For Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "İç içe döngülerle tabloyu yazdırın.",
    instructions: ["Dış döngü: 3 satır", "İç döngü: 3 sütun", "Toplam 9 yıldız yazdırın"],
    hints: ["İç içe döngü pattern"],
    starterCode: `for (int i = 0; i < 3; i++)
{
    for (int j = 0; j < 3; j++)
    {
        Console.Write("* ");
    }
    Console.WriteLine();
    testCases: [{ id: "t1", name: "İç for var mı?", description: "nested for", expected: "for", pattern: "for\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-7",
    title: "Toplam Hesaplama",
    category: "loops",
    difficulty: "Kolay",
    description: "Döngü ile sayıları toplayın.",
    instructions: ["for (int i = 1; i <= 10; i++) ile 1'den 10'a kadar topla", "Sonucu yazdırın"],
    hints: ["sum += i"],
    starterCode: `int sum = 0;
for (int i = 1; i <= 10; i++)
{
    sum += i;
Console.WriteLine(sum);`,
    testCases: [{ id: "t1", name: "sum var mı?", description: "toplam", expected: "sum", pattern: "sum\\s*=" }],
    status: "locked",
  },
  {
    id: "loop-8",
    title: "Sayıları Sayma",
    category: "loops",
    difficulty: "Kolay",
    description: "Döngü ile eleman sayısını bulun.",
    instructions: ["int[] nums = {5, 10, 15, 20, 25}", "Eleman sayısını bulun ve yazdırın"],
    hints: ["array.Length"],
    starterCode: `int[] nums = {5, 10, 15, 20, 25};
int count = 0;
for (int i = 0; i < nums.Length; i++)
{
    count++;
Console.WriteLine(count);`,
    testCases: [{ id: "t1", name: "count var mı?", description: "sayaç", expected: "count", pattern: "count" }],
    status: "locked",
  },
  {
    id: "loop-9",
    title: "Şartlı Döngü İçeriği",
    category: "loops",
    difficulty: "Kolay",
    description: "Döngü içinde if koşulu kullanın.",
    instructions: ["1'den 10'a kadar", "Çift sayıları yazdırın", "if (i % 2 == 0) kullanın"],
    hints: ["Döngü içine if koşulu yazılabilir"],
    starterCode: `for (int i = 1; i <= 10; i++)
{
    if (i % 2 == 0)
    {
        Console.WriteLine(i);
    }
    testCases: [{ id: "t1", name: "if var mı?", description: "koşul", expected: "if", pattern: "if\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-10",
    title: "String Döngüsü",
    category: "loops",
    difficulty: "Kolay",
    description: "String karakterlerini döngüyle yazdırın.",
    instructions: ["string s = \"Merhaba\"", "foreach ile tüm karakterleri yazdırın"],
    hints: ["foreach (char c in string)"],
    starterCode: `string s = "Merhaba";
foreach (char c in s)
{
    Console.WriteLine(c);
    testCases: [{ id: "t1", name: "char var mı?", description: "character", expected: "char", pattern: "char" }],
    status: "locked",
  },
  // LOOPS - 10 ORTA
  {
    id: "loop-11",
    title: "Break Komutu",
    category: "loops",
    difficulty: "Orta",
    description: "break ile döngüden çıkın.",
    instructions: ["for (int i = 1; i <= 10; i++)", "i == 5 olunca break ile çıkın", "1'den 4'e kadar yazdırın"],
    hints: ["break; döngüyü sonlandırır"],
    starterCode: `for (int i = 1; i <= 10; i++)
{
    if (i == 5)
        break;
    Console.WriteLine(i);
    testCases: [{ id: "t1", name: "break var mı?", description: "break", expected: "break", pattern: "break" }],
    status: "locked",
  },
  {
    id: "loop-12",
    title: "Continue Komutu",
    category: "loops",
    difficulty: "Orta",
    description: "continue ile iterasyonu atla.",
    instructions: ["1'den 10'a kadar", "Tek sayıları atla", "Sadece çift sayıları yazdırın"],
    hints: ["continue; sonraki iterasyona geç"],
    starterCode: `for (int i = 1; i <= 10; i++)
{
    if (i % 2 == 1)
        continue;
    Console.WriteLine(i);
    testCases: [{ id: "t1", name: "continue var mı?", description: "continue", expected: "continue", pattern: "continue" }],
    status: "locked",
  },
  {
    id: "loop-13",
    title: "Arama Döngüsü",
    category: "loops",
    difficulty: "Orta",
    description: "Döngüde belirli değeri bulun.",
    instructions: ["int[] sayilar = {3, 7, 12, 15, 20}", "20 değerini bulup indeksini yazdırın"],
    hints: ["if (sayilar[i] == 20) break;"],
    starterCode: `int[] sayilar = {3, 7, 12, 15, 20};
for (int i = 0; i < sayilar.Length; i++)
{
    if (sayilar[i] == 20)
    {
        Console.WriteLine(i);
        break;
    }
    testCases: [{ id: "t1", name: "break var mı?", description: "break", expected: "break", pattern: "break" }],
    status: "locked",
  },
  {
    id: "loop-14",
    title: "Ters Sırada Döngü",
    category: "loops",
    difficulty: "Orta",
    description: "Geriye doğru döngü yapın.",
    instructions: ["10'dan 1'e kadar ters sırada yazdırın", "for (int i = 10; i >= 1; i--)"],
    hints: ["Başlangıç değer büyük, koşul >=, artış negatif"],
    starterCode: `for (int i = 10; i >= 1; i--)
{
    Console.WriteLine(i);
    testCases: [{ id: "t1", name: "i-- var mı?", description: "decrement", expected: "--", pattern: "--" }],
    status: "locked",
  },
  {
    id: "loop-15",
    title: "Faktöriyel Hesaplama",
    category: "loops",
    difficulty: "Orta",
    description: "5! (5 faktöriyel) hesaplayın.",
    instructions: ["5! = 5 × 4 × 3 × 2 × 1", "Döngü ile hesaplayın", "Sonuç: 120"],
    hints: ["int fakt = 1; fakt *= i;"],
    starterCode: `int fakt = 1;
for (int i = 5; i >= 1; i--)
{
    fakt *= i;
Console.WriteLine(fakt);`,
    testCases: [{ id: "t1", name: "fakt var mı?", description: "factorial", expected: "fakt", pattern: "fakt" }],
    status: "locked",
  },
  {
    id: "loop-16",
    title: "Maksimum Bulma",
    category: "loops",
    difficulty: "Orta",
    description: "Dizideki en büyük sayıyı bulun.",
    instructions: ["int[] sayilar = {15, 8, 23, 12, 19}", "Döngüyle max bulun"],
    hints: ["if (sayilar[i] > max) max = sayilar[i];"],
    starterCode: `int[] sayilar = {15, 8, 23, 12, 19};
int max = sayilar[0];
for (int i = 1; i < sayilar.Length; i++)
{
    if (sayilar[i] > max)
        max = sayilar[i];
Console.WriteLine(max);`,
    testCases: [{ id: "t1", name: "max var mı?", description: "maximum", expected: "max", pattern: "max" }],
    status: "locked",
  },
  {
    id: "loop-17",
    title: "Minimum Bulma",
    category: "loops",
    difficulty: "Orta",
    description: "Dizideki en küçük sayıyı bulun.",
    instructions: ["int[] sayilar = {15, 8, 23, 12, 19}", "Döngüyle min bulun"],
    hints: ["if (sayilar[i] < min) min = sayilar[i];"],
    starterCode: `int[] sayilar = {15, 8, 23, 12, 19};
int min = sayilar[0];
for (int i = 1; i < sayilar.Length; i++)
{
    if (sayilar[i] < min)
        min = sayilar[i];
Console.WriteLine(min);`,
    testCases: [{ id: "t1", name: "min var mı?", description: "minimum", expected: "min", pattern: "min" }],
    status: "locked",
  },
  {
    id: "loop-18",
    title: "Ortalama Hesaplama",
    category: "loops",
    difficulty: "Orta",
    description: "Dizinin ortalamasını hesaplayın.",
    instructions: ["int[] sayilar = {10, 20, 30, 40, 50}", "Döngüyle toplamı bulun", "Ortalamayı hesaplayın"],
    hints: ["double ort = sum / sayilar.Length;"],
    starterCode: `int[] sayilar = {10, 20, 30, 40, 50};
int sum = 0;
for (int i = 0; i < sayilar.Length; i++)
    sum += sayilar[i];
double ort = (double)sum / sayilar.Length;
Console.WriteLine(ort);`,
    testCases: [{ id: "t1", name: "sum var mı?", description: "toplam", expected: "sum", pattern: "sum" }],
    status: "locked",
  },
  {
    id: "loop-19",
    title: "Dış İçi Döngü Matris",
    category: "loops",
    difficulty: "Orta",
    description: "2D dizi (matris) yazdırın.",
    instructions: ["int[,] matrix = {{1,2,3}, {4,5,6}}", "İç içe döngü ile yazdırın"],
    hints: ["for (int i = 0; i < 2; i++)", "for (int j = 0; j < 3; j++)"],
    starterCode: `int[,] matrix = {{1,2,3}, {4,5,6}};
for (int i = 0; i < 2; i++)
{
    for (int j = 0; j < 3; j++)
    {
        Console.Write(matrix[i,j] + " ");
    }
    Console.WriteLine();
    testCases: [{ id: "t1", name: "matrix var mı?", description: "2D array", expected: "[,]", pattern: "\\[," }],
    status: "locked",
  },
  {
    id: "loop-20",
    title: "While ile Sayma",
    category: "loops",
    difficulty: "Orta",
    description: "While döngüsü ile 1-100 arası toplayin.",
    instructions: ["int i = 1, sum = 0", "while (i <= 100) ile toplayın", "Sonuç: 5050"],
    hints: ["while ile for yerine kullanılabilir"],
    starterCode: `int i = 1, sum = 0;
while (i <= 100)
{
    sum += i;
    i++;
Console.WriteLine(sum);`,
    testCases: [{ id: "t1", name: "while var mı?", description: "while", expected: "while", pattern: "while" }],
    status: "locked",
  },
  // LOOPS - 5 ZOR
  {
    id: "loop-21",
    title: "Tribonacci Serisi",
    category: "loops",
    difficulty: "Zor",
    description: "Tribonacci serisini (fib olan+3) döngü ile oluşturun.",
    instructions: ["Tribonacci: Her sayı önceki 3 sayının toplamı", "Ilk 10 terimi yazdırın"],
    hints: ["t[i] = t[i-1] + t[i-2] + t[i-3]"],
    starterCode: `int[] trib = new int[10];
trib[0] = 0; trib[1] = 1; trib[2] = 1;
for (int i = 3; i < 10; i++)
    trib[i] = trib[i-1] + trib[i-2] + trib[i-3];
foreach (int num in trib)
    Console.WriteLine(num);`,
    testCases: [{ id: "t1", name: "Diziye erişim var mı?", description: "array access", expected: "[i]", pattern: "\\[i\\]" }],
    status: "locked",
  },
  {
    id: "loop-22",
    title: "Asal Sayıları Bulma",
    category: "loops",
    difficulty: "Zor",
    description: "1-50 arası asal sayıları bulun.",
    instructions: ["Dış döngü: 2-50", "İç döngü: 2'den karekök(n)'ye kadar bölenle kontrol et"],
    hints: ["Asal sayı: 1 ve kendisine bölünür"],
    starterCode: `for (int n = 2; n <= 50; n++)
{
    bool isPrime = true;
    for (int i = 2; i * i <= n; i++)
    {
        if (n % i == 0)
            isPrime = false;
    }
    if (isPrime)
        Console.WriteLine(n);
    testCases: [{ id: "t1", name: "isPrime var mı?", description: "boolean", expected: "isPrime", pattern: "isPrime" }],
    status: "locked",
  },
  {
    id: "loop-23",
    title: "Tersine Yazma",
    category: "loops",
    difficulty: "Zor",
    description: "Sayının rakamlarını tersine çevirin.",
    instructions: ["int n = 12345", "Rakamları tersine çevirerek 54321 yapın"],
    hints: ["n % 10 ile son rakamı al, n /= 10 ile bir rakam sil"],
    starterCode: `int n = 12345;
int reversed = 0;
while (n > 0)
{
    reversed = reversed * 10 + n % 10;
    n /= 10;
Console.WriteLine(reversed);`,
    testCases: [{ id: "t1", name: "reversed var mı?", description: "tersine", expected: "reversed", pattern: "reversed" }],
    status: "locked",
  },
  {
    id: "loop-24",
    title: "Piramit Çizme",
    category: "loops",
    difficulty: "Zor",
    description: "Piramit şekli çizin.",
    instructions: ["5 satırlı piramit", "Her satırda artan sayıda yıldız (*)", "* 1, ** 2, *** 3 vs"],
    hints: ["Dış döngü: satır sayısı", "İç döngü: her satırda yıldız sayısı"],
    starterCode: `for (int i = 1; i <= 5; i++)
{
    for (int j = 0; j < i; j++)
        Console.Write("* ");
    Console.WriteLine();
    testCases: [{ id: "t1", name: "İç döngü var mı?", description: "nested", expected: "for", pattern: "for\\s*\\(" }],
    status: "locked",
  },
  {
    id: "loop-25",
    title: "Do-While Validation",
    category: "loops",
    difficulty: "Zor",
    description: "do-while ile girdi doğrulaması yapın.",
    instructions: ["Kullanıcıdan 1-10 arası sayı isteyin", "do-while ile yeniden sormaya devam edin"],
    hints: ["do { ... } while (sayı < 1 || sayı > 10);"],
    starterCode: `int num = 0;
do
{
    Console.WriteLine("1-10 arasi sayi girin:");
    num = int.Parse(Console.ReadLine());
Console.WriteLine("Gecerli sayi: " + num);`,
    testCases: [{ id: "t1", name: "do-while var mı?", description: "do-while", expected: "do", pattern: "do\\s*\\{" }],
    status: "locked",
  },
];

  const results: TestCase[] = [];
  
  const exercise = csharpExercises.find(e => e.id === exerciseId);
  if (!exercise) return results;
  
  for (const testCase of exercise.testCases) {
    if (!testCase.pattern) continue;
    const regex = new RegExp(testCase.pattern);
    const passed = regex.test(code);
    results.push({
      ...testCase,
      passed,
    });
  }
];

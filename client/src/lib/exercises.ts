export type Difficulty = 'Kolay' | 'Orta' | 'Zor';
export type ExerciseStatus = 'completed' | 'in_progress' | 'locked';
export type Category = 'variables' | 'conditionals' | 'loops';

export interface TestCase {
  id: string;
  name: string;
  description: string;
  expected: string;
  passed?: boolean;
  actual?: string;
  errorMessage?: string;
}

export interface Exercise {
  id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  description: string;
  instructions: string[];
  hints: string[];
  starterCode: string;
  solution: string;
  testCases: TestCase[];
  status: ExerciseStatus;
}

export const categoryNames: Record<Category, string> = {
  variables: 'Temel Veri Türleri',
  conditionals: 'Karar Yapıları',
  loops: 'Döngüler',
};

export const categoryIcons: Record<Category, string> = {
  variables: 'variable',
  conditionals: 'git-branch',
  loops: 'repeat',
};

// todo: remove mock functionality - this is sample exercise data
export const exercises: Exercise[] = [
  {
    id: 'var-1',
    title: 'İlk Değişken',
    category: 'variables',
    difficulty: 'Kolay',
    description: 'C# dilinde değişken tanımlamayı öğrenin.',
    instructions: [
      'Bir `int` türünde değişken tanımlayın ve adını `sayi` koyun.',
      'Bu değişkene `42` değerini atayın.',
      'Değişkeni konsola yazdırın.',
    ],
    hints: [
      'int anahtar kelimesi tam sayılar için kullanılır.',
      'Değişken tanımı: int degiskenAdi = deger;',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya kodunuzu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int sayi = 42;
        Console.WriteLine(sayi);
    }
}`,
    testCases: [
      { id: 't1', name: 'Değişken tanımlı mı?', description: 'sayi değişkeni int türünde tanımlanmalı', expected: 'int sayi' },
      { id: 't2', name: 'Değer doğru mu?', description: 'sayi değişkeni 42 değerine sahip olmalı', expected: '42' },
      { id: 't3', name: 'Çıktı doğru mu?', description: 'Konsola 42 yazdırılmalı', expected: '42' },
    ],
    status: 'in_progress',
  },
  {
    id: 'var-2',
    title: 'String Değişken',
    category: 'variables',
    difficulty: 'Kolay',
    description: 'Metin türünde değişken kullanmayı öğrenin.',
    instructions: [
      'Bir `string` türünde değişken tanımlayın ve adını `mesaj` koyun.',
      'Bu değişkene "Merhaba C#!" değerini atayın.',
      'Değişkeni konsola yazdırın.',
    ],
    hints: [
      'string anahtar kelimesi metinler için kullanılır.',
      'Metinler çift tırnak içinde yazılır: "metin"',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya kodunuzu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        string mesaj = "Merhaba C#!";
        Console.WriteLine(mesaj);
    }
}`,
    testCases: [
      { id: 't1', name: 'Değişken tanımlı mı?', description: 'mesaj değişkeni string türünde tanımlanmalı', expected: 'string mesaj' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Konsola "Merhaba C#!" yazdırılmalı', expected: 'Merhaba C#!' },
    ],
    status: 'locked',
  },
  {
    id: 'var-3',
    title: 'Boolean Değişken',
    category: 'variables',
    difficulty: 'Kolay',
    description: 'Mantıksal değerler için bool türünü öğrenin.',
    instructions: [
      'Bir `bool` türünde değişken tanımlayın ve adını `aktif` koyun.',
      'Bu değişkene `true` değerini atayın.',
      'Değişkeni konsola yazdırın.',
    ],
    hints: [
      'bool türü sadece true veya false değerlerini alabilir.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya kodunuzu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        bool aktif = true;
        Console.WriteLine(aktif);
    }
}`,
    testCases: [
      { id: 't1', name: 'Değişken tanımlı mı?', description: 'aktif değişkeni bool türünde tanımlanmalı', expected: 'bool aktif' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Konsola True yazdırılmalı', expected: 'True' },
    ],
    status: 'locked',
  },
  {
    id: 'var-4',
    title: 'Double ve Float',
    category: 'variables',
    difficulty: 'Orta',
    description: 'Ondalıklı sayılar için double ve float türlerini öğrenin.',
    instructions: [
      'Bir `double` türünde değişken tanımlayın ve adını `pi` koyun.',
      'Bu değişkene `3.14159` değerini atayın.',
      'Değişkeni konsola yazdırın.',
    ],
    hints: [
      'double türü ondalıklı sayılar için kullanılır.',
      'float kullanmak için sayının sonuna f ekleyin: 3.14f',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya kodunuzu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        double pi = 3.14159;
        Console.WriteLine(pi);
    }
}`,
    testCases: [
      { id: 't1', name: 'Değişken tanımlı mı?', description: 'pi değişkeni double türünde tanımlanmalı', expected: 'double pi' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Konsola 3.14159 yazdırılmalı', expected: '3.14159' },
    ],
    status: 'locked',
  },
  {
    id: 'var-5',
    title: 'Tip Dönüşümü',
    category: 'variables',
    difficulty: 'Orta',
    description: 'Farklı veri türleri arasında dönüşüm yapmayı öğrenin.',
    instructions: [
      'Bir string değişken tanımlayın: string sayi = "123";',
      'Bu stringi int türüne dönüştürün.',
      'Sonucu konsola yazdırın.',
    ],
    hints: [
      'int.Parse() veya Convert.ToInt32() kullanabilirsiniz.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string sayi = "123";
        // Buraya dönüşüm kodunu yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        string sayi = "123";
        int sonuc = int.Parse(sayi);
        Console.WriteLine(sonuc);
    }
}`,
    testCases: [
      { id: 't1', name: 'Dönüşüm yapıldı mı?', description: 'String int türüne dönüştürülmeli', expected: 'int.Parse veya Convert.ToInt32' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Konsola 123 yazdırılmalı', expected: '123' },
    ],
    status: 'locked',
  },
  {
    id: 'cond-1',
    title: 'İlk If Yapısı',
    category: 'conditionals',
    difficulty: 'Kolay',
    description: 'if koşul yapısını öğrenin.',
    instructions: [
      'Bir int değişken tanımlayın: int yas = 18;',
      'Eğer yas >= 18 ise "Yetişkin" yazdırın.',
    ],
    hints: [
      'if (koşul) { // kod } şeklinde yazılır.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int yas = 18;
        // Buraya if yapısını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int yas = 18;
        if (yas >= 18)
        {
            Console.WriteLine("Yetişkin");
        }
    }
}`,
    testCases: [
      { id: 't1', name: 'If yapısı doğru mu?', description: 'if koşulu >= 18 kontrolü yapmalı', expected: 'if (yas >= 18)' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Konsola "Yetişkin" yazdırılmalı', expected: 'Yetişkin' },
    ],
    status: 'locked',
  },
  {
    id: 'cond-2',
    title: 'If-Else Yapısı',
    category: 'conditionals',
    difficulty: 'Kolay',
    description: 'if-else koşul yapısını öğrenin.',
    instructions: [
      'Bir int değişken tanımlayın: int sayi = 7;',
      'Eğer sayı çift ise "Çift" yazdırın.',
      'Değilse "Tek" yazdırın.',
    ],
    hints: [
      'Mod operatörü (%) ile çift/tek kontrolü yapabilirsiniz.',
      'sayi % 2 == 0 ise sayı çifttir.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayi = 7;
        // Buraya if-else yapısını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int sayi = 7;
        if (sayi % 2 == 0)
        {
            Console.WriteLine("Çift");
        }
        else
        {
            Console.WriteLine("Tek");
        }
    }
}`,
    testCases: [
      { id: 't1', name: 'Mod kontrolü yapıldı mı?', description: '% 2 ile çift/tek kontrolü yapılmalı', expected: '% 2' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Konsola "Tek" yazdırılmalı', expected: 'Tek' },
    ],
    status: 'locked',
  },
  {
    id: 'cond-3',
    title: 'Else If Zinciri',
    category: 'conditionals',
    difficulty: 'Orta',
    description: 'Birden fazla koşul kontrolü yapmayı öğrenin.',
    instructions: [
      'Bir int değişken tanımlayın: int not = 75;',
      'Not >= 90 ise "AA", >= 80 ise "BA", >= 70 ise "BB", aksi halde "CC" yazdırın.',
    ],
    hints: [
      'else if ile birden fazla koşul kontrol edebilirsiniz.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int not_ = 75;
        // Buraya else if zincirini yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int not_ = 75;
        if (not_ >= 90)
        {
            Console.WriteLine("AA");
        }
        else if (not_ >= 80)
        {
            Console.WriteLine("BA");
        }
        else if (not_ >= 70)
        {
            Console.WriteLine("BB");
        }
        else
        {
            Console.WriteLine("CC");
        }
    }
}`,
    testCases: [
      { id: 't1', name: 'Else if kullanıldı mı?', description: 'else if yapısı kullanılmalı', expected: 'else if' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Konsola "BB" yazdırılmalı', expected: 'BB' },
    ],
    status: 'locked',
  },
  {
    id: 'cond-4',
    title: 'Switch-Case',
    category: 'conditionals',
    difficulty: 'Orta',
    description: 'Switch-case yapısını öğrenin.',
    instructions: [
      'Bir int değişken tanımlayın: int gun = 3;',
      'Switch kullanarak: 1 = "Pazartesi", 2 = "Salı", 3 = "Çarşamba" yazdırın.',
      'Default olarak "Bilinmiyor" yazdırın.',
    ],
    hints: [
      'switch (değişken) { case değer: kod; break; }',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int gun = 3;
        // Buraya switch-case yapısını yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int gun = 3;
        switch (gun)
        {
            case 1:
                Console.WriteLine("Pazartesi");
                break;
            case 2:
                Console.WriteLine("Salı");
                break;
            case 3:
                Console.WriteLine("Çarşamba");
                break;
            default:
                Console.WriteLine("Bilinmiyor");
                break;
        }
    }
}`,
    testCases: [
      { id: 't1', name: 'Switch kullanıldı mı?', description: 'switch yapısı kullanılmalı', expected: 'switch' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Konsola "Çarşamba" yazdırılmalı', expected: 'Çarşamba' },
    ],
    status: 'locked',
  },
  {
    id: 'cond-5',
    title: 'Ternary Operatör',
    category: 'conditionals',
    difficulty: 'Zor',
    description: 'Kısa koşul ifadesi olan ternary operatörü öğrenin.',
    instructions: [
      'Bir int değişken tanımlayın: int puan = 65;',
      'Ternary operatör ile puan >= 50 ise "Geçti", değilse "Kaldı" yazdırın.',
    ],
    hints: [
      'Ternary: koşul ? doğruysa : yanlışsa',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int puan = 65;
        // Buraya ternary operatör ile yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int puan = 65;
        string sonuc = puan >= 50 ? "Geçti" : "Kaldı";
        Console.WriteLine(sonuc);
    }
}`,
    testCases: [
      { id: 't1', name: 'Ternary kullanıldı mı?', description: '? : operatörü kullanılmalı', expected: '?' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Konsola "Geçti" yazdırılmalı', expected: 'Geçti' },
    ],
    status: 'locked',
  },
  {
    id: 'loop-1',
    title: 'For Döngüsü',
    category: 'loops',
    difficulty: 'Kolay',
    description: 'For döngüsü ile tekrarlı işlemler yapmayı öğrenin.',
    instructions: [
      'For döngüsü kullanarak 1\'den 5\'e kadar sayıları yazdırın.',
    ],
    hints: [
      'for (int i = 1; i <= 5; i++) { // kod }',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya for döngüsünü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        for (int i = 1; i <= 5; i++)
        {
            Console.WriteLine(i);
        }
    }
}`,
    testCases: [
      { id: 't1', name: 'For döngüsü var mı?', description: 'for anahtar kelimesi kullanılmalı', expected: 'for' },
      { id: 't2', name: 'Çıktı doğru mu?', description: '1 2 3 4 5 yazdırılmalı', expected: '1\n2\n3\n4\n5' },
    ],
    status: 'locked',
  },
  {
    id: 'loop-2',
    title: 'While Döngüsü',
    category: 'loops',
    difficulty: 'Kolay',
    description: 'While döngüsü ile koşullu tekrar yapmayı öğrenin.',
    instructions: [
      'While döngüsü kullanarak 5\'ten 1\'e kadar geri sayım yapın.',
    ],
    hints: [
      'while (koşul) { // kod }',
      'Sayaç değişkenini her döngüde azaltmayı unutmayın.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayac = 5;
        // Buraya while döngüsünü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int sayac = 5;
        while (sayac >= 1)
        {
            Console.WriteLine(sayac);
            sayac--;
        }
    }
}`,
    testCases: [
      { id: 't1', name: 'While döngüsü var mı?', description: 'while anahtar kelimesi kullanılmalı', expected: 'while' },
      { id: 't2', name: 'Çıktı doğru mu?', description: '5 4 3 2 1 yazdırılmalı', expected: '5\n4\n3\n2\n1' },
    ],
    status: 'locked',
  },
  {
    id: 'loop-3',
    title: 'Do-While Döngüsü',
    category: 'loops',
    difficulty: 'Orta',
    description: 'En az bir kez çalışan do-while döngüsünü öğrenin.',
    instructions: [
      'Do-while döngüsü kullanarak "Merhaba" yazısını 3 kez yazdırın.',
    ],
    hints: [
      'do { // kod } while (koşul);',
      'Do-while en az bir kez çalışır.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int sayac = 0;
        // Buraya do-while döngüsünü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int sayac = 0;
        do
        {
            Console.WriteLine("Merhaba");
            sayac++;
        } while (sayac < 3);
    }
}`,
    testCases: [
      { id: 't1', name: 'Do-while döngüsü var mı?', description: 'do ve while kullanılmalı', expected: 'do' },
      { id: 't2', name: 'Çıktı doğru mu?', description: '"Merhaba" 3 kez yazdırılmalı', expected: 'Merhaba\nMerhaba\nMerhaba' },
    ],
    status: 'locked',
  },
  {
    id: 'loop-4',
    title: 'Foreach Döngüsü',
    category: 'loops',
    difficulty: 'Orta',
    description: 'Koleksiyonlar üzerinde foreach ile gezinmeyi öğrenin.',
    instructions: [
      'Bir string dizisi oluşturun: string[] meyveler = {"Elma", "Armut", "Muz"};',
      'Foreach ile tüm meyveleri yazdırın.',
    ],
    hints: [
      'foreach (var eleman in koleksiyon) { // kod }',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        string[] meyveler = {"Elma", "Armut", "Muz"};
        // Buraya foreach döngüsünü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        string[] meyveler = {"Elma", "Armut", "Muz"};
        foreach (string meyve in meyveler)
        {
            Console.WriteLine(meyve);
        }
    }
}`,
    testCases: [
      { id: 't1', name: 'Foreach döngüsü var mı?', description: 'foreach anahtar kelimesi kullanılmalı', expected: 'foreach' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Tüm meyveler yazdırılmalı', expected: 'Elma\nArmut\nMuz' },
    ],
    status: 'locked',
  },
  {
    id: 'loop-5',
    title: 'İç İçe Döngüler',
    category: 'loops',
    difficulty: 'Zor',
    description: 'İç içe döngülerle çalışmayı öğrenin.',
    instructions: [
      'İç içe for döngüsü kullanarak 3x3 çarpım tablosu oluşturun.',
      'Her satırda i * j değerlerini yazdırın.',
    ],
    hints: [
      'Dış döngü satırları, iç döngü sütunları temsil eder.',
      'Console.Write ile aynı satıra yazabilirsiniz.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya iç içe for döngülerini yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        for (int i = 1; i <= 3; i++)
        {
            for (int j = 1; j <= 3; j++)
            {
                Console.Write(i * j + " ");
            }
            Console.WriteLine();
        }
    }
}`,
    testCases: [
      { id: 't1', name: 'İç içe döngü var mı?', description: 'İki for döngüsü iç içe kullanılmalı', expected: 'for.*for' },
      { id: 't2', name: 'Çıktı doğru mu?', description: 'Çarpım tablosu yazdırılmalı', expected: '1 2 3\n2 4 6\n3 6 9' },
    ],
    status: 'locked',
  },
  {
    id: 'loop-6',
    title: 'Break ve Continue',
    category: 'loops',
    difficulty: 'Zor',
    description: 'Döngü kontrolü için break ve continue kullanmayı öğrenin.',
    instructions: [
      '1\'den 10\'a kadar sayıları yazdırın.',
      '5\'e gelince döngüden çıkın (break).',
    ],
    hints: [
      'break; döngüyü tamamen sonlandırır.',
      'continue; sonraki iterasyona geçer.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        // Buraya break kullanan döngüyü yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        for (int i = 1; i <= 10; i++)
        {
            if (i == 5)
            {
                break;
            }
            Console.WriteLine(i);
        }
    }
}`,
    testCases: [
      { id: 't1', name: 'Break kullanıldı mı?', description: 'break anahtar kelimesi kullanılmalı', expected: 'break' },
      { id: 't2', name: 'Çıktı doğru mu?', description: '1 2 3 4 yazdırılmalı (5\'te durmalı)', expected: '1\n2\n3\n4' },
    ],
    status: 'locked',
  },
];

export function getExercisesByCategory(category: Category): Exercise[] {
  return exercises.filter(e => e.category === category);
}

export function getCompletedCount(): number {
  return exercises.filter(e => e.status === 'completed').length;
}

export function getTotalCount(): number {
  return exercises.length;
}

export function getCategoryProgress(category: Category): { completed: number; total: number } {
  const categoryExercises = getExercisesByCategory(category);
  return {
    completed: categoryExercises.filter(e => e.status === 'completed').length,
    total: categoryExercises.length,
  };
}

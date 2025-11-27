import type { Exercise, TestCase } from "@shared/schema";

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
      { id: 't1', name: 'Değişken tanımlı mı?', description: 'sayi değişkeni int türünde tanımlanmalı', expected: 'int sayi', pattern: 'int\\s+sayi\\s*=' },
      { id: 't2', name: 'Değer doğru mu?', description: 'sayi değişkeni 42 değerine sahip olmalı', expected: '42', pattern: 'sayi\\s*=\\s*42' },
      { id: 't3', name: 'Çıktı doğru mu?', description: 'Konsola sayi yazdırılmalı', expected: 'Console.WriteLine(sayi)', pattern: 'Console\\.WriteLine\\s*\\(\\s*sayi\\s*\\)' },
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
      { id: 't1', name: 'Değişken tanımlı mı?', description: 'mesaj değişkeni string türünde tanımlanmalı', expected: 'string mesaj', pattern: 'string\\s+mesaj\\s*=' },
      { id: 't2', name: 'Değer doğru mu?', description: 'Değer "Merhaba C#!" olmalı', expected: '"Merhaba C#!"', pattern: '"Merhaba C#!"' },
      { id: 't3', name: 'Çıktı doğru mu?', description: 'Konsola mesaj yazdırılmalı', expected: 'Console.WriteLine(mesaj)', pattern: 'Console\\.WriteLine\\s*\\(\\s*mesaj\\s*\\)' },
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
      { id: 't1', name: 'Değişken tanımlı mı?', description: 'aktif değişkeni bool türünde tanımlanmalı', expected: 'bool aktif', pattern: 'bool\\s+aktif\\s*=' },
      { id: 't2', name: 'Değer doğru mu?', description: 'Değer true olmalı', expected: 'true', pattern: 'aktif\\s*=\\s*true' },
      { id: 't3', name: 'Çıktı doğru mu?', description: 'Konsola aktif yazdırılmalı', expected: 'Console.WriteLine(aktif)', pattern: 'Console\\.WriteLine\\s*\\(\\s*aktif\\s*\\)' },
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
      { id: 't1', name: 'Değişken tanımlı mı?', description: 'pi değişkeni double türünde tanımlanmalı', expected: 'double pi', pattern: 'double\\s+pi\\s*=' },
      { id: 't2', name: 'Değer doğru mu?', description: 'Değer 3.14159 olmalı', expected: '3.14159', pattern: 'pi\\s*=\\s*3\\.14159' },
      { id: 't3', name: 'Çıktı doğru mu?', description: 'Konsola pi yazdırılmalı', expected: 'Console.WriteLine(pi)', pattern: 'Console\\.WriteLine\\s*\\(\\s*pi\\s*\\)' },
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
      'Bu stringi int türüne dönüştürün ve sonuc değişkenine atayın.',
      'sonuc değişkenini konsola yazdırın.',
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
      { id: 't1', name: 'Dönüşüm yapıldı mı?', description: 'int.Parse veya Convert.ToInt32 kullanılmalı', expected: 'int.Parse veya Convert', pattern: '(int\\.Parse|Convert\\.ToInt32)' },
      { id: 't2', name: 'Sonuç değişkeni var mı?', description: 'sonuc değişkeni tanımlanmalı', expected: 'int sonuc', pattern: 'int\\s+sonuc\\s*=' },
      { id: 't3', name: 'Çıktı doğru mu?', description: 'Konsola sonuc yazdırılmalı', expected: 'Console.WriteLine(sonuc)', pattern: 'Console\\.WriteLine\\s*\\(\\s*sonuc\\s*\\)' },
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
      { id: 't1', name: 'If yapısı var mı?', description: 'if anahtar kelimesi kullanılmalı', expected: 'if', pattern: 'if\\s*\\(' },
      { id: 't2', name: 'Koşul doğru mu?', description: 'yas >= 18 kontrolü yapılmalı', expected: 'yas >= 18', pattern: 'yas\\s*>=\\s*18' },
      { id: 't3', name: 'Çıktı doğru mu?', description: '"Yetişkin" yazdırılmalı', expected: '"Yetişkin"', pattern: 'Console\\.WriteLine\\s*\\(\\s*"Yetişkin"\\s*\\)' },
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
      { id: 't1', name: 'Mod kontrolü var mı?', description: '% 2 ile çift/tek kontrolü yapılmalı', expected: '% 2', pattern: '%\\s*2' },
      { id: 't2', name: 'Else yapısı var mı?', description: 'else bloğu kullanılmalı', expected: 'else', pattern: '\\}\\s*else\\s*\\{' },
      { id: 't3', name: 'Çıktılar doğru mu?', description: '"Çift" ve "Tek" yazdırılmalı', expected: '"Çift" ve "Tek"', pattern: '"Tek"' },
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
      'Bir int değişken tanımlayın: int puan = 75;',
      'puan >= 90 ise "AA", >= 80 ise "BA", >= 70 ise "BB", aksi halde "CC" yazdırın.',
    ],
    hints: [
      'else if ile birden fazla koşul kontrol edebilirsiniz.',
    ],
    starterCode: `using System;

class Program
{
    static void Main()
    {
        int puan = 75;
        // Buraya else if zincirini yazın
        
    }
}`,
    solution: `using System;

class Program
{
    static void Main()
    {
        int puan = 75;
        if (puan >= 90)
        {
            Console.WriteLine("AA");
        }
        else if (puan >= 80)
        {
            Console.WriteLine("BA");
        }
        else if (puan >= 70)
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
      { id: 't1', name: 'Else if kullanıldı mı?', description: 'else if yapısı kullanılmalı', expected: 'else if', pattern: 'else\\s+if' },
      { id: 't2', name: 'Koşullar doğru mu?', description: '>= 90, >= 80, >= 70 kontrolleri yapılmalı', expected: 'puan >= 70', pattern: 'puan\\s*>=\\s*70' },
      { id: 't3', name: 'BB çıktısı var mı?', description: '"BB" yazdırılmalı', expected: '"BB"', pattern: '"BB"' },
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
      { id: 't1', name: 'Switch kullanıldı mı?', description: 'switch yapısı kullanılmalı', expected: 'switch', pattern: 'switch\\s*\\(\\s*gun\\s*\\)' },
      { id: 't2', name: 'Case 3 var mı?', description: 'case 3 tanımlanmalı', expected: 'case 3', pattern: 'case\\s+3\\s*:' },
      { id: 't3', name: 'Çarşamba çıktısı var mı?', description: '"Çarşamba" yazdırılmalı', expected: '"Çarşamba"', pattern: '"Çarşamba"' },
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
      { id: 't1', name: 'Ternary kullanıldı mı?', description: '? : operatörü kullanılmalı', expected: '? :', pattern: '\\?.*:' },
      { id: 't2', name: 'Koşul doğru mu?', description: 'puan >= 50 kontrolü yapılmalı', expected: 'puan >= 50', pattern: 'puan\\s*>=\\s*50' },
      { id: 't3', name: '"Geçti" ve "Kaldı" var mı?', description: 'Her iki sonuç da tanımlanmalı', expected: '"Geçti" ve "Kaldı"', pattern: '"Geçti".*"Kaldı"' },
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
      { id: 't1', name: 'For döngüsü var mı?', description: 'for anahtar kelimesi kullanılmalı', expected: 'for', pattern: 'for\\s*\\(' },
      { id: 't2', name: '1\'den başlıyor mu?', description: 'Sayaç 1\'den başlamalı', expected: 'i = 1', pattern: 'i\\s*=\\s*1' },
      { id: 't3', name: '5\'e kadar gidiyor mu?', description: 'Koşul <= 5 olmalı', expected: '<= 5', pattern: '<=\\s*5' },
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
      { id: 't1', name: 'While döngüsü var mı?', description: 'while anahtar kelimesi kullanılmalı', expected: 'while', pattern: 'while\\s*\\(' },
      { id: 't2', name: 'Koşul doğru mu?', description: 'sayac >= 1 kontrolü yapılmalı', expected: 'sayac >= 1', pattern: 'sayac\\s*>=\\s*1' },
      { id: 't3', name: 'Azaltma var mı?', description: 'sayac-- veya sayac = sayac - 1 olmalı', expected: 'sayac--', pattern: '(sayac--|sayac\\s*=\\s*sayac\\s*-\\s*1)' },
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
      { id: 't1', name: 'Do-while var mı?', description: 'do ve while kullanılmalı', expected: 'do { } while', pattern: 'do\\s*\\{' },
      { id: 't2', name: 'Koşul doğru mu?', description: 'sayac < 3 kontrolü yapılmalı', expected: 'sayac < 3', pattern: 'while\\s*\\(\\s*sayac\\s*<\\s*3\\s*\\)' },
      { id: 't3', name: '"Merhaba" yazdırılıyor mu?', description: '"Merhaba" yazdırılmalı', expected: '"Merhaba"', pattern: 'Console\\.WriteLine\\s*\\(\\s*"Merhaba"\\s*\\)' },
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
      { id: 't1', name: 'Foreach var mı?', description: 'foreach anahtar kelimesi kullanılmalı', expected: 'foreach', pattern: 'foreach\\s*\\(' },
      { id: 't2', name: 'Meyveler üzerinde mi?', description: 'in meyveler kullanılmalı', expected: 'in meyveler', pattern: 'in\\s+meyveler' },
      { id: 't3', name: 'Yazdırma var mı?', description: 'Console.WriteLine kullanılmalı', expected: 'Console.WriteLine', pattern: 'Console\\.WriteLine\\s*\\(\\s*meyve\\s*\\)' },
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
      { id: 't1', name: 'Dış for döngüsü var mı?', description: 'Dış for döngüsü kullanılmalı', expected: 'for (int i', pattern: 'for\\s*\\(\\s*int\\s+i' },
      { id: 't2', name: 'İç for döngüsü var mı?', description: 'İç for döngüsü kullanılmalı', expected: 'for (int j', pattern: 'for\\s*\\(\\s*int\\s+j' },
      { id: 't3', name: 'Çarpım var mı?', description: 'i * j işlemi yapılmalı', expected: 'i * j', pattern: 'i\\s*\\*\\s*j' },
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
      { id: 't1', name: 'For döngüsü var mı?', description: 'for döngüsü kullanılmalı', expected: 'for', pattern: 'for\\s*\\(' },
      { id: 't2', name: 'Break kullanıldı mı?', description: 'break anahtar kelimesi kullanılmalı', expected: 'break', pattern: 'break\\s*;' },
      { id: 't3', name: '5 kontrolü var mı?', description: 'i == 5 kontrolü yapılmalı', expected: 'i == 5', pattern: 'i\\s*==\\s*5' },
    ],
    status: 'locked',
  },
];

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(e => e.id === id);
}

export function getExercisesByCategory(category: string): Exercise[] {
  return exercises.filter(e => e.category === category);
}

export function validateCode(exerciseId: string, code: string): TestCase[] {
  const exercise = getExerciseById(exerciseId);
  if (!exercise) {
    return [];
  }

  return exercise.testCases.map(testCase => {
    const pattern = testCase.pattern || testCase.expected;
    try {
      const regex = new RegExp(pattern, 'i');
      const passed = regex.test(code);
      return {
        ...testCase,
        passed,
        actual: passed ? 'Kod doğru yapıyı içeriyor' : 'Kod beklenen yapıyı içermiyor',
        errorMessage: passed ? undefined : `Beklenen: ${testCase.expected}`,
      };
    } catch {
      const passed = code.includes(testCase.expected);
      return {
        ...testCase,
        passed,
        actual: passed ? 'Kod doğru yapıyı içeriyor' : 'Kod beklenen yapıyı içermiyor',
        errorMessage: passed ? undefined : `Beklenen: ${testCase.expected}`,
      };
    }
  });
}

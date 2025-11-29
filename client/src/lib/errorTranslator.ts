// Turkish error translator for C# and Python
export function translateErrorToTurkish(error: string): string {
  if (!error) return '';
  
  const csharpErrorMap: Record<string, string> = {
    'CS1002': 'Sözdizimi Hatası: Noktalı virgül (;) bekleniyor',
    'CS0103': 'Değişken Tanımlanmamış: Adı tanımlanmamış',
    'CS0117': 'Metod Bulunamadı: Nesne bu metodu içermiyor',
    'CS0161': 'Dönüş Eksik: Tüm kod yolları değer döndürmelidir',
    'CS0246': 'Tür Bulunamadı: Sınıf tanımlanmamış',
    'CS0019': 'Operator Hatası: Operatör bu türde kullanılamaz',
    'CS0029': 'Dönüştürme Hatası: Türler uyuşmuyor',
    'error CS': 'C# Derleme Hatası',
  };

  const pythonErrorMap: Record<string, string> = {
    'SyntaxError': 'Sözdizimi Hatası',
    'IndentationError': 'Girinti Hatası',
    'NameError': 'Değişken Tanımlanmamış',
    'TypeError': 'Tür Hatası',
    'ValueError': 'Değer Hatası',
    'IndexError': 'İndeks Hatası',
    'KeyError': 'Anahtar Hatası',
    'AttributeError': 'Öznitelik Hatası',
    'RuntimeError': 'Çalışma Zamanı Hatası',
    'ZeroDivisionError': 'Sıfıra Bölme Hatası',
  };

  const generalMap: Record<string, string> = {
    'expected': 'beklenen',
    'missing': 'eksik',
    'undefined': 'tanımlı değil',
    'cannot': 'yapılamaz',
    'not defined': 'tanımlanmamış',
  };
  
  let translated = error;
  
  // First try C# error codes
  for (const [key, value] of Object.entries(csharpErrorMap)) {
    if (translated.includes(key)) {
      return value + ': ' + translated;
    }
  }
  
  // Then Python errors
  for (const [key, value] of Object.entries(pythonErrorMap)) {
    translated = translated.replace(new RegExp(`\\b${key}\\b`, 'gi'), value);
  }
  
  // Then general keywords
  for (const [key, value] of Object.entries(generalMap)) {
    translated = translated.replace(new RegExp(key, 'gi'), value);
  }
  
  return translated;
}

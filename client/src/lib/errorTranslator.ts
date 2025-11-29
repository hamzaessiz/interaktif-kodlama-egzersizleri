// Turkish error translator for C# and Python
export function translateErrorToTurkish(error: string): string {
  if (!error) return '';
  
  const errorMap: Record<string, string> = {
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
    'undefined is not': 'tanımlı değil',
    'cannot be used': 'kullanılamaz',
    'expected': 'beklenen',
    'missing': 'eksik',
  };
  
  let translated = error;
  
  // Replace error keywords
  for (const [key, value] of Object.entries(errorMap)) {
    translated = translated.replace(new RegExp(key, 'gi'), value);
  }
  
  return translated;
}

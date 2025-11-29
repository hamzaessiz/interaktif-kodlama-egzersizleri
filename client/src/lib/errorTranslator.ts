// Turkish error translator for C# and Python
export function translateErrorToTurkish(error: string): string {
  if (!error) return '';

  // Extract line number if present
  const lineMatch = error.match(/line (\d+)|Satır (\d+)|:(\d+):/);
  const lineNum = lineMatch ? (lineMatch[1] || lineMatch[2] || lineMatch[3]) : null;

  const csharpErrorMap: Record<string, string> = {
    'CS1002': 'Sözdizimi Hatası: Noktalı virgül (;) bekleniyor',
    'CS0103': 'Değişken Tanımlanmamış: Adı tanımlanmamış',
    'CS0117': 'Metod Bulunamadı: Nesne bu metodu içermiyor',
    'CS0161': 'Dönüş Eksik: Tüm kod yolları değer döndürmelidir',
    'CS0246': 'Tür Bulunamadı: Sınıf tanımlanmamış',
    'CS0019': 'Operator Hatası: Operatör bu türde kullanılamaz',
    'CS0029': 'Dönüştürme Hatası: Türler uyuşmuyor',
  };

  const pythonErrorMap: Record<string, string> = {
    'IndentationError': 'Girinti Hatası',
    'SyntaxError': 'Sözdizimi Hatası',
    'NameError': 'Değişken Tanımlanmamış',
    'TypeError': 'Tür Hatası',
    'ValueError': 'Değer Hatası',
    'IndexError': 'İndeks Hatası',
    'KeyError': 'Anahtar Hatası',
    'AttributeError': 'Öznitelik Hatası',
    'RuntimeError': 'Çalışma Zamanı Hatası',
    'ZeroDivisionError': 'Sıfıra Bölme Hatası',
  };

  // Check for C# error codes first
  for (const [code, message] of Object.entries(csharpErrorMap)) {
    if (error.includes(code)) {
      return lineNum ? `Satır ${lineNum}: ${message}` : message;
    }
  }

  // Check for Python errors
  for (const [errorType, message] of Object.entries(pythonErrorMap)) {
    if (error.includes(errorType)) {
      return lineNum ? `Satır ${lineNum}: ${message}` : message;
    }
  }

  // If no specific error type found, clean up the message
  let cleaned = error
    .replace(/expected/gi, 'beklenen')
    .replace(/missing/gi, 'eksik')
    .replace(/undefined/gi, 'tanımlı değil')
    .replace(/cannot/gi, 'yapılamaz')
    .replace(/not defined/gi, 'tanımlanmamış')
    .replace(/unbekeli/gi, 'beklenen')
    .trim();

  // Remove extra details after first meaningful part
  const firstLine = cleaned.split('\n')[0];
  return lineNum ? `Satır ${lineNum}: ${firstLine}` : firstLine;
}

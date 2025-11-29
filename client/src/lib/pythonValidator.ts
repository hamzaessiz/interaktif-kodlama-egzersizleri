export interface SyntaxError {
  line: number;
  message: string;
  severity: 'error' | 'warning';
}

export function validatePythonSyntax(code: string): SyntaxError[] {
  const errors: SyntaxError[] = [];
  const lines = code.split('\n');
  let inMultilineString = false;
  let expectedIndent = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Skip empty lines and comments
    if (!trimmed || trimmed.startsWith('#')) continue;
    
    // Skip incomplete lines (being typed)
    if (trimmed.endsWith('.') || trimmed.endsWith(',') || trimmed.endsWith('(')) {
      continue;
    }

    // Check for multiline strings
    const tripleQuotes = (line.match(/"""/g) || []).length;
    if (tripleQuotes % 2 === 1) {
      inMultilineString = !inMultilineString;
    }
    if (inMultilineString) continue;

    // Check bracket matching
    const openParens = (line.match(/\(/g) || []).length;
    const closeParens = (line.match(/\)/g) || []).length;
    if (openParens !== closeParens) {
      if (openParens > closeParens) {
        errors.push({
          line: i + 1,
          message: "Kapalı olmayan parantez",
          severity: 'error'
        });
      } else {
        errors.push({
          line: i + 1,
          message: "Fazla kapalı parantez",
          severity: 'error'
        });
      }
    }

    // Check for common Python syntax issues
    if (trimmed.startsWith('if ') && !trimmed.endsWith(':')) {
      errors.push({
        line: i + 1,
        message: "if ifadesi ':' ile bitmelidir",
        severity: 'error'
      });
    }

    if (trimmed.startsWith('for ') && !trimmed.endsWith(':')) {
      errors.push({
        line: i + 1,
        message: "for döngüsü ':' ile bitmelidir",
        severity: 'error'
      });
    }

    if (trimmed.startsWith('while ') && !trimmed.endsWith(':')) {
      errors.push({
        line: i + 1,
        message: "while döngüsü ':' ile bitmelidir",
        severity: 'error'
      });
    }

    if (trimmed.startsWith('def ') && !trimmed.endsWith(':')) {
      errors.push({
        line: i + 1,
        message: "Fonksiyon tanımı ':' ile bitmelidir",
        severity: 'error'
      });
    }

    // Check for common typos
    if (trimmed.includes('Print') && !trimmed.includes('print')) {
      errors.push({
        line: i + 1,
        message: "print() küçük harfle yazılmalıdır",
        severity: 'warning'
      });
    }
  }

  return errors;
}

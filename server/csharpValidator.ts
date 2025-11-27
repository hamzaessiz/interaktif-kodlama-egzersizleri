export interface SyntaxError {
  line: number;
  message: string;
  severity: 'error' | 'warning';
}

export function validateCSharpSyntax(code: string): SyntaxError[] {
  const errors: SyntaxError[] = [];
  const lines = code.split('\n');
  let bracketCount = 0;
  let parenCount = 0;
  let braceCount = 0;
  let inString = false;
  let inComment = false;
  let inMultilineComment = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let j = 0;

    // Track multi-line comments
    while (j < line.length) {
      // Multi-line comment start
      if (!inString && line.substring(j, j + 2) === '/*') {
        inMultilineComment = true;
        j += 2;
        continue;
      }
      // Multi-line comment end
      if (inMultilineComment && line.substring(j, j + 2) === '*/') {
        inMultilineComment = false;
        j += 2;
        continue;
      }
      if (inMultilineComment) {
        j++;
        continue;
      }

      // Single-line comment
      if (!inString && line.substring(j, j + 2) === '//') {
        break;
      }

      // String handling
      if (line[j] === '"' && (j === 0 || line[j - 1] !== '\\')) {
        inString = !inString;
      }

      if (!inString) {
        if (line[j] === '[') bracketCount++;
        if (line[j] === ']') bracketCount--;
        if (line[j] === '(') parenCount++;
        if (line[j] === ')') parenCount--;
        if (line[j] === '{') braceCount++;
        if (line[j] === '}') braceCount--;
      }

      j++;
    }

    // Check for common syntax patterns
    const trimmed = line.trim();

    // Check if-else structure
    if (trimmed.startsWith('if') && !trimmed.includes('(')) {
      errors.push({
        line: i + 1,
        message: "if ifadesi ( ile başlamalıdır",
        severity: 'error'
      });
    }

    // Check for missing semicolon at end of statements
    if (trimmed.length > 0 && 
        !trimmed.endsWith('{') && 
        !trimmed.endsWith('}') && 
        !trimmed.endsWith('(') &&
        !trimmed.endsWith(',') &&
        !trimmed.endsWith(';') &&
        !inMultilineComment &&
        !trimmed.startsWith('//') &&
        !trimmed.startsWith('*') &&
        (trimmed.includes('Console.') || trimmed.includes('=') || trimmed.includes('var '))) {
      if (!trimmed.endsWith(')') || (trimmed.includes('if') || trimmed.includes('for') || trimmed.includes('while'))) {
        // Only warn if it looks like a statement
        if (trimmed.match(/^(var|int|string|bool|double|float|char|Console\.)/)) {
          errors.push({
            line: i + 1,
            message: "Satır ; ile sonlandırılmalı",
            severity: 'warning'
          });
        }
      }
    }
  }

  // Check bracket/paren/brace balance
  if (bracketCount !== 0) {
    errors.push({
      line: lines.length,
      message: `Dengeli olmayan [ ve ]: ${bracketCount > 0 ? 'eksik ]' : 'fazla ]'}`,
      severity: 'error'
    });
  }
  if (parenCount !== 0) {
    errors.push({
      line: lines.length,
      message: `Dengeli olmayan ( ve ): ${parenCount > 0 ? 'eksik )' : 'fazla )'}`,
      severity: 'error'
    });
  }
  if (braceCount !== 0) {
    errors.push({
      line: lines.length,
      message: `Dengeli olmayan { ve }: ${braceCount > 0 ? 'eksik }' : 'fazla }'}`,
      severity: 'error'
    });
  }

  // Check for required Main method
  if (!code.includes('static void Main') && !code.includes('static async Task Main')) {
    errors.push({
      line: 1,
      message: "Program 'static void Main()' metodunu içermelidir",
      severity: 'error'
    });
  }

  return errors;
}

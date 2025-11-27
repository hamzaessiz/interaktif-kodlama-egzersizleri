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
  let inMultilineComment = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let j = 0;

    while (j < line.length) {
      if (!inString && line.substring(j, j + 2) === '/*') {
        inMultilineComment = true;
        j += 2;
        continue;
      }
      if (inMultilineComment && line.substring(j, j + 2) === '*/') {
        inMultilineComment = false;
        j += 2;
        continue;
      }
      if (inMultilineComment) {
        j++;
        continue;
      }

      if (!inString && line.substring(j, j + 2) === '//') {
        break;
      }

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

    const trimmed = line.trim();
    
    // Check if statement has proper syntax
    if (trimmed.startsWith('if') && !trimmed.includes('(')) {
      errors.push({
        line: i + 1,
        message: "if ifadesi ( ile başlamalıdır",
        severity: 'error'
      });
    }

    // Check for missing semicolon
    if (trimmed.length > 0 && 
        !trimmed.endsWith('{') && 
        !trimmed.endsWith('}') && 
        !trimmed.endsWith('(') &&
        !trimmed.startsWith('//') &&
        !trimmed.startsWith('*') &&
        !trimmed.startsWith('/*') &&
        !inMultilineComment) {
      
      // Lines that typically need semicolons
      const hasConsoleCall = trimmed.includes('Console.Write') || trimmed.includes('Console.WriteLine');
      const hasVariableDecl = trimmed.match(/^(var |int |string |bool |double |float |char )/);
      const hasReturn = trimmed.startsWith('return ');
      const hasBreak = trimmed === 'break' || trimmed === 'continue';
      const closesParenthesis = trimmed.match(/\);$/);
      
      if ((hasConsoleCall || hasVariableDecl || hasReturn || hasBreak || closesParenthesis) && 
          !trimmed.endsWith(';')) {
        errors.push({
          line: i + 1,
          message: "Satır ; ile sonlandırılmalı",
          severity: 'warning'
        });
      }
    }

  }

  if (bracketCount !== 0) {
    errors.push({
      line: lines.length,
      message: `Dengeli olmayan [ ve ]`,
      severity: 'error'
    });
  }
  if (parenCount !== 0) {
    errors.push({
      line: lines.length,
      message: `Dengeli olmayan ( ve )`,
      severity: 'error'
    });
  }
  if (braceCount !== 0) {
    errors.push({
      line: lines.length,
      message: `Dengeli olmayan { ve }`,
      severity: 'error'
    });
  }

  if (!code.includes('static void Main') && !code.includes('static async Task Main')) {
    errors.push({
      line: 1,
      message: "Program 'static void Main()' metodunu içermelidir",
      severity: 'error'
    });
  }

  return errors;
}

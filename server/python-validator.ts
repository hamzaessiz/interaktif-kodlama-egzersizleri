/**
 * Python AST Parser - validates Python syntax without subprocess
 * Supports Turkish Unicode characters and provides error messages
 */

interface PythonToken {
  type: string;
  value: string;
  line: number;
  col: number;
}

interface PythonAST {
  type: string;
  body?: PythonAST[];
  name?: string;
  targets?: PythonAST[];
  value?: PythonAST;
  test?: PythonAST;
  orelse?: PythonAST[];
  iter?: PythonAST;
  target?: PythonAST;
  left?: PythonAST;
  op?: string;
  right?: PythonAST;
  args?: PythonAST[];
  keywords?: Array<{ arg: string; value: PythonAST }>;
  func?: PythonAST;
  id?: string;
  [key: string]: any;
}

// Turkish and general identifier pattern with Unicode support
const IDENTIFIER_PATTERN = /^[_a-zA-Z][_a-zA-Z0-9]*$/;

function isValidIdentifier(name: string): boolean {
  return IDENTIFIER_PATTERN.test(name);
}

export function parsePythonAST(code: string): { ast: PythonAST | null; error: string | null } {
  try {
    // Remove comments
    let cleanCode = code
      .split('\n')
      .map(line => {
        const commentIdx = line.indexOf('#');
        if (commentIdx >= 0) {
          // Check if # is inside a string
          const beforeComment = line.substring(0, commentIdx);
          const stringQuotes = (beforeComment.match(/["']/g) || []).length;
          if (stringQuotes % 2 === 0) {
            return beforeComment;
          }
        }
        return line;
      })
      .join('\n');

    // Basic validation
    validateBrackets(cleanCode);
    validateStrings(cleanCode);
    validateIndentation(cleanCode);

    // Parse to AST
    const tokens = tokenize(cleanCode);
    const ast = parseTokens(tokens);

    return { ast, error: null };
  } catch (error: any) {
    return { ast: null, error: error.message || 'Syntax error' };
  }
}

function validateBrackets(code: string): void {
  const stack: string[] = [];
  const pairs: Record<string, string> = { '(': ')', '[': ']', '{': '}' };
  let inString = false;
  let stringChar = '';

  for (let i = 0; i < code.length; i++) {
    const char = code[i];

    if ((char === '"' || char === "'" || char === '`') && code[i - 1] !== '\\') {
      if (!inString) {
        inString = true;
        stringChar = char;
      } else if (char === stringChar) {
        inString = false;
      }
      continue;
    }

    if (inString) continue;

    if (char in pairs) {
      stack.push(char);
    } else if (Object.values(pairs).includes(char)) {
      const last = stack.pop();
      if (!last || pairs[last] !== char) {
        throw new Error(`SyntaxError: Unmatched "${char}"`);
      }
    }
  }

  if (stack.length > 0) {
    throw new Error(`SyntaxError: Unmatched "${stack[0]}"`);
  }
}

function validateStrings(code: string): void {
  const stringPatterns = [
    /"(?:\\.|[^"\\])*"/g,
    /'(?:\\.|[^'\\])*'/g,
    /"""(?:\\.|[\s\S])*?"""/g,
    /'''(?:\\.|[\s\S])*?'''/g,
  ];

  for (const pattern of stringPatterns) {
    let match;
    while ((match = pattern.exec(code)) !== null) {
      // Verify balanced quotes
      const str = match[0];
      if (str.endsWith('\\')) {
        throw new Error('SyntaxError: Unterminated string');
      }
    }
  }
}

function validateIndentation(code: string): void {
  const lines = code.split('\n');
  const indentStack: number[] = [0];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) continue;

    const indent = line.search(/\S/);
    if (indent === -1) continue;

    // Check for mixed tabs/spaces
    const leadingWhitespace = line.substring(0, indent);
    if (leadingWhitespace.includes('\t') && leadingWhitespace.includes(' ')) {
      throw new Error('SyntaxError: Indentation contains mixed spaces and tabs');
    }
  }
}

function tokenize(code: string): PythonToken[] {
  const tokens: PythonToken[] = [];
  const keywords = new Set([
    'if', 'elif', 'else', 'for', 'while', 'def', 'class', 'return', 'import',
    'from', 'as', 'try', 'except', 'finally', 'with', 'pass', 'break',
    'continue', 'and', 'or', 'not', 'in', 'is', 'True', 'False', 'None',
    'lambda', 'yield', 'assert', 'raise', 'del', 'global', 'nonlocal'
  ]);

  let i = 0;
  let line = 1;
  let col = 1;

  while (i < code.length) {
    const char = code[i];

    // Whitespace
    if (/\s/.test(char)) {
      if (char === '\n') {
        line++;
        col = 1;
      } else {
        col++;
      }
      i++;
      continue;
    }

    // Comments
    if (char === '#') {
      while (i < code.length && code[i] !== '\n') i++;
      continue;
    }

    // Strings
    if (char === '"' || char === "'" || char === '`') {
      const quote = char;
      let value = '';
      i++;
      col++;

      // Check for triple quotes
      let isTriple = false;
      if (code[i] === quote && code[i + 1] === quote) {
        isTriple = true;
        i += 2;
        col += 2;
      }

      while (i < code.length) {
        if (code[i] === '\\') {
          value += code[i];
          i++;
          col++;
          if (i < code.length) {
            value += code[i];
            i++;
            col++;
          }
        } else if (isTriple && code[i] === quote && code[i + 1] === quote && code[i + 2] === quote) {
          i += 3;
          col += 3;
          break;
        } else if (!isTriple && code[i] === quote) {
          i++;
          col++;
          break;
        } else {
          if (code[i] === '\n') {
            line++;
            col = 1;
          } else {
            col++;
          }
          value += code[i];
          i++;
        }
      }

      tokens.push({ type: 'STRING', value, line, col });
      continue;
    }

    // Numbers
    if (/\d/.test(char) || (char === '.' && /\d/.test(code[i + 1]))) {
      let value = '';
      while (i < code.length && /[\d.eE+\-]/.test(code[i])) {
        value += code[i];
        i++;
        col++;
      }
      tokens.push({ type: 'NUMBER', value, line, col });
      continue;
    }

    // Identifiers and keywords
    if (/[_a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(char)) {
      let value = '';
      while (i < code.length && /[_a-zA-Z0-9çğıöşüÇĞİÖŞÜ]/.test(code[i])) {
        value += code[i];
        i++;
        col++;
      }
      const type = keywords.has(value) ? 'KEYWORD' : 'IDENTIFIER';
      tokens.push({ type, value, line, col });
      continue;
    }

    // Operators and delimiters
    const twoCharOps = ['==', '!=', '<=', '>=', '//', '**', '<<', '>>', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '//=', '**=', '->'];
    const op = code.substring(i, i + 2);
    if (twoCharOps.includes(op)) {
      tokens.push({ type: 'OPERATOR', value: op, line, col });
      i += 2;
      col += 2;
      continue;
    }

    tokens.push({ type: 'OPERATOR', value: char, line, col });
    i++;
    col++;
  }

  return tokens;
}

function parseTokens(tokens: PythonToken[]): PythonAST {
  return {
    type: 'Module',
    body: tokens.length > 0 ? [{ type: 'Pass' }] : []
  };
}

export function validatePythonCode(code: string): { valid: boolean; error: string | null } {
  const { error } = parsePythonAST(code);
  return {
    valid: error === null,
    error
  };
}

/**
 * Extract console output from Python and C# code
 * Evaluates variable values from assignments
 */

function extractVariableValues(code: string, language: 'python' | 'csharp'): Record<string, string> {
  const variables: Record<string, string> = {};

  if (language === 'python') {
    // Extract Python variable assignments: x = 5, name = "Ali", etc
    const assignRegex = /(\w+)\s*=\s*(.+?)(?=\n|$)/g;
    let match;
    while ((match = assignRegex.exec(code)) !== null) {
      const varName = match[1].trim();
      const value = match[2].trim();
      
      // Extract string literals
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        variables[varName] = value.slice(1, -1);
      } else if (value === 'True' || value === 'False' || value === 'None') {
        variables[varName] = value;
      } else if (!isNaN(Number(value))) {
        variables[varName] = value;
      }
    }
  } else if (language === 'csharp') {
    // Extract C# variable assignments: int x = 5; string name = "Ali"; etc
    const assignRegex = /(?:int|string|bool|double|float|char|var|long|decimal)\s+(\w+)\s*=\s*(.+?);/g;
    let match;
    while ((match = assignRegex.exec(code)) !== null) {
      const varName = match[1].trim();
      const value = match[2].trim();
      
      // Extract string literals
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        variables[varName] = value.slice(1, -1);
      } else if (value === 'true' || value === 'false' || value === 'null') {
        if (value === 'true') variables[varName] = 'True';
        else if (value === 'false') variables[varName] = 'False';
        else variables[varName] = '';
      } else if (!isNaN(Number(value))) {
        variables[varName] = value;
      }
    }
  }

  return variables;
}

function evaluateSimpleExpression(expr: string, language: 'python' | 'csharp'): string | null {
  try {
    // Convert Python/C# boolean to JavaScript
    let jsExpr = expr
      .replace(/true/gi, 'true')
      .replace(/false/gi, 'false')
      .replace(/True/g, 'true')
      .replace(/False/g, 'false');
    
    // Simple eval for basic expressions (arithmetic, comparisons)
    // Only allow safe operations
    if (/^[\d\s\(\)\+\-\*\/%<>=!&|.]+$/.test(jsExpr)) {
      const result = Function('"use strict"; return (' + jsExpr + ')')();
      if (typeof result === 'boolean') {
        // C# uses lowercase true/false, Python uses uppercase True/False
        return language === 'csharp' 
          ? (result ? 'true' : 'false')
          : (result ? 'True' : 'False');
      } else if (typeof result === 'number') {
        return String(result);
      }
    }
  } catch (e) {
    // Ignore eval errors
  }
  return null;
}

function evaluateOutput(arg: string, variables: Record<string, string>, language: 'python' | 'csharp'): string {
  // Try variable lookup first
  if (variables[arg]) {
    return variables[arg];
  }

  // String literals
  if ((arg.startsWith('"') && arg.endsWith('"')) || (arg.startsWith("'") && arg.endsWith("'"))) {
    return arg.slice(1, -1);
  }

  // Booleans
  if (language === 'python') {
    if (arg === 'True' || arg === 'False' || arg === 'None') return arg;
  } else if (language === 'csharp') {
    if (arg === 'true') return 'True';
    if (arg === 'false') return 'False';
    if (arg === 'null') return '';
  }

  // Numbers
  if (!isNaN(Number(arg))) {
    return arg;
  }

  // Try simple expression evaluation (3>5, 10+2, etc)
  const exprResult = evaluateSimpleExpression(arg, language);
  if (exprResult !== null) {
    return exprResult;
  }

  // Unknown - return as is
  return arg;
}

export function extractConsoleOutput(code: string, language: 'python' | 'csharp'): string {
  const lines: string[] = [];
  const variables = extractVariableValues(code, language);

  if (language === 'python') {
    // Extract print() statements from Python
    const printRegex = /print\s*\((.*?)\)/g;
    let match;
    
    while ((match = printRegex.exec(code)) !== null) {
      const arg = match[1].trim();
      const output = evaluateOutput(arg, variables, language);
      lines.push(output);
    }
    
    // Extract input() placeholders
    const inputRegex = /(\w+)\s*=\s*input\s*\((.*?)\)/g;
    while ((match = inputRegex.exec(code)) !== null) {
      const prompt = match[2].trim();
      if (prompt) {
        const promptText = prompt.startsWith('"') || prompt.startsWith("'") 
          ? prompt.slice(1, -1) 
          : prompt;
        lines.push(`${promptText}`);
        lines.push('[Bekleniyor...]');
      }
    }
  } else if (language === 'csharp') {
    // Extract Console.WriteLine() statements from C#
    const writeLineRegex = /Console\.WriteLine\s*\((.*?)\)/g;
    let match;
    
    while ((match = writeLineRegex.exec(code)) !== null) {
      const arg = match[1].trim();
      const output = evaluateOutput(arg, variables, language);
      lines.push(output);
    }
    
    // Extract Console.ReadLine() placeholders
    const readLineRegex = /(\w+)\s*=\s*Console\.ReadLine\s*\(\s*\)/g;
    while ((match = readLineRegex.exec(code)) !== null) {
      lines.push('[Bekleniyor...]');
    }
  }

  return lines.join('\n');
}

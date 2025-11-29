/**
 * Extract console output from Python and C# code
 * Evaluates variable values from assignments
 */

function extractVariableValues(code: string, language: 'python' | 'csharp'): Record<string, string> {
  const variables: Record<string, string> = {};

  if (language === 'python') {
    // Extract Python variable assignments: x = 5, name = "Ali", lists, dicts, etc
    const assignRegex = /(\w+)\s*=\s*(.+?)(?=\n|$)/g;
    let match;
    while ((match = assignRegex.exec(code)) !== null) {
      const varName = match[1].trim();
      let value = match[2].trim();
      
      // Extract string literals
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        variables[varName] = value.slice(1, -1);
      } else if (value === 'True' || value === 'False' || value === 'None') {
        variables[varName] = value;
      } else if (!isNaN(Number(value))) {
        variables[varName] = value;
      } else if (value.startsWith('[') || value.startsWith('{') || value.startsWith('(')) {
        // Handle lists, dicts, tuples
        variables[varName] = value;
      } else if (value.includes('[') && value.includes(':')) {
        // Handle slices like rakamlar[2:5]
        variables[varName] = '[slice]';
      } else if (/^[a-zA-Z_]\w*\[/.test(value)) {
        // Handle indexing like list[0]
        variables[varName] = '[indexed]';
      } else if (/^(len|range|list|dict|tuple|str|int|float)\s*\(/.test(value)) {
        // Handle function calls
        variables[varName] = '[function_result]';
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

function evaluateSimpleExpression(expr: string, variables: Record<string, string>, language: 'python' | 'csharp'): string | null {
  try {
    // Replace variables with their values
    let jsExpr = expr;
    for (const [varName, value] of Object.entries(variables)) {
      // Replace variable references (but not inside strings)
      const varRegex = new RegExp(`\\b${varName}\\b`, 'g');
      jsExpr = jsExpr.replace(varRegex, `"${value}"`);
    }
    
    // Convert Python/C# boolean to JavaScript
    jsExpr = jsExpr
      .replace(/true/gi, 'true')
      .replace(/false/gi, 'false')
      .replace(/True/g, 'true')
      .replace(/False/g, 'false');
    
    // Allow safe operations including string concatenation
    if (/^[\d\s\(\)\+\-\*\/%<>=!&|."']+$/.test(jsExpr)) {
      const result = Function('"use strict"; return (' + jsExpr + ')')();
      if (typeof result === 'boolean') {
        // C# uses lowercase true/false, Python uses uppercase True/False
        return language === 'csharp' 
          ? (result ? 'true' : 'false')
          : (result ? 'True' : 'False');
      } else if (typeof result === 'number') {
        return String(result);
      } else if (typeof result === 'string') {
        return result;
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

  // Try simple expression evaluation (3>5, 10+2, x+5, etc)
  const exprResult = evaluateSimpleExpression(arg, variables, language);
  if (exprResult !== null) {
    return exprResult;
  }

  // Check if it's an undefined variable (single identifier that's not in variables)
  if (/^[a-zA-Z_]\w*$/.test(arg) && !variables[arg]) {
    // It's an undefined variable - return placeholder
    return '[tanımsız]';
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
      const promptText = prompt.startsWith('"') || prompt.startsWith("'") 
        ? prompt.slice(1, -1) 
        : prompt;
      if (promptText) {
        lines.push(promptText);
      }
      lines.push('[INPUT_PLACEHOLDER]');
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
      lines.push('[INPUT_PLACEHOLDER]');
    }
  }

  return lines.join('\n');
}

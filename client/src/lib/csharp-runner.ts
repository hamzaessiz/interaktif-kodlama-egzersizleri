// Extract Console.ReadLine() calls from C# code
export function extractCSharpInputStatements(code: string): Array<{ prompt: string; originalMatch: string; index: number }> {
  const inputs: Array<{ prompt: string; originalMatch: string; index: number }> = [];
  
  // Match Console.ReadLine() and prompt before it
  const readLineRegex = /Console\.ReadLine\s*\(\s*\)/g;
  let match;
  
  while ((match = readLineRegex.exec(code)) !== null) {
    // Look backward for WriteLine with prompt
    let prompt = '';
    const beforeCode = code.substring(0, match.index);
    const writeLineMatch = beforeCode.match(/Console\.WriteLine\s*\(\s*['"`]([^'"`]*?)['"`]\s*\)\s*;?\s*$/);
    
    if (writeLineMatch) {
      prompt = writeLineMatch[1];
    }
    
    inputs.push({
      prompt: prompt,
      originalMatch: match[0],
      index: match.index
    });
  }
  
  return inputs;
}

// Replace Console.ReadLine() calls with provided values
export function replaceCSharpInputStatements(code: string, values: string[]): string {
  let result = code;
  const readLineRegex = /Console\.ReadLine\s*\(\s*\)/g;
  let valueIndex = 0;
  
  result = result.replace(readLineRegex, () => {
    if (valueIndex < values.length) {
      const value = values[valueIndex++];
      // Escape backslash and double quotes
      const escaped = value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      return '"' + escaped + '"';
    }
    return '""';
  });
  
  return result;
}

/**
 * Extract console output from Python and C# code
 * This simulates what would be printed to stdout
 */

export function extractConsoleOutput(code: string, language: 'python' | 'csharp'): string {
  const lines: string[] = [];

  if (language === 'python') {
    // Extract print() statements from Python
    const printRegex = /print\s*\((.*?)\)/g;
    let match;
    
    while ((match = printRegex.exec(code)) !== null) {
      const arg = match[1].trim();
      
      // Simple evaluation for string literals
      if (arg.startsWith('"') && arg.endsWith('"')) {
        lines.push(arg.slice(1, -1));
      } else if (arg.startsWith("'") && arg.endsWith("'")) {
        lines.push(arg.slice(1, -1));
      } else if (arg === 'True') {
        lines.push('True');
      } else if (arg === 'False') {
        lines.push('False');
      } else if (arg === 'None') {
        lines.push('None');
      } else if (!isNaN(Number(arg))) {
        lines.push(arg);
      } else {
        // For variables or expressions, show the code
        lines.push(arg);
      }
    }
    
    // Extract input() placeholders (show expected input)
    const inputRegex = /(\w+)\s*=\s*input\s*\((.*?)\)/g;
    while ((match = inputRegex.exec(code)) !== null) {
      const prompt = match[2].trim();
      if (prompt) {
        const promptText = prompt.startsWith('"') || prompt.startsWith("'") 
          ? prompt.slice(1, -1) 
          : prompt;
        lines.push(`${promptText}`);
        lines.push('[Kullanıcı girişi beklenip...]');
      }
    }
  } else if (language === 'csharp') {
    // Extract Console.WriteLine() statements from C#
    const writeLineRegex = /Console\.WriteLine\s*\((.*?)\)/g;
    let match;
    
    while ((match = writeLineRegex.exec(code)) !== null) {
      const arg = match[1].trim();
      
      if (arg.startsWith('"') && arg.endsWith('"')) {
        lines.push(arg.slice(1, -1));
      } else if (arg.startsWith("'") && arg.endsWith("'")) {
        lines.push(arg.slice(1, -1));
      } else if (arg === 'true') {
        lines.push('True');
      } else if (arg === 'false') {
        lines.push('False');
      } else if (arg === 'null') {
        lines.push('');
      } else if (!isNaN(Number(arg))) {
        lines.push(arg);
      } else {
        lines.push(arg);
      }
    }
    
    // Extract Console.ReadLine() placeholders
    const readLineRegex = /(\w+)\s*=\s*Console\.ReadLine\s*\(\s*\)/g;
    while ((match = readLineRegex.exec(code)) !== null) {
      lines.push('[Kullanıcı girişi beklenip...]');
    }
  }

  return lines.join('\n');
}

import { exec } from 'child_process';
import { writeFileSync, unlinkSync } from 'fs';
import { promisify } from 'util';
import * as path from 'path';
import * as os from 'os';

const execAsync = promisify(exec);

export async function runCSharpCode(code: string): Promise<{
  output: string;
  error: string | null;
}> {
  const tmpDir = os.tmpdir();
  const csFile = path.join(tmpDir, `csharp_${Date.now()}.cs`);
  const exeFile = path.join(tmpDir, `csharp_${Date.now()}.exe`);
  
  try {
    // Wrap code in Program class if needed
    let fullCode = code;
    if (!code.includes("class") && !code.includes("namespace")) {
      fullCode = `using System;\nusing System.Collections.Generic;\npublic class Program {\n  public static void Main() {\n${code.split('\n').map(line => '    ' + line).join('\n')}\n  }\n}`;
    }
    
    writeFileSync(csFile, fullCode);
    
    // Compile with mcs (Mono C# compiler)
    try {
      await execAsync(`mcs -out:${exeFile} ${csFile}`, {
        timeout: 10000,
        maxBuffer: 1024 * 1024
      });
    } catch (compileErr: any) {
      // Extract only the main error message from mcs compiler
      const errorMsg = compileErr.stderr || compileErr.message || 'Compilation failed';
      const lines = errorMsg.split('\n');
      // Find first meaningful error line (usually contains .cs:line)
      let cleanError = errorMsg;
      for (const line of lines) {
        if (line.includes('error') || line.includes('Error')) {
          cleanError = line.trim();
          break;
        }
      }
      return {
        output: '',
        error: cleanError
      };
    }
    
    // Run executable
    try {
      const { stdout, stderr } = await execAsync(`mono ${exeFile}`, {
        timeout: 10000,
        maxBuffer: 1024 * 1024
      });
      
      return {
        output: (stdout || '').trim(),
        error: stderr ? stderr.split('\n')[0] : null
      };
    } catch (runErr: any) {
      // Extract only first error line for runtime errors
      const errorMsg = runErr.stderr || runErr.message || 'Runtime error';
      const firstLine = errorMsg.split('\n')[0];
      return {
        output: '',
        error: firstLine || errorMsg
      };
    }
  } finally {
    try { unlinkSync(csFile); } catch (e) {}
    try { unlinkSync(exeFile); } catch (e) {}
  }
}

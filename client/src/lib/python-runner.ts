import type { PyodideInterface } from 'pyodide';

let pyodideReady: PyodideInterface | null = null;
let pyodidePromise: Promise<PyodideInterface | null> | null = null;

/**
 * Extract all input() calls from Python code
 * Returns array of { prompt, index }
 */
export function extractInputStatements(code: string): Array<{ prompt: string; originalMatch: string; index: number }> {
  const inputs: Array<{ prompt: string; originalMatch: string; index: number }> = [];
  
  // Match input() calls: input("prompt"), input('prompt'), input(), etc.
  const inputRegex = /input\s*\(\s*(['"']?)([^'"]*?)\1\s*\)/g;
  let match;
  
  while ((match = inputRegex.exec(code)) !== null) {
    const prompt = match[2] || '';
    inputs.push({
      prompt: prompt,
      originalMatch: match[0],
      index: match.index
    });
  }
  
  return inputs;
}

/**
 * Replace input() calls with provided values
 */
export function replaceInputStatements(code: string, values: string[]): string {
  let result = code;
  const inputRegex = /input\s*\(\s*(['"']?)([^'"]*?)\1\s*\)/g;
  let valueIndex = 0;
  
  result = result.replace(inputRegex, () => {
    if (valueIndex < values.length) {
      const value = values[valueIndex++];
      // Escape quotes in value if needed
      const escaped = value.replace(/'/g, "\\'");
      return `'${escaped}'`;
    }
    return "''";
  });
  
  return result;
}

/**
 * Initialize Pyodide - run Python in the browser
 */
async function initPyodide(): Promise<PyodideInterface> {
  if (pyodideReady) {
    return pyodideReady;
  }
  
  if (pyodidePromise) {
    const result = await pyodidePromise;
    if (result) return result;
  }
  
  pyodidePromise = (async () => {
    try {
      const { loadPyodide } = await import('pyodide');
      pyodideReady = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/',
      });
      return pyodideReady;
    } catch (error) {
      console.error('Failed to load Pyodide:', error);
      pyodidePromise = null;
      throw new Error(`Pyodide loading failed: ${error}`);
    }
  })();
  
  const result = await pyodidePromise;
  if (!result) throw new Error('Pyodide loading failed');
  return result;
}


/**
 * Run Python code and capture output
 * Note: input() calls must be replaced BEFORE sending to this function
 */
export async function runPythonCode(code: string): Promise<{
  output: string;
  error: string | null;
}> {
  try {
    const pyodide = await initPyodide();
    
    // Capture print output
    let capturedOutput = '';
    
    // Setup Python environment with print override
    pyodide.runPython(`
import sys
from io import StringIO

_output = StringIO()
sys.stdout = _output

def print(*args, **kwargs):
    sep = kwargs.get('sep', ' ')
    end = kwargs.get('end', '\\n')
    _output.write(sep.join(str(arg) for arg in args) + end)
`);
    
    // Run user code (with input() replaced by string values)
    await pyodide.runPythonAsync(code);
    
    // Get captured output
    capturedOutput = pyodide.runPython('_output.getvalue()');
    
    // Reset stdout
    pyodide.runPython('sys.stdout = sys.__stdout__');
    
    return {
      output: capturedOutput.trim(),
      error: null
    };
  } catch (error: any) {
    // Extract Python error message - get only the last meaningful line
    const errorMsg = error.message || error.toString();
    
    // Extract last line with actual error (e.g., "IndentationError: unexpected indent")
    const lines = errorMsg.split('\n');
    let cleanError = errorMsg.replace(/^Error: /, '');
    
    // Find the actual error line (usually the last non-empty line with Error/Exception)
    for (let i = lines.length - 1; i >= 0; i--) {
      const line = lines[i].trim();
      if (line && (line.includes('Error:') || line.includes('Exception:') || /^[A-Z]\w+Error:/.test(line))) {
        cleanError = line;
        break;
      }
      // If line has indentation and starts with an error name
      if (line && /^[A-Z]\w+(Error|Exception):/.test(line)) {
        cleanError = line;
        break;
      }
    }
    
    return {
      output: '',
      error: cleanError
    };
  }
}

/**
 * Validate Python syntax without executing
 */
export async function validatePythonSyntax(code: string): Promise<string | null> {
  try {
    const pyodide = await initPyodide();
    
    // Try to compile (syntax check only)
    pyodide.runPython(`
import py_compile
import tempfile
import os

try:
    # Create temp file
    with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False) as f:
        f.write('''${code.replace(/'/g, "\\'")}''')
        temp_path = f.name
    
    # Try to compile
    py_compile.compile(temp_path, doraise=True)
    os.unlink(temp_path)
    _syntax_valid = True
except SyntaxError as e:
    _syntax_valid = False
    _syntax_error = str(e)
`);
    
    const isValid = pyodide.runPython('_syntax_valid');
    if (!isValid) {
      const error = pyodide.runPython('_syntax_error');
      return error;
    }
    
    return null;
  } catch (error: any) {
    return error.message || 'Syntax error';
  }
}

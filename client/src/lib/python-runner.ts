import type { PyodideInterface } from 'pyodide';

let pyodideReady: PyodideInterface | null = null;
let pyodidePromise: Promise<PyodideInterface | null> | null = null;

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
 */
export async function runPythonCode(code: string): Promise<{
  output: string;
  error: string | null;
}> {
  try {
    const pyodide = await initPyodide();
    
    // Capture print output
    let capturedOutput = '';
    
    // Override print function and input function
    pyodide.runPython(`
import sys
from io import StringIO

_output = StringIO()
sys.stdout = _output

def print(*args, **kwargs):
    sep = kwargs.get('sep', ' ')
    end = kwargs.get('end', '\\n')
    _output.write(sep.join(str(arg) for arg in args) + end)

_input_value = None

def input(prompt=''):
    # For now, return empty string
    # In future, can be extended with UI interaction
    if prompt:
        print(prompt, end='')
    return ''
`);
    
    // Run user code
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
    // Extract Python error message
    const errorMsg = error.message || error.toString();
    
    // Clean up Pyodide error messages
    const cleanError = errorMsg
      .replace(/^Error: /, '')
      .split('\n')[0]; // Get first line only
    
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

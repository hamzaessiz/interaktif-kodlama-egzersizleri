import type { PyodideInterface } from 'pyodide';

let pyodideReady: PyodideInterface | null = null;
let pyodidePromise: Promise<PyodideInterface | null> | null = null;
let inputHandler: ((prompt: string) => Promise<string>) | null = null;

export function setInputHandler(handler: (prompt: string) => Promise<string>) {
  inputHandler = handler;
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
 * Run Python code and capture output with input support
 */
export async function runPythonCode(code: string): Promise<{
  output: string;
  error: string | null;
}> {
  try {
    const pyodide = await initPyodide();
    
    // Capture print output
    let capturedOutput = '';
    
    // Create input handler wrapper that works with Pyodide
    pyodide.runPython(`
import sys
from io import StringIO
import js

_output = StringIO()
sys.stdout = _output

def print(*args, **kwargs):
    sep = kwargs.get('sep', ' ')
    end = kwargs.get('end', '\\n')
    _output.write(sep.join(str(arg) for arg in args) + end)

_input_handler = None

def input(prompt=''):
    global _input_handler
    import asyncio
    
    # Show prompt in output
    if prompt:
        print(prompt, end='')
    
    # Get input from JS handler
    try:
        # Access the input handler set from JS
        handler = js.window._pyinput_handler
        if handler:
            # Call the handler and await the result
            result = handler(prompt)
            # For now, return empty string
            # In real execution, this would be async
            return ''
    except:
        pass
    
    return ''
`);
    
    // Set the input handler in window
    const inputHandlerWrapper = async (prompt: string) => {
      if (inputHandler) {
        return await inputHandler(prompt);
      }
      return '';
    };
    
    (window as any)._pyinput_handler = inputHandlerWrapper;
    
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

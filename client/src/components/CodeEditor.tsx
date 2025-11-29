import { useState, useCallback, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw, ZoomIn, ZoomOut, Maximize2, Minimize2 } from 'lucide-react';
import { validateCSharpSyntax } from '@/lib/csharpValidator';
import { validatePythonSyntax } from '@/lib/pythonValidator';
import hljs from 'highlight.js/lib/core';
import python from 'highlight.js/lib/languages/python';
import csharp from 'highlight.js/lib/languages/csharp';
import 'highlight.js/styles/atom-one-light.css';

// Register languages with highlight.js
hljs.registerLanguage('python', python);
hljs.registerLanguage('csharp', csharp);

const csharpSuggestions = [
  'using', 'namespace', 'class', 'public', 'private', 'protected', 'static',
  'void', 'int', 'string', 'bool', 'double', 'float', 'char', 'var', 'const',
  'if', 'else', 'switch', 'case', 'default', 'break', 'continue', 'return',
  'for', 'foreach', 'while', 'do', 'in', 'new', 'true', 'false', 'null',
  'Console.WriteLine', 'Console.Write', 'Console.ReadLine', 'Console.Read',
  'int.Parse', 'Convert.ToInt32', 'Convert.ToDouble',
  'Console', 'WriteLine', 'Write', 'ReadLine', 'Read',
  'Parse', 'ToString', 'Convert', 'System', 'Math',
  'Array', 'List', 'String', 'Random', 'Length',
];

const pythonSuggestions = [
  'def', 'class', 'if', 'elif', 'else', 'for', 'while', 'break', 'continue', 'return', 'pass',
  'import', 'from', 'as', 'try', 'except', 'finally', 'raise', 'with', 'lambda', 'yield',
  'True', 'False', 'None', 'and', 'or', 'not', 'in', 'is',
  'print', 'len', 'range', 'str', 'int', 'float', 'bool', 'list', 'dict', 'tuple', 'set',
  'append', 'extend', 'insert', 'remove', 'pop', 'clear', 'index', 'count', 'sort', 'reverse',
  'split', 'join', 'strip', 'replace', 'find', 'format',
  'open', 'read', 'write', 'close', 'enumerate', 'zip', 'map', 'filter',
];

const autoCloseChars: Record<string, string> = {
  '(': ')',
  '[': ']',
  '{': '}',
  '"': '"',
  "'": "'",
};

export interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  onRun: () => void;
  onReset: () => void;
  isRunning?: boolean;
  exerciseTitle?: string;
  fullScreen?: boolean;
  onFullScreenChange?: (fullScreen: boolean) => void;
  variableNames?: string[];
  showInstructions?: boolean;
  onInstructionsToggle?: (show: boolean) => void;
  showTests?: boolean;
  onTestsToggle?: (show: boolean) => void;
  language?: 'python' | 'csharp';
  consoleOutput?: string;
}

export default function CodeEditor({ code, onChange, onRun, onReset, isRunning = false, exerciseTitle, fullScreen = false, onFullScreenChange, variableNames = [], showInstructions = false, onInstructionsToggle, showTests = false, onTestsToggle, language = 'csharp', consoleOutput = '' }: CodeEditorProps) {
  const [fontSize, setFontSize] = useState(14);
  const [lineCount, setLineCount] = useState(1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const [suggestionPosition, setSuggestionPosition] = useState({ top: 0, left: 0 });
  const [syntaxErrors, setSyntaxErrors] = useState<Array<{ line: number; message: string; severity: string }>>([]);
  const [showConsole, setShowConsole] = useState(true);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  const highlightCode = useCallback((code: string) => {
    if (!highlightRef.current) return;
    
    try {
      const result = hljs.highlight(code, { language: language || 'csharp', ignoreIllegals: true });
      highlightRef.current.innerHTML = result.value;
    } catch (err) {
      console.error('Highlight error:', err);
      highlightRef.current.textContent = code;
    }
  }, [language]);

  useEffect(() => {
    setLineCount(code.split('\n').length);
    if (language === 'python') {
      setSyntaxErrors(validatePythonSyntax(code));
    } else {
      setSyntaxErrors(validateCSharpSyntax(code));
    }
    highlightCode(code);
  }, [code, language, highlightCode]);

  const getFilteredSuggestions = useCallback((word: string) => {
    if (word.length < 1) return [];
    const lower = word.toLowerCase();
    const suggestionList = language === 'python' ? pythonSuggestions : csharpSuggestions;
    const allSuggestions = [...suggestionList, ...variableNames];
    
    // Filter: match anywhere in the word or starts with
    return allSuggestions
      .filter(s => s.toLowerCase().includes(lower) || s.toLowerCase().startsWith(lower))
      .sort((a, b) => {
        const aLower = a.toLowerCase();
        const bLower = b.toLowerCase();
        
        // Exact match first
        if (aLower === lower) return -1;
        if (bLower === lower) return 1;
        
        // Starts with match second
        if (aLower.startsWith(lower) && !bLower.startsWith(lower)) return -1;
        if (!aLower.startsWith(lower) && bLower.startsWith(lower)) return 1;
        
        // Then prioritize shorter (more specific) matches
        return a.length - b.length;
      });
  }, [variableNames, language]);

  const calculateSuggestionPosition = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return { top: 0, left: 0 };

    const pos = textarea.selectionStart;
    const text = textarea.value.substring(0, pos);
    const lines = text.split('\n');
    const currentLineNum = lines.length - 1;
    const charPosInLine = lines[lines.length - 1].length;

    const rect = textarea.getBoundingClientRect();
    const lineHeight = parseInt(window.getComputedStyle(textarea).lineHeight) || 20;
    const charWidth = fontSize * 0.55;

    const top = rect.top + (currentLineNum * lineHeight) + lineHeight + 8;
    const left = rect.left + 20 + (charPosInLine * charWidth);

    return { top: Math.round(top), left: Math.round(left) };
  }, [fontSize]);

  const getLineIndentation = useCallback((lineText: string): string => {
    const match = lineText.match(/^(\s*)/);
    return match ? match[1] : '';
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Ctrl+Enter always runs tests, regardless of suggestions
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun();
      return;
    }

    // Ctrl+Shift+F toggles fullscreen
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'F') {
      e.preventDefault();
      onFullScreenChange?.(!fullScreen);
      return;
    }

    // Ctrl+R resets code
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
      e.preventDefault();
      onReset();
      return;
    }

    // Alt+T toggles tests (fullscreen only)
    if (fullScreen && e.altKey && e.key === 't') {
      e.preventDefault();
      onTestsToggle?.(!showTests);
      return;
    }

    // Alt+G toggles instructions/tasks (fullscreen only)
    if (fullScreen && e.altKey && e.key === 'g') {
      e.preventDefault();
      onInstructionsToggle?.(!showInstructions);
      return;
    }

    if (suggestions.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        insertSuggestion(suggestions[selectedSuggestionIndex]);
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setSuggestions([]);
        setSelectedSuggestionIndex(-1);
        return;
      }
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const start = textareaRef.current?.selectionStart || 0;
      const end = textareaRef.current?.selectionEnd || 0;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      onChange(newCode);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
        }
      }, 0);
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const pos = textarea.selectionStart;
      const text = textarea.value;
      const beforeCursor = text.substring(0, pos);
      const lines = beforeCursor.split('\n');
      const currentLine = lines[lines.length - 1];
      const indentation = getLineIndentation(currentLine);

      let newIndentation = indentation;
      if (currentLine.trim().endsWith('{')) {
        newIndentation = indentation + '    ';
      } else if (currentLine.trim().endsWith('}')) {
        // Dedent if closing brace
        newIndentation = indentation.length >= 4 ? indentation.substring(4) : '';
      }

      const newCode = text.substring(0, pos) + '\n' + newIndentation + text.substring(pos);
      onChange(newCode);

      setTimeout(() => {
        if (textarea) {
          const newPos = pos + 1 + newIndentation.length;
          textarea.selectionStart = textarea.selectionEnd = newPos;
        }
      }, 0);
      return;
    }

    // Auto-close brackets and quotes
    const char = e.key;
    if (char in autoCloseChars) {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const pos = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const start = pos;
      const selected = code.substring(start, end);
      const closingChar = autoCloseChars[char];

      // For quotes, don't auto-close if next char is same quote
      if ((char === '"' || char === "'") && code[pos] === char) {
        onChange(code.substring(0, pos) + char + code.substring(pos));
        setTimeout(() => {
          if (textarea) {
            textarea.selectionStart = textarea.selectionEnd = pos + 1;
          }
        }, 0);
        return;
      }

      let newCode: string;
      let cursorOffset = 1;
      
      if (char === '{') {
        // Special handling for { - add newline with indentation and }
        const textBefore = code.substring(0, pos);
        const lines = textBefore.split('\n');
        const currentLine = lines[lines.length - 1];
        const indentation = getLineIndentation(currentLine);
        const innerIndentation = indentation + '    ';
        
        if (selected) {
          newCode = code.substring(0, start) + char + '\n' + innerIndentation + selected + '\n' + indentation + closingChar + code.substring(end);
          cursorOffset = 1 + innerIndentation.length;
        } else {
          newCode = code.substring(0, pos) + char + '\n' + innerIndentation + '\n' + indentation + closingChar + code.substring(pos);
          cursorOffset = 1 + innerIndentation.length;
        }
      } else if (selected) {
        // Wrap selection
        newCode = code.substring(0, start) + char + selected + closingChar + code.substring(end);
      } else {
        // Insert pair
        newCode = code.substring(0, pos) + char + closingChar + code.substring(pos);
      }

      onChange(newCode);

      setTimeout(() => {
        if (textarea) {
          if (selected && char !== '{') {
            textarea.selectionStart = start;
            textarea.selectionEnd = start + selected.length + 2;
          } else {
            textarea.selectionStart = textarea.selectionEnd = pos + cursorOffset;
          }
        }
      }, 0);
      return;
    }

  }, [code, onChange, onRun, onReset, suggestions, selectedSuggestionIndex, getLineIndentation, fullScreen, showTests, showInstructions, onFullScreenChange, onTestsToggle, onInstructionsToggle]);

  const insertSuggestion = useCallback((suggestion: string) => {
    const textarea = textareaRef.current;
    if (!textarea || !suggestion) return;

    const text = textarea.value;
    const pos = textarea.selectionStart;
    let start = pos;
    
    while (start > 0 && /[a-zA-Z0-9_.]/.test(text[start - 1])) {
      start--;
    }

    const newCode = text.substring(0, start) + suggestion + text.substring(pos);
    onChange(newCode);
    setSuggestions([]);
    setSelectedSuggestionIndex(-1);
    
    setTimeout(() => {
      if (textarea) {
        textarea.selectionStart = textarea.selectionEnd = start + suggestion.length;
        textarea.focus();
      }
    }, 0);
  }, [onChange]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newCode = e.currentTarget.value;
    onChange(newCode);
    highlightCode(newCode);

    // Update suggestions
    const textarea = e.currentTarget;
    const pos = textarea.selectionStart;
    const text = textarea.value;
    const beforeCursor = text.substring(0, pos);
    const lines = beforeCursor.split('\n');
    const currentLine = lines[lines.length - 1];
    
    let wordStart = currentLine.length - 1;
    while (wordStart >= 0 && /[a-zA-Z0-9_.]/.test(currentLine[wordStart])) {
      wordStart--;
    }
    
    const word = currentLine.substring(wordStart + 1);
    
    if (word.length > 0) {
      const filtered = getFilteredSuggestions(word);
      setSuggestions(filtered.slice(0, 10));
      setSelectedSuggestionIndex(-1);
      
      if (filtered.length > 0) {
        const position = calculateSuggestionPosition();
        setSuggestionPosition(position);
      }
    } else {
      setSuggestions([]);
      setSelectedSuggestionIndex(-1);
    }
  }, [onChange, highlightCode, getFilteredSuggestions, calculateSuggestionPosition]);

  const editorContent = (
    <div className={`flex flex-col h-full bg-card overflow-hidden ${fullScreen ? 'border-0 rounded-none' : 'rounded-md border border-card-border'}`}>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-card-border bg-sidebar/50">
        <div className="flex items-center gap-2 flex-wrap">
          {fullScreen && exerciseTitle && (
            <h2 className="text-sm font-semibold" data-testid="text-exercise-title-fullscreen">{exerciseTitle}</h2>
          )}
          <Button
            size="sm"
            onClick={onRun}
            disabled={isRunning}
            data-testid="button-run-tests"
            title="Testleri çalıştır (Ctrl+Enter)"
          >
            <Play className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">{isRunning ? 'Çalışıyor...' : 'Testleri Çalıştır'}</span>
            <span className="sm:hidden text-xs">Çalıştır</span>
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={onReset}
            data-testid="button-reset-code"
            title="Kodu sıfırla (Ctrl+R)"
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Sıfırla</span>
          </Button>
          {fullScreen && (
            <>
              <Button
                size="sm"
                variant={showTests ? "default" : "ghost"}
                onClick={() => onTestsToggle?.(!showTests)}
                data-testid="button-toggle-tests-fullscreen"
                title="Testleri aç/kapat (Alt+T)"
              >
                <span className="text-xs">📋 Testler</span>
              </Button>
              <Button
                size="sm"
                variant={showInstructions ? "default" : "ghost"}
                onClick={() => onInstructionsToggle?.(!showInstructions)}
                data-testid="button-toggle-instructions-fullscreen"
                title="Görevleri aç/kapat (Alt+G)"
              >
                <span className="text-xs">📝 Görevler</span>
              </Button>
            </>
          )}
        </div>
        <div className="flex items-center gap-1">
          <Button size="icon" variant="ghost" onClick={() => setFontSize(prev => Math.max(prev - 2, 10))} data-testid="button-zoom-out">
            <ZoomOut className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
          <span className="text-xs text-muted-foreground w-6 sm:w-8 text-center">{fontSize}</span>
          <Button size="icon" variant="ghost" onClick={() => setFontSize(prev => Math.min(prev + 2, 24))} data-testid="button-zoom-in">
            <ZoomIn className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
          <Button 
            size="icon" 
            variant="ghost" 
            onClick={() => onFullScreenChange?.(!fullScreen)} 
            data-testid="button-fullscreen"
            title="Tam ekran aç/kapat (Ctrl+Shift+F)"
          >
            {fullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Syntax Errors */}
      {syntaxErrors.length > 0 && (
        <div className="px-3 py-2 bg-red-50 dark:bg-red-950 border-b border-red-200 dark:border-red-900 max-h-20 overflow-y-auto">
          {syntaxErrors.map((error, idx) => (
            <div key={idx} className="text-xs text-red-700 dark:text-red-300">
              <span className="font-semibold">Satır {error.line}:</span> {error.message}
            </div>
          ))}
        </div>
      )}

      {/* Editor Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Editor Area */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Line Numbers */}
          <div className="flex-shrink-0 select-none bg-sidebar/30 border-r border-card-border text-muted-foreground text-right font-mono overflow-hidden p-0"
            style={{ fontSize: `${fontSize}px`, lineHeight: 1.5, paddingLeft: '0.5rem', paddingRight: '0.75rem', paddingTop: '0.5rem', paddingBottom: '0.5rem', minWidth: `${Math.max(2.5, Math.ceil(Math.log10(lineCount)) * 0.6 + 1.5)}rem` }}>
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i} style={{ height: `${fontSize * 1.5}px` }}>{i + 1}</div>
            ))}
          </div>

          {/* Code Area with On-the-fly Syntax Highlighting */}
          <div className="flex-1 overflow-hidden relative">
            {/* Highlight Layer (behind textarea) */}
            <div
              ref={highlightRef}
              className="absolute inset-0 font-mono m-0 overflow-hidden pointer-events-none"
              style={{ fontSize: `${fontSize}px`, lineHeight: 1.5, padding: '0.5rem', margin: 0, top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, backgroundColor: 'transparent', whiteSpace: 'pre', wordWrap: 'break-word' }}
            />
            
            {/* Textarea (top layer) */}
            <textarea
              ref={textareaRef}
              value={code}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onScroll={(e) => {
                if (highlightRef.current) {
                  highlightRef.current.scrollTop = e.currentTarget.scrollTop;
                  highlightRef.current.scrollLeft = e.currentTarget.scrollLeft;
                }
              }}
              className="absolute inset-0 w-full h-full font-mono resize-none outline-none"
              style={{ fontSize: `${fontSize}px`, lineHeight: 1.5, padding: '0.5rem', margin: 0, backgroundColor: 'transparent', color: 'transparent', caretColor: '#1e293b', zIndex: 10 }}
              spellCheck={false}
              data-testid="input-code-editor"
            />
          </div>
        </div>
      </div>

      {/* Autocomplete Dropdown - Scrollable */}
      {suggestions.length > 0 && (
        <div
          className="fixed bg-card border border-primary rounded-md shadow-lg z-50"
          style={{
            top: `${suggestionPosition.top}px`,
            left: `${suggestionPosition.left}px`,
            minWidth: '180px',
            maxWidth: '350px',
            maxHeight: '300px',
            overflowY: 'auto',
            overflowX: 'hidden',
          }}
        >
          {suggestions.map((suggestion, index) => (
            <button
              key={suggestion}
              onClick={() => insertSuggestion(suggestion)}
              className={`w-full px-3 py-2 text-left text-sm font-mono whitespace-nowrap transition-colors block text-ellipsis overflow-hidden ${
                index === selectedSuggestionIndex
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-sidebar/50'
              }`}
              data-testid={`suggestion-${suggestion}`}
              title={suggestion}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="px-2 sm:px-3 py-1 border-t border-card-border bg-sidebar/30 text-xs text-muted-foreground overflow-x-auto">
        <span className="hidden sm:inline">
          <span className="px-1 py-0.5 bg-muted rounded">Ctrl+Enter</span> çalıştır • 
          <span className="px-1 py-0.5 bg-muted rounded">↓↑</span> seç • 
          <span className="px-1 py-0.5 bg-muted rounded">Enter</span> tamamla • 
          <span className="px-1 py-0.5 bg-muted rounded">{`( [ { " '`}</span> otomatik kapat
        </span>
        <span className="sm:hidden">Ctrl+Enter | Seç: ↓↑ | Otomatik parantez</span>
      </div>
    </div>
  );

  return fullScreen ? editorContent : <div className="h-full flex flex-col">{editorContent}</div>;
}

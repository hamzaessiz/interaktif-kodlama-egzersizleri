import { useState, useCallback, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  onRun: () => void;
  onReset: () => void;
  isRunning?: boolean;
}

const csharpSuggestions = [
  // Keywords
  'using', 'namespace', 'class', 'public', 'private', 'protected', 'static',
  'void', 'int', 'string', 'bool', 'double', 'float', 'char', 'var', 'const',
  'if', 'else', 'switch', 'case', 'default', 'break', 'continue', 'return',
  'for', 'foreach', 'while', 'do', 'in', 'new', 'true', 'false', 'null',
  // Full method calls
  'Console.WriteLine', 'Console.Write', 'Console.ReadLine',
  'int.Parse', 'Convert.ToInt32', 'Convert.ToDouble',
  // Standalone words
  'Console', 'WriteLine', 'Write', 'ReadLine',
  'Parse', 'ToString', 'Convert', 'System', 'Math',
  'Array', 'List', 'String', 'Random',
];

export default function CodeEditor({ code, onChange, onRun, onReset, isRunning = false }: CodeEditorProps) {
  const [fontSize, setFontSize] = useState(14);
  const [lineCount, setLineCount] = useState(1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const [suggestionPosition, setSuggestionPosition] = useState({ top: 0, left: 0 });
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const editorContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLineCount(code.split('\n').length);
  }, [code]);

  const getCurrentWord = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return '';
    
    const text = textarea.value;
    const pos = textarea.selectionStart;
    let start = pos;
    
    // Include letters, numbers, underscore, and dot for namespace/method calls
    while (start > 0 && /[a-zA-Z0-9_.]/.test(text[start - 1])) {
      start--;
    }
    
    return text.substring(start, pos);
  }, []);

  const getFilteredSuggestions = useCallback((word: string) => {
    if (word.length < 1) return [];
    const lower = word.toLowerCase();
    return csharpSuggestions
      .filter(s => s.toLowerCase().startsWith(lower))
      .sort((a, b) => {
        // Exact match first
        if (a.toLowerCase() === lower) return -1;
        if (b.toLowerCase() === lower) return 1;
        // Full matches (e.g., "Console.WriteLine") before partial
        if (a.includes('.') && !b.includes('.')) return -1;
        if (!a.includes('.') && b.includes('.')) return 1;
        // Then by length
        return a.length - b.length;
      })
      .slice(0, 12);
  }, []);

  const calculateSuggestionPosition = useCallback(() => {
    const textarea = textareaRef.current;
    const container = editorContainerRef.current;
    
    if (!textarea || !container) return { top: 0, left: 0 };

    const pos = textarea.selectionStart;
    const text = textarea.value.substring(0, pos);
    const lines = text.split('\n');
    const currentLineNum = lines.length - 1;
    const charPosInLine = lines[lines.length - 1].length;

    // Get textarea's position in viewport
    const textareaRect = textarea.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    
    // Calculate line height (exact)
    const lineHeight = parseInt(window.getComputedStyle(textarea).lineHeight) || 20;
    
    // Estimate character width for monospace font
    const charWidth = fontSize * 0.55; // Better estimate for monospace
    
    // Position relative to container
    const topOffset = currentLineNum * lineHeight + lineHeight + 8; // Below the line
    const leftOffset = Math.max(40, charPosInLine * charWidth + 20); // Relative to left of editor area

    return {
      top: topOffset,
      left: leftOffset,
    };
  }, [fontSize]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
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
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun();
    }
  }, [code, onChange, onRun, suggestions, selectedSuggestionIndex]);

  const insertSuggestion = useCallback((suggestion: string) => {
    const textarea = textareaRef.current;
    if (!textarea || !suggestion) return;

    const text = textarea.value;
    const pos = textarea.selectionStart;
    let start = pos;
    
    // Find word start (including dots)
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

    const textarea = e.currentTarget;
    const text = textarea.value;
    const pos = textarea.selectionStart;
    let start = pos;
    
    // Include dots for method calls
    while (start > 0 && /[a-zA-Z0-9_.]/.test(text[start - 1])) {
      start--;
    }
    
    const word = text.substring(start, pos);
    const filtered = getFilteredSuggestions(word);
    
    if (filtered.length > 0) {
      setSuggestions(filtered);
      setSelectedSuggestionIndex(0);
      setSuggestionPosition(calculateSuggestionPosition());
    } else {
      setSuggestions([]);
      setSelectedSuggestionIndex(-1);
    }
  }, [onChange, getFilteredSuggestions, calculateSuggestionPosition]);

  return (
    <div className="flex flex-col h-full bg-card rounded-md border border-card-border overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-card-border bg-sidebar/50">
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            size="sm"
            onClick={onRun}
            disabled={isRunning}
            data-testid="button-run-tests"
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
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Sıfırla</span>
            <span className="sm:hidden">↻</span>
          </Button>
        </div>
        <div className="flex items-center gap-1">
          <Button size="icon" variant="ghost" onClick={() => setFontSize(prev => Math.max(prev - 2, 10))} data-testid="button-zoom-out">
            <ZoomOut className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
          <span className="text-xs text-muted-foreground w-6 sm:w-8 text-center">{fontSize}</span>
          <Button size="icon" variant="ghost" onClick={() => setFontSize(prev => Math.min(prev + 2, 24))} data-testid="button-zoom-in">
            <ZoomIn className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
        </div>
      </div>

      {/* Editor Container */}
      <div className="flex-1 flex overflow-hidden" ref={editorContainerRef}>
        {/* Line Numbers */}
        <div className="flex-shrink-0 select-none bg-sidebar/30 border-r border-card-border text-muted-foreground text-right text-xs sm:text-sm p-2 sm:p-3 font-mono overflow-hidden"
          style={{ fontSize: `${fontSize}px`, lineHeight: '1.5', width: 'auto', minWidth: '2.5rem' }}>
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i} className="h-6">{i + 1}</div>
          ))}
        </div>

        {/* Code Area with Autocomplete */}
        <div className="flex-1 overflow-hidden relative">
          <textarea
            ref={textareaRef}
            value={code}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            className="w-full h-full p-2 sm:p-3 font-mono resize-none bg-background text-foreground outline-none text-sm"
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.5', margin: 0 }}
            spellCheck={false}
            data-testid="input-code-editor"
          />

          {/* Autocomplete Dropdown - positioned relative to editor container */}
          {suggestions.length > 0 && (
            <div
              className="absolute bg-card border border-primary rounded-md shadow-lg z-50"
              style={{
                top: `${suggestionPosition.top}px`,
                left: `${suggestionPosition.left}px`,
                minWidth: '150px',
                maxWidth: '300px',
                maxHeight: '240px',
                overflowY: 'auto',
              }}
            >
              {suggestions.map((suggestion, index) => (
                <button
                  key={suggestion}
                  onClick={() => insertSuggestion(suggestion)}
                  className={`w-full px-3 py-2 text-left text-sm font-mono whitespace-nowrap transition-colors block ${
                    index === selectedSuggestionIndex
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-sidebar/50'
                  }`}
                  data-testid={`suggestion-${suggestion}`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-2 sm:px-3 py-1 border-t border-card-border bg-sidebar/30 text-xs text-muted-foreground overflow-x-auto">
        <span className="hidden sm:inline"><kbd className="px-1 py-0.5 bg-muted rounded text-xs">Ctrl+Enter</kbd> çalıştır • <kbd className="px-1 py-0.5 bg-muted rounded text-xs">↓↑</kbd> seç • <kbd className="px-1 py-0.5 bg-muted rounded text-xs">Enter</kbd> tamamla</span>
        <span className="sm:hidden">Ctrl+Enter | Autocomplete: ↓↑ Enter</span>
      </div>
    </div>
  );
}

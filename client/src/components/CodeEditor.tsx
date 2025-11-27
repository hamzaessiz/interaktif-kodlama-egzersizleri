import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  onRun: () => void;
  onReset: () => void;
  isRunning?: boolean;
}

function highlightCSharp(code: string): string {
  // Escape HTML
  let html = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Match strings FIRST before anything else to protect them
  const stringMarkers = new Map<string, string>();
  let stringCounter = 0;
  html = html.replace(/"[^"]*"/g, (match) => {
    const marker = `__STRING_${stringCounter}__`;
    stringMarkers.set(marker, `<span style="color:#22c55e;">${match}</span>`);
    stringCounter++;
    return marker;
  });

  // Match comments
  const commentMarkers = new Map<string, string>();
  let commentCounter = 0;
  html = html.replace(/\/\/.*/g, (match) => {
    const marker = `__COMMENT_${commentCounter}__`;
    commentMarkers.set(marker, `<span style="color:#999999;">${match}</span>`);
    commentCounter++;
    return marker;
  });

  // Keywords
  const keywords = ['using', 'namespace', 'class', 'public', 'private', 'protected', 'static',
    'void', 'int', 'string', 'bool', 'double', 'float', 'char', 'var', 'const',
    'if', 'else', 'switch', 'case', 'default', 'break', 'continue', 'return',
    'for', 'foreach', 'while', 'do', 'in', 'new', 'true', 'false', 'null'];
  
  const keywordRegex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'g');
  html = html.replace(keywordRegex, '<span style="color:#3b82f6;">$1</span>');

  // Numbers
  html = html.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span style="color:#eab308;">$1</span>');

  // Built-in types and namespaces
  html = html.replace(/\b(Console|System|Math|String|Convert)\b/g, '<span style="color:#06b6d4;">$1</span>');

  // Methods
  html = html.replace(/\b(WriteLine|Write|Parse|ToString|ReadLine)\b/g, '<span style="color:#ec4899;">$1</span>');

  // Restore strings
  stringMarkers.forEach((replacement, marker) => {
    html = html.replace(marker, replacement);
  });

  // Restore comments
  commentMarkers.forEach((replacement, marker) => {
    html = html.replace(marker, replacement);
  });

  return html;
}

export default function CodeEditor({ code, onChange, onRun, onReset, isRunning = false }: CodeEditorProps) {
  const [fontSize, setFontSize] = useState(14);
  const [lineNumbers, setLineNumbers] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const lines = code.split('\n');
    setLineNumbers(lines.map((_, i) => String(i + 1)));
  }, [code]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      onChange(newCode);
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      }, 0);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun();
    }
  }, [code, onChange, onRun]);

  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 2, 24));
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 2, 10));

  return (
    <div className="flex flex-col h-full bg-card rounded-md border border-card-border overflow-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 px-3 sm:px-4 py-2 border-b border-card-border bg-sidebar/50">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            size="sm"
            onClick={onRun}
            disabled={isRunning}
            data-testid="button-run-tests"
            className="flex-1 sm:flex-none"
          >
            <Play className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">{isRunning ? 'Çalışıyor...' : 'Testleri Çalıştır'}</span>
            <span className="sm:hidden">{isRunning ? '...' : 'Çalıştır'}</span>
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={onReset}
            data-testid="button-reset-code"
            className="flex-1 sm:flex-none"
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Sıfırla</span>
          </Button>
        </div>
        <div className="flex items-center gap-1">
          <Button size="icon" variant="ghost" onClick={decreaseFontSize} data-testid="button-zoom-out">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-xs text-muted-foreground w-8 text-center">{fontSize}px</span>
          <Button size="icon" variant="ghost" onClick={increaseFontSize} data-testid="button-zoom-in">
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 relative overflow-auto">
        <div className="absolute inset-0 flex">
          <div 
            className="flex-shrink-0 py-3 px-2 text-right select-none bg-sidebar/30 border-r border-card-border text-muted-foreground"
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.5', width: 'auto', minWidth: '3rem', fontFamily: 'monospace' }}
          >
            {lineNumbers.map((num, i) => (
              <div key={i} className="px-2 h-6">{num}</div>
            ))}
          </div>

          <div className="flex-1 relative">
            <pre
              className="absolute inset-0 p-3 sm:p-4 font-mono whitespace-pre overflow-hidden pointer-events-none text-sm"
              style={{ fontSize: `${fontSize}px`, lineHeight: '1.5', margin: 0 }}
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: highlightCSharp(code) }}
            />
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              className="absolute inset-0 p-3 sm:p-4 font-mono bg-transparent text-transparent caret-foreground resize-none outline-none text-sm relative z-10"
              style={{ fontSize: `${fontSize}px`, lineHeight: '1.5', margin: 0 }}
              spellCheck={false}
              data-testid="input-code-editor"
            />
          </div>
        </div>
      </div>

      <div className="px-3 sm:px-4 py-2 border-t border-card-border bg-sidebar/30 text-xs text-muted-foreground overflow-x-auto">
        <span className="hidden sm:inline"><kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">Enter</kbd> ile testleri çalıştırın</span>
        <span className="sm:hidden">Ctrl+Enter = Çalıştır</span>
      </div>
    </div>
  );
}

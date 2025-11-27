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

const csharpKeywords = [
  'using', 'namespace', 'class', 'public', 'private', 'protected', 'static',
  'void', 'int', 'string', 'bool', 'double', 'float', 'char', 'var', 'const',
  'if', 'else', 'switch', 'case', 'default', 'break', 'continue', 'return',
  'for', 'foreach', 'while', 'do', 'in', 'new', 'true', 'false', 'null',
];

// CSS colors mapped from theme
const colors = {
  comment: '#999999',
  string: '#22c55e',
  keyword: '#3b82f6',
  number: '#eab308',
  namespace: '#06b6d4',
  method: '#ec4899',
};

function highlightCSharp(code: string): string {
  let highlighted = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  
  // Comments
  highlighted = highlighted.replace(
    /(\/\/.*$)/gm, 
    `<span style="color: ${colors.comment};">$1</span>`
  );
  
  // Strings
  highlighted = highlighted.replace(
    /("(?:[^"\\]|\\.)*")/g, 
    `<span style="color: ${colors.string};">$1</span>`
  );
  
  // Keywords
  const keywordPattern = new RegExp(`\\b(${csharpKeywords.join('|')})\\b`, 'g');
  highlighted = highlighted.replace(
    keywordPattern, 
    `<span style="color: ${colors.keyword};">$1</span>`
  );
  
  // Numbers
  highlighted = highlighted.replace(
    /\b(\d+\.?\d*)\b/g, 
    `<span style="color: ${colors.number};">$1</span>`
  );
  
  // Namespaces (System, Console, etc.)
  highlighted = highlighted.replace(
    /\b(Console|System|Math|String|Convert)\b/g, 
    `<span style="color: ${colors.namespace};">$1</span>`
  );
  
  // Methods
  highlighted = highlighted.replace(
    /\b(WriteLine|Write|Parse|ToString)\b/g, 
    `<span style="color: ${colors.method};">$1</span>`
  );
  
  return highlighted;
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
            className="flex-shrink-0 py-4 px-2 text-right select-none bg-sidebar/30 border-r border-card-border text-muted-foreground"
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.5', width: 'auto', minWidth: '3rem' }}
          >
            {lineNumbers.map((num, i) => (
              <div key={i} className="px-2 h-6">{num}</div>
            ))}
          </div>

          <div className="flex-1 relative">
            <pre
              className="absolute inset-0 p-3 sm:p-4 font-mono whitespace-pre overflow-hidden pointer-events-none text-sm"
              style={{ fontSize: `${fontSize}px`, lineHeight: '1.5' }}
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: highlightCSharp(code) }}
            />
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={handleKeyDown}
              className="absolute inset-0 p-3 sm:p-4 font-mono bg-transparent text-transparent caret-foreground resize-none outline-none text-sm"
              style={{ fontSize: `${fontSize}px`, lineHeight: '1.5' }}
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

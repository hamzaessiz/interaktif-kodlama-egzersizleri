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

// Simple highlight function - process strings first to protect them
function highlightCode(code: string): string {
  let html = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Protect strings and comments with placeholders
  const protected_: Record<string, string> = {};
  let idx = 0;

  // Strings first
  html = html.replace(/"(?:[^"\\]|\\.)*"/g, (m) => {
    const id = `__STR${idx}__`;
    protected_[id] = `<span style="color:#22c55e;">${m}</span>`;
    idx++;
    return id;
  });

  // Comments
  html = html.replace(/\/\/.*/g, (m) => {
    const id = `__COM${idx}__`;
    protected_[id] = `<span style="color:#999999;">${m}</span>`;
    idx++;
    return id;
  });

  // Keywords
  const keywords = 'using|namespace|class|public|private|protected|static|void|int|string|bool|double|float|char|var|const|if|else|switch|case|default|break|continue|return|for|foreach|while|do|in|new|true|false|null';
  html = html.replace(new RegExp(`\\b(${keywords})\\b`, 'g'), '<span style="color:#3b82f6;">$1</span>');

  // Numbers
  html = html.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span style="color:#eab308;">$1</span>');

  // Namespaces
  html = html.replace(/\b(Console|System|Math|String|Convert)\b/g, '<span style="color:#06b6d4;">$1</span>');

  // Methods
  html = html.replace(/\b(WriteLine|Write|Parse|ToString|ReadLine)\b/g, '<span style="color:#ec4899;">$1</span>');

  // Restore protected sections
  Object.entries(protected_).forEach(([id, replacement]) => {
    html = html.split(id).join(replacement);
  });

  return html;
}

export default function CodeEditor({ code, onChange, onRun, onReset, isRunning = false }: CodeEditorProps) {
  const [fontSize, setFontSize] = useState(14);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [lineCount, setLineCount] = useState(1);

  useEffect(() => {
    setLineCount(code.split('\n').length);
  }, [code]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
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
  }, [code, onChange, onRun]);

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
      <div className="flex-1 flex overflow-hidden">
        {/* Line Numbers */}
        <div className="flex-shrink-0 select-none bg-sidebar/30 border-r border-card-border text-muted-foreground text-right text-xs sm:text-sm p-2 sm:p-3 font-mono overflow-hidden"
          style={{ fontSize: `${fontSize}px`, lineHeight: '1.5', width: 'auto', minWidth: '2.5rem' }}>
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i} className="h-6">{i + 1}</div>
          ))}
        </div>

        {/* Code Area */}
        <div className="flex-1 relative overflow-hidden">
          <pre
            className="absolute inset-0 p-2 sm:p-3 font-mono whitespace-pre text-sm pointer-events-none overflow-hidden"
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.5', margin: 0 }}
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: highlightCode(code) }}
          />
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            className="absolute inset-0 p-2 sm:p-3 font-mono resize-none bg-transparent text-transparent caret-foreground outline-none text-sm"
            style={{ fontSize: `${fontSize}px`, lineHeight: '1.5', margin: 0 }}
            spellCheck={false}
            data-testid="input-code-editor"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="px-2 sm:px-3 py-1 border-t border-card-border bg-sidebar/30 text-xs text-muted-foreground overflow-x-auto">
        <span className="hidden sm:inline"><kbd className="px-1 py-0.5 bg-muted rounded text-xs">Ctrl+Enter</kbd> ile çalıştırın</span>
        <span className="sm:hidden">Ctrl+Enter</span>
      </div>
    </div>
  );
}

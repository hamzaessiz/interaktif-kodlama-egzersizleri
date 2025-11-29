import { Terminal } from 'lucide-react';

interface ConsolePanelProps {
  output: string;
  isRunning: boolean;
}

export default function ConsolePanel({ output, isRunning }: ConsolePanelProps) {
  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border flex-shrink-0">
        <Terminal className="w-4 h-4 text-muted-foreground" />
        <h3 className="font-semibold text-sm">Konsol</h3>
      </div>
      <div className="flex-1 overflow-y-auto p-4 text-sm font-mono text-foreground whitespace-pre-wrap break-words">
        {isRunning && <div className="text-muted-foreground">Çalışıyor...</div>}
        {!isRunning && output && <div>{output}</div>}
        {!isRunning && !output && <div className="text-muted-foreground text-xs">Konsol çıktısı burada görünecek</div>}
      </div>
    </div>
  );
}

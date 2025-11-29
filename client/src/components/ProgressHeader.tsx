import { Progress } from '@/components/ui/progress';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Moon, Sun, BarChart3, LogOut, User, Layout } from 'lucide-react';
import type { ProgressData } from '@/lib/api';

interface ProgressHeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onShowDashboard: () => void;
  progressData?: ProgressData;
  username?: string;
  onLogout?: () => void;
  onLayoutClick?: () => void;
  sidebarPosition?: 'left' | 'right';
  onSidebarPositionChange?: (pos: 'left' | 'right') => void;
  showLayoutModal?: boolean;
}

export default function ProgressHeader({ isDarkMode, onToggleDarkMode, onShowDashboard, progressData, username, onLogout, onLayoutClick, sidebarPosition, onSidebarPositionChange, showLayoutModal }: ProgressHeaderProps) {
  const completed = progressData?.completed ?? 0;
  const total = progressData?.total ?? 16;
  const progressPercent = total > 0 ? (completed / total) * 100 : 0;

  return (
    <header className="h-14 border-b border-border bg-background flex items-center justify-between px-4 gap-4 relative">
      <div className="flex items-center gap-2">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
      </div>

      <div className="flex-1 max-w-md flex items-center gap-3">
        <div className="flex-1">
          <Progress value={progressPercent} className="h-2" />
        </div>
        <span className="text-sm text-muted-foreground whitespace-nowrap" data-testid="text-progress">
          {completed}/{total} Tamamlandı
        </span>
      </div>

      <div className="flex items-center gap-1">
        {username && (
          <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-sidebar/50 text-sm">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline text-muted-foreground">{username}</span>
          </div>
        )}
        <Button 
          size="icon" 
          variant="ghost" 
          onClick={onShowDashboard}
          data-testid="button-show-dashboard"
          title="Pano"
        >
          <BarChart3 className="w-4 h-4" />
        </Button>
        <div className="relative">
          <Button 
            size="icon" 
            variant="ghost" 
            onClick={onLayoutClick}
            data-testid="button-layout-settings"
            title="Düzen Ayarları"
          >
            <Layout className="w-4 h-4" />
          </Button>
          {showLayoutModal && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => onLayoutClick?.()} />
              <div className="absolute right-0 mt-1 w-48 bg-card border border-border rounded-md shadow-lg z-50" onClick={(e) => e.stopPropagation()}>
                <div className="p-3 border-b border-border">
                  <p className="text-xs font-semibold text-muted-foreground">Sidebar Konumu</p>
                </div>
                <div className="p-2 space-y-1">
                  <button
                    onClick={() => onSidebarPositionChange?.('left')}
                    className={`w-full px-3 py-2 text-sm rounded text-left ${sidebarPosition === 'left' ? 'bg-primary/20 text-primary' : 'hover:bg-sidebar/50'}`}
                    data-testid="button-sidebar-left"
                  >
                    ← Sol Tarafta
                  </button>
                  <button
                    onClick={() => onSidebarPositionChange?.('right')}
                    className={`w-full px-3 py-2 text-sm rounded text-left ${sidebarPosition === 'right' ? 'bg-primary/20 text-primary' : 'hover:bg-sidebar/50'}`}
                    data-testid="button-sidebar-right"
                  >
                    Sağ Tarafta →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
        <Button 
          size="icon" 
          variant="ghost" 
          onClick={onToggleDarkMode}
          data-testid="button-toggle-theme"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
        {username && onLogout && (
          <Button 
            size="icon" 
            variant="ghost" 
            onClick={onLogout}
            data-testid="button-logout"
            title="Çıkış yap"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        )}
      </div>
    </header>
  );
}

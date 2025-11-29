import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Trophy, Clock, Target, Variable, GitBranch, Repeat, ArrowRight } from 'lucide-react';
import type { Category } from '@shared/schema';
import type { ProgressData } from '@/lib/api';

interface DashboardProps {
  open: boolean;
  onClose: () => void;
  onContinue: (category: Category) => void;
  progressData?: ProgressData;
  currentLanguage?: 'csharp' | 'python';
}

const categoryNames: Record<Category, string> = {
  variables: 'Temel Veri Türleri',
  conditionals: 'Karar Yapıları',
  loops: 'Döngüler',
  operators: 'Operatörler',
  functions: 'Fonksiyonlar',
  classes: 'Sınıflar',
  py_variables: 'Temel Veri Türleri',
  py_conditionals: 'Karar Yapıları',
  py_loops: 'Döngüler',
  py_operators: 'Operatörler',
  py_functions: 'Fonksiyonlar',
  py_lists: 'Listeler',
  py_dictionaries: 'Sözlükler',
};

const categoryIcons: Record<Category, typeof Variable> = {
  variables: Variable,
  conditionals: GitBranch,
  loops: Repeat,
  operators: Variable,
  functions: Variable,
  classes: Variable,
  py_variables: Variable,
  py_conditionals: GitBranch,
  py_loops: Repeat,
  py_operators: Variable,
  py_functions: Variable,
  py_lists: Variable,
  py_dictionaries: Variable,
};

const categoryColors: Record<Category, string> = {
  variables: 'bg-chart-1/10 text-chart-1',
  conditionals: 'bg-chart-2/10 text-chart-2',
  loops: 'bg-chart-3/10 text-chart-3',
  operators: 'bg-chart-4/10 text-chart-4',
  functions: 'bg-chart-5/10 text-chart-5',
  classes: 'bg-chart-1/10 text-chart-1',
  py_variables: 'bg-chart-1/10 text-chart-1',
  py_conditionals: 'bg-chart-2/10 text-chart-2',
  py_loops: 'bg-chart-3/10 text-chart-3',
  py_operators: 'bg-chart-4/10 text-chart-4',
  py_functions: 'bg-chart-5/10 text-chart-5',
  py_lists: 'bg-chart-1/10 text-chart-1',
  py_dictionaries: 'bg-chart-2/10 text-chart-2',
};

export default function Dashboard({ open, onClose, onContinue, progressData, currentLanguage = 'csharp' }: DashboardProps) {
  const completed = progressData?.completed ?? 0;
  const total = progressData?.total ?? 16;
  const progressPercent = total > 0 ? (completed / total) * 100 : 0;
  
  const csharpCategories: Category[] = ['variables', 'operators', 'conditionals', 'loops', 'functions', 'classes'];
  const pythonCategories: Category[] = ['py_variables', 'py_operators', 'py_conditionals', 'py_loops', 'py_functions', 'py_lists', 'py_dictionaries'];
  
  const categories = currentLanguage === 'python' ? pythonCategories : csharpCategories;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-full max-w-lg sm:max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl">İlerleme Durumu</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-4">
          <Card className="border-card-border">
            <CardContent className="pt-4 sm:pt-6 px-3 sm:px-6">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-chart-2" />
                </div>
                <p className="text-lg sm:text-2xl font-bold" data-testid="text-completed-count">{completed}</p>
                <p className="text-xs sm:text-sm text-muted-foreground text-center">Tamamlanan</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border">
            <CardContent className="pt-4 sm:pt-6 px-3 sm:px-6">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-chart-4/10 flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 sm:w-6 sm:h-6 text-chart-4" />
                </div>
                <p className="text-lg sm:text-2xl font-bold">{total - completed}</p>
                <p className="text-xs sm:text-sm text-muted-foreground text-center">Kalan</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border">
            <CardContent className="pt-4 sm:pt-6 px-3 sm:px-6">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-chart-3/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-chart-3" />
                </div>
                <p className="text-lg sm:text-2xl font-bold">{Math.round(progressPercent)}%</p>
                <p className="text-xs sm:text-sm text-muted-foreground text-center">İlerleme</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold text-sm sm:text-base mb-4">Konu Bazlı İlerleme</h3>
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {categories.map((category) => {
              const Icon = categoryIcons[category];
              const catProgress = progressData?.categoryProgress?.[category] ?? { completed: 0, total: 5 };
              const catProgressPercent = catProgress.total > 0 ? (catProgress.completed / catProgress.total) * 100 : 0;

              return (
                <Card key={category} className="border-card-border">
                  <CardContent className="py-3 sm:py-4 px-3 sm:px-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-md flex items-center justify-center flex-shrink-0 ${categoryColors[category]}`}>
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <p className="font-medium text-sm sm:text-base truncate">{categoryNames[category]}</p>
                            <span className="text-xs sm:text-sm text-muted-foreground flex-shrink-0">
                              {catProgress.completed}/{catProgress.total}
                            </span>
                          </div>
                          <Progress value={catProgressPercent} className="h-2" />
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onContinue(category)}
                        data-testid={`button-continue-${category}`}
                        className="text-xs sm:text-sm w-full sm:w-auto flex-shrink-0"
                      >
                        Devam Et
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="mt-6 p-3 sm:p-4 bg-muted/50 rounded-md">
          <div className="flex items-center justify-between mb-2 gap-2">
            <span className="font-medium text-sm sm:text-base">Genel İlerleme</span>
            <span className="text-xs sm:text-sm text-muted-foreground">{Math.round(progressPercent)}%</span>
          </div>
          <Progress value={progressPercent} className="h-3" />
        </div>
      </DialogContent>
    </Dialog>
  );
}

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
  selectedLanguages?: ('csharp' | 'python')[];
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

export default function Dashboard({ open, onClose, onContinue, progressData, selectedLanguages = ['csharp', 'python'] }: DashboardProps) {
  const completed = progressData?.completed ?? 0;
  const total = progressData?.total ?? 16;
  const progressPercent = total > 0 ? (completed / total) * 100 : 0;
  
  const csharpCategories: Category[] = ['variables', 'operators', 'conditionals', 'loops', 'functions', 'classes'];
  const pythonCategories: Category[] = ['py_variables', 'py_operators', 'py_conditionals', 'py_loops', 'py_functions', 'py_lists', 'py_dictionaries'];
  
  let categories: Category[] = [];
  if (selectedLanguages.includes('csharp') && !selectedLanguages.includes('python')) {
    categories = csharpCategories;
  } else if (selectedLanguages.includes('python') && !selectedLanguages.includes('csharp')) {
    categories = pythonCategories;
  } else {
    categories = [...csharpCategories, ...pythonCategories];
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">İlerleme Durumu</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <Card className="border-card-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-chart-2" />
                </div>
                <div>
                  <p className="text-2xl font-bold" data-testid="text-completed-count">{completed}</p>
                  <p className="text-sm text-muted-foreground">Tamamlanan</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-chart-4/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-chart-4" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{total - completed}</p>
                  <p className="text-sm text-muted-foreground">Kalan</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-chart-3" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{Math.round(progressPercent)}%</p>
                  <p className="text-sm text-muted-foreground">İlerleme</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold mb-4">Konu Bazlı İlerleme</h3>
          <div className="grid grid-cols-1 gap-4">
            {categories.map((category) => {
              const Icon = categoryIcons[category];
              const catProgress = progressData?.categoryProgress?.[category] ?? { completed: 0, total: 5 };
              const catProgressPercent = catProgress.total > 0 ? (catProgress.completed / catProgress.total) * 100 : 0;

              return (
                <Card key={category} className="border-card-border">
                  <CardContent className="py-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <div className={`w-10 h-10 rounded-md flex items-center justify-center ${categoryColors[category]}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-medium">{categoryNames[category]}</p>
                            <span className="text-sm text-muted-foreground">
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
                      >
                        Devam Et
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="mt-6 p-4 bg-muted/50 rounded-md">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Genel İlerleme</span>
            <span className="text-sm text-muted-foreground">{Math.round(progressPercent)}%</span>
          </div>
          <Progress value={progressPercent} className="h-3" />
        </div>
      </DialogContent>
    </Dialog>
  );
}

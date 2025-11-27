import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Trophy, Clock, Target, Variable, GitBranch, Repeat, ArrowRight, X } from 'lucide-react';
import { categoryNames, getCategoryProgress, getCompletedCount, getTotalCount, type Category } from '@/lib/exercises';

interface DashboardProps {
  open: boolean;
  onClose: () => void;
  onContinue: (category: Category) => void;
}

const categoryIcons: Record<Category, typeof Variable> = {
  variables: Variable,
  conditionals: GitBranch,
  loops: Repeat,
};

const categoryColors: Record<Category, string> = {
  variables: 'bg-chart-1/10 text-chart-1',
  conditionals: 'bg-chart-2/10 text-chart-2',
  loops: 'bg-chart-3/10 text-chart-3',
};

export default function Dashboard({ open, onClose, onContinue }: DashboardProps) {
  const completed = getCompletedCount();
  const total = getTotalCount();
  const progressPercent = (completed / total) * 100;
  const categories: Category[] = ['variables', 'conditionals', 'loops'];

  // todo: remove mock functionality - these are placeholder stats
  const mockTimeSpent = '2s 15dk';
  const mockStreak = 3;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl">İlerleme Durumu</DialogTitle>
            <Button size="icon" variant="ghost" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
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
                  <p className="text-2xl font-bold">{mockStreak}</p>
                  <p className="text-sm text-muted-foreground">Gün Serisi</p>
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
                  <p className="text-2xl font-bold">{mockTimeSpent}</p>
                  <p className="text-sm text-muted-foreground">Toplam Süre</p>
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
              const progress = getCategoryProgress(category);
              const progressPercent = (progress.completed / progress.total) * 100;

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
                              {progress.completed}/{progress.total}
                            </span>
                          </div>
                          <Progress value={progressPercent} className="h-2" />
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

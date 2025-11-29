import { useState, useEffect } from 'react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { ChevronDown, Check, Circle, Lock, Variable, GitBranch, Repeat, LogOut, User, Plus, Code2 } from 'lucide-react';
import type { Exercise, Category } from '@shared/schema';
import { categoryNames } from '@shared/schema';

const categoryIcons: Record<Category, typeof Variable> = {
  variables: Variable,
  conditionals: GitBranch,
  loops: Repeat,
  operators: Plus,
  functions: Code2,
  classes: User,
  py_variables: Variable,
  py_conditionals: GitBranch,
  py_loops: Repeat,
  py_operators: Plus,
  py_functions: Code2,
  py_lists: Code2,
  py_dictionaries: Code2,
};

function StatusIcon({ status }: { status: Exercise['status'] }) {
  if (status === 'completed') {
    return <Check className="w-4 h-4 text-chart-2" />;
  }
  if (status === 'in_progress') {
    return <Circle className="w-4 h-4 text-chart-1 fill-chart-1" />;
  }
  return <Lock className="w-4 h-4 text-muted-foreground" />;
}

function DifficultyBadge({ difficulty }: { difficulty: Exercise['difficulty'] }) {
  const variants: Record<string, string> = {
    'Kolay': 'bg-chart-2/10 text-chart-2 border-chart-2/20',
    'Orta': 'bg-chart-4/10 text-chart-4 border-chart-4/20',
    'Zor': 'bg-destructive/10 text-destructive border-destructive/20',
  };
  
  return (
    <Badge variant="outline" className={`text-xs ${variants[difficulty]}`}>
      {difficulty}
    </Badge>
  );
}

interface ExerciseSidebarProps {
  exercises: Exercise[];
  currentExerciseId: string | null;
  onSelectExercise: (id: string) => void;
  username?: string;
  onLogout?: () => void;
  selectedLanguages?: ('csharp' | 'python')[];
  sidebarPosition?: 'left' | 'right';
  onLanguageChange?: (languages: ('csharp' | 'python')[]) => void;
  expandCategory?: Category | null;
}

export default function ExerciseSidebar({ exercises, currentExerciseId, onSelectExercise, username, onLogout, selectedLanguages = ['csharp', 'python'], sidebarPosition = 'left', onLanguageChange, expandCategory }: ExerciseSidebarProps) {
  const [activeTab, setActiveTab] = useState<'csharp' | 'python'>(() => {
    if (selectedLanguages.includes('python') && !selectedLanguages.includes('csharp')) {
      return 'python';
    }
    if (selectedLanguages.includes('csharp')) {
      return 'csharp';
    }
    return selectedLanguages[0] as 'csharp' | 'python' || 'csharp';
  });
  const [openCategories, setOpenCategories] = useState<Record<Category, boolean>>({
    variables: true,
    operators: false,
    conditionals: false,
    loops: false,
    functions: false,
    classes: false,
    py_variables: false,
    py_operators: false,
    py_conditionals: false,
    py_loops: false,
    py_functions: false,
    py_lists: false,
    py_dictionaries: false,
  });

  const csharpCategories: Category[] = ['variables', 'operators', 'conditionals', 'loops', 'functions', 'classes'];
  const pythonCategories: Category[] = ['py_variables', 'py_operators', 'py_conditionals', 'py_loops', 'py_functions', 'py_lists', 'py_dictionaries'];
  const categories = activeTab === 'csharp' ? csharpCategories : pythonCategories;

  const toggleCategory = (category: Category) => {
    setOpenCategories(prev => ({ ...prev, [category]: !prev[category] }));
  };

  // Auto-expand selected category and close others when expandCategory prop changes
  useEffect(() => {
    if (expandCategory) {
      setOpenCategories(prev => {
        const newState: Record<Category, boolean> = {};
        Object.keys(prev).forEach((cat) => {
          newState[cat as Category] = cat === expandCategory;
        });
        return newState;
      });
    }
  }, [expandCategory]);

  // When tab changes, select first exercise of first category or keep current if still available
  useEffect(() => {
    if (categories.length > 0) {
      const firstCategory = categories[0];
      const categoryExercises = exercises.filter(e => e.category === firstCategory);
      
      if (categoryExercises.length > 0) {
        // Check if current exercise is still in this language
        const currentStillValid = exercises.some(e => e.id === currentExerciseId);
        if (!currentStillValid) {
          // Select first exercise of first category
          onSelectExercise(categoryExercises[0].id);
        }
      }
    }
  }, [activeTab]);

  const difficultyOrder: Record<string, number> = { 'Kolay': 0, 'Orta': 1, 'Zor': 2 };
  
  const exercisesByCategory = (category: Category) => 
    exercises
      .filter(e => e.category === category)
      .sort((a, b) => {
        const aDiff = difficultyOrder[a.difficulty] ?? 999;
        const bDiff = difficultyOrder[b.difficulty] ?? 999;
        return aDiff - bDiff;
      });

  const getCategoryProgress = (category: Category) => {
    const categoryExercises = exercisesByCategory(category);
    return {
      completed: categoryExercises.filter(e => e.status === 'completed').length,
      total: categoryExercises.length,
    };
  };

  return (
    <Sidebar side={sidebarPosition}>
      <SidebarHeader className="border-b border-sidebar-border p-4 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">✦</span>
          </div>
          <div>
            <h1 className="font-semibold text-sm">İnteraktif Eğitim</h1>
            <p className="text-xs text-muted-foreground">Egzersizler</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1 bg-sidebar-accent/20 p-1 rounded items-center justify-center">
          {selectedLanguages.includes('csharp') && (
            <button onClick={() => {
              setActiveTab('csharp');
            }} className={`flex-1 min-w-12 py-1.5 px-2 text-xs font-medium rounded transition-colors ${activeTab === 'csharp' ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-muted-foreground hover:text-foreground'}`} data-testid="tab-csharp">C#</button>
          )}
          {selectedLanguages.includes('python') && (
            <button onClick={() => {
              setActiveTab('python');
            }} className={`flex-1 min-w-12 py-1.5 px-2 text-xs font-medium rounded transition-colors ${activeTab === 'python' ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-muted-foreground hover:text-foreground'}`} data-testid="tab-python">Python</button>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        {categories.map((category) => {
          const Icon = categoryIcons[category];
          const progress = getCategoryProgress(category);
          const progressPercent = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0;

          return (
            <Collapsible
              key={category}
              open={openCategories[category]}
              onOpenChange={() => toggleCategory(category)}
            >
              <SidebarGroup>
                <CollapsibleTrigger asChild>
                  <SidebarGroupLabel className="cursor-pointer hover-elevate px-4 py-3">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        <span>{categoryNames[category]}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {progress.completed}/{progress.total}
                        </span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${openCategories[category] ? '' : '-rotate-90'}`} />
                      </div>
                    </div>
                  </SidebarGroupLabel>
                </CollapsibleTrigger>
                
                <div className="px-4 pb-2">
                  <Progress value={progressPercent} className="h-1" />
                </div>

                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {exercisesByCategory(category).map((exercise) => (
                        <SidebarMenuItem key={exercise.id}>
                          <SidebarMenuButton
                            onClick={() => exercise.status !== 'locked' && onSelectExercise(exercise.id)}
                            isActive={exercise.id === currentExerciseId}
                            disabled={exercise.status === 'locked'}
                            className={exercise.status === 'locked' ? 'opacity-50 cursor-not-allowed' : ''}
                            data-testid={`button-exercise-${exercise.id}`}
                          >
                            <StatusIcon status={exercise.status} />
                            <span className="flex-1 truncate">{exercise.title}</span>
                            <DifficultyBadge difficulty={exercise.difficulty} />
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          );
        })}
      </SidebarContent>
      
      {username && (
        <SidebarFooter className="border-t border-sidebar-border p-3">
          <div className="flex items-center justify-between gap-2 w-full">
            <div className="flex items-center gap-2 min-w-0">
              <User className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
              <span className="text-sm truncate text-muted-foreground">{username}</span>
            </div>
            {onLogout && (
              <Button
                size="icon"
                variant="ghost"
                onClick={onLogout}
                data-testid="button-logout-sidebar"
                className="flex-shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            )}
          </div>
        </SidebarFooter>
      )}
    </Sidebar>
  );
}

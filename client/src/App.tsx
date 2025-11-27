import { useState, useEffect, useCallback } from 'react';
import { Switch, Route } from 'wouter';
import { queryClient } from './lib/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useToast } from '@/hooks/use-toast';

import ExerciseSidebar from '@/components/ExerciseSidebar';
import ProgressHeader from '@/components/ProgressHeader';
import InstructionCard from '@/components/InstructionCard';
import CodeEditor from '@/components/CodeEditor';
import TestResults from '@/components/TestResults';
import SuccessModal from '@/components/SuccessModal';
import Dashboard from '@/components/Dashboard';

import { exercises as initialExercises, type Exercise, type TestCase, type Category } from '@/lib/exercises';

function LearningPlatform() {
  const { toast } = useToast();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });
  const [exercises, setExercises] = useState<Exercise[]>(initialExercises);
  const [currentExerciseId, setCurrentExerciseId] = useState('var-1');
  const [code, setCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [testResults, setTestResults] = useState<TestCase[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  const currentExercise = exercises.find(e => e.id === currentExerciseId);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    if (currentExercise) {
      setCode(currentExercise.starterCode);
      setTestResults(currentExercise.testCases.map(t => ({ ...t, passed: undefined })));
      setHasRun(false);
      setShowSuccess(false);
    }
  }, [currentExerciseId]);

  const handleRunTests = useCallback(() => {
    if (!currentExercise) return;
    
    setIsRunning(true);
    setHasRun(false);

    // todo: remove mock functionality - simulate test execution
    setTimeout(() => {
      const results = currentExercise.testCases.map(testCase => {
        const passed = code.includes(testCase.expected.split(' ')[0]) || 
                       code.toLowerCase().includes(testCase.expected.toLowerCase().split(' ')[0]);
        return {
          ...testCase,
          passed,
          actual: passed ? testCase.expected : 'Kod beklenen yapıyı içermiyor',
          errorMessage: passed ? undefined : 'Beklenen kod yapısı bulunamadı.',
        };
      });

      setTestResults(results);
      setHasRun(true);
      setIsRunning(false);

      const allPassed = results.every(r => r.passed);
      if (allPassed) {
        setExercises(prev => prev.map(e => 
          e.id === currentExerciseId 
            ? { ...e, status: 'completed' as const }
            : e.id === getNextExerciseId()
              ? { ...e, status: 'in_progress' as const }
              : e
        ));
        setShowSuccess(true);
        toast({
          title: 'Tebrikler!',
          description: 'Tüm testler başarılı. Harika iş çıkardınız!',
        });
      } else {
        toast({
          title: 'Testler başarısız',
          description: 'Bazı testler geçemedi. Kodunuzu kontrol edin.',
          variant: 'destructive',
        });
      }
    }, 1500);
  }, [currentExercise, code, currentExerciseId, toast]);

  const handleResetCode = useCallback(() => {
    if (currentExercise) {
      setCode(currentExercise.starterCode);
      setHasRun(false);
      setTestResults(currentExercise.testCases.map(t => ({ ...t, passed: undefined })));
      toast({
        title: 'Kod sıfırlandı',
        description: 'Başlangıç kodu geri yüklendi.',
      });
    }
  }, [currentExercise, toast]);

  const getNextExerciseId = useCallback(() => {
    const currentIndex = exercises.findIndex(e => e.id === currentExerciseId);
    if (currentIndex < exercises.length - 1) {
      return exercises[currentIndex + 1].id;
    }
    return null;
  }, [exercises, currentExerciseId]);

  const handleNextExercise = useCallback(() => {
    const nextId = getNextExerciseId();
    if (nextId) {
      setCurrentExerciseId(nextId);
      setShowSuccess(false);
    }
  }, [getNextExerciseId]);

  const handleSelectExercise = useCallback((exerciseId: string) => {
    setCurrentExerciseId(exerciseId);
  }, []);

  const handleContinueCategory = useCallback((category: Category) => {
    const categoryExercises = exercises.filter(e => e.category === category);
    const firstIncomplete = categoryExercises.find(e => e.status !== 'completed' && e.status !== 'locked');
    if (firstIncomplete) {
      setCurrentExerciseId(firstIncomplete.id);
    } else if (categoryExercises.length > 0) {
      setCurrentExerciseId(categoryExercises[0].id);
    }
    setShowDashboard(false);
  }, [exercises]);

  const sidebarStyle = {
    '--sidebar-width': '18rem',
    '--sidebar-width-icon': '3rem',
  } as React.CSSProperties;

  if (!currentExercise) {
    return <div className="flex items-center justify-center h-screen">Yükleniyor...</div>;
  }

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full bg-background">
        <ExerciseSidebar
          exercises={exercises}
          currentExerciseId={currentExerciseId}
          onSelectExercise={handleSelectExercise}
        />

        <div className="flex flex-col flex-1 overflow-hidden">
          <ProgressHeader
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            onShowDashboard={() => setShowDashboard(true)}
          />

          <main className="flex-1 overflow-hidden p-4">
            <div className="h-full grid grid-cols-1 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-3 flex flex-col gap-4 overflow-hidden">
                <div className="flex-shrink-0">
                  <InstructionCard exercise={currentExercise} />
                </div>
                <div className="flex-1 min-h-0">
                  <CodeEditor
                    code={code}
                    onChange={setCode}
                    onRun={handleRunTests}
                    onReset={handleResetCode}
                    isRunning={isRunning}
                  />
                </div>
              </div>

              <div className="lg:col-span-2 overflow-hidden">
                <TestResults
                  testCases={testResults}
                  isRunning={isRunning}
                  hasRun={hasRun}
                />
              </div>
            </div>
          </main>
        </div>

        <SuccessModal
          open={showSuccess}
          onClose={() => setShowSuccess(false)}
          onNextExercise={handleNextExercise}
          onReview={() => setShowSuccess(false)}
          exerciseTitle={currentExercise.title}
          hasNextExercise={!!getNextExerciseId()}
        />

        <Dashboard
          open={showDashboard}
          onClose={() => setShowDashboard(false)}
          onContinue={handleContinueCategory}
        />
      </div>
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LearningPlatform} />
      <Route>
        <div className="flex items-center justify-center h-screen">
          <p>Sayfa bulunamadı</p>
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

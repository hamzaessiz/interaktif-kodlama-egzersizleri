import { useState, useEffect, useCallback } from 'react';
import { Switch, Route } from 'wouter';
import { queryClient } from './lib/queryClient';
import { QueryClientProvider, useQuery, useMutation } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useToast } from '@/hooks/use-toast';
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels';

import ExerciseSidebar from '@/components/ExerciseSidebar';
import ProgressHeader from '@/components/ProgressHeader';
import InstructionCard from '@/components/InstructionCard';
import CodeEditor from '@/components/CodeEditor';
import TestResults from '@/components/TestResults';
import ConsolePanel from '@/components/ConsolePanel';
import SuccessModal from '@/components/SuccessModal';
import Dashboard from '@/components/Dashboard';
import LoginPage from '@/pages/LoginPage';
import AdminPanel from '@/pages/AdminPanel';

import { fetchExercises, runTests, fetchProgress, saveCode, runCSharpCode, type ProgressData } from '@/lib/api';
import { extractConsoleOutput } from '@/lib/consoleCapture';
import { runPythonCode, extractInputStatements, replaceInputStatements } from '@/lib/python-runner';
import { extractCSharpInputStatements, replaceCSharpInputStatements } from '@/lib/csharp-runner';
import { loadLayoutConfig, saveLayoutConfig, updatePanelSize, setSidebarPosition, type LayoutConfig } from '@/lib/layoutConfig';
import { translateErrorToTurkish } from '@/lib/errorTranslator';
import type { Exercise, TestCase, Category } from '@shared/schema';

function LearningPlatform() {
  const { toast } = useToast();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem('userId');
    }
    return false;
  });
  const [username, setUsername] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('username') || '';
    }
    return '';
  });
  const [isAdmin, setIsAdmin] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('isAdmin') === 'true';
    }
    return false;
  });
  const [isMasterAdmin, setIsMasterAdmin] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('isMasterAdmin') === 'true';
    }
    return false;
  });
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [selectedLanguages, setSelectedLanguages] = useState<('csharp' | 'python')[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('languages');
      return saved ? JSON.parse(saved) : ['csharp', 'python'];
    }
    return ['csharp', 'python'];
  });
  const [currentExerciseId, setCurrentExerciseId] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [hasRun, setHasRun] = useState(false);
  const [testResults, setTestResults] = useState<TestCase[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [editorFullScreen, setEditorFullScreen] = useState(false);
  const [fullScreenShowInstructions, setFullScreenShowInstructions] = useState(false);
  const [fullScreenShowTests, setFullScreenShowTests] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState('');
  const [inputPrompts, setInputPrompts] = useState<Array<{ prompt: string; value: string }>>([]);
  const [showInputModal, setShowInputModal] = useState(false);
  const [currentInputIndex, setCurrentInputIndex] = useState(0);
  const [pendingCode, setPendingCode] = useState<string | null>(null);
  const [layoutConfig, setLayoutConfig] = useState<LayoutConfig>(() => loadLayoutConfig());
  const [showLayoutModal, setShowLayoutModal] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<Category | null>(null);

  const { data: exercises = [], isLoading: exercisesLoading, refetch: refetchExercises } = useQuery<Exercise[]>({
    queryKey: ['/api/exercises'],
    queryFn: fetchExercises,
  });

  const difficultyOrder: Record<string, number> = { 'Kolay': 0, 'Orta': 1, 'Zor': 2 };
  
  const filteredExercises = exercises
    .filter(ex => {
      const isCSharp = ex.category && !ex.category.startsWith('py_');
      const isPython = ex.category && ex.category.startsWith('py_');
      if (isCSharp) return selectedLanguages.includes('csharp');
      if (isPython) return selectedLanguages.includes('python');
      return true;
    })
    .sort((a, b) => {
      const aDiff = difficultyOrder[a.difficulty] ?? 999;
      const bDiff = difficultyOrder[b.difficulty] ?? 999;
      return aDiff - bDiff;
    });

  const language = selectedLanguages.includes('python') && selectedLanguages.length === 1 ? 'python' : 'csharp';
  
  const { data: progressData } = useQuery<ProgressData>({
    queryKey: ['/api/progress', language],
    queryFn: () => fetchProgress(language),
  });

  const runTestsMutation = useMutation({
    mutationFn: ({ exerciseId, code }: { exerciseId: string; code: string }) =>
      runTests(exerciseId, code),
    onSuccess: (data) => {
      setTestResults(data.results);
      setHasRun(true);
      
      // If any test has error message (syntax error), clear console output
      const hasError = data.results.some((r: any) => r.errorMessage);
      if (hasError) {
        setConsoleOutput('');
      }

      if (data.allPassed) {
        setShowSuccess(true);
        refetchExercises();
        queryClient.invalidateQueries({ queryKey: ['/api/progress'] });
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
    },
    onError: () => {
      toast({
        title: 'Hata',
        description: 'Testler çalıştırılırken bir hata oluştu.',
        variant: 'destructive',
      });
    },
  });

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
    saveLayoutConfig(layoutConfig);
  }, [layoutConfig]);

  // Auto-open tests when tests run
  useEffect(() => {
    if (hasRun && editorFullScreen) {
      setFullScreenShowTests(true);
    }
  }, [hasRun, editorFullScreen]);

  useEffect(() => {
    if (filteredExercises.length > 0 && !currentExerciseId) {
      const inProgress = filteredExercises.find(e => e.status === 'in_progress');
      const firstUnlocked = filteredExercises.find(e => e.status !== 'locked');
      setCurrentExerciseId(inProgress?.id || firstUnlocked?.id || filteredExercises[0].id);
    }
  }, [filteredExercises, currentExerciseId]);

  useEffect(() => {
    if (currentExercise) {
      setCode(currentExercise.starterCode);
      const tests = currentExercise.testCases?.map(t => ({ ...t, passed: undefined })) || [];
      setTestResults(tests);
      setHasRun(false);
      setShowSuccess(false);
    }
  }, [currentExerciseId]);
  
  // Fallback: ensure testResults are populated when currentExercise changes
  useEffect(() => {
    if (currentExercise && testResults.length === 0) {
      const tests = currentExercise.testCases?.map(t => ({ ...t, passed: undefined })) || [];
      setTestResults(tests);
    }
  }, [currentExercise]);

  const handleSubmitInput = useCallback(() => {
    if (currentInputIndex < inputPrompts.length) {
      const updated = [...inputPrompts];
      updated[currentInputIndex].value = updated[currentInputIndex].value || '';
      setInputPrompts(updated);
      
      if (currentInputIndex + 1 < inputPrompts.length) {
        setCurrentInputIndex(currentInputIndex + 1);
      } else {
        // All inputs collected - run code with replacements
        setShowInputModal(false);
        if (pendingCode) {
          const values = updated.map(ip => ip.value);
          const isPython = currentExercise?.category?.startsWith('py_');
          
          if (isPython) {
            const cleanCode = replaceInputStatements(pendingCode, values);
            runPythonCodeWithClean(cleanCode);
          } else {
            const cleanCode = replaceCSharpInputStatements(pendingCode, values);
            runCSharpCodeWithClean(cleanCode);
          }
        }
      }
    }
  }, [currentInputIndex, inputPrompts, pendingCode, currentExercise]);

  const runPythonCodeWithClean = async (cleanCode: string) => {
    try {
      const result = await runPythonCode(cleanCode);
      if (result.error) {
        const turkishError = translateErrorToTurkish(result.error);
        setConsoleOutput(`❌ Hata:\n${turkishError}`);
        // Hata varsa testleri başarısız olarak işaretle
        if (currentExercise?.testCases) {
          const failedResults = currentExercise.testCases.map(test => ({
            ...test,
            passed: false,
            errorMessage: turkishError
          }));
          setTestResults(failedResults);
          setHasRun(true);
        }
      } else {
        setConsoleOutput(result.output);
        runTestsMutation.mutate({ 
          exerciseId: currentExerciseId, 
          code,
          pythonOutput: result.output
        });
      }
    } catch (error) {
      const errorMsg = 'Python çalıştırma hatası';
      setConsoleOutput(`❌ ${errorMsg}`);
      // Hata varsa testleri başarısız olarak işaretle
      if (currentExercise?.testCases) {
        const failedResults = currentExercise.testCases.map(test => ({
          ...test,
          passed: false,
          errorMessage: errorMsg
        }));
        setTestResults(failedResults);
        setHasRun(true);
      }
    }
  };

  const runCSharpCodeWithClean = async (cleanCode: string) => {
    try {
      const result = await runCSharpCode(cleanCode);
      if (result.error) {
        const turkishError = translateErrorToTurkish(result.error);
        setConsoleOutput(`❌ Hata:\n${turkishError}`);
        // Hata varsa testleri başarısız olarak işaretle
        if (currentExercise?.testCases) {
          const failedResults = currentExercise.testCases.map(test => ({
            ...test,
            passed: false,
            errorMessage: turkishError
          }));
          setTestResults(failedResults);
          setHasRun(true);
        }
      } else {
        setConsoleOutput(result.output);
        runTestsMutation.mutate({ 
          exerciseId: currentExerciseId, 
          code,
          csharpOutput: result.output
        });
      }
    } catch (error) {
      const errorMsg = 'C# çalıştırma hatası';
      setConsoleOutput(`❌ ${errorMsg}`);
      // Hata varsa testleri başarısız olarak işaretle
      if (currentExercise?.testCases) {
        const failedResults = currentExercise.testCases.map(test => ({
          ...test,
          passed: false,
          errorMessage: errorMsg
        }));
        setTestResults(failedResults);
        setHasRun(true);
      }
    }
  };

  useEffect(() => {
    saveLayoutConfig(layoutConfig);
  }, [layoutConfig]);

  const handleRunTests = useCallback(async () => {
    if (!currentExerciseId) return;
    const isPython = currentExercise?.category?.startsWith('py_');
    const language = isPython ? 'python' : 'csharp';
    
    if (isPython) {
      // Extract input() calls first
      const inputs = extractInputStatements(code);
      
      if (inputs.length > 0) {
        // Show modal to collect inputs
        const prompts = inputs.map(inp => ({ prompt: inp.prompt, value: '' }));
        setInputPrompts(prompts);
        setCurrentInputIndex(0);
        setShowInputModal(true);
        setPendingCode(code);
        return;
      }
      
      // No inputs - run directly
      toast({
        title: 'Python kodunu çalıştırıyor...',
        description: 'Lütfen bekleyin',
      });
      await runPythonCodeWithClean(code);
    } else {
      // C# - check for ReadLine inputs
      const csharpInputs = extractCSharpInputStatements(code);
      
      if (csharpInputs.length > 0) {
        // Show input modal for C#
        setInputPrompts(csharpInputs.map(inp => ({ prompt: inp.prompt, value: '' })));
        setShowInputModal(true);
        setPendingCode(code);
        return;
      }
      
      // No inputs - run directly
      toast({
        title: 'C# kodunu çalıştırıyor...',
        description: 'Lütfen bekleyin',
      });
      
      try {
        const result = await runCSharpCode(code);
        if (result.error) {
          const turkishError = translateErrorToTurkish(result.error);
          setConsoleOutput(`❌ Hata:\n${turkishError}`);
          // Hata varsa testleri başarısız olarak işaretle
          if (currentExercise?.testCases) {
            const failedResults = currentExercise.testCases.map(test => ({
              ...test,
              passed: false,
              errorMessage: turkishError
            }));
            setTestResults(failedResults);
            setHasRun(true);
          }
        } else {
          setConsoleOutput(result.output);
          runTestsMutation.mutate({ 
            exerciseId: currentExerciseId, 
            code,
            csharpOutput: result.output
          });
        }
      } catch (error) {
        const errorMsg = 'C# çalıştırma hatası';
        setConsoleOutput(`❌ ${errorMsg}`);
        // Hata varsa testleri başarısız olarak işaretle
        if (currentExercise?.testCases) {
          const failedResults = currentExercise.testCases.map(test => ({
            ...test,
            passed: false,
            errorMessage: errorMsg
          }));
          setTestResults(failedResults);
          setHasRun(true);
        }
      }
    }
  }, [currentExerciseId, code, currentExercise, runTestsMutation, toast]);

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

  const handleCodeChange = useCallback((newCode: string) => {
    setCode(newCode);
  }, []);

  const extractVariableNames = useCallback((codeStr: string): string[] => {
    const names: Set<string> = new Set();
    const keywords = ['if', 'for', 'while', 'switch', 'case', 'else', 'return', 'break', 'continue', 'class', 'public', 'private', 'protected', 'static', 'void', 'const', 'using', 'namespace', 'new', 'true', 'false', 'null', 'def', 'import', 'from', 'as', 'try', 'except', 'finally', 'raise', 'with', 'lambda', 'yield', 'pass', 'and', 'or', 'not', 'in', 'is', 'elif'];

    // C# variable declarations: int x, string name, var result, etc
    const csharpVarPattern = /(?:int|string|bool|double|float|char|var|long|decimal|List|Dictionary)\s+(\w+)\s*(?:=|;|\))/g;
    let match;
    while ((match = csharpVarPattern.exec(codeStr)) !== null) {
      names.add(match[1]);
    }

    // Python variable assignments: x = 5, name = "test"
    const pythonVarPattern = /^\s*(\w+)\s*=(?!=)/gm;
    while ((match = pythonVarPattern.exec(codeStr)) !== null) {
      const varName = match[1];
      if (!keywords.includes(varName)) {
        names.add(varName);
      }
    }

    // Also catch inline assignments and declarations
    const inlinePattern = /\b(\w+)\s*=\s*(?:"[^"]*"|'[^']*'|\d+|true|false|null|True|False|None|\w+\(.*?\))/g;
    while ((match = inlinePattern.exec(codeStr)) !== null) {
      const varName = match[1];
      if (!keywords.includes(varName) && varName.length > 0) {
        names.add(varName);
      }
    }

    return Array.from(names).sort();
  }, []);

  const getNextExerciseId = useCallback(() => {
    if (!currentExerciseId) return null;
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
    setExpandedCategory(category);
    setShowDashboard(false);
  }, [exercises]);

  const handleSetUsername = useCallback((newUsername: string) => {
    localStorage.setItem('username', newUsername);
    setUsername(newUsername);
    setShowUsernameModal(false);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('isMasterAdmin');
    localStorage.removeItem('languages');
    setUsername('');
    setIsAdmin(false);
    setIsMasterAdmin(false);
    setIsAuthenticated(false);
    setSelectedLanguages(['csharp', 'python']);
  }, []);

  const sidebarStyle = {
    '--sidebar-width': '18rem',
    '--sidebar-width-icon': '3rem',
  } as React.CSSProperties;

  if (exercisesLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!currentExercise) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <p className="text-muted-foreground">Alıştırma bulunamadı</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <LoginPage
        onSubmit={(username, langs) => {
          setUsername(username);
          setSelectedLanguages(langs);
          setIsAdmin(localStorage.getItem('isAdmin') === 'true');
          setIsMasterAdmin(localStorage.getItem('isMasterAdmin') === 'true');
          setIsAuthenticated(true);
        }}
      />
    );
  }

  // Master admin only sees AdminPanel
  if (isMasterAdmin) {
    return (
      <SidebarProvider style={sidebarStyle}>
        <div className="flex h-screen w-full bg-background flex-col">
          <header className="flex items-center justify-between p-4 border-b">
            <h1 className="text-2xl font-bold">Admin Paneli</h1>
            <button
              onClick={() => {
                localStorage.removeItem('username');
                localStorage.removeItem('userId');
                localStorage.removeItem('isAdmin');
                localStorage.removeItem('isMasterAdmin');
                localStorage.removeItem('languages');
                setUsername('');
                setIsAdmin(false);
                setIsMasterAdmin(false);
                setIsAuthenticated(false);
                setSelectedLanguages(['csharp', 'python']);
              }}
              className="text-sm px-3 py-2 hover:bg-sidebar/20 rounded"
            >
              Çıkış
            </button>
          </header>
          <main className="flex-1 overflow-hidden">
            <AdminPanel />
          </main>
        </div>
      </SidebarProvider>
    );
  }

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full bg-background">
        {layoutConfig.sidebarPosition === 'left' && (
          <ExerciseSidebar
            exercises={exercises}
            currentExerciseId={currentExerciseId || ''}
            onSelectExercise={handleSelectExercise}
            username={username}
            onLogout={handleLogout}
            selectedLanguages={selectedLanguages}
            sidebarPosition={layoutConfig.sidebarPosition}
            onLanguageChange={setSelectedLanguages}
            expandCategory={expandedCategory}
          />
        )}

        <div className="flex flex-col flex-1 overflow-hidden w-full">
          <ProgressHeader
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
            onShowDashboard={() => setShowDashboard(true)}
            progressData={progressData}
            username={username}
            onLogout={handleLogout}
            onLayoutClick={() => setShowLayoutModal(!showLayoutModal)}
            sidebarPosition={layoutConfig.sidebarPosition}
            onSidebarPositionChange={(pos) => {
              const newConfig = setSidebarPosition(layoutConfig, pos);
              setLayoutConfig(newConfig);
              saveLayoutConfig(newConfig);
              setShowLayoutModal(false);
            }}
            showLayoutModal={showLayoutModal}
          />

          {editorFullScreen ? (
            <main className="flex-1 overflow-hidden flex flex-col gap-3 h-full">
              {/* Top: Editor and optional right panel */}
              <div className="flex-1 overflow-hidden flex gap-3 min-h-0">
                {/* Editor */}
                <div className="flex-1 h-full flex flex-col min-w-0">
                  <CodeEditor
                    code={code}
                    onChange={handleCodeChange}
                    onRun={handleRunTests}
                    onReset={handleResetCode}
                    isRunning={runTestsMutation.isPending}
                    exerciseTitle={currentExercise?.title}
                    fullScreen={true}
                    onFullScreenChange={setEditorFullScreen}
                    variableNames={extractVariableNames(code)}
                    showInstructions={fullScreenShowInstructions}
                    onInstructionsToggle={setFullScreenShowInstructions}
                    showTests={fullScreenShowTests}
                    onTestsToggle={setFullScreenShowTests}
                    language={currentExercise?.category?.startsWith('py_') ? 'python' : 'csharp'}
                    consoleOutput={consoleOutput}
                  />
                </div>

                {/* Right Panel - Tests and Instructions (Optional) */}
                {(fullScreenShowTests || fullScreenShowInstructions) && (
                  <div className="flex-shrink-0 w-80 sm:w-96 h-full overflow-y-auto border border-card-border rounded-md bg-card flex flex-col">
                    {fullScreenShowInstructions && (
                      <div className="flex-1 overflow-y-auto border-b border-card-border">
                        <div className="flex items-center justify-between gap-2 p-4 border-b border-border sticky top-0 bg-background z-10">
                          <h3 className="font-semibold text-sm">Görevler</h3>
                          <button
                            onClick={() => setFullScreenShowInstructions(false)}
                            className="flex-shrink-0 text-xs px-2 py-1 hover:bg-sidebar/50 rounded"
                            data-testid="button-close-instructions"
                            title="Kapat"
                          >
                            ✕
                          </button>
                        </div>
                        <div className="p-4">
                          <InstructionCard exercise={currentExercise} />
                        </div>
                      </div>
                    )}
                    
                    {fullScreenShowTests && (
                      <div className="flex-1 overflow-y-auto">
                        <div className="flex items-center justify-between gap-2 p-4 border-b border-border sticky top-0 bg-background z-10">
                          <h3 className="font-semibold text-sm">Testler</h3>
                          <button
                            onClick={() => setFullScreenShowTests(false)}
                            className="flex-shrink-0 text-xs px-2 py-1 hover:bg-sidebar/50 rounded"
                            data-testid="button-close-tests"
                            title="Kapat"
                          >
                            ✕
                          </button>
                        </div>
                        <div className="p-4">
                          <TestResults
                            testCases={testResults}
                            isRunning={runTestsMutation.isPending}
                            hasRun={hasRun}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom: Console Panel */}
              <div className="flex-shrink-0 h-32 border-t border-card-border rounded-md bg-card overflow-hidden">
                <ConsolePanel output={consoleOutput} isRunning={runTestsMutation.isPending} />
              </div>
            </main>
          ) : (
            <>
              {/* Desktop Layout - Hidden on mobile */}
              <main className="hidden md:flex flex-1 overflow-hidden p-4 h-full">
                <PanelGroup 
                  direction="horizontal" 
                  className="h-full rounded-md border border-card-border"
                  onLayout={(sizes) => {
                    setLayoutConfig({ ...layoutConfig, panelSizes: { ...layoutConfig.panelSizes, left: sizes[0], tests: sizes[1] } });
                  }}
                >
                  {/* Left Panel Group - Vertical: Editor, Console */}
                  <Panel 
                    defaultSize={layoutConfig.panelSizes['left'] || 70} 
                    minSize={20} 
                    collapsible 
                    className="overflow-hidden"
                  >
                    <PanelGroup 
                      direction="vertical" 
                      className="h-full gap-0"
                      onLayout={(sizes) => {
                        setLayoutConfig({ ...layoutConfig, panelSizes: { ...layoutConfig.panelSizes, editor: sizes[0], console: sizes[1] } });
                      }}
                    >
                      {/* Editor Panel */}
                      <Panel 
                        defaultSize={layoutConfig.panelSizes['editor'] || 60} 
                        minSize={25} 
                        collapsible
                      >
                        <CodeEditor
                          code={code}
                          onChange={handleCodeChange}
                          onRun={handleRunTests}
                          onReset={handleResetCode}
                          isRunning={runTestsMutation.isPending}
                          exerciseTitle={currentExercise?.title}
                          fullScreen={editorFullScreen}
                          onFullScreenChange={setEditorFullScreen}
                          variableNames={extractVariableNames(code)}
                          showInstructions={fullScreenShowInstructions}
                          onInstructionsToggle={setFullScreenShowInstructions}
                          showTests={fullScreenShowTests}
                          onTestsToggle={setFullScreenShowTests}
                          language={currentExercise?.category?.startsWith('py_') ? 'python' : 'csharp'}
                          consoleOutput={consoleOutput}
                        />
                      </Panel>

                      <PanelResizeHandle className="h-1 bg-border hover:bg-primary/50 transition-colors cursor-row-resize" />

                      {/* Console Panel */}
                      <Panel 
                        defaultSize={layoutConfig.panelSizes['console'] || 40} 
                        minSize={10} 
                        collapsible
                      >
                        <ConsolePanel output={consoleOutput} isRunning={runTestsMutation.isPending} />
                      </Panel>
                    </PanelGroup>
                  </Panel>

                  <PanelResizeHandle className="w-1 bg-border hover:bg-primary/50 transition-colors cursor-col-resize" />

                  {/* Right Panel Group - Vertical: Instructions, Tests */}
                  <Panel 
                    defaultSize={layoutConfig.panelSizes['tests'] || 30} 
                    minSize={15} 
                    collapsible
                  >
                    <PanelGroup 
                      direction="vertical" 
                      className="h-full gap-0"
                      onLayout={(sizes) => {
                        setLayoutConfig({ ...layoutConfig, panelSizes: { ...layoutConfig.panelSizes, instructions: sizes[0], tests: sizes[1] } });
                      }}
                    >
                      {/* Instructions Panel */}
                      <Panel 
                        defaultSize={layoutConfig.panelSizes['instructions'] || 30} 
                        minSize={15} 
                        collapsible
                      >
                        <div className="h-full overflow-y-auto border-b border-card-border">
                          <div className="flex items-center gap-2 px-4 py-2 border-b border-border sticky top-0 bg-background z-10">
                            <h3 className="font-semibold text-sm">Görevler</h3>
                          </div>
                          <div className="p-4">
                            <InstructionCard exercise={currentExercise} />
                          </div>
                        </div>
                      </Panel>

                      <PanelResizeHandle className="h-1 bg-border hover:bg-primary/50 transition-colors cursor-row-resize" />

                      {/* Tests Panel */}
                      <Panel 
                        defaultSize={layoutConfig.panelSizes['tests'] || 70} 
                        minSize={15} 
                        collapsible
                      >
                        <div className="h-full overflow-y-auto">
                          <div className="flex items-center gap-2 px-4 py-2 border-b border-border sticky top-0 bg-background z-10">
                            <h3 className="font-semibold text-sm">Testler</h3>
                          </div>
                          <div className="p-4">
                            <TestResults
                              testCases={testResults}
                              isRunning={runTestsMutation.isPending}
                              hasRun={hasRun}
                            />
                          </div>
                        </div>
                      </Panel>
                    </PanelGroup>
                  </Panel>
                </PanelGroup>
              </main>

              {/* Mobile Layout - Tabbed interface */}
              <main className="md:hidden flex flex-col flex-1 overflow-hidden h-full">
                {/* Tab Navigation */}
                <div className="flex gap-0 bg-sidebar/50 border-b border-card-border flex-shrink-0">
                  <button
                    onClick={() => {
                      setFullScreenShowInstructions(false);
                      setFullScreenShowTests(false);
                    }}
                    className={`flex-1 px-2 py-2 text-xs font-medium transition-colors ${
                      !fullScreenShowInstructions && !fullScreenShowTests
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-sidebar'
                    }`}
                    data-testid="button-mobile-tab-editor"
                  >
                    Kod
                  </button>
                  <button
                    onClick={() => {
                      setFullScreenShowInstructions(true);
                      setFullScreenShowTests(false);
                    }}
                    className={`flex-1 px-2 py-2 text-xs font-medium transition-colors ${
                      fullScreenShowInstructions
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-sidebar'
                    }`}
                    data-testid="button-mobile-tab-instructions"
                  >
                    Görevler
                  </button>
                  <button
                    onClick={() => {
                      setFullScreenShowInstructions(false);
                      setFullScreenShowTests(true);
                    }}
                    className={`flex-1 px-2 py-2 text-xs font-medium transition-colors ${
                      fullScreenShowTests
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-sidebar'
                    }`}
                    data-testid="button-mobile-tab-tests"
                  >
                    Testler
                  </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-hidden flex flex-col min-h-0">
                  {/* Tab: Code + Console */}
                  {!fullScreenShowInstructions && !fullScreenShowTests && (
                    <>
                      <div className="flex-1 overflow-hidden">
                        <CodeEditor
                          code={code}
                          onChange={handleCodeChange}
                          onRun={handleRunTests}
                          onReset={handleResetCode}
                          isRunning={runTestsMutation.isPending}
                          exerciseTitle={currentExercise?.title}
                          fullScreen={editorFullScreen}
                          onFullScreenChange={setEditorFullScreen}
                          variableNames={extractVariableNames(code)}
                          showInstructions={fullScreenShowInstructions}
                          onInstructionsToggle={setFullScreenShowInstructions}
                          showTests={fullScreenShowTests}
                          onTestsToggle={setFullScreenShowTests}
                          language={currentExercise?.category?.startsWith('py_') ? 'python' : 'csharp'}
                          consoleOutput={consoleOutput}
                        />
                      </div>
                      <div className="flex-shrink-0 h-16 border-t border-card-border bg-card overflow-hidden">
                        <ConsolePanel output={consoleOutput} isRunning={runTestsMutation.isPending} />
                      </div>
                    </>
                  )}

                  {/* Tab: Instructions */}
                  {fullScreenShowInstructions && (
                    <div className="flex-1 overflow-y-auto bg-card">
                      <div className="flex items-center gap-2 px-3 py-2 border-b border-border sticky top-0 bg-background z-10">
                        <h3 className="font-semibold text-xs">Görevler</h3>
                      </div>
                      <div className="p-3">
                        <InstructionCard exercise={currentExercise} />
                      </div>
                    </div>
                  )}

                  {/* Tab: Tests */}
                  {fullScreenShowTests && (
                    <div className="flex-1 overflow-y-auto bg-card">
                      <div className="flex items-center gap-2 px-3 py-2 border-b border-border sticky top-0 bg-background z-10">
                        <h3 className="font-semibold text-xs">Testler</h3>
                      </div>
                      <div className="p-3">
                        <TestResults
                          testCases={testResults}
                          isRunning={runTestsMutation.isPending}
                          hasRun={hasRun}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </main>
            </>
          )}
        </div>

        {layoutConfig.sidebarPosition === 'right' && (
          <ExerciseSidebar
            exercises={exercises}
            currentExerciseId={currentExerciseId || ''}
            onSelectExercise={handleSelectExercise}
            username={username}
            onLogout={handleLogout}
            selectedLanguages={selectedLanguages}
            sidebarPosition={layoutConfig.sidebarPosition}
            onLanguageChange={setSelectedLanguages}
            expandCategory={expandedCategory}
          />
        )}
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
        progressData={progressData}
        currentLanguage={language}
      />

      {showInputModal && inputPrompts.length > 0 && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 shadow-lg max-w-sm mx-4">
            <p className="text-xs text-muted-foreground mb-2">Input {currentInputIndex + 1}/{inputPrompts.length}</p>
            <p className="text-sm font-medium mb-3">{inputPrompts[currentInputIndex]?.prompt || 'Değer girin:'}</p>
            <input
              type="text"
              value={inputPrompts[currentInputIndex]?.value || ''}
              onChange={(e) => {
                const updated = [...inputPrompts];
                updated[currentInputIndex].value = e.target.value;
                setInputPrompts(updated);
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmitInput()}
              autoFocus
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
              data-testid="input-console-value"
            />
            <button
              onClick={handleSubmitInput}
              className="w-full px-3 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90"
              data-testid="button-submit-input"
            >
              {currentInputIndex + 1 >= inputPrompts.length ? 'Çalıştır' : 'Sonraki'}
            </button>
          </div>
        </div>
      )}
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LearningPlatform} />
      <Route path="/admin" component={AdminPanel} />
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

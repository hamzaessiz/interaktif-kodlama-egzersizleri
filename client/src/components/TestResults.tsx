import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Check, X, Clock, FlaskConical } from 'lucide-react';
import type { TestCase } from '@shared/schema';

interface TestResultsProps {
  testCases: TestCase[];
  isRunning: boolean;
  hasRun: boolean;
}

function TestCaseItem({ testCase, hasRun }: { testCase: TestCase; hasRun: boolean }) {
  const getStatusIcon = () => {
    if (!hasRun) {
      return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
    if (testCase.passed) {
      return <Check className="w-4 h-4 text-chart-2" />;
    }
    return <X className="w-4 h-4 text-destructive" />;
  };

  const getStatusBadge = () => {
    if (!hasRun) {
      return <Badge variant="secondary" className="text-xs">Bekliyor</Badge>;
    }
    if (testCase.passed) {
      return <Badge className="bg-chart-2/10 text-chart-2 border-chart-2/20 text-xs">Başarılı</Badge>;
    }
    return <Badge variant="destructive" className="text-xs">Başarısız</Badge>;
  };

  return (
    <div 
      className={`p-2 sm:p-4 rounded-md border text-xs sm:text-sm ${
        !hasRun 
          ? 'border-border bg-card' 
          : testCase.passed 
            ? 'border-chart-2/30 bg-chart-2/5' 
            : 'border-destructive/30 bg-destructive/5'
      }`}
      data-testid={`test-result-${testCase.id}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 sm:gap-3 min-w-0">
          <div className="mt-0.5 flex-shrink-0">{getStatusIcon()}</div>
          <div className="min-w-0">
            <p className="font-medium text-xs sm:text-sm break-words">{testCase.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5 break-words">{testCase.description}</p>
          </div>
        </div>
        <div className="flex-shrink-0">{getStatusBadge()}</div>
      </div>

      {hasRun && !testCase.passed && (
        <div className="mt-2 ml-6 sm:ml-7 space-y-2">
          <div className="p-2 bg-background rounded border border-border text-xs overflow-x-auto">
            <p className="text-muted-foreground mb-1">Beklenen:</p>
            <code className="text-xs font-mono text-chart-2 break-words">{testCase.expected}</code>
          </div>
          {testCase.actual && (
            <div className="p-2 bg-background rounded border border-border text-xs overflow-x-auto">
              <p className="text-muted-foreground mb-1">Sonuç:</p>
              <code className="text-xs font-mono text-destructive break-words">{testCase.actual}</code>
            </div>
          )}
          {testCase.errorMessage && (
            <div className="p-2 bg-destructive/10 rounded border border-destructive/20 text-xs">
              <p className="text-destructive break-words">{testCase.errorMessage}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function TestResults({ testCases, isRunning, hasRun }: TestResultsProps) {
  const passedCount = testCases.filter(t => t.passed).length;
  const totalCount = testCases.length;
  const allPassed = hasRun && passedCount === totalCount;

  return (
    <Card className="h-full flex flex-col border-card-border">
      <CardHeader className="pb-3 sm:pb-4 border-b border-card-border">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <FlaskConical className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="truncate">Test Sonuçları</span>
          </CardTitle>
          {isRunning ? (
            <Badge variant="secondary" className="animate-pulse text-xs">
              Çalışıyor...
            </Badge>
          ) : hasRun ? (
            <Badge className={`text-xs whitespace-nowrap ${allPassed ? 'bg-chart-2/10 text-chart-2' : 'bg-destructive/10 text-destructive'}`}>
              {passedCount}/{totalCount}
            </Badge>
          ) : (
            <Badge variant="secondary" className="text-xs">
              {totalCount} Test
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-full">
          <div className="p-2 sm:p-4 space-y-2 sm:space-y-3">
            {testCases.map((testCase) => (
              <TestCaseItem key={testCase.id} testCase={testCase} hasRun={hasRun} />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

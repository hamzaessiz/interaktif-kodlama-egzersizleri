import { useState } from 'react';
import TestResults from '../TestResults';
import { Button } from '@/components/ui/button';
import type { TestCase } from '@/lib/exercises';

const mockTestCases: TestCase[] = [
  { 
    id: 't1', 
    name: 'Değişken tanımlı mı?', 
    description: 'sayi değişkeni int türünde tanımlanmalı', 
    expected: 'int sayi',
    passed: true,
  },
  { 
    id: 't2', 
    name: 'Değer doğru mu?', 
    description: 'sayi değişkeni 42 değerine sahip olmalı', 
    expected: '42',
    passed: true,
  },
  { 
    id: 't3', 
    name: 'Çıktı doğru mu?', 
    description: 'Konsola 42 yazdırılmalı', 
    expected: '42',
    passed: false,
    actual: '41',
    errorMessage: 'Beklenen değer 42 iken 41 alındı.',
  },
];

export default function TestResultsExample() {
  const [hasRun, setHasRun] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const runTests = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setHasRun(true);
    }, 1000);
  };

  return (
    <div className="h-[400px] flex flex-col gap-4">
      <Button onClick={runTests} disabled={isRunning}>
        {isRunning ? 'Çalışıyor...' : 'Testleri Çalıştır'}
      </Button>
      <div className="flex-1">
        <TestResults 
          testCases={mockTestCases} 
          isRunning={isRunning} 
          hasRun={hasRun} 
        />
      </div>
    </div>
  );
}

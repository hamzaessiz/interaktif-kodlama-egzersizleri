import { useState } from 'react';
import CodeEditor from '../CodeEditor';

const initialCode = `using System;

class Program
{
    static void Main()
    {
        // Buraya kodunuzu yazın
        int sayi = 42;
        Console.WriteLine(sayi);
    }
}`;

export default function CodeEditorExample() {
  const [code, setCode] = useState(initialCode);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    console.log('Running tests...');
    setTimeout(() => setIsRunning(false), 1500);
  };

  const handleReset = () => {
    setCode(initialCode);
    console.log('Code reset');
  };

  return (
    <div className="h-[400px]">
      <CodeEditor
        code={code}
        onChange={setCode}
        onRun={handleRun}
        onReset={handleReset}
        isRunning={isRunning}
      />
    </div>
  );
}

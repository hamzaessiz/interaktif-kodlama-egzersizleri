import type { Exercise, TestCase, Category } from '@shared/schema';

const getVisitorId = (): string => {
  let visitorId = localStorage.getItem('visitorId');
  if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem('visitorId', visitorId);
  }
  return visitorId;
};

export async function fetchExercises(): Promise<Exercise[]> {
  const visitorId = getVisitorId();
  const response = await fetch(`/api/exercises?visitorId=${visitorId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch exercises');
  }
  return response.json();
}

export async function fetchExercise(id: string): Promise<Exercise> {
  const response = await fetch(`/api/exercises/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch exercise');
  }
  return response.json();
}

export interface RunTestsResult {
  results: TestCase[];
  allPassed: boolean;
  exerciseId: string;
}

export async function runTests(exerciseId: string, code: string, pythonOutput?: string): Promise<RunTestsResult> {
  const visitorId = getVisitorId();
  const response = await fetch('/api/run-tests', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      exerciseId,
      code,
      visitorId,
      ...(pythonOutput !== undefined && { pythonOutput }),
    }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to run tests');
  }
  
  return response.json();
}

export interface ProgressData {
  completed: number;
  total: number;
  categoryProgress: {
    variables: { completed: number; total: number };
    conditionals: { completed: number; total: number };
    loops: { completed: number; total: number };
  };
}

export async function fetchProgress(language: 'csharp' | 'python' = 'csharp'): Promise<ProgressData> {
  const visitorId = getVisitorId();
  const response = await fetch(`/api/progress/${visitorId}?language=${language}`);
  if (!response.ok) {
    throw new Error('Failed to fetch progress');
  }
  return response.json();
}

export async function runCSharpCode(code: string): Promise<{ output: string; error: string | null }> {
  const response = await fetch('/api/run-csharp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ code }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to run C# code');
  }
  
  return response.json();
}

export async function saveCode(exerciseId: string, code: string): Promise<void> {
  const visitorId = getVisitorId();
  await fetch('/api/progress/save-code', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      visitorId,
      exerciseId,
      code,
    }),
  });
}

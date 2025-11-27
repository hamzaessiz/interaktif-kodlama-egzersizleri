import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Trash2 } from 'lucide-react';
import type { Exercise, TestCase } from '@shared/schema';

const BOILERPLATE_CODE = {
  variables: {
    starter: 'int number = 5;\nstring message = "Merhaba";',
    solution: 'int number = 10;\nstring message = "Merhaba, Dünya!";'
  },
  operators: {
    starter: 'int a = 10;\nint b = 5;\nint result = a + b;',
    solution: 'int a = 10;\nint b = 5;\nint result = a + b;\nConsole.WriteLine(result);'
  },
  conditionals: {
    starter: 'int age = 18;\nif (age >= 18) {\n  Console.WriteLine("Yetişkin");\n}',
    solution: 'int age = 18;\nif (age >= 18) {\n  Console.WriteLine("Yetişkin");\n} else {\n  Console.WriteLine("Reşit değil");\n}'
  },
  loops: {
    starter: 'for (int i = 0; i < 5; i++) {\n  Console.WriteLine(i);\n}',
    solution: 'for (int i = 0; i < 5; i++) {\n  Console.WriteLine(i);\n}'
  },
  functions: {
    starter: 'static int Add(int a, int b) {\n  return a + b;\n}',
    solution: 'static int Add(int a, int b) {\n  return a + b;\n}\nConsole.WriteLine(Add(3, 5));'
  },
  py_variables: {
    starter: 'number = 5\nmessage = "Merhaba"',
    solution: 'number = 10\nmessage = "Merhaba, Dünya!"\nprint(message)'
  },
  py_operators: {
    starter: 'a = 10\nb = 5\nresult = a + b',
    solution: 'a = 10\nb = 5\nresult = a + b\nprint(result)'
  },
  py_conditionals: {
    starter: 'age = 18\nif age >= 18:\n    print("Yetişkin")',
    solution: 'age = 18\nif age >= 18:\n    print("Yetişkin")\nelse:\n    print("Reşit değil")'
  },
  py_loops: {
    starter: 'for i in range(5):\n    print(i)',
    solution: 'for i in range(5):\n    print(i)'
  },
  py_functions: {
    starter: 'def add(a, b):\n    return a + b',
    solution: 'def add(a, b):\n    return a + b\nprint(add(3, 5))'
  },
  py_lists: {
    starter: 'my_list = [1, 2, 3]\nprint(my_list[0])',
    solution: 'my_list = [1, 2, 3]\nmy_list.append(4)\nprint(my_list)'
  },
  py_dictionaries: {
    starter: 'my_dict = {"ad": "Ali", "yaş": 25}\nprint(my_dict["ad"])',
    solution: 'my_dict = {"ad": "Ali", "yaş": 25}\nmy_dict["şehir"] = "İstanbul"\nprint(my_dict)'
  }
} as const;

interface ExerciseEditModalProps {
  exercise: Exercise | null | 'new';
  open: boolean;
  onClose: () => void;
  onSave: (exercise: Exercise) => void;
}

export default function ExerciseEditModal({
  exercise,
  open,
  onClose,
  onSave,
}: ExerciseEditModalProps) {
  const isNew = exercise === 'new';
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [starterCode, setStarterCode] = useState('');
  const [difficulty, setDifficulty] = useState<'Kolay' | 'Orta' | 'Zor'>('Kolay');
  const [category, setCategory] = useState('variables');
  const [solution, setSolution] = useState('');
  const [instructions, setInstructions] = useState<string[]>([]);
  const [hints, setHints] = useState<string[]>([]);
  const [testCases, setTestCases] = useState<TestCase[]>([]);

  // Load exercise data when exercise changes
  useEffect(() => {
    if (exercise && exercise !== 'new') {
      setTitle(exercise.title);
      setDescription(exercise.description);
      setStarterCode(exercise.starterCode);
      setDifficulty(exercise.difficulty);
      setCategory(exercise.category);
      setSolution(exercise.solution);
      setInstructions(exercise.instructions || []);
      setHints(exercise.hints || []);
      setTestCases(exercise.testCases || []);
    } else {
      setTitle('');
      setDescription('');
      setStarterCode('');
      setDifficulty('Kolay');
      setCategory('variables');
      setSolution('');
      setInstructions([]);
      setHints([]);
      setTestCases([]);
    }
  }, [exercise]);

  // Auto-fill boilerplate code when category changes (only for new exercises)
  useEffect(() => {
    if (!isNew) return;
    const key = category as keyof typeof BOILERPLATE_CODE;
    if (BOILERPLATE_CODE[key]) {
      setStarterCode(BOILERPLATE_CODE[key].starter);
      setSolution(BOILERPLATE_CODE[key].solution);
    }
  }, [category, isNew]);

  const handleSave = () => {
    if (!exercise) return;
    const validDifficulty = (difficulty === 'Kolay' || difficulty === 'Orta' || difficulty === 'Zor') 
      ? difficulty 
      : 'Kolay';
    
    const newExercise: Exercise = isNew 
      ? {
          id: `new-${Date.now()}`,
          title,
          description,
          starterCode,
          solution,
          difficulty: validDifficulty as any,
          category: category as any,
          instructions,
          hints,
          testCases,
          status: 'in_progress',
        }
      : {
          ...(exercise as Exercise),
          title,
          description,
          starterCode,
          solution,
          difficulty: validDifficulty as any,
          category: category as any,
          instructions,
          hints,
          testCases,
        };
    
    onSave(newExercise);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">{isNew ? 'Yeni Egzersiz Ekle' : 'Egzersiz Düzenle'}</h2>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Başlık</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border rounded-md bg-background"
              placeholder="Egzersiz başlığı"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Açıklama</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border rounded-md bg-background resize-none h-24"
              placeholder="Egzersiz açıklaması"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Zorluk</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as 'Kolay' | 'Orta' | 'Zor')}
                className="w-full px-3 py-2 border rounded-md bg-background"
              >
                <option value="Kolay">Kolay</option>
                <option value="Orta">Orta</option>
                <option value="Zor">Zor</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 border rounded-md bg-background"
              >
                <option value="variables">Değişkenler</option>
                <option value="operators">Operatörler</option>
                <option value="conditionals">Koşullar</option>
                <option value="loops">Döngüler</option>
                <option value="functions">Fonksiyonlar</option>
                <option value="py_variables">Python - Değişkenler</option>
                <option value="py_operators">Python - Operatörler</option>
                <option value="py_conditionals">Python - Koşullar</option>
                <option value="py_loops">Python - Döngüler</option>
                <option value="py_functions">Python - Fonksiyonlar</option>
                <option value="py_lists">Python - Listeler</option>
                <option value="py_dictionaries">Python - Sözlükler</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Başlangıç Kodu</label>
            <textarea
              value={starterCode}
              onChange={(e) => setStarterCode(e.target.value)}
              className="w-full px-3 py-2 border rounded-md bg-background resize-none h-32 font-mono text-sm"
              placeholder="Başlangıç kodu"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Çözüm</label>
            <textarea
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              className="w-full px-3 py-2 border rounded-md bg-background resize-none h-32 font-mono text-sm"
              placeholder="Çözüm kodu"
            />
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold mb-3">Görev Adımları</h3>
            <div className="space-y-2">
              {instructions.map((inst, idx) => (
                <div key={idx} className="flex gap-2 items-start">
                  <input
                    type="text"
                    value={inst}
                    onChange={(e) => {
                      const newInstructions = [...instructions];
                      newInstructions[idx] = e.target.value;
                      setInstructions(newInstructions);
                    }}
                    className="flex-1 px-3 py-2 border rounded-md bg-background text-sm"
                    placeholder={`Adım ${idx + 1}`}
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setInstructions(instructions.filter((_, i) => i !== idx))}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <Button
                size="sm"
                variant="outline"
                onClick={() => setInstructions([...instructions, ''])}
              >
                <Plus className="w-4 h-4 mr-2" /> Adım Ekle
              </Button>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold mb-3">İpuçları</h3>
            <div className="space-y-2">
              {hints.map((hint, idx) => (
                <div key={idx} className="flex gap-2 items-start">
                  <input
                    type="text"
                    value={hint}
                    onChange={(e) => {
                      const newHints = [...hints];
                      newHints[idx] = e.target.value;
                      setHints(newHints);
                    }}
                    className="flex-1 px-3 py-2 border rounded-md bg-background text-sm"
                    placeholder={`İpucu ${idx + 1}`}
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setHints(hints.filter((_, i) => i !== idx))}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <Button
                size="sm"
                variant="outline"
                onClick={() => setHints([...hints, ''])}
              >
                <Plus className="w-4 h-4 mr-2" /> İpucu Ekle
              </Button>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold mb-3">Test Durumları</h3>
            <div className="space-y-3">
              {testCases.map((test, idx) => (
                <div key={idx} className="border rounded-md p-3 space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium">Test {idx + 1}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setTestCases(testCases.filter((_, i) => i !== idx))}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <input
                    type="text"
                    value={test.description}
                    onChange={(e) => {
                      const newTests = [...testCases];
                      newTests[idx].description = e.target.value;
                      setTestCases(newTests);
                    }}
                    className="w-full px-3 py-2 border rounded-md bg-background text-sm"
                    placeholder="Test açıklaması"
                  />
                  <textarea
                    value={(test as any).input}
                    onChange={(e) => {
                      const newTests = [...testCases];
                      (newTests[idx] as any).input = e.target.value;
                      setTestCases(newTests);
                    }}
                    className="w-full px-3 py-2 border rounded-md bg-background text-sm resize-none h-16 font-mono"
                    placeholder="Giriş"
                  />
                  <textarea
                    value={(test as any).expected}
                    onChange={(e) => {
                      const newTests = [...testCases];
                      (newTests[idx] as any).expected = e.target.value;
                      setTestCases(newTests);
                    }}
                    className="w-full px-3 py-2 border rounded-md bg-background text-sm resize-none h-16 font-mono"
                    placeholder="Beklenen çıkış"
                  />
                </div>
              ))}
              <Button
                size="sm"
                variant="outline"
                onClick={() => setTestCases([...testCases, { description: '', input: '', expected: '' } as any])}
              >
                <Plus className="w-4 h-4 mr-2" /> Test Ekle
              </Button>
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-4">
            <Button variant="outline" onClick={onClose}>
              İptal
            </Button>
            <Button onClick={handleSave}>
              Kaydet
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

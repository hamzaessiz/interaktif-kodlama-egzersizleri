import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import type { Exercise } from '@shared/schema';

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
  const [title, setTitle] = useState(exercise && exercise !== 'new' ? exercise.title : '');
  const [description, setDescription] = useState(exercise && exercise !== 'new' ? exercise.description : '');
  const [starterCode, setStarterCode] = useState(exercise && exercise !== 'new' ? exercise.starterCode : '');
  const [difficulty, setDifficulty] = useState(exercise && exercise !== 'new' ? exercise.difficulty : 'Kolay');
  const [category, setCategory] = useState(exercise && exercise !== 'new' ? exercise.category : 'variables');
  const [solution, setSolution] = useState(exercise && exercise !== 'new' ? exercise.solution : '');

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
          instructions: [],
          hints: [],
          testCases: [],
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

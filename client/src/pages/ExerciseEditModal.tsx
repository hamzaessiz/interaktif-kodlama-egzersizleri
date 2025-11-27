import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import type { Exercise } from '@shared/schema';

interface ExerciseEditModalProps {
  exercise: Exercise | null;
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
  const [title, setTitle] = useState(exercise?.title || '');
  const [description, setDescription] = useState(exercise?.description || '');
  const [starterCode, setStarterCode] = useState(exercise?.starterCode || '');
  const [difficulty, setDifficulty] = useState(exercise?.difficulty || 'beginner');
  const [category, setCategory] = useState(exercise?.category || 'csharp_variables');

  const handleSave = () => {
    if (!exercise) return;
    const validDifficulty = (difficulty === 'Kolay' || difficulty === 'Orta' || difficulty === 'Zor') 
      ? difficulty 
      : exercise.difficulty;
    onSave({
      ...exercise,
      title,
      description,
      starterCode,
      difficulty: validDifficulty as any,
      category: category as any,
    });
    onClose();
  };

  if (!open || !exercise) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Egzersiz Düzenle</h2>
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
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3 py-2 border rounded-md bg-background"
              >
                <option value="beginner">Başlangıç</option>
                <option value="intermediate">Orta</option>
                <option value="advanced">İleri</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border rounded-md bg-background"
              >
                <option value="csharp_variables">C# - Değişkenler</option>
                <option value="csharp_conditionals">C# - Koşullar</option>
                <option value="csharp_loops">C# - Döngüler</option>
                <option value="py_variables">Python - Değişkenler</option>
                <option value="py_conditionals">Python - Koşullar</option>
                <option value="py_loops">Python - Döngüler</option>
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

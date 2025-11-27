import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import ExerciseSidebar from '../ExerciseSidebar';
import { exercises } from '@/lib/exercises';

export default function ExerciseSidebarExample() {
  const [currentExerciseId, setCurrentExerciseId] = useState('var-1');

  return (
    <SidebarProvider>
      <div className="flex h-[500px] w-full">
        <ExerciseSidebar
          exercises={exercises}
          currentExerciseId={currentExerciseId}
          onSelectExercise={(id) => {
            setCurrentExerciseId(id);
            console.log('Selected exercise:', id);
          }}
        />
        <div className="flex-1 p-4 bg-background">
          <p className="text-muted-foreground">Seçili alıştırma: {currentExerciseId}</p>
        </div>
      </div>
    </SidebarProvider>
  );
}

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Lightbulb, ChevronDown, BookOpen } from 'lucide-react';
import type { Exercise } from '@/lib/exercises';

interface InstructionCardProps {
  exercise: Exercise;
}

function DifficultyBadge({ difficulty }: { difficulty: Exercise['difficulty'] }) {
  const variants: Record<string, string> = {
    'Kolay': 'bg-chart-2/10 text-chart-2 border-chart-2/20',
    'Orta': 'bg-chart-4/10 text-chart-4 border-chart-4/20',
    'Zor': 'bg-destructive/10 text-destructive border-destructive/20',
  };
  
  return (
    <Badge variant="outline" className={variants[difficulty]}>
      {difficulty}
    </Badge>
  );
}

export default function InstructionCard({ exercise }: InstructionCardProps) {
  const [hintsOpen, setHintsOpen] = useState(false);

  return (
    <Card className="border-card-border">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl" data-testid="text-exercise-title">
                {exercise.title}
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-0.5">
                {exercise.description}
              </p>
            </div>
          </div>
          <DifficultyBadge difficulty={exercise.difficulty} />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div>
          <h3 className="font-medium mb-3 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
              1
            </span>
            Görev
          </h3>
          <ul className="space-y-2 ml-8">
            {exercise.instructions.map((instruction, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>{instruction}</span>
              </li>
            ))}
          </ul>
        </div>

        {exercise.hints.length > 0 && (
          <Collapsible open={hintsOpen} onOpenChange={setHintsOpen}>
            <CollapsibleTrigger asChild>
              <Button 
                variant="ghost" 
                className="w-full justify-between"
                data-testid="button-toggle-hints"
              >
                <span className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-chart-4" />
                  İpuçları ({exercise.hints.length})
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${hintsOpen ? 'rotate-180' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-2 p-4 bg-chart-4/5 border border-chart-4/20 rounded-md">
                <ul className="space-y-2">
                  {exercise.hints.map((hint, index) => (
                    <li key={index} className="text-sm flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-chart-4 mt-0.5 flex-shrink-0" />
                      <span>{hint}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}
      </CardContent>
    </Card>
  );
}

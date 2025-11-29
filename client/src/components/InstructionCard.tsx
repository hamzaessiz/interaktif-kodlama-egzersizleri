import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Lightbulb, ChevronDown, BookOpen } from 'lucide-react';
import type { Exercise } from '@shared/schema';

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
    <Card className="border-card-border h-full overflow-y-auto flex flex-col">
      <CardHeader className="pb-3 sm:pb-4 flex-shrink-0">
        <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3 min-w-0">
          <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-md bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0 overflow-hidden">
            <CardTitle className="text-base sm:text-lg break-words overflow-hidden" data-testid="text-exercise-title">
              {exercise.title}
            </CardTitle>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 break-words overflow-hidden">
              {exercise.description}
            </p>
          </div>
          <div className="flex-shrink-0">
            <DifficultyBadge difficulty={exercise.difficulty} />
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 sm:space-y-5 text-sm flex-1 overflow-y-auto min-w-0">
        <div className="min-w-0">
          <h3 className="font-medium mb-2 sm:mb-3 flex items-center gap-2 text-xs sm:text-sm flex-wrap">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center flex-shrink-0">
              1
            </span>
            <span>Görev</span>
          </h3>
          <ul className="space-y-1 sm:space-y-2 ml-5 sm:ml-7 min-w-0">
            {exercise.instructions.map((instruction, index) => (
              <li key={index} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-1 min-w-0">
                <span className="text-primary mt-0.5 flex-shrink-0">•</span>
                <span className="break-words overflow-hidden">{instruction}</span>
              </li>
            ))}
          </ul>
        </div>

        {exercise.hints.length > 0 && (
          <Collapsible open={hintsOpen} onOpenChange={setHintsOpen} className="min-w-0">
            <CollapsibleTrigger asChild>
              <Button 
                variant="ghost" 
                className="w-full justify-between px-0 h-auto py-2 text-xs sm:text-sm flex-wrap"
                data-testid="button-toggle-hints"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <Lightbulb className="w-4 h-4 text-chart-4 flex-shrink-0" />
                  <span className="truncate">İpuçları ({exercise.hints.length})</span>
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform flex-shrink-0 ${hintsOpen ? 'rotate-180' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="min-w-0">
              <div className="mt-2 p-2 sm:p-3 bg-chart-4/5 border border-chart-4/20 rounded-md min-w-0">
                <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm min-w-0">
                  {exercise.hints.map((hint, index) => (
                    <li key={index} className="flex items-start gap-2 min-w-0">
                      <Lightbulb className="w-4 h-4 text-chart-4 mt-0.5 flex-shrink-0" />
                      <span className="break-words overflow-hidden">{hint}</span>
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

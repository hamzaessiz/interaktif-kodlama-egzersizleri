import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trophy, ArrowRight, RotateCcw } from 'lucide-react';

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
  onNextExercise: () => void;
  onReview: () => void;
  exerciseTitle: string;
  hasNextExercise: boolean;
}

export default function SuccessModal({ 
  open, 
  onClose, 
  onNextExercise, 
  onReview, 
  exerciseTitle,
  hasNextExercise 
}: SuccessModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center mb-4">
            <Trophy className="w-8 h-8 text-chart-2" />
          </div>
          <DialogTitle className="text-2xl">Tebrikler!</DialogTitle>
          <DialogDescription className="text-base">
            <span className="font-medium text-foreground">"{exerciseTitle}"</span> alıştırmasını başarıyla tamamladınız.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 mt-6">
          {hasNextExercise && (
            <Button onClick={onNextExercise} className="w-full" data-testid="button-next-exercise">
              Sonraki Alıştırma
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
          <Button variant="outline" onClick={onReview} className="w-full" data-testid="button-review-code">
            <RotateCcw className="w-4 h-4 mr-2" />
            Kodu İncele
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

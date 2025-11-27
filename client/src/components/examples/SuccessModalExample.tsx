import { useState } from 'react';
import SuccessModal from '../SuccessModal';
import { Button } from '@/components/ui/button';

export default function SuccessModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>Başarı Modalını Göster</Button>
      <SuccessModal
        open={open}
        onClose={() => setOpen(false)}
        onNextExercise={() => {
          console.log('Next exercise clicked');
          setOpen(false);
        }}
        onReview={() => {
          console.log('Review clicked');
          setOpen(false);
        }}
        exerciseTitle="İlk Değişken"
        hasNextExercise={true}
      />
    </div>
  );
}

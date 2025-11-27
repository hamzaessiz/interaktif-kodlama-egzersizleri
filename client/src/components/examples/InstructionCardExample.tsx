import InstructionCard from '../InstructionCard';
import { exercises } from '@/lib/exercises';

export default function InstructionCardExample() {
  const exercise = exercises[0];
  
  return (
    <div className="max-w-2xl">
      <InstructionCard exercise={exercise} />
    </div>
  );
}

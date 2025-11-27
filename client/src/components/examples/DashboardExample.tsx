import { useState } from 'react';
import Dashboard from '../Dashboard';
import { Button } from '@/components/ui/button';

export default function DashboardExample() {
  const [open, setOpen] = useState(true);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>Dashboard'u Göster</Button>
      <Dashboard
        open={open}
        onClose={() => setOpen(false)}
        onContinue={(category) => {
          console.log('Continue with category:', category);
          setOpen(false);
        }}
      />
    </div>
  );
}

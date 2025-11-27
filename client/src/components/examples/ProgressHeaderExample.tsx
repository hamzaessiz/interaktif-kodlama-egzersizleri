import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import ProgressHeader from '../ProgressHeader';

export default function ProgressHeaderExample() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <SidebarProvider>
      <div className="w-full border rounded-md">
        <ProgressHeader
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => {
            setIsDarkMode(!isDarkMode);
            console.log('Dark mode toggled');
          }}
          onShowDashboard={() => console.log('Show dashboard')}
        />
      </div>
    </SidebarProvider>
  );
}

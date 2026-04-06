'use client';

import { Bell, Settings, Menu } from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export function TopBar() {
  const pathname = usePathname();
  
  const getTitle = () => {
    switch(pathname) {
      case '/': return 'Dashboard';
      case '/habits': return 'Habit Tracker';
      case '/routine': return 'Routine Planner';
      case '/performance': return 'Performance Analytics';
      default: return 'Architect Focus';
    }
  };

  return (
    <header className="flex justify-between items-center w-full px-6 py-4 sticky top-0 z-30 bg-surface-container-low/80 backdrop-blur-md border-b border-outline-variant/5">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-primary">
          <Menu className="w-6 h-6" />
        </button>
        <h2 className="text-lg md:text-2xl font-bold tracking-tight text-primary uppercase font-headline">
          {getTitle()}
        </h2>
      </div>
      
      <div className="flex items-center gap-4 md:gap-6">
        <div className="hidden lg:flex items-center gap-6 mr-2">
          <span className="text-sm font-bold text-primary border-b-2 border-primary pb-1 cursor-pointer">Today</span>
          <span className="text-sm font-medium text-outline-variant hover:text-primary pb-1 cursor-pointer transition-colors">Calendar</span>
          <span className="text-sm font-medium text-outline-variant hover:text-primary pb-1 cursor-pointer transition-colors">Reports</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 text-primary hover:bg-surface-container-high rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-primary hover:bg-surface-container-high rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/20 ml-2">
            <Image 
              src="https://picsum.photos/seed/architect/100/100" 
              alt="Profile" 
              width={32} 
              height={32}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

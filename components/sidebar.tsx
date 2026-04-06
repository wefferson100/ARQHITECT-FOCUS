'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CheckCircle, CalendarDays, Activity, Zap, HelpCircle, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Habit Tracker', href: '/habits', icon: CheckCircle },
  { name: 'Routine Planner', href: '/routine', icon: CalendarDays },
  { name: 'Performance', href: '/performance', icon: Activity },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container-low py-8 space-y-4 z-40 border-r border-outline-variant/10">
      <div className="px-6 mb-8">
        <h1 className="text-xl font-black text-primary font-headline uppercase tracking-tight">Architect Focus</h1>
        <p className="text-[0.65rem] text-outline font-medium tracking-[0.2em] uppercase mt-1">Discipline Engine</p>
      </div>
      
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center px-6 py-3 transition-all duration-200",
                isActive 
                  ? "text-primary font-bold border-r-4 border-primary bg-surface-container-low scale-95" 
                  : "text-outline-variant hover:text-primary hover:bg-surface-container-high"
              )}
            >
              <item.icon className="w-5 h-5 mr-3" />
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-6 py-4">
        <button className="w-full py-3 bg-primary text-on-primary font-bold text-xs uppercase tracking-widest rounded-lg transition-transform active:scale-95 flex items-center justify-center gap-2 hover:opacity-90">
          <Zap className="w-4 h-4" />
          Start Deep Work
        </button>
      </div>

      <div className="mt-auto space-y-1 border-t border-outline-variant/10 pt-4">
        <Link href="#" className="flex items-center px-6 py-3 text-outline-variant hover:text-primary hover:bg-surface-container-high transition-all">
          <HelpCircle className="w-5 h-5 mr-3" />
          <span className="text-sm">Support</span>
        </Link>
        <Link href="#" className="flex items-center px-6 py-3 text-outline-variant hover:text-primary hover:bg-surface-container-high transition-all">
          <LogOut className="w-5 h-5 mr-3" />
          <span className="text-sm">Logout</span>
        </Link>
      </div>
    </aside>
  );
}

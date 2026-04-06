'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CheckCircle, CalendarDays, Activity, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dash', href: '/', icon: LayoutDashboard },
  { name: 'Habits', href: '/habits', icon: CheckCircle },
  { name: 'Routine', href: '/routine', icon: CalendarDays },
  { name: 'Stats', href: '/performance', icon: Activity },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container-low flex items-center justify-around z-50 border-t border-outline-variant/10 px-2 pb-safe">
      {navItems.slice(0, 2).map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link key={item.name} href={item.href} className={cn("flex flex-col items-center justify-center w-16", isActive ? "text-primary" : "text-outline-variant")}>
            <item.icon className={cn("w-5 h-5", isActive && "fill-primary/20")} />
            <span className={cn("text-[10px] mt-1", isActive ? "font-bold" : "font-medium")}>{item.name}</span>
          </Link>
        );
      })}
      
      <div className="relative -top-5">
        <button className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform">
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {navItems.slice(2, 4).map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link key={item.name} href={item.href} className={cn("flex flex-col items-center justify-center w-16", isActive ? "text-primary" : "text-outline-variant")}>
            <item.icon className={cn("w-5 h-5", isActive && "fill-primary/20")} />
            <span className={cn("text-[10px] mt-1", isActive ? "font-bold" : "font-medium")}>{item.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}

"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlusCircle, BarChart2, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/upload', icon: PlusCircle, label: 'Upload' },
  { href: '/dashboard', icon: BarChart2, label: 'Insights' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { logout } = useAuth();

  const getAriaCurrent = (href: string) => {
    if (href === '/') {
        return pathname === '/' ? 'page' : undefined;
    }
    return pathname.startsWith(href) ? 'page' : undefined;
  };

  return (
    <nav className="absolute bottom-0 left-0 right-0 z-10 border-t bg-card/80 backdrop-blur-sm">
      <div className="flex h-20 items-center justify-around">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              'flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary',
              getAriaCurrent(item.href) === 'page' && 'text-primary'
            )}
            aria-current={getAriaCurrent(item.href)}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
        <button
          onClick={logout}
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
          aria-label="Logout"
        >
          <LogOut className="h-6 w-6" />
          <span className="text-xs font-medium">Logout</span>
        </button>
      </div>
    </nav>
  );
}

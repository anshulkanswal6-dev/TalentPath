'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Sparkles, LayoutDashboard, Briefcase, BookOpen, Calendar, Settings } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';

const CANDIDATE_ROUTES = [
  { name: 'Dashboard', href: '/candidate/dashboard', icon: LayoutDashboard },
  { name: 'Opportunities', href: '/candidate/opportunities', icon: Briefcase },
  { name: 'Learning', href: '/candidate/learning', icon: BookOpen },
  { name: 'Schedule', href: '/candidate/schedule', icon: Calendar },
  { name: 'Career Copilot', href: '/candidate/copilot', icon: Sparkles },
];

export default function CandidateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <div className="flex min-h-screen flex-col bg-[hsl(var(--background))]">
      <header className="sticky top-0 z-40 w-full border-b border-[hsl(var(--border))] bg-[hsl(var(--card))]/80 backdrop-blur-md">
        <div className="flex h-16 items-center px-4 md:px-8">
          <Link href="/candidate/dashboard" className="flex items-center gap-2 mr-8">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-serif text-lg font-semibold tracking-tight hidden md:inline-block">TalentPath</span>
          </Link>

          <nav className="flex items-center space-x-1 md:space-x-2 flex-1 overflow-x-auto no-scrollbar">
            {CANDIDATE_ROUTES.map((route) => {
              const isActive = pathname.startsWith(route.href);
              return (
                <Link
                  key={route.name}
                  href={route.href}
                  className={cn(
                    'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap',
                    isActive
                      ? 'bg-[hsl(var(--accent-light))] text-[hsl(var(--accent))]'
                      : 'text-[hsl(var(--foreground-secondary))] hover:bg-[hsl(var(--background-secondary))] hover:text-[hsl(var(--foreground))]'
                  )}
                >
                  <route.icon className={cn('h-4 w-4 hidden sm:block', isActive ? 'text-[hsl(var(--accent))]' : 'text-[hsl(var(--foreground-muted))]')} />
                  {route.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 ml-4 pl-4 border-l border-[hsl(var(--border))]">
            <button onClick={() => signOut({ callbackUrl: '/login' })}>
              <Avatar 
                firstName={session?.user?.firstName} 
                lastName={session?.user?.lastName} 
                className="cursor-pointer hover:ring-2 hover:ring-[hsl(var(--ring))] hover:ring-offset-2 transition-all"
              />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}

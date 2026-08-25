'use client';

import * as React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar } from '@/components/ui/avatar';
import { useSession, signOut } from 'next-auth/react';
import { isDemoMode } from '@/lib/utils';

export function TopNav() {
  const { data: session } = useSession();

  return (
    <header className="flex h-[var(--topnav-height)] items-center justify-between border-b border-[hsl(var(--border))] bg-[hsl(var(--card))] px-6">
      <div className="flex items-center gap-4 flex-1">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="hidden md:flex relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--foreground-muted))]" />
          <Input 
            placeholder="Search candidates, jobs, cohorts..." 
            className="pl-9 bg-[hsl(var(--background-secondary))] border-transparent focus-visible:bg-[hsl(var(--card))] focus-visible:border-[hsl(var(--ring))]"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {isDemoMode() && (
          <span className="hidden md:inline-flex items-center rounded-full bg-[hsl(var(--warning-light))] px-2.5 py-0.5 text-xs font-medium text-[hsl(38,70%,40%)]">
            Demo Mode Active
          </span>
        )}
        
        <Button variant="ghost" size="icon" className="relative text-[hsl(var(--foreground-secondary))]">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[hsl(var(--accent))]" />
        </Button>

        <div className="flex items-center gap-3 border-l border-[hsl(var(--border))] pl-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-medium leading-none">{session?.user?.firstName} {session?.user?.lastName}</span>
            <span className="text-xs text-[hsl(var(--foreground-muted))] mt-1">{session?.user?.organizationName}</span>
          </div>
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
  );
}

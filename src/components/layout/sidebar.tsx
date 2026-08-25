'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { CopilotSidebar } from '@/components/copilot/copilot-sidebar';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  GraduationCap,
  FileSpreadsheet,
  Calendar,
  Send,
  LineChart,
  Sparkles,
  Settings,
} from 'lucide-react';

const COMPANY_ROUTES = [
  { name: 'Dashboard', href: '/company/dashboard', icon: LayoutDashboard },
  { name: 'Jobs', href: '/company/jobs', icon: Briefcase },
  { name: 'Candidates', href: '/company/candidates', icon: Users },
  { name: 'Cohorts', href: '/company/cohorts', icon: GraduationCap },
  { name: 'Assessments', href: '/company/assessments', icon: FileSpreadsheet },
  { name: 'Interviews', href: '/company/interviews', icon: Calendar },
  { name: 'Outreach', href: '/company/outreach', icon: Send },
  { name: 'Insights', href: '/company/insights', icon: LineChart },
];

const BOTTOM_ROUTES = [
  { name: 'Settings', href: '/company/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-[var(--sidebar-width)] flex-col border-r border-[hsl(var(--border))] bg-[hsl(var(--card))]">
      <div className="flex h-[var(--topnav-height)] items-center px-6 border-b border-[hsl(var(--border))]">
        <Link href="/company/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-serif text-lg font-semibold tracking-tight">TalentPath</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <div className="mb-6 px-4">
          <CopilotSidebar>
            <div className="flex w-full items-center gap-2 rounded-md bg-[hsl(var(--accent-light)/0.2)] px-3 py-2 text-sm font-medium text-[hsl(var(--accent))] transition-colors hover:bg-[hsl(var(--accent-light)/0.4)] cursor-pointer border border-[hsl(var(--accent)/0.2)]">
              <Sparkles className="h-4 w-4" />
              Ask Copilot
            </div>
          </CopilotSidebar>
        </div>
        <nav className="space-y-1 px-3">
          {COMPANY_ROUTES.map((route) => {
            const isActive = pathname.startsWith(route.href);
            return (
              <Link
                key={route.name}
                href={route.href}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[hsl(var(--accent-light))] text-[hsl(var(--accent))]'
                    : 'text-[hsl(var(--foreground-secondary))] hover:bg-[hsl(var(--background-secondary))] hover:text-[hsl(var(--foreground))]'
                )}
              >
                <route.icon className={cn('h-4 w-4', isActive ? 'text-[hsl(var(--accent))]' : 'text-[hsl(var(--foreground-muted))]')} />
                {route.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-[hsl(var(--border))]">
        <nav className="space-y-1">
          {BOTTOM_ROUTES.map((route) => {
            const isActive = pathname.startsWith(route.href);
            return (
              <Link
                key={route.name}
                href={route.href}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[hsl(var(--background-secondary))] text-[hsl(var(--foreground))]'
                    : 'text-[hsl(var(--foreground-secondary))] hover:bg-[hsl(var(--background-secondary))] hover:text-[hsl(var(--foreground))]'
                )}
              >
                <route.icon className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
                {route.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

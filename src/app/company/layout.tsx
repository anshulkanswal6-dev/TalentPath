import * as React from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { TopNav } from '@/components/layout/top-nav';
import { requireAuth } from '@/lib/auth/session';
import { redirect } from 'next/navigation';

export default async function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAuth();

  if (session.user.role === 'CANDIDATE') {
    redirect('/candidate/dashboard');
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[hsl(var(--background))]">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Briefcase, Calendar, BookOpen, Clock, ChevronRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function CandidateDashboard() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 p-4 md:p-8 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Your Career Copilot</h1>
          <p className="text-[hsl(var(--foreground-muted))] mt-1">Welcome back. Here&apos;s your personalized career overview.</p>
        </div>
        <Link href="/candidate/copilot" className={buttonVariants({ className: 'bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)] gap-2' })}>
          <Sparkles className="h-4 w-4" />
          Ask Copilot
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-children">
        {/* Active Applications */}
        <div className="md:col-span-2 space-y-6">
          <Card className="border-[hsl(var(--border))]">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Active Applications</CardTitle>
                <CardDescription>Roles you are currently being considered for</CardDescription>
              </div>
              <Briefcase className="h-5 w-5 text-[hsl(var(--foreground-muted))]" />
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Example Application */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border border-[hsl(var(--border))] hover:border-[hsl(var(--border-strong))] transition-colors bg-[hsl(var(--background-secondary))]">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded bg-slate-900 flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-lg">A</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Senior Backend Engineer</h3>
                    <p className="text-sm text-[hsl(var(--foreground-muted))]">Acme Inc. • Remote</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="bg-[hsl(var(--card))]">Assessment Phase</Badge>
                      <span className="text-xs text-[hsl(var(--foreground-muted))] flex items-center gap-1">
                        <Clock className="h-3 w-3" /> Updated 2 days ago
                      </span>
                    </div>
                  </div>
                </div>
                <Link href="/candidate/assessments" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                  Take Assessment
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Recommended Learning */}
          <Card className="border-[hsl(var(--border))]">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recommended Learning</CardTitle>
                <CardDescription>Based on your target roles and skill gaps</CardDescription>
              </div>
              <BookOpen className="h-5 w-5 text-[hsl(var(--foreground-muted))]" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/candidate/learning" className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border border-[hsl(var(--border))] hover:border-[hsl(var(--accent)/0.3)] hover:bg-[hsl(var(--accent-light)/0.3)] transition-all">
                <div>
                  <h3 className="font-semibold group-hover:text-[hsl(var(--accent))] transition-colors">Advanced PostgreSQL Performance Tuning</h3>
                  <p className="text-sm text-[hsl(var(--foreground-muted))] mt-1">Recommended to improve your fit for Senior Backend roles.</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-[hsl(var(--accent))] font-medium">
                  Start Course <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: AI Insights & Schedule */}
        <div className="space-y-6">
          <Card className="border-[hsl(var(--accent)/0.2)] bg-gradient-to-b from-[hsl(var(--accent-light)/0.5)] to-transparent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[hsl(var(--accent))]" />
                Profile Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium">Profile Strength</span>
                  <span className="text-[hsl(var(--accent))] font-bold">85%</span>
                </div>
                <div className="h-2 rounded-full bg-[hsl(var(--muted))] overflow-hidden">
                  <div className="h-full bg-[hsl(var(--accent))] w-[85%]" />
                </div>
              </div>
              <div className="pt-4 space-y-3 border-t border-[hsl(var(--border))] text-sm">
                <p className="flex gap-2">
                  <span className="text-[hsl(var(--success))] font-bold">✓</span>
                  Strong match for Python roles
                </p>
                <p className="flex gap-2">
                  <span className="text-[hsl(var(--warning))] font-bold">!</span>
                  Missing system design project evidence
                </p>
                <Link href="/candidate/learning" className={buttonVariants({ variant: 'outline', size: 'sm', className: 'w-full mt-2' })}>
                  Improve Profile
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[hsl(var(--border))]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
                Upcoming
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Link href="/candidate/schedule" className="block rounded-md py-6 text-center text-sm text-[hsl(var(--foreground-muted))] hover:bg-[hsl(var(--background-secondary))] hover:text-[hsl(var(--accent))]">
                View your schedule and add availability.
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

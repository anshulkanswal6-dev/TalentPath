'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Briefcase, Calendar, CheckCircle2, TrendingUp, Clock, AlertCircle, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { formatNumber, cn } from '@/lib/utils';
import Link from 'next/link';

export default function CompanyDashboard() {
  // In a real app, these would come from an API endpoint
  const stats = [
    { title: 'Open Roles', value: 12, icon: Briefcase, change: '+2 this week', trend: 'up' },
    { title: 'Total Candidates', value: 1450, icon: Users, change: '+124 this week', trend: 'up' },
    { title: 'Interviews Scheduled', value: 24, icon: Calendar, change: 'Next 7 days', trend: 'neutral' },
    { title: 'Offers Accepted', value: 8, icon: CheckCircle2, change: 'This month', trend: 'up' },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Dashboard</h1>
          <p className="text-[hsl(var(--foreground-muted))] mt-1">Here's what's happening in your hiring pipeline today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/company/candidates/new" className={buttonVariants({ variant: 'outline' })}>
            Add Candidate
          </Link>
          <Link href="/company/jobs/new" className={cn(buttonVariants({ variant: 'default' }), "bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)]")}>
            Create Role
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 stagger-children">
        {stats.map((stat, i) => (
          <Card key={i} className="stat-card border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-[hsl(var(--foreground-secondary))]">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatNumber(stat.value)}</div>
              <p className="text-xs text-[hsl(var(--foreground-muted))] mt-1 flex items-center gap-1">
                {stat.trend === 'up' && <TrendingUp className="h-3 w-3 text-[hsl(var(--success))]" />}
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Pipeline Overview */}
        <Card className="lg:col-span-2 border-[hsl(var(--border))]">
          <CardHeader>
            <CardTitle>Active Pipeline</CardTitle>
            <CardDescription>Candidates moving through stages this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { stage: 'Sourced', count: 450, color: 'bg-slate-500' },
                { stage: 'Screening', count: 120, color: 'bg-blue-500' },
                { stage: 'Assessment', count: 45, color: 'bg-indigo-500' },
                { stage: 'Interview', count: 24, color: 'bg-purple-500' },
                { stage: 'Offer', count: 8, color: 'bg-emerald-500' },
              ].map((item) => (
                <div key={item.stage} className="flex items-center gap-4">
                  <div className="w-24 text-sm font-medium text-[hsl(var(--foreground-secondary))]">{item.stage}</div>
                  <div className="flex-1 h-3 rounded-full bg-[hsl(var(--muted))] overflow-hidden">
                    <div 
                      className={`h-full ${item.color} rounded-full`} 
                      style={{ width: `${(item.count / 450) * 100}%` }}
                    />
                  </div>
                  <div className="w-12 text-right text-sm font-medium">{item.count}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Action Items */}
        <Card className="border-[hsl(var(--accent)/0.2)] bg-gradient-to-b from-[hsl(var(--accent-light)/0.5)] to-transparent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[hsl(var(--accent))]" />
              AI Recommendations
            </CardTitle>
            <CardDescription>Generated based on pipeline activity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-md bg-[hsl(var(--card))] border border-[hsl(var(--border))] p-3 flex gap-3 items-start shadow-sm hover:border-[hsl(var(--accent)/0.3)] transition-colors cursor-pointer">
              <AlertCircle className="h-4 w-4 text-[hsl(var(--warning))] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">3 Senior Backend candidates are stuck in Assessment</p>
                <p className="text-xs text-[hsl(var(--foreground-muted))] mt-1">Send a follow-up reminder.</p>
              </div>
            </div>
            <div className="rounded-md bg-[hsl(var(--card))] border border-[hsl(var(--border))] p-3 flex gap-3 items-start shadow-sm hover:border-[hsl(var(--accent)/0.3)] transition-colors cursor-pointer">
              <CheckCircle2 className="h-4 w-4 text-[hsl(var(--success))] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">New strong match for Product Designer</p>
                <p className="text-xs text-[hsl(var(--foreground-muted))] mt-1">Sarah Jenkins (94% match) just applied.</p>
              </div>
            </div>
            <div className="rounded-md bg-[hsl(var(--card))] border border-[hsl(var(--border))] p-3 flex gap-3 items-start shadow-sm hover:border-[hsl(var(--accent)/0.3)] transition-colors cursor-pointer">
              <Clock className="h-4 w-4 text-[hsl(var(--info))] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Time-to-hire is trending up</p>
                <p className="text-xs text-[hsl(var(--foreground-muted))] mt-1">Average time increased by 4 days this month.</p>
              </div>
            </div>
            <Button variant="outline" className="w-full text-[hsl(var(--accent))] border-[hsl(var(--accent)/0.2)] hover:bg-[hsl(var(--accent-light))]">
              Open Copilot
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

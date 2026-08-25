'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { LineChart, BarChart as BarChartIcon, TrendingUp, TrendingDown, Users, Clock, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function InsightsPage() {
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Insights & Analytics</h1>
          <p className="text-[hsl(var(--foreground-muted))] mt-1">AI-driven intelligence on your talent pipeline and hiring efficiency.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" /> Filter by Date
          </Button>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" /> Filter by Role
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-[hsl(var(--border))]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[hsl(var(--foreground-secondary))] flex items-center justify-between">
              Time to Hire
              <Clock className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24 Days</div>
            <p className="text-xs text-[hsl(var(--success))] mt-1 flex items-center gap-1">
              <TrendingDown className="h-3 w-3" /> -3 days from last quarter
            </p>
          </CardContent>
        </Card>
        
        <Card className="border-[hsl(var(--border))]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[hsl(var(--foreground-secondary))] flex items-center justify-between">
              Offer Acceptance
              <LineChart className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82%</div>
            <p className="text-xs text-[hsl(var(--success))] mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" /> +5% from last quarter
            </p>
          </CardContent>
        </Card>

        <Card className="border-[hsl(var(--border))]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[hsl(var(--foreground-secondary))] flex items-center justify-between">
              Quality of Hire (Est.)
              <BarChartIcon className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2/5</div>
            <p className="text-xs text-[hsl(var(--foreground-muted))] mt-1">Based on 90-day reviews</p>
          </CardContent>
        </Card>

        <Card className="border-[hsl(var(--border))]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[hsl(var(--foreground-secondary))] flex items-center justify-between">
              Candidates Sourced
              <Users className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,245</div>
            <p className="text-xs text-[hsl(var(--success))] mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" /> +15% from last quarter
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-[hsl(var(--border))] h-96 flex flex-col">
          <CardHeader>
            <CardTitle>Pipeline Conversion Funnel</CardTitle>
            <CardDescription>Candidates moving through your hiring stages</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex items-center justify-center border-t border-[hsl(var(--border))] bg-[hsl(var(--background-secondary)/0.5)]">
            <p className="text-[hsl(var(--foreground-muted))]">Chart Visualization Placeholder</p>
          </CardContent>
        </Card>

        <Card className="border-[hsl(var(--border))] h-96 flex flex-col">
          <CardHeader>
            <CardTitle>Source of Hire</CardTitle>
            <CardDescription>Where your successful candidates are coming from</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex items-center justify-center border-t border-[hsl(var(--border))] bg-[hsl(var(--background-secondary)/0.5)]">
            <p className="text-[hsl(var(--foreground-muted))]">Chart Visualization Placeholder</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

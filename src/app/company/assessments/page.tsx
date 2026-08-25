'use client';

import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileSpreadsheet, Plus, ExternalLink, Users, Code, PenTool, Database } from 'lucide-react';

export default function AssessmentsPage() {
  const assessments = [
    {
      id: 'a-1',
      title: 'Senior Backend System Design',
      type: 'Project',
      icon: Database,
      candidates: 12,
      avgScore: 82,
      status: 'Active',
    },
    {
      id: 'a-2',
      title: 'Python Algorithm Fundamentals',
      type: 'Code',
      icon: Code,
      candidates: 45,
      avgScore: 68,
      status: 'Active',
    },
    {
      id: 'a-3',
      title: 'Product Design Case Study',
      type: 'Take-home',
      icon: PenTool,
      candidates: 8,
      avgScore: 91,
      status: 'Draft',
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Assessments & Projects</h1>
          <p className="text-[hsl(var(--foreground-muted))] mt-1">Create skill evaluations and take-home projects.</p>
        </div>
        <Button className="bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)] gap-2">
          <Plus className="h-4 w-4" /> Create Assessment
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assessments.map((a) => (
          <Card key={a.id} className="hover:border-[hsl(var(--accent)/0.3)] transition-colors cursor-pointer group">
            <CardContent className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div className="h-10 w-10 rounded-lg bg-[hsl(var(--background-secondary))] flex items-center justify-center text-[hsl(var(--foreground))]">
                  <a.icon className="h-5 w-5" />
                </div>
                {a.status === 'Active' ? (
                  <Badge variant="success" className="uppercase text-[10px]">Active</Badge>
                ) : (
                  <Badge variant="secondary" className="uppercase text-[10px]">Draft</Badge>
                )}
              </div>
              
              <div>
                <h3 className="font-semibold text-lg group-hover:text-[hsl(var(--accent))] transition-colors">{a.title}</h3>
                <p className="text-sm text-[hsl(var(--foreground-muted))] mt-1">{a.type} Evaluation</p>
              </div>
              
              <div className="flex items-center gap-4 pt-4 border-t border-[hsl(var(--border))] text-sm">
                <div className="flex flex-col">
                  <span className="text-[hsl(var(--foreground-muted))] text-xs uppercase font-semibold">Candidates</span>
                  <span className="flex items-center gap-1 font-medium mt-0.5">
                    <Users className="h-3 w-3" /> {a.candidates}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[hsl(var(--foreground-muted))] text-xs uppercase font-semibold">Avg Score</span>
                  <span className="font-medium text-[hsl(var(--success))] mt-0.5">{a.avgScore}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <Card className="border-dashed hover:border-[hsl(var(--accent)/0.3)] hover:bg-[hsl(var(--accent-light)/0.1)] transition-colors cursor-pointer flex flex-col items-center justify-center p-6 text-center h-full min-h-[220px]">
          <div className="h-12 w-12 rounded-full bg-[hsl(var(--background-secondary))] flex items-center justify-center mb-3">
            <Plus className="h-6 w-6 text-[hsl(var(--foreground-muted))]" />
          </div>
          <h3 className="font-semibold">New Evaluation</h3>
          <p className="text-sm text-[hsl(var(--foreground-muted))] mt-1">Generate an assessment using AI</p>
        </Card>
      </div>
    </div>
  );
}

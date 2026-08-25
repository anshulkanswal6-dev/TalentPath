'use client';

import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, PlayCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function CandidateAssessmentsPage() {
  const [activeAssessment, setActiveAssessment] = React.useState<string | null>(null);
  const [started, setStarted] = React.useState(false);
  const pendingAssessments = [
    {
      id: 'a-1',
      title: 'System Design Interview Screen',
      company: 'Acme Inc.',
      role: 'Senior Backend Engineer',
      duration: '45 mins',
      dueDate: new Date('2026-08-27T12:00:00Z'),
      type: 'Technical Assessment',
    }
  ];

  const completedAssessments = [
    {
      id: 'a-2',
      title: 'Python Core Concepts',
      company: 'Global Tech',
      role: 'Backend Developer',
      completedAt: new Date('2026-08-20T12:00:00Z'),
      score: 92,
    }
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-4 md:p-8 animate-fade-in pb-12">
      <div>
        <h1 className="text-3xl font-serif font-semibold tracking-tight">Assessments & Projects</h1>
        <p className="text-[hsl(var(--foreground-muted))] mt-1">Complete your pending evaluations to advance in the hiring process.</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <AlertCircle className="h-5 w-5 text-[hsl(var(--warning))]" />
          Action Required
        </h2>
        
        {pendingAssessments.map(a => (
          <Card key={a.id} className="border-[hsl(var(--accent)/0.3)] bg-[hsl(var(--accent-light)/0.05)] shadow-sm">
            <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-[hsl(var(--background))]">{a.type}</Badge>
                  <span className="text-xs font-medium text-[hsl(var(--warning))] flex items-center gap-1">
                    <Clock className="h-3 w-3" /> Due in 2 days
                  </span>
                </div>
                <h3 className="text-xl font-semibold">{a.title}</h3>
                <p className="text-[hsl(var(--foreground-secondary))] text-sm">
                  Requested by <span className="font-semibold">{a.company}</span> for {a.role}
                </p>
                <p className="text-sm text-[hsl(var(--foreground-muted))] flex items-center gap-1 mt-2">
                  <Clock className="h-4 w-4" /> Estimated time: {a.duration}
                </p>
              </div>
              
              <div className="flex flex-col gap-3 shrink-0">
                <Button onClick={() => setActiveAssessment(a.id)} className="bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)] gap-2 w-full md:w-auto">
                  <PlayCircle className="h-4 w-4" /> Start Assessment
                </Button>
                <p className="text-xs text-center text-[hsl(var(--foreground-muted))]">Ensure you have a stable connection</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={activeAssessment !== null} onOpenChange={(open) => !open && setActiveAssessment(null)}>
        <DialogContent onClose={() => setActiveAssessment(null)}>
          <DialogHeader>
            <DialogTitle>{started ? 'Assessment in progress' : 'Ready to begin?'}</DialogTitle>
            <DialogDescription>
              {started
                ? 'Your assessment timer has started. This demo records the start locally.'
                : 'You will have 45 minutes to complete the System Design Interview Screen.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            {!started && <Button variant="outline" onClick={() => setActiveAssessment(null)}>Cancel</Button>}
            <Button onClick={() => setStarted(true)}>{started ? 'Continue assessment' : 'Start now'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="space-y-4 pt-8 border-t border-[hsl(var(--border))]">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-[hsl(var(--success))]" />
          Completed
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {completedAssessments.map(a => (
            <Card key={a.id} className="border-[hsl(var(--border))]">
              <CardContent className="p-5 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{a.title}</h3>
                  <p className="text-sm text-[hsl(var(--foreground-muted))]">{a.company} • {a.role}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-[hsl(var(--success))]">{a.score}%</div>
                  <div className="text-xs text-[hsl(var(--foreground-muted))]">Score</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

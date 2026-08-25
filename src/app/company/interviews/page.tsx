'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Calendar as CalendarIcon, Clock, Video, User, ChevronRight, Plus } from 'lucide-react';

export default function InterviewsPage() {
  const upcomingInterviews = [
    {
      id: 'int-1',
      candidateName: 'Sarah Jenkins',
      role: 'Senior Backend Engineer',
      type: 'System Design Interview',
      date: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
      duration: '60 min',
      interviewer: 'David Chen',
      status: 'Upcoming',
    },
    {
      id: 'int-2',
      candidateName: 'Michael Chang',
      role: 'Senior Backend Engineer',
      type: 'Technical Screen',
      date: new Date(Date.now() + 26 * 60 * 60 * 1000), // Tomorrow
      duration: '45 min',
      interviewer: 'Alex Rivera',
      status: 'Upcoming',
    }
  ];

  const recentFeedback = [
    {
      id: 'fb-1',
      candidateName: 'Emily Wong',
      role: 'Staff Engineer',
      type: 'Architecture Review',
      score: 'Strong Hire',
      interviewer: 'David Chen',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Interviews</h1>
          <p className="text-[hsl(var(--foreground-muted))] mt-1">Schedule, conduct, and review candidate interviews.</p>
        </div>
        <Button className="bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)] gap-2">
          <CalendarIcon className="h-4 w-4" /> Schedule Interview
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Clock className="h-5 w-5 text-[hsl(var(--accent))]" />
            Upcoming Interviews
          </h2>
          
          <div className="space-y-4">
            {upcomingInterviews.map((int) => (
              <Card key={int.id} className="border-[hsl(var(--border))] hover:border-[hsl(var(--accent)/0.3)] transition-colors">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center justify-center bg-[hsl(var(--background-secondary))] rounded-lg min-w-[80px] p-3 text-center border border-[hsl(var(--border))]">
                        <span className="text-xs font-semibold uppercase text-[hsl(var(--accent))]">
                          {int.date.toLocaleDateString('en-US', { month: 'short' })}
                        </span>
                        <span className="text-2xl font-bold leading-none mt-1">
                          {int.date.getDate()}
                        </span>
                        <span className="text-xs text-[hsl(var(--foreground-muted))] mt-1">
                          {int.date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-lg">{int.type}</h3>
                        <div className="text-sm text-[hsl(var(--foreground-secondary))] mt-1">
                          with <span className="font-medium text-[hsl(var(--foreground))]">{int.candidateName}</span> for {int.role}
                        </div>
                        <div className="flex items-center gap-4 mt-3 text-sm text-[hsl(var(--foreground-muted))]">
                          <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {int.duration}</span>
                          <span className="flex items-center gap-1"><User className="h-4 w-4" /> Interviewer: {int.interviewer}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex sm:flex-col justify-end gap-2 shrink-0">
                      <Button className="w-full gap-2">
                        <Video className="h-4 w-4" /> Join Video
                      </Button>
                      <Button variant="outline" className="w-full">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="border-[hsl(var(--border))]">
            <CardHeader>
              <CardTitle>Recent Feedback</CardTitle>
              <CardDescription>Latest interview scorecards submitted</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentFeedback.map(fb => (
                <div key={fb.id} className="p-4 rounded-lg bg-[hsl(var(--background-secondary))] border border-[hsl(var(--border))]">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium">{fb.candidateName}</span>
                    <Badge variant="success" className="bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success-strong))] border-none">
                      {fb.score}
                    </Badge>
                  </div>
                  <div className="text-sm text-[hsl(var(--foreground-muted))] mb-3">
                    {fb.type} • {fb.role}
                  </div>
                  <Button variant="outline" size="sm" className="w-full text-xs h-8">
                    Read Scorecard
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

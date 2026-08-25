'use client';

import * as React from 'react';
import { BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const courses = [
  { id: 'postgres', title: 'Advanced PostgreSQL Performance Tuning', description: 'Optimize indexes, queries, and database reliability for backend roles.', duration: '2h 30m' },
  { id: 'design', title: 'System Design Foundations', description: 'Practice scalable architecture decisions using real-world scenarios.', duration: '3h 15m' },
  { id: 'aws', title: 'AWS for Backend Engineers', description: 'Build practical confidence with resilient cloud services.', duration: '1h 45m' },
];

export default function LearningPage() {
  const [completed, setCompleted] = React.useState<string[]>([]);
  return <div className="mx-auto max-w-5xl space-y-6 p-4 pb-12 md:p-8 animate-fade-in">
    <div><h1 className="text-3xl font-serif font-semibold tracking-tight">Learning plan</h1><p className="mt-1 text-[hsl(var(--foreground-muted))]">Close the skill gaps that matter most for your target roles.</p></div>
    <div className="grid gap-4 md:grid-cols-3">{courses.map((course) => {
      const done = completed.includes(course.id);
      return <Card key={course.id} className="flex flex-col border-[hsl(var(--border))]"><CardHeader><BookOpen className="mb-2 h-5 w-5 text-[hsl(var(--accent))]" /><CardTitle>{course.title}</CardTitle><CardDescription className="pt-2">{course.description}</CardDescription></CardHeader><CardContent className="mt-auto space-y-4"><Badge variant="outline"><Clock className="mr-1 h-3 w-3" />{course.duration}</Badge><Button className="w-full" variant={done ? 'secondary' : 'default'} onClick={() => setCompleted((items) => done ? items.filter((item) => item !== course.id) : [...items, course.id])}>{done ? <><CheckCircle2 className="h-4 w-4" /> Completed</> : 'Start course'}</Button></CardContent></Card>;
    })}</div>
  </div>;
}

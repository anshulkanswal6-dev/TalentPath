'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, Users, Settings, Edit, Plus, ExternalLink, Calendar, MapPin, Briefcase
} from 'lucide-react';
import { cn, formatRelativeTime } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  // Mock Job data
  const job = {
    id,
    title: 'Senior Backend Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    status: 'PUBLISHED',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    description: 'We are looking for an experienced Senior Backend Engineer to design and build highly scalable distributed systems.',
    skills: [
      { name: 'Python', isRequired: true, weight: 5 },
      { name: 'PostgreSQL', isRequired: true, weight: 4 },
      { name: 'AWS', isRequired: false, weight: 3 },
      { name: 'System Design', isRequired: true, weight: 5 },
    ]
  };

  const candidates = [
    { id: 'c-1', name: 'Sarah Jenkins', stage: 'Interview', score: 94 },
    { id: 'c-4', name: 'Michael Chang', stage: 'Assessment', score: 87 },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 animate-fade-in pb-12">
      <div className="flex items-center justify-between gap-4 border-b border-[hsl(var(--border))] pb-6">
        <div className="flex items-center gap-4">
          <Link href="/company/jobs" className={buttonVariants({ variant: 'ghost', size: 'icon' })}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-serif font-semibold tracking-tight">{job.title}</h1>
              <Badge variant="success" className="uppercase text-[10px]">Active</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-[hsl(var(--foreground-muted))]">
              <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.department}</span>
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location} ({job.type})</span>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Opened {formatRelativeTime(job.createdAt)}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Edit className="h-4 w-4" /> Edit Role
          </Button>
          <Button className="bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)] gap-2">
            <ExternalLink className="h-4 w-4" /> View Public Page
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="pipeline">
            <TabsList className="w-full justify-start overflow-x-auto no-scrollbar pb-px mb-6">
              <TabsTrigger value="pipeline">Pipeline & Candidates</TabsTrigger>
              <TabsTrigger value="details">Job Details</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="pipeline" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div>
                    <CardTitle>Candidates</CardTitle>
                    <CardDescription>People currently in the hiring process for this role</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="h-4 w-4" /> Add Candidate
                  </Button>
                </CardHeader>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Candidate</TableHead>
                      <TableHead>Current Stage</TableHead>
                      <TableHead>AI Score</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {candidates.map(c => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">
                          <Link href={`/company/candidates/${c.id}`} className="hover:text-[hsl(var(--accent))]">
                            {c.name}
                          </Link>
                        </TableCell>
                        <TableCell>{c.stage}</TableCell>
                        <TableCell className="font-medium text-[hsl(var(--success))]">{c.score}%</TableCell>
                        <TableCell className="text-right">
                          <Link
                            href={`/company/candidates/${c.id}`}
                            className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                          >
                            View
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="details" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Description</CardTitle>
                </CardHeader>
                <CardContent className="prose">
                  <p>{job.description}</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
              <CardDescription>AI scoring is weighted by these requirements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {job.skills.map((skill, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{skill.name}</span>
                    <Badge variant={skill.isRequired ? "default" : "secondary"}>
                      {skill.isRequired ? "Required" : "Nice to have"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

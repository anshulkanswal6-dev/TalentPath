'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, MapPin, Users, Plus, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { formatRelativeTime, cn } from '@/lib/utils';

export default function JobsPage() {
  const [search, setSearch] = React.useState('');

  // Demo data
  const jobs = [
    {
      id: 'job-1',
      title: 'Senior Backend Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      status: 'PUBLISHED',
      candidatesCount: 45,
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
    {
      id: 'job-2',
      title: 'Product Designer',
      department: 'Design',
      location: 'New York, NY',
      type: 'Full-time',
      status: 'PUBLISHED',
      candidatesCount: 12,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      id: 'job-3',
      title: 'Frontend Developer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Contract',
      status: 'DRAFT',
      candidatesCount: 0,
      createdAt: new Date(),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Jobs</h1>
          <p className="text-[hsl(var(--foreground-muted))] mt-1">Manage your open roles and hiring pipelines.</p>
        </div>
        <Link href="/company/jobs/new" className={cn(buttonVariants({ variant: 'default' }), "bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)] gap-2")}>
            <Plus className="h-4 w-4" />
            Create Role
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--foreground-muted))]" />
          <Input 
            placeholder="Search roles..." 
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {jobs.map((job) => (
          <Link key={job.id} href={`/company/jobs/${job.id}`}>
            <Card className="hover:border-[hsl(var(--accent)/0.3)] transition-colors cursor-pointer group">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg group-hover:text-[hsl(var(--accent))] transition-colors">
                        {job.title}
                      </h3>
                      {job.status === 'PUBLISHED' && (
                        <Badge variant="success" className="h-5">Active</Badge>
                      )}
                      {job.status === 'DRAFT' && (
                        <Badge variant="secondary" className="h-5">Draft</Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-[hsl(var(--foreground-muted))]">
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location} ({job.type})
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {job.candidatesCount} Candidates
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-[hsl(var(--foreground-muted))]">
                    Created {formatRelativeTime(job.createdAt)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
        {jobs.length === 0 && (
          <div className="text-center py-12 border border-dashed rounded-lg text-[hsl(var(--foreground-muted))]">
            No jobs found. Create your first role to get started.
          </div>
        )}
      </div>
    </div>
  );
}

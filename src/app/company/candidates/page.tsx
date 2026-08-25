'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Plus, ChevronDown, Download, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { PIPELINE_STAGE_LABELS, PIPELINE_STAGE_COLORS, formatRelativeTime, cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function CandidatesPage() {
  const [search, setSearch] = React.useState('');

  const candidates = [
    {
      id: 'c-1',
      firstName: 'Sarah',
      lastName: 'Jenkins',
      role: 'Senior Backend Engineer',
      location: 'San Francisco, CA',
      stage: 'INTERVIEW',
      score: 94,
      aiScore: 92,
      appliedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      avatarUrl: null,
    },
    {
      id: 'c-2',
      firstName: 'David',
      lastName: 'Chen',
      role: 'Product Designer',
      location: 'Remote',
      stage: 'ASSESSMENT',
      score: 88,
      aiScore: 85,
      appliedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      avatarUrl: null,
    },
    {
      id: 'c-3',
      firstName: 'Alex',
      lastName: 'Rivera',
      role: 'Frontend Developer',
      location: 'New York, NY',
      stage: 'SCREENING',
      score: null,
      aiScore: 78,
      appliedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      avatarUrl: null,
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">Candidates</h1>
          <p className="text-[hsl(var(--foreground-muted))] mt-1">Manage and evaluate your talent pipeline.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Link href="/company/candidates/new" className={cn(buttonVariants({ variant: 'default' }), "bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)] gap-2")}>
            <Plus className="h-4 w-4" />
            Add Candidate
          </Link>
        </div>
      </div>

      <Card className="border-[hsl(var(--border))] shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[hsl(var(--border))] flex flex-col sm:flex-row gap-4 justify-between bg-[hsl(var(--card))]">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--foreground-muted))]" />
            <Input 
              placeholder="Search by name, role, skills..." 
              className="pl-9 bg-[hsl(var(--background-secondary))]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              Role: All <ChevronDown className="h-3 w-3" />
            </Button>
            <Button variant="outline" className="gap-2">
              Stage: All <ChevronDown className="h-3 w-3" />
            </Button>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Table>
          <TableHeader className="bg-[hsl(var(--background-secondary))]">
            <TableRow>
              <TableHead>Candidate</TableHead>
              <TableHead>Target Role</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Applied</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {candidates.map((candidate) => (
              <TableRow key={candidate.id} className="cursor-pointer group">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar 
                      firstName={candidate.firstName} 
                      lastName={candidate.lastName} 
                      src={candidate.avatarUrl}
                    />
                    <div>
                      <div className="font-medium group-hover:text-[hsl(var(--accent))] transition-colors">
                        <Link href={`/company/candidates/${candidate.id}`}>
                          {candidate.firstName} {candidate.lastName}
                        </Link>
                      </div>
                      <div className="text-xs text-[hsl(var(--foreground-muted))]">{candidate.location}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{candidate.role}</span>
                </TableCell>
                <TableCell>
                  <span className={cn(
                    "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium",
                    PIPELINE_STAGE_COLORS[candidate.stage]
                  )}>
                    {PIPELINE_STAGE_LABELS[candidate.stage]}
                  </span>
                </TableCell>
                <TableCell>
                  {candidate.aiScore ? (
                    <div className="flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 text-[hsl(var(--warning))] fill-[hsl(var(--warning))]" />
                      <span className="font-semibold text-sm">{candidate.aiScore}</span>
                    </div>
                  ) : (
                    <span className="text-[hsl(var(--foreground-muted))] text-sm">--</span>
                  )}
                </TableCell>
                <TableCell className="text-sm text-[hsl(var(--foreground-muted))]">
                  {formatRelativeTime(candidate.appliedAt)}
                </TableCell>
                <TableCell className="text-right">
                  <Link
                    href={`/company/candidates/${candidate.id}`}
                    className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                  >
                    View Profile
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

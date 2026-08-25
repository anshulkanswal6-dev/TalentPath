'use client';

import * as React from 'react';
import { Briefcase, MapPin, Bookmark, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription } from '@/components/ui/card';

const opportunities = [
  { id: 'platform', title: 'Platform Engineer', company: 'Northstar Labs', location: 'Remote', match: 91, skills: ['Python', 'AWS', 'PostgreSQL'] },
  { id: 'backend', title: 'Senior Backend Engineer', company: 'Acme Inc.', location: 'Remote', match: 94, skills: ['System Design', 'Python', 'Distributed systems'] },
  { id: 'data', title: 'Data Infrastructure Engineer', company: 'Kite Data', location: 'Bengaluru · Hybrid', match: 82, skills: ['SQL', 'Python', 'Kafka'] },
];

export default function OpportunitiesPage() {
  const [saved, setSaved] = React.useState<string[]>([]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 pb-12 md:p-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-serif font-semibold tracking-tight">Opportunities</h1>
        <p className="mt-1 text-[hsl(var(--foreground-muted))]">Roles matched to your skills and career goals.</p>
      </div>
      <div className="grid gap-4">
        {opportunities.map((opportunity) => {
          const isSaved = saved.includes(opportunity.id);
          return <Card key={opportunity.id} className="border-[hsl(var(--border))]">
            <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-[hsl(var(--accent))]" /><h2 className="font-semibold">{opportunity.title}</h2><Badge variant="success">{opportunity.match}% match</Badge></div>
                <CardDescription>{opportunity.company} · <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{opportunity.location}</span></CardDescription>
                <div className="flex flex-wrap gap-2">{opportunity.skills.map((skill) => <Badge key={skill} variant="outline">{skill}</Badge>)}</div>
              </div>
              <Button variant={isSaved ? 'secondary' : 'outline'} onClick={() => setSaved((items) => isSaved ? items.filter((item) => item !== opportunity.id) : [...items, opportunity.id])}>
                {isSaved ? <><Check className="h-4 w-4" /> Saved</> : <><Bookmark className="h-4 w-4" /> Save role</>}
              </Button>
            </CardContent>
          </Card>;
        })}
      </div>
    </div>
  );
}

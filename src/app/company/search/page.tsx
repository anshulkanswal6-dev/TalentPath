'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Search as SearchIcon, Filter, SlidersHorizontal, MapPin, Briefcase } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SearchPage() {
  const [search, setSearch] = React.useState('');
  const [isSearching, setIsSearching] = React.useState(false);

  // Mock semantic search results
  const [results, setResults] = React.useState([
    {
      id: 'c-5',
      firstName: 'Emily',
      lastName: 'Wong',
      role: 'Staff Engineer',
      location: 'Seattle, WA',
      matchReasoning: 'Strong experience building scalable microservices in Python. Previously led a 5-person backend team.',
      skills: ['Python', 'Kubernetes', 'System Architecture'],
      matchScore: 96,
    },
    {
      id: 'c-6',
      firstName: 'James',
      lastName: 'Wilson',
      role: 'Backend Developer',
      location: 'Remote (US)',
      matchReasoning: '4 years of Python/Django experience. Strong database optimization skills (PostgreSQL).',
      skills: ['Python', 'Django', 'PostgreSQL', 'Redis'],
      matchScore: 89,
    },
  ]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div>
        <h1 className="text-3xl font-serif font-semibold tracking-tight">AI Talent Search</h1>
        <p className="text-[hsl(var(--foreground-muted))] mt-1">Describe the ideal candidate in natural language, and the AI will find the best matches across your talent pool.</p>
      </div>

      <Card className="border-[hsl(var(--accent)/0.2)] bg-[hsl(var(--accent-light)/0.1)]">
        <CardContent className="p-6">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[hsl(var(--accent))]" />
              <Input 
                placeholder="e.g. Find someone who has led backend migrations from monolith to microservices using Python." 
                className="pl-12 h-14 text-base bg-[hsl(var(--card))] border-[hsl(var(--border-strong))]"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button 
              type="submit" 
              className="h-14 px-8 bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)]"
              disabled={isSearching}
            >
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          </form>
          
          <div className="flex items-center gap-4 mt-4">
            <span className="text-sm font-medium text-[hsl(var(--foreground-secondary))]">Try these:</span>
            <Badge variant="outline" className="cursor-pointer hover:bg-[hsl(var(--background-secondary))]">"Frontend dev with WebGL"</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-[hsl(var(--background-secondary))]">"Enterprise SaaS sales leaders"</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-[hsl(var(--background-secondary))]">"Ex-founders in FinTech"</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
        <h2 className="text-lg font-medium">{results.length} semantic matches found</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="h-4 w-4" /> Filters
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <SlidersHorizontal className="h-4 w-4" /> Sort by Relevance
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {results.map((candidate) => (
          <Card key={candidate.id} className="overflow-hidden hover:border-[hsl(var(--accent)/0.3)] transition-colors">
            <CardContent className="p-0 sm:flex">
              <div className="p-6 flex-1 border-b sm:border-b-0 sm:border-r border-[hsl(var(--border))]">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar firstName={candidate.firstName} lastName={candidate.lastName} size="lg" />
                    <div>
                      <h3 className="font-semibold text-lg hover:text-[hsl(var(--accent))] transition-colors">
                        <Link href={`/company/candidates/${candidate.id}`}>
                          {candidate.firstName} {candidate.lastName}
                        </Link>
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-[hsl(var(--foreground-muted))] mt-1">
                        <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" /> {candidate.role}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {candidate.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="text-2xl font-bold text-[hsl(var(--success))]">{candidate.matchScore}%</div>
                    <div className="text-xs text-[hsl(var(--foreground-muted))] uppercase tracking-wider font-semibold">Match Score</div>
                  </div>
                </div>
                
                <div className="mt-6 flex flex-wrap gap-2">
                  {candidate.skills.map(skill => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </div>
              
              <div className="p-6 sm:w-1/3 bg-[hsl(var(--background-secondary))] flex flex-col justify-between">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-semibold mb-2">
                    <Sparkles className="h-4 w-4 text-[hsl(var(--accent))]" /> AI Match Reasoning
                  </h4>
                  <p className="text-sm text-[hsl(var(--foreground-secondary))] leading-relaxed">
                    "{candidate.matchReasoning}"
                  </p>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="default" size="sm" className="flex-1 bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)]">
                    Add to Job
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Message
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

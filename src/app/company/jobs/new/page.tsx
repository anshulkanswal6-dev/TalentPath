'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Sparkles, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function CreateJobPage() {
  const router = useRouter();
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [aiPrompt, setAiPrompt] = React.useState('');
  
  const [formData, setFormData] = React.useState({
    title: '',
    department: '',
    location: '',
    type: 'FULL_TIME',
    seniority: 'MID',
    description: '',
    requirements: '',
    salaryMin: '',
    salaryMax: '',
  });

  const handleGenerateRole = async () => {
    if (!aiPrompt) return;
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      setFormData({
        title: 'Senior Backend Engineer (Python/PostgreSQL)',
        department: 'Engineering',
        location: 'Remote',
        type: 'FULL_TIME',
        seniority: 'SENIOR',
        description: 'We are looking for an experienced Senior Backend Engineer to design and build highly scalable distributed systems. You will lead architectural decisions and mentor junior engineers.',
        requirements: '• 5+ years of experience with Python and Django/FastAPI\n• Deep expertise in PostgreSQL (optimization, pgvector)\n• Experience building event-driven microservices\n• Strong grasp of AWS infrastructure (EKS, RDS, S3)',
        salaryMin: '140000',
        salaryMax: '180000',
      });
      setIsGenerating(false);
    }, 2000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would POST to /api/jobs
    router.push('/company/jobs/job-1');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 animate-fade-in pb-12">
      <div className="flex items-center gap-4">
        <Link href="/company/jobs" className={buttonVariants({ variant: 'ghost', size: 'icon' })}>
            <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-serif font-semibold tracking-tight">Create New Role</h1>
        </div>
      </div>

      <Card className="border-[hsl(var(--accent)/0.2)] bg-[hsl(var(--accent-light)/0.1)]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[hsl(var(--accent))]" />
            AI Role Definition
          </CardTitle>
          <CardDescription>
            Describe the role you need to hire for, and the AI will draft the job description and requirements.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-3">
            <Input 
              placeholder="e.g. Need a senior backend engineer who can build distributed systems using Python and PostgreSQL."
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              className="flex-1 bg-[hsl(var(--card))]"
            />
            <Button 
              onClick={handleGenerateRole}
              disabled={isGenerating || !aiPrompt}
              className="bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)]"
            >
              {isGenerating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
              Generate
            </Button>
          </div>
        </CardContent>
      </Card>

      <form onSubmit={handleSave}>
        <Card className="border-[hsl(var(--border))] shadow-sm">
          <CardContent className="space-y-6 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title</Label>
                <Input 
                  id="title" 
                  value={formData.title} 
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })} 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input 
                  id="department" 
                  value={formData.department} 
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input 
                  id="location" 
                  value={formData.location} 
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Employment Type</Label>
                <Select 
                  id="type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  options={[
                    { value: 'FULL_TIME', label: 'Full-time' },
                    { value: 'PART_TIME', label: 'Part-time' },
                    { value: 'CONTRACT', label: 'Contract' },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Job Description</Label>
              <Textarea 
                id="description" 
                className="min-h-[120px]"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requirements">Requirements & Skills</Label>
              <Textarea 
                id="requirements" 
                className="min-h-[120px]"
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="salaryMin">Minimum Salary (USD)</Label>
                <Input 
                  id="salaryMin" 
                  type="number"
                  value={formData.salaryMin}
                  onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salaryMax">Maximum Salary (USD)</Label>
                <Input 
                  id="salaryMax" 
                  type="number"
                  value={formData.salaryMax}
                  onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-3 bg-[hsl(var(--background-secondary))] rounded-b-lg pt-6">
            <Link href="/company/jobs" className={buttonVariants({ variant: 'outline' })}>Cancel</Link>
            <Button type="submit">Save & Publish</Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}

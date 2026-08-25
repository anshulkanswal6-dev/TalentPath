'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, Mail, Phone, MapPin, LinkIcon, Code2, FileText,
  Sparkles, Star, ChevronRight, Upload, AlertCircle, Clock, Loader2
} from 'lucide-react';
import { cn, formatRelativeTime, PIPELINE_STAGE_LABELS, PIPELINE_STAGE_COLORS } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export default function CandidateDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const [isUploadOpen, setIsUploadOpen] = React.useState(false);
  const [isUploading, setIsUploading] = React.useState(false);

  // Mock candidate data
  const candidate = {
    id,
    firstName: 'Sarah',
    lastName: 'Jenkins',
    email: 'sarah.jenkins@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    role: 'Senior Backend Engineer',
    currentCompany: 'TechFlow',
    yearsExperience: 8,
    stage: 'INTERVIEW',
    appliedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    matchScore: 94,
    skills: [
      { name: 'Python', proficiency: 'EXPERT', verified: true, source: 'ASSESSMENT' },
      { name: 'PostgreSQL', proficiency: 'ADVANCED', verified: true, source: 'PROJECT' },
      { name: 'AWS', proficiency: 'INTERMEDIATE', verified: false, source: 'RESUME' },
      { name: 'System Design', proficiency: 'ADVANCED', verified: true, source: 'INTERVIEW' },
    ],
    experience: [
      { id: 1, company: 'TechFlow', title: 'Senior Backend Engineer', start: '2021', end: 'Present' },
      { id: 2, company: 'DataSystems', title: 'Backend Engineer', start: '2018', end: '2021' },
    ]
  };

  const handleUpload = () => {
    setIsUploading(true);
    // Simulate upload and AI processing
    setTimeout(() => {
      setIsUploading(false);
      setIsUploadOpen(false);
    }, 2500);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 animate-fade-in pb-12">
      {/* Header Actions */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/company/candidates" className={buttonVariants({ variant: 'ghost', size: 'icon' })}>
              <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-3">
            <Badge className={cn("px-2.5 py-0.5", PIPELINE_STAGE_COLORS[candidate.stage])}>
              {PIPELINE_STAGE_LABELS[candidate.stage]}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">Reject</Button>
          <Button variant="outline">Hold</Button>
          <Button className="bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)]">
            Advance Stage
          </Button>
        </div>
      </div>

      {/* Main Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Identity & Contact */}
        <div className="space-y-6">
          <Card className="border-[hsl(var(--border))]">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <Avatar 
                  firstName={candidate.firstName} 
                  lastName={candidate.lastName} 
                  size="xl" 
                />
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight">{candidate.firstName} {candidate.lastName}</h1>
                  <p className="text-[hsl(var(--foreground-muted))] mt-1">{candidate.role} at {candidate.currentCompany}</p>
                </div>
                
                <div className="flex flex-col w-full space-y-2 mt-4 text-sm">
                  <div className="flex items-center gap-3 text-[hsl(var(--foreground-secondary))]">
                    <Mail className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
                    {candidate.email}
                  </div>
                  <div className="flex items-center gap-3 text-[hsl(var(--foreground-secondary))]">
                    <Phone className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
                    {candidate.phone}
                  </div>
                  <div className="flex items-center gap-3 text-[hsl(var(--foreground-secondary))]">
                    <MapPin className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />
                    {candidate.location}
                  </div>
                </div>

                <div className="flex justify-center gap-2 w-full pt-4 border-t border-[hsl(var(--border))]">
                  <Button variant="ghost" size="icon" className="text-[#0A66C2]">
                    <LinkIcon className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-[#24292F]">
                    <Code2 className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" className="w-full gap-2 text-[hsl(var(--accent))]" onClick={() => setIsUploadOpen(true)}>
                    <Upload className="h-4 w-4" /> Resume
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Quick Summary */}
          <Card className="border-[hsl(var(--accent)/0.2)] bg-gradient-to-b from-[hsl(var(--accent-light)/0.5)] to-transparent">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[hsl(var(--accent))]" />
                  AI Summary
                </span>
                <span className="flex items-center gap-1 font-bold text-lg text-[hsl(var(--success))]">
                  {candidate.matchScore}%
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <p className="text-[hsl(var(--foreground-secondary))]">
                Strong technical fit with verified backend skills. Project submission demonstrated excellent architectural decisions, though slightly weak on testing practices.
              </p>
              
              <div className="space-y-2 pt-2 border-t border-[hsl(var(--border))]">
                <div className="flex items-start gap-2">
                  <span className="text-[hsl(var(--success))] font-bold mt-0.5">✓</span>
                  <span>Exceeds Python requirements</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[hsl(var(--success))] font-bold mt-0.5">✓</span>
                  <span>Strong system design scores</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[hsl(var(--warning))] font-bold mt-0.5">!</span>
                  <span>No documented GraphQL experience</span>
                </div>
              </div>
              
              <Button variant="outline" className="w-full gap-2 border-[hsl(var(--accent)/0.2)] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent-light))]">
                <Sparkles className="h-4 w-4" /> Ask Copilot
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Details & Evidence */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="overview">
            <TabsList className="w-full justify-start overflow-x-auto no-scrollbar pb-px mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="resume">Resume & Skills</TabsTrigger>
              <TabsTrigger value="evidence">Assessments & Projects</TabsTrigger>
              <TabsTrigger value="interviews">Interviews</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Skill Matrix</CardTitle>
                  <CardDescription>Verified skills across all evaluation stages</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {candidate.skills.map(skill => (
                      <div key={skill.name} className="flex flex-col p-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background-secondary))]">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-sm">{skill.name}</span>
                          {skill.verified ? (
                            <Badge variant="success" className="text-[10px] h-4 uppercase px-1.5">Verified</Badge>
                          ) : (
                            <Badge variant="secondary" className="text-[10px] h-4 uppercase px-1.5">Claimed</Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-xs text-[hsl(var(--foreground-muted))]">
                          <span>{skill.proficiency}</span>
                          <span className="flex items-center gap-1">
                            Evidence: {skill.source}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Experience Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative pl-6 border-l-2 border-[hsl(var(--border))] space-y-6">
                    {candidate.experience.map((exp, i) => (
                      <div key={exp.id} className="relative">
                        <div className="absolute -left-[31px] bg-[hsl(var(--card))] border-2 border-[hsl(var(--accent))] h-4 w-4 rounded-full" />
                        <h4 className="font-semibold text-sm">{exp.title}</h4>
                        <div className="text-sm text-[hsl(var(--foreground-secondary))]">{exp.company}</div>
                        <div className="text-xs text-[hsl(var(--foreground-muted))] mt-1">{exp.start} - {exp.end}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Other tabs would go here */}
            <TabsContent value="resume">
              <Card>
                <CardContent className="p-12 text-center text-[hsl(var(--foreground-muted))] flex flex-col items-center">
                  <FileText className="h-12 w-12 mb-4 text-[hsl(var(--border-strong))]" />
                  <p>Resume viewer goes here.</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Upload Dialog */}
      <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Resume</DialogTitle>
            <DialogDescription>
              Upload a PDF or Word document. TalentPath AI will automatically extract text, skills, and experience to update the profile.
            </DialogDescription>
          </DialogHeader>
          <div className="p-6">
            <div className="border-2 border-dashed border-[hsl(var(--border-strong))] rounded-lg p-12 text-center hover:bg-[hsl(var(--background-secondary))] transition-colors cursor-pointer">
              {isUploading ? (
                <div className="flex flex-col items-center">
                  <Loader2 className="h-8 w-8 text-[hsl(var(--accent))] animate-spin mb-4" />
                  <p className="text-sm font-medium">Extracting and analyzing...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center" onClick={handleUpload}>
                  <Upload className="h-8 w-8 text-[hsl(var(--foreground-muted))] mb-4" />
                  <p className="text-sm font-medium mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-[hsl(var(--foreground-muted))]">PDF, DOCX up to 10MB</p>
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUploadOpen(false)} disabled={isUploading}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

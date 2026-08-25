'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Building2, User, ArrowRight, Briefcase, Users, BookOpen, LineChart } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [hoveredRole, setHoveredRole] = React.useState<'recruiter' | 'candidate' | null>(null);

  const handleRoleSelect = (role: 'recruiter' | 'candidate') => {
    if (role === 'recruiter') {
      router.push('/company/dashboard');
    } else {
      router.push('/candidate/dashboard');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--background))] p-4 overflow-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[hsl(var(--accent)/0.04)] blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-[hsl(var(--accent)/0.03)] blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[hsl(var(--info)/0.03)] blur-3xl" />
      </div>

      <div className="w-full max-w-3xl space-y-10 animate-fade-in relative z-10">
        {/* Branding header */}
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] shadow-lg shadow-[hsl(var(--primary)/0.15)]">
              <Sparkles className="h-7 w-7" />
            </div>
            <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[hsl(var(--accent))] animate-pulse" />
          </div>
          <div>
            <h1 className="text-4xl font-serif font-semibold tracking-tight">TalentPath</h1>
            <p className="text-[hsl(var(--foreground-muted))] mt-2 text-base max-w-md mx-auto">
              AI-powered talent acquisition, rebuilt. Source, engage, evaluate and hire — from one intelligent workspace.
            </p>
          </div>
        </div>

        {/* Role selection cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Recruiter Card */}
          <button
            onClick={() => handleRoleSelect('recruiter')}
            onMouseEnter={() => setHoveredRole('recruiter')}
            onMouseLeave={() => setHoveredRole(null)}
            className="group relative overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 text-left transition-all duration-300 hover:border-[hsl(var(--accent)/0.4)] hover:shadow-xl hover:shadow-[hsl(var(--accent)/0.06)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] cursor-pointer"
          >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--accent)/0.04)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[hsl(var(--accent-light))] text-[hsl(var(--accent))] group-hover:scale-110 transition-transform duration-300">
                  <Building2 className="h-6 w-6" />
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[hsl(var(--background-secondary))] group-hover:bg-[hsl(var(--accent))] group-hover:text-white transition-all duration-300">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>

              <h2 className="text-xl font-serif font-semibold tracking-tight mb-2">
                Enter as Recruiter
              </h2>
              <p className="text-sm text-[hsl(var(--foreground-muted))] mb-5 leading-relaxed">
                Access the full hiring platform — manage jobs, review candidates, run assessments, and leverage AI insights.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--background-secondary))] px-3 py-1 text-xs font-medium text-[hsl(var(--foreground-secondary))]">
                  <Briefcase className="h-3 w-3" /> Job Management
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--background-secondary))] px-3 py-1 text-xs font-medium text-[hsl(var(--foreground-secondary))]">
                  <Users className="h-3 w-3" /> Candidates
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--background-secondary))] px-3 py-1 text-xs font-medium text-[hsl(var(--foreground-secondary))]">
                  <LineChart className="h-3 w-3" /> Analytics
                </span>
              </div>
            </div>
          </button>

          {/* Candidate Card */}
          <button
            onClick={() => handleRoleSelect('candidate')}
            onMouseEnter={() => setHoveredRole('candidate')}
            onMouseLeave={() => setHoveredRole(null)}
            className="group relative overflow-hidden rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 text-left transition-all duration-300 hover:border-[hsl(var(--info)/0.4)] hover:shadow-xl hover:shadow-[hsl(var(--info)/0.06)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] cursor-pointer"
          >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--info)/0.04)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[hsl(var(--info-light))] text-[hsl(var(--info))] group-hover:scale-110 transition-transform duration-300">
                  <User className="h-6 w-6" />
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[hsl(var(--background-secondary))] group-hover:bg-[hsl(var(--info))] group-hover:text-white transition-all duration-300">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>

              <h2 className="text-xl font-serif font-semibold tracking-tight mb-2">
                Enter as Candidate
              </h2>
              <p className="text-sm text-[hsl(var(--foreground-muted))] mb-5 leading-relaxed">
                Explore your career dashboard — track applications, take assessments, access learning paths, and get AI guidance.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--background-secondary))] px-3 py-1 text-xs font-medium text-[hsl(var(--foreground-secondary))]">
                  <Briefcase className="h-3 w-3" /> Applications
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--background-secondary))] px-3 py-1 text-xs font-medium text-[hsl(var(--foreground-secondary))]">
                  <BookOpen className="h-3 w-3" /> Learning
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[hsl(var(--background-secondary))] px-3 py-1 text-xs font-medium text-[hsl(var(--foreground-secondary))]">
                  <Sparkles className="h-3 w-3" /> AI Copilot
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center rounded-full border border-dashed border-[hsl(var(--border-strong))] px-4 py-1.5 text-xs text-[hsl(var(--foreground-muted))]">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--success))] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(var(--success))]"></span>
            </span>
            MVP Demo Mode — No authentication required
          </div>
          <p className="text-xs text-[hsl(var(--foreground-faint))]">
            Select a role above to explore the platform with sample data.
          </p>
        </div>
      </div>
    </div>
  );
}

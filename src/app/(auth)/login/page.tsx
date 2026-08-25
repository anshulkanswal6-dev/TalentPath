'use client';

import * as React from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

export default function LoginPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen bg-[hsl(var(--background))]" />}>
      <LoginForm />
    </React.Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl');

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setError('Invalid email or password');
      } else {
        // If login successful, we would normally fetch the session here 
        // to check the role and redirect accordingly.
        // For simplicity, we just redirect to the callbackUrl or the dashboard.
        // In a real app we'd decode the JWT or fetch /api/auth/session
        router.push(callbackUrl || '/company/dashboard');
        router.refresh();
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  const autofill = (e: string, p: string) => {
    setEmail(e);
    setPassword(p);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--background))] p-4">
      <div className="w-full max-w-md space-y-8 animate-fade-in">
        <div className="flex flex-col items-center justify-center space-y-2 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
            <Sparkles className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">TalentPath</h1>
          <p className="text-sm text-[hsl(var(--foreground-muted))]">
            AI-powered talent acquisition, rebuilt.
          </p>
        </div>

        <Card className="border-[hsl(var(--border))] shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Welcome back</CardTitle>
            <CardDescription>Enter your credentials to access your workspace</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-md bg-[hsl(var(--destructive-light))] p-3 text-sm text-[hsl(var(--destructive))]">
                  {error}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" isLoading={isLoading}>
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>

        {process.env.NEXT_PUBLIC_APP_NAME && (
          <div className="rounded-lg border border-dashed border-[hsl(var(--border-strong))] p-4 text-center text-sm">
            <p className="font-medium mb-2">Demo Accounts</p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="outline" size="sm" onClick={() => autofill('sarah@acme.inc', 'password123')}>
                Recruiter
              </Button>
              <Button variant="outline" size="sm" onClick={() => autofill('david@acme.inc', 'password123')}>
                Hiring Manager
              </Button>
              <Button variant="outline" size="sm" onClick={() => autofill('alex@example.com', 'password123')}>
                Candidate
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

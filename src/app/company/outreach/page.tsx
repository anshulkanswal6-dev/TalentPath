'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Plus, Send, Mail, MessageSquare, BarChart, Users } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function OutreachPage() {
  const campaigns = [
    {
      id: 'cmp-1',
      name: 'Q3 Senior Backend Sourcing',
      role: 'Senior Backend Engineer',
      sent: 145,
      opened: 89,
      replied: 24,
      status: 'Active',
    },
    {
      id: 'cmp-2',
      name: 'Product Design Talent Pool',
      role: 'Product Designer',
      sent: 450,
      opened: 312,
      replied: 67,
      status: 'Completed',
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-semibold tracking-tight">AI Outreach</h1>
          <p className="text-[hsl(var(--foreground-muted))] mt-1">Manage automated sourcing campaigns and AI-generated messages.</p>
        </div>
        <Button className="bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)] gap-2">
          <Plus className="h-4 w-4" /> New Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-[hsl(var(--border))]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[hsl(var(--foreground-secondary))]">Total Sent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">595</div>
            <p className="text-xs text-[hsl(var(--success))] mt-1">+12% from last month</p>
          </CardContent>
        </Card>
        <Card className="border-[hsl(var(--border))]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[hsl(var(--foreground-secondary))]">Average Open Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">67.4%</div>
            <p className="text-xs text-[hsl(var(--success))] mt-1">+5.2% industry avg</p>
          </CardContent>
        </Card>
        <Card className="border-[hsl(var(--border))]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[hsl(var(--foreground-secondary))]">Reply Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15.2%</div>
            <p className="text-xs text-[hsl(var(--foreground-muted))] mt-1">High intent responses</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b border-[hsl(var(--border))] flex gap-4 bg-[hsl(var(--card))]">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--foreground-muted))]" />
            <Input placeholder="Search campaigns..." className="pl-9" />
          </div>
        </div>
        <Table>
          <TableHeader className="bg-[hsl(var(--background-secondary))]">
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Target Role</TableHead>
              <TableHead>Sent</TableHead>
              <TableHead>Opened</TableHead>
              <TableHead>Replied</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((cmp) => (
              <TableRow key={cmp.id} className="cursor-pointer hover:bg-[hsl(var(--accent-light)/0.1)]">
                <TableCell className="font-medium text-[hsl(var(--accent))]">{cmp.name}</TableCell>
                <TableCell>{cmp.role}</TableCell>
                <TableCell>{cmp.sent}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {cmp.opened} <span className="text-xs text-[hsl(var(--foreground-muted))]">({Math.round((cmp.opened/cmp.sent)*100)}%)</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {cmp.replied} <span className="text-xs text-[hsl(var(--success))] font-medium">({Math.round((cmp.replied/cmp.sent)*100)}%)</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={cmp.status === 'Active' ? 'success' : 'secondary'}>{cmp.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

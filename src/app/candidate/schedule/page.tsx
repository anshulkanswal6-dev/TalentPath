'use client';

import * as React from 'react';
import { CalendarDays, Clock, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SchedulePage() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [availability, setAvailability] = React.useState(['Wednesday, 10:00–12:00', 'Thursday, 14:00–16:00']);
  const [slot, setSlot] = React.useState('');
  const addSlot = () => { if (slot.trim()) { setAvailability((items) => [...items, slot.trim()]); setSlot(''); setIsOpen(false); } };
  return <div className="mx-auto max-w-5xl space-y-6 p-4 pb-12 md:p-8 animate-fade-in">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h1 className="text-3xl font-serif font-semibold tracking-tight">Schedule</h1><p className="mt-1 text-[hsl(var(--foreground-muted))]">Share times when you are available for interviews.</p></div><Button onClick={() => setIsOpen(true)}><Plus className="h-4 w-4" /> Add availability</Button></div>
    <Card><CardHeader><CardTitle className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-[hsl(var(--accent))]" />Your availability</CardTitle><CardDescription>Recruiters can use these times when proposing an interview.</CardDescription></CardHeader><CardContent className="space-y-3">{availability.map((item) => <div key={item} className="flex items-center gap-3 rounded-md border border-[hsl(var(--border))] p-4"><Clock className="h-4 w-4 text-[hsl(var(--foreground-muted))]" />{item}</div>)}</CardContent></Card>
    <Dialog open={isOpen} onOpenChange={setIsOpen}><DialogContent onClose={() => setIsOpen(false)}><DialogHeader><DialogTitle>Add availability</DialogTitle></DialogHeader><div className="space-y-2 px-6"><Label htmlFor="slot">Time slot</Label><Input id="slot" value={slot} onChange={(event) => setSlot(event.target.value)} placeholder="e.g. Friday, 10:00–12:00" /></div><DialogFooter><Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button><Button onClick={addSlot}>Save availability</Button></DialogFooter></DialogContent></Dialog>
  </div>;
}

'use client';

import * as React from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type Message = { id: number; role: 'assistant' | 'user'; content: string };
export default function CandidateCopilotPage() {
  const [messages, setMessages] = React.useState<Message[]>([{ id: 1, role: 'assistant', content: 'I can help you prepare for interviews, prioritize learning, and understand your applications.' }]);
  const [input, setInput] = React.useState('');
  const submit = (event: React.FormEvent) => { event.preventDefault(); const question = input.trim(); if (!question) return; setMessages((items) => [...items, { id: Date.now(), role: 'user', content: question }, { id: Date.now() + 1, role: 'assistant', content: 'For this demo, I recommend focusing on system design examples, then adding one measurable project outcome to your profile.' }]); setInput(''); };
  return <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-4xl flex-col p-4 md:p-8 animate-fade-in"><div className="mb-6"><h1 className="flex items-center gap-2 text-3xl font-serif font-semibold tracking-tight"><Sparkles className="h-6 w-6 text-[hsl(var(--accent))]" />Career Copilot</h1><p className="mt-1 text-[hsl(var(--foreground-muted))]">Get practical guidance based on your candidate profile.</p></div><div className="flex flex-1 flex-col rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))]"><div className="flex-1 space-y-5 overflow-y-auto p-5">{messages.map((message) => <div key={message.id} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}><div className={`max-w-[80%] rounded-lg p-3 text-sm ${message.role === 'user' ? 'order-1 bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'border border-[hsl(var(--border))] bg-[hsl(var(--background-secondary))]'}`}><span className="mb-1 flex items-center gap-1 text-xs opacity-70">{message.role === 'user' ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}{message.role === 'user' ? 'You' : 'Copilot'}</span>{message.content}</div></div>)}</div><form onSubmit={submit} className="flex gap-2 border-t border-[hsl(var(--border))] p-4"><Input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about an interview, role, or learning goal..." /><Button type="submit" size="icon" aria-label="Send"><Send className="h-4 w-4" /></Button></form></div></div>;
}

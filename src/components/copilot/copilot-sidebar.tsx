'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Send, Bot, User, Loader2, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  role: 'assistant' | 'user';
  content: string;
}

export function CopilotSidebar({ children }: { children?: React.ReactElement<{ onClick?: React.MouseEventHandler }> }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hi! I am your TalentPath AI Copilot. I can help you find candidates, draft emails, analyze resumes, or answer questions about your hiring pipeline. What can I help you with today?'
    }
  ]);
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  
  const endOfMessagesRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  React.useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [
        ...prev, 
        { 
          id: (Date.now() + 1).toString(), 
          role: 'assistant', 
          content: 'This is a simulated AI response. I would connect to the TalentPath AI backend to generate insights based on your query.' 
        }
      ]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <>
      {children && React.cloneElement(children, {
        onClick: (event) => {
          children.props.onClick?.(event);
          if (!event.defaultPrevented) setIsOpen(true);
        },
      })}

      {isOpen && (
        <div className="fixed inset-0 z-50">
          <button
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            aria-label="Close Copilot"
            onClick={() => setIsOpen(false)}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="copilot-title"
            className="absolute right-0 top-0 flex h-full w-full max-w-[540px] flex-col border-l border-[hsl(var(--accent)/0.2)] bg-[hsl(var(--card))] shadow-xl sm:w-[540px]"
          >
        <header className="flex items-start justify-between p-6 border-b border-[hsl(var(--border))] bg-[hsl(var(--accent-light)/0.1)]">
          <div>
          <h2 id="copilot-title" className="flex items-center gap-2 text-lg font-semibold">
            <Sparkles className="h-5 w-5 text-[hsl(var(--accent))]" />
            TalentPath Copilot
          </h2>
          <p className="mt-1 text-sm text-[hsl(var(--foreground-muted))]">
            Your AI assistant for intelligent talent acquisition.
          </p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} aria-label="Close Copilot">
            <X className="h-4 w-4" />
          </Button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[hsl(var(--background-secondary)/0.5)]">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md bg-[hsl(var(--accent))] text-white">
                  <Bot className="h-5 w-5" />
                </div>
              )}
              
              <div className={`rounded-lg px-4 py-3 max-w-[80%] text-sm shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-[hsl(var(--foreground))] text-[hsl(var(--background))]' 
                  : 'bg-[hsl(var(--card))] border border-[hsl(var(--border))]'
              }`}>
                {msg.content}
              </div>

              {msg.role === 'user' && (
                <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md bg-[hsl(var(--muted))]">
                  <User className="h-5 w-5" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 justify-start animate-pulse">
              <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md bg-[hsl(var(--accent))] text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div className="rounded-lg px-4 py-3 bg-[hsl(var(--card))] border border-[hsl(var(--border))] text-sm flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-[hsl(var(--accent))]" />
                Thinking...
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>
        
        <div className="p-4 border-t border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              placeholder="Ask Copilot anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-[hsl(var(--background))]"
            />
            <Button type="submit" size="icon" disabled={!input.trim() || isLoading} className="bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent)/0.9)]">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </div>
          </aside>
        </div>
      )}
    </>
  );
}

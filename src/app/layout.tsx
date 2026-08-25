import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/providers';

export const metadata: Metadata = {
  title: 'TalentPath | AI-powered Talent Acquisition',
  description: 'Source, engage, evaluate, develop and hire talent from one intelligent workspace.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[hsl(var(--background))] antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

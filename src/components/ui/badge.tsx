import * as React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]',
        secondary: 'border-transparent bg-[hsl(var(--muted))] text-[hsl(var(--foreground-secondary))]',
        destructive: 'border-transparent bg-[hsl(var(--destructive-light))] text-[hsl(var(--destructive))]',
        success: 'border-transparent bg-[hsl(var(--success-light))] text-[hsl(var(--success))]',
        warning: 'border-transparent bg-[hsl(var(--warning-light))] text-[hsl(38,70%,40%)]',
        outline: 'border-[hsl(var(--border))] text-[hsl(var(--foreground-secondary))]',
        accent: 'border-transparent bg-[hsl(var(--accent-light))] text-[hsl(var(--accent))]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

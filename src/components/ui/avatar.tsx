'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { getInitials } from '@/lib/utils';

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  alt?: string;
  firstName?: string;
  lastName?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
};

function Avatar({ className, src, alt, firstName = '', lastName = '', size = 'md', ...props }: AvatarProps) {
  const [imgError, setImgError] = React.useState(false);
  const initials = getInitials(firstName || '?', lastName || '?');

  if (src && !imgError) {
    return (
      <div className={cn('relative flex shrink-0 overflow-hidden rounded-full', sizeClasses[size], className)} {...props}>
        <img
          src={src}
          alt={alt || `${firstName} ${lastName}`}
          className="aspect-square h-full w-full object-cover"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative flex shrink-0 items-center justify-center overflow-hidden rounded-full',
        'bg-[hsl(var(--muted))] text-[hsl(var(--foreground-secondary))] font-medium',
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {initials}
    </div>
  );
}

export { Avatar };

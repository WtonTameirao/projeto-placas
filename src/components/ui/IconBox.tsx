import * as React from 'react';
import { cn } from '@/lib/utils';

interface IconBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

export function IconBox({ children, className, ...props }: IconBoxProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center w-12 h-12 rounded-2xl bg-accent-light text-accent shadow-sm',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
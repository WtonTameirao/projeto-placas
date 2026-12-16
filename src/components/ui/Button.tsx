import * as React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'whatsapp' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  [key: string]: unknown;
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  isLoading,
  as: Comp = 'button',
  children,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary: 'text-white bg-accent hover:bg-accent-dark shadow-lg shadow-accent/25',
    secondary: 'text-primary-dark bg-white border-2 border-primary-dark hover:bg-neutral-50',
    whatsapp: 'text-white bg-[#25D366] hover:bg-[#22BB5D] shadow-lg shadow-[#25D366]/30',
    outline: 'text-primary-dark bg-transparent border-2 border-primary-dark hover:bg-primary-dark hover:text-white',
  };

  const sizes = {
    sm: 'px-6 py-3 text-sm',
    md: 'px-8 py-4 text-base',
    lg: 'px-10 py-5 text-lg',
  };

  const isButton = Comp === 'button';

  return (
    <Comp
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={isButton ? (disabled || isLoading) : undefined}
      {...props}
    >
      {isLoading && isButton ? (
        <>
          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Carregando...
        </>
      ) : (
        children
      )}
    </Comp>
  );
}
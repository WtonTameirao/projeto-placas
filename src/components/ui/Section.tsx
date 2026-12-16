import * as React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionProps extends Omit<HTMLMotionProps<'section'>, 'className'> {
  children: React.ReactNode;
  id?: string;
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  bgVariant?: 'white' | 'neutral';
  className?: string;
}

export function Section({
  children,
  id,
  padding = 'lg',
  bgVariant = 'white',
  className,
  ...props
}: SectionProps) {
  const paddings = {
    sm: 'py-12 md:py-16',
    md: 'py-16 md:py-20',
    lg: 'py-20 md:py-24',
    xl: 'py-24 md:py-32',
  };

  const backgrounds = {
    white: 'bg-white',
    neutral: 'bg-neutral-50',
  };

  return (
    <motion.section
      id={id}
      className={cn(
        'relative overflow-hidden',
        backgrounds[bgVariant],
        paddings[padding],
        className
      )}
      {...props}
    >
      <div className="container-page relative z-10">
        {children}
      </div>
    </motion.section>
  );
}
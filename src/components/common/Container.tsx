import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
}

export function Container({ children, size = 'lg', className, ...props }: ContainerProps) {
  const sizeClasses = {
    sm: 'max-w-4xl',
    md: 'max-w-5xl',
    lg: 'max-w-[1440px]',
    xl: 'max-w-[1600px]',
    full: 'max-w-full',
  };

  return (
    <div
      className={cn('mx-auto px-2 sm:px-3 lg:px-2 w-full', sizeClasses[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}

import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'glass' | 'dark' | 'glow' | 'interactive';
  className?: string;
  glowColor?: 'purple' | 'blue' | 'amber';
}

export function Card({
  children,
  variant = 'default',
  className,
  glowColor = 'purple',
  ...props
}: CardProps) {
  const variantStyles = {
    default: 'bg-white border border-slate-200/80 shadow-sm rounded-2xl p-6',
    glass: 'glass-panel rounded-2xl p-6 shadow-lg shadow-purple-900/5',
    dark: 'glass-panel-dark text-slate-100 rounded-2xl p-6 shadow-2xl',
    glow: cn(
      'bg-white rounded-2xl p-6 border transition-all duration-300',
      glowColor === 'purple' &&
        'border-purple-200/80 hover:border-purple-400 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]',
      glowColor === 'blue' &&
        'border-blue-200/80 hover:border-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]',
      glowColor === 'amber' &&
        'border-amber-200/80 hover:border-amber-400 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]'
    ),
    interactive:
      'bg-white border border-slate-200/80 hover:border-purple-300 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-purple-600/5 hover:-translate-y-1 transition-all duration-300 cursor-pointer',
  };

  return (
    <div className={cn(variantStyles[variant], className)} {...props}>
      {children}
    </div>
  );
}

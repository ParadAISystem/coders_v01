import { type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'gradient' | 'outlined';
  hover?: boolean;
}

export function Card({
  children,
  variant = 'default',
  hover = false,
  className,
  ...props
}: CardProps) {
  const baseStyles = 'rounded-xl p-6 transition-all duration-300';
  
  const variants = {
    default: 'bg-[var(--color-base-100)] shadow-md',
    gradient: 'bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] p-[1px]',
    outlined: 'border-2 border-[var(--color-primary)] bg-transparent',
  };
  
  const hoverStyles = hover
    ? 'hover:shadow-xl hover:scale-[1.02] cursor-pointer'
    : '';
  
  if (variant === 'gradient') {
    return (
      <div className={cn(baseStyles, variants[variant], hoverStyles, className)} {...props}>
        <div className="bg-[var(--color-base-200)] rounded-[10px] p-6 h-full">
          {children}
        </div>
      </div>
    );
  }
  
  return (
    <div
      className={cn(baseStyles, variants[variant], hoverStyles, className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('text-xl font-black text-[var(--color-text-primary)] text-center', className)} {...props}>
      {children}
    </h3>
  );
}

export function CardDescription({ children, className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-[var(--color-text-secondary)] mt-2 text-center', className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mt-4 pt-4 border-t border-[var(--color-base-200)]', className)} {...props}>
      {children}
    </div>
  );
}

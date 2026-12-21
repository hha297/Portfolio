import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type ButtonProps = ComponentPropsWithoutRef<'a'> & {
  variant?: 'primary' | 'accent' | 'secondary' | 'ghost';
  icon?: ReactNode;
};

export function Button({
  className,
  variant = 'primary',
  icon,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300',
        variant === 'primary' &&
          'bg-ink text-bg hover:-translate-y-0.5 hover:bg-ink/90 hover:shadow-[0_12px_30px_rgba(25,27,26,0.14)]',
        variant === 'accent' &&
          'border border-ink/15 bg-accent text-[#191B1A] font-semibold hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(199,243,107,0.35)]',
        variant === 'secondary' &&
          'border border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-ink/40 hover:bg-surface-tint',
        variant === 'ghost' && 'text-muted hover:text-ink',
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {icon ? <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span> : null}
    </a>
  );
}

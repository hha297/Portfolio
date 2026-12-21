import { cn } from '../../lib/cn';
import { BrandIcon } from './BrandIcon';

type TechPillProps = {
  name: string;
  className?: string;
  size?: number;
};

export function TechPill({ name, className, size = 14 }: TechPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[0.72rem] text-ink/85 transition-colors',
        className,
      )}
    >
      <BrandIcon name={name} size={size} />
      {name}
    </span>
  );
}

import { HeartPulse } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <HeartPulse className="h-6 w-6 text-current" />
      <h1 className="font-headline text-xl font-bold">
        CareVision
      </h1>
    </div>
  );
}

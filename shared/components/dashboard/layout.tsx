import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

export function DashboardLayout({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('space-y-8', className)}>{children}</div>;
}

export function DashboardGrid({ children, className, cols = 3 }: { children: ReactNode; className?: string; cols?: 1 | 2 | 3 | 4 }) {
  const colClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  }[cols];

  return <div className={cn('grid gap-4', colClass, className)}>{children}</div>;
}

export function DashboardSection({ title, description, children, action }: { title: string; description?: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      {children}
    </section>
  );
}

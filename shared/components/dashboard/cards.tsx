import type { ReactNode } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/shared/ui';
import { cn } from '@/shared/lib/cn';
import type { MetricValue } from '@/shared/types/metrics';

export function DashboardCard({ title, description, children, actions, className }: { title?: string; description?: string; children: ReactNode; actions?: ReactNode; className?: string }) {
  return (
    <Card className={cn('flex flex-col', className)}>
      {(title || description || actions) && (
        <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
          <div className="space-y-1">
            {title && <CardTitle className="text-base font-medium">{title}</CardTitle>}
            {description && <CardDescription className="text-sm">{description}</CardDescription>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </CardHeader>
      )}
      <CardContent className="flex-1">{children}</CardContent>
    </Card>
  );
}

export function MetricCard({ metric }: { metric: MetricValue }) {
  const toneClass =
    metric.tone === 'positive'
      ? 'text-emerald-600'
      : metric.tone === 'warning'
        ? 'text-amber-600'
        : metric.tone === 'critical'
          ? 'text-rose-600'
          : 'text-foreground';

  return (
    <Card>
      <CardHeader className="space-y-2 pb-3">
        <div className="flex items-center justify-between">
          <CardDescription>{metric.label}</CardDescription>
          {metric.icon && <div className="text-muted-foreground">{metric.icon}</div>}
        </div>
        <CardTitle className={cn('text-3xl', toneClass)}>{metric.value}</CardTitle>
      </CardHeader>
      {(metric.description || metric.trendValue) && (
        <CardContent className="pt-0 flex items-center justify-between text-sm text-muted-foreground">
          <span>{metric.description}</span>
          {metric.trendValue && (
            <span className={cn('font-medium', metric.trend === 'up' ? 'text-emerald-600' : metric.trend === 'down' ? 'text-rose-600' : 'text-muted-foreground')}>
              {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'} {metric.trendValue}
            </span>
          )}
        </CardContent>
      )}
    </Card>
  );
}

export function ActivityCard({ title, description, timestamp, icon }: { title: string; description?: string; timestamp: string; icon?: ReactNode }) {
  return (
    <div className="flex items-start gap-4 rounded-lg border border-border/50 bg-surface/50 p-4 transition-colors hover:bg-surface">
      {icon && <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{icon}</div>}
      <div className="flex-1 space-y-1 min-w-0">
        <p className="text-sm font-medium leading-none text-foreground">{title}</p>
        {description && <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>}
      </div>
      <div className="text-xs text-muted-foreground shrink-0">{timestamp}</div>
    </div>
  );
}

export function StatusCard({ title, status, description, action }: { title: string; status: 'healthy' | 'warning' | 'error' | 'idle'; description: string; action?: ReactNode }) {
  const statusColor = {
    healthy: 'bg-emerald-500',
    warning: 'bg-amber-500',
    error: 'bg-rose-500',
    idle: 'bg-muted-foreground'
  }[status];

  return (
    <Card className="flex flex-col justify-between">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className={cn('h-2.5 w-2.5 rounded-full', statusColor)} />
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        <p className="text-sm text-muted-foreground">{description}</p>
        {action && <div>{action}</div>}
      </CardContent>
    </Card>
  );
}

export function SkeletonCard() {
  return (
    <Card>
      <CardHeader className="space-y-2 pb-3">
        <div className="h-4 w-1/3 animate-pulse rounded bg-muted/50" />
        <div className="h-8 w-1/2 animate-pulse rounded bg-muted/50" />
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-3 w-3/4 animate-pulse rounded bg-muted/50" />
      </CardContent>
    </Card>
  );
}

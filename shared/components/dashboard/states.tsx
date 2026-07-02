import type { ReactNode } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/shared/ui';

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      {action && <CardContent>{action}</CardContent>}
    </Card>
  );
}

export function LoadingState() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-48 animate-pulse rounded-2xl bg-muted/50" />
      <div className="h-40 w-full animate-pulse rounded-3xl bg-muted/50" />
      <div className="h-40 w-full animate-pulse rounded-3xl bg-muted/50" />
    </div>
  );
}

export function ErrorState({ title, description }: { title: string; description?: string }) {
  return (
    <Card className="border-destructive/30 bg-destructive/5">
      <CardHeader>
        <CardTitle className="text-destructive">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
    </Card>
  );
}

export function ForbiddenState({ title = 'Access Denied', description = 'You do not have permission to view this resource.' }: { title?: string; description?: string }) {
  return <ErrorState title={title} description={description} />;
}

export function NotFoundState({ title = 'Not Found', description = 'The requested resource could not be found.' }: { title?: string; description?: string }) {
  return <EmptyState title={title} description={description} />;
}

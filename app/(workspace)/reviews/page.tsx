import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { DataTable } from '@/shared/components/ui/data-table';
import { reviewRepository } from '@/features/review-queue/repositories/review.repository';
import { CheckCircle2, Shield } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function ReviewQueuePage() {
  const { workspaceId } = await getActiveWorkspace();
  const reviews = await reviewRepository.listPending(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Review Queue"
        description="Enterprise governance inbox for all approvals, quality gates, and moderation tasks."
        actions={
          <Badge variant="secondary" className="rounded-2xl px-4 py-2 text-sm font-medium">
            <Shield className="mr-2 h-4 w-4" />
            Governance Enabled
          </Badge>
        }
      />

      <div className="mt-8">
        <DataTable
          data={reviews}
          keyExtractor={(r) => r.id}
          emptyTitle="Inbox Zero"
          emptyDescription="You have no pending reviews assigned to you."
          columns={[
            {
              header: 'Title',
              cell: (r) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/reviews/${r.id}/overview` as Route} className="font-medium hover:underline">
                      {r.title}
                    </Link>
                    <p className="text-xs text-muted-foreground uppercase">
                      {r.targetType.replace('_', ' ')}
                    </p>
                  </div>
                </div>
              )
            },
            {
              header: 'Priority',
              cell: (r) => <Badge variant="outline">{r.priority}</Badge>
            },
            {
              header: 'Status',
              cell: (r) => <Badge variant="secondary">{r.status}</Badge>
            },
            {
              header: 'Created',
              cell: (r) => (
                <span className="text-sm text-muted-foreground">
                  {new Date(r.createdAt).toLocaleDateString()}
                </span>
              )
            }
          ]}
        />
      </div>
    </ContentWrapper>
  );
}

import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { DataTable } from '@/shared/components/ui/data-table';
import { releaseRepository } from '@/features/release-center/repositories/release.repository';
import { Rocket, Box } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function ReleaseCenterPage() {
  const { workspaceId } = await getActiveWorkspace();
  const releases = await releaseRepository.list(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Release Center"
        description="Enterprise release orchestration, environment promotion, and deployment rollbacks."
        actions={
          <Badge variant="secondary" className="rounded-2xl px-4 py-2 text-sm font-medium">
            <Rocket className="mr-2 h-4 w-4" />
            CI/CD Ready
          </Badge>
        }
      />

      <div className="mt-8">
        <DataTable
          data={releases}
          keyExtractor={(r) => r.id}
          emptyTitle="No Releases"
          emptyDescription="You have no active releases in this workspace."
          columns={[
            {
              header: 'Release',
              cell: (r) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Box className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/releases/${r.id}/overview` as Route} className="font-medium hover:underline">
                      {r.name}
                    </Link>
                    <p className="text-xs text-muted-foreground truncate max-w-sm">
                      {r.description || 'No description'}
                    </p>
                  </div>
                </div>
              )
            },
            {
              header: 'Versions',
              cell: (r) => (
                <span className="text-sm text-muted-foreground">
                  {r.versions.length} deployed
                </span>
              )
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

import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { Button, Badge } from '@/shared/ui';
import { Plus, Database } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { DataTable } from '@/shared/components/ui/data-table';
import { knowledgeRepository } from '@/features/knowledge/repositories/knowledge.repository';
import type { KnowledgeSource } from '@prisma/client';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function KnowledgeListPage() {
  const { workspaceId } = await getActiveWorkspace();
  const sources = await knowledgeRepository.listAll(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Knowledge Hub"
        description="Manage structured enterprise knowledge sources, files, and integrations."
        actions={
          <Button asChild className="rounded-2xl">
            <Link href={'/knowledge/new' as Route}>
              <Plus className="mr-2 h-4 w-4" />
              Add Source
            </Link>
          </Button>
        }
      />

      <div className="mt-8">
        <DataTable<KnowledgeSource>
          data={sources}
          keyExtractor={(k) => k.id}
          emptyTitle="No knowledge sources found"
          emptyDescription="You haven't added any data sources to this workspace yet."
          emptyAction={
            <Button asChild variant="outline">
              <Link href={'/knowledge/new' as Route}>
                <Plus className="mr-2 h-4 w-4" />
                Add your first Source
              </Link>
            </Button>
          }
          columns={[
            {
              header: 'Name',
              cell: (k) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Database className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/knowledge/${k.id}/overview` as Route} className="font-medium hover:underline">
                      {k.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{k.slug}</p>
                  </div>
                </div>
              )
            },
            {
              header: 'Type',
              cell: (k) => (
                <Badge variant="secondary" className="capitalize">
                  {k.sourceType.toLowerCase().replace('_', ' ')}
                </Badge>
              )
            },
            {
              header: 'Status',
              cell: (k) => {
                const colors = {
                  DRAFT: 'bg-muted text-muted-foreground',
                  READY: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
                  PAUSED: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
                  ARCHIVED: 'bg-destructive/10 text-destructive border-destructive/20'
                };
                return (
                  <Badge variant="outline" className={colors[k.status]}>
                    {k.status}
                  </Badge>
                );
              }
            },
            {
              header: 'Sync Status',
              cell: (k) => {
                const colors = {
                  PENDING: 'text-muted-foreground',
                  QUEUED: 'text-blue-500',
                  SYNCING: 'text-amber-500 animate-pulse',
                  SYNCED: 'text-emerald-500',
                  FAILED: 'text-destructive',
                  PAUSED: 'text-muted-foreground'
                };
                return (
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full bg-current ${colors[k.syncStatus]}`} />
                    <span className="text-sm font-medium">{k.syncStatus}</span>
                  </div>
                );
              }
            },
            {
              header: 'Last Synced',
              cell: (k) => (
                <span className="text-sm text-muted-foreground">
                  {k.lastSyncedAt ? new Date(k.lastSyncedAt).toLocaleDateString() : 'Never'}
                </span>
              )
            }
          ]}
        />
      </div>
    </ContentWrapper>
  );
}

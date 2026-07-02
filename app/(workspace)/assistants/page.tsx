import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { Button, Badge } from '@/shared/ui';
import { Plus, Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { DataTable } from '@/shared/components/ui/data-table';
import { assistantRepository } from '@/features/assistants/repositories/assistant.repository';
import type { Assistant } from '@prisma/client';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function AssistantsListPage() {
  const { workspaceId } = await getActiveWorkspace();
  const assistants = await assistantRepository.listAll(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Assistants"
        description="Manage your enterprise AI assistants, their configurations, and their lifecycles."
        actions={
          <Button asChild className="rounded-2xl">
            <Link href={'/assistants/new' as Route}>
              <Plus className="mr-2 h-4 w-4" />
              Create Assistant
            </Link>
          </Button>
        }
      />

      <div className="mt-8">
        <DataTable<Assistant>
          data={assistants}
          keyExtractor={(a) => a.id}
          emptyTitle="No assistants found"
          emptyDescription="You haven't created any AI assistants in this workspace yet."
          emptyAction={
            <Button asChild variant="outline">
              <Link href={'/assistants/new' as Route}>
                <Plus className="mr-2 h-4 w-4" />
                Create your first Assistant
              </Link>
            </Button>
          }
          columns={[
            {
              header: 'Name',
              cell: (a) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/assistants/${a.id}` as Route} className="font-medium hover:underline">
                      {a.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{a.slug}</p>
                  </div>
                </div>
              )
            },
            {
              header: 'Model',
              cell: (a) => (
                <div className="flex flex-col">
                  <span className="text-sm">{a.model}</span>
                  <span className="text-xs text-muted-foreground">{a.modelProvider}</span>
                </div>
              )
            },
            {
              header: 'Status',
              cell: (a) => {
                const colors = {
                  DRAFT: 'bg-muted text-muted-foreground',
                  ACTIVE: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
                  PAUSED: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
                  ARCHIVED: 'bg-destructive/10 text-destructive border-destructive/20'
                };
                return (
                  <Badge variant="outline" className={colors[a.status]}>
                    {a.status}
                  </Badge>
                );
              }
            },
            {
              header: 'Visibility',
              cell: (a) => (
                <span className="text-sm text-muted-foreground capitalize">{a.visibility.toLowerCase()}</span>
              )
            },
            {
              header: 'Updated',
              cell: (a) => (
                <span className="text-sm text-muted-foreground">
                  {new Date(a.updatedAt).toLocaleDateString()}
                </span>
              )
            }
          ]}
        />
      </div>
    </ContentWrapper>
  );
}

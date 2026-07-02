import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { Button, Badge } from '@/shared/ui';
import { Plus, Beaker } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { DataTable } from '@/shared/components/ui/data-table';
import { playgroundSessionRepository } from '@/features/playground/repositories/playground-session.repository';
import type { PlaygroundSession } from '@prisma/client';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function PlaygroundListPage() {
  const { workspaceId } = await getActiveWorkspace();
  const sessions = await playgroundSessionRepository.listAll(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Playground"
        description="Safely execute, test, and trace your Assistant prompts and configurations."
        actions={
          <Button asChild className="rounded-2xl">
            <Link href={'/playground/new' as Route}>
              <Plus className="mr-2 h-4 w-4" />
              New Session
            </Link>
          </Button>
        }
      />

      <div className="mt-8">
        <DataTable<PlaygroundSession>
          data={sessions}
          keyExtractor={(s) => s.id}
          emptyTitle="No playground sessions"
          emptyDescription="Start testing your prompts and knowledge configurations."
          emptyAction={
            <Button asChild variant="outline">
              <Link href={'/playground/new' as Route}>
                <Plus className="mr-2 h-4 w-4" />
                Start a new Session
              </Link>
            </Button>
          }
          columns={[
            {
              header: 'Session Name',
              cell: (s) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Beaker className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/playground/${s.id}/messages` as Route} className="font-medium hover:underline">
                      {s.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{s.id.split('-')[0]}</p>
                  </div>
                </div>
              )
            },
            {
              header: 'Mode',
              cell: (s) => <Badge variant="secondary">{s.executionMode}</Badge>
            },
            {
              header: 'Created',
              cell: (s) => (
                <span className="text-sm text-muted-foreground">
                  {new Date(s.createdAt).toLocaleDateString()}
                </span>
              )
            }
          ]}
        />
      </div>
    </ContentWrapper>
  );
}

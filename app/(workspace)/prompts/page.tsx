import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { Button } from '@/shared/ui';
import { Plus, TerminalSquare } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { DataTable } from '@/shared/components/ui/data-table';
import { promptRepository } from '@/features/prompt-studio/repositories/prompt.repository';
import type { Prompt } from '@prisma/client';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function PromptListPage() {
  const { workspaceId } = await getActiveWorkspace();
  const prompts = await promptRepository.listAll(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Prompt Studio"
        description="Manage versioned prompts, variables, and deployments for your AI Assistants."
        actions={
          <Button asChild className="rounded-2xl">
            <Link href={'/prompts/new' as Route}>
              <Plus className="mr-2 h-4 w-4" />
              New Prompt
            </Link>
          </Button>
        }
      />

      <div className="mt-8">
        <DataTable<Prompt>
          data={prompts}
          keyExtractor={(p) => p.id}
          emptyTitle="No prompts found"
          emptyDescription="You haven't created any prompts yet."
          emptyAction={
            <Button asChild variant="outline">
              <Link href={'/prompts/new' as Route}>
                <Plus className="mr-2 h-4 w-4" />
                Create your first Prompt
              </Link>
            </Button>
          }
          columns={[
            {
              header: 'Name',
              cell: (p) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <TerminalSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/prompts/${p.id}/overview` as Route} className="font-medium hover:underline">
                      {p.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{p.slug}</p>
                  </div>
                </div>
              )
            },
            {
              header: 'Active Version',
              cell: (p) => (
                <span className="font-mono text-sm text-muted-foreground">
                  {p.activeVersionId ? 'Published' : 'None'}
                </span>
              )
            },
            {
              header: 'Last Updated',
              cell: (p) => (
                <span className="text-sm text-muted-foreground">
                  {new Date(p.updatedAt).toLocaleDateString()}
                </span>
              )
            }
          ]}
        />
      </div>
    </ContentWrapper>
  );
}

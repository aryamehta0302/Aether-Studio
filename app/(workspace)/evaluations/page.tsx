import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { Button, Badge } from '@/shared/ui';
import { Plus, CheckSquare } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { DataTable } from '@/shared/components/ui/data-table';
import { evaluationRepository } from '@/features/evaluations/repositories/evaluation.repository';
import type { Evaluation } from '@prisma/client';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function EvaluationsListPage() {
  const { workspaceId } = await getActiveWorkspace();
  const evaluations = await evaluationRepository.listAll(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Evaluations"
        description="Validate and benchmark your AI systems using structured test suites."
        actions={
          <div className="flex gap-2">
            <Button asChild variant="outline" className="rounded-2xl">
              <Link href={'/evaluations/datasets' as Route}>
                Manage Datasets
              </Link>
            </Button>
            <Button asChild className="rounded-2xl">
              <Link href={'/evaluations/new' as Route}>
                <Plus className="mr-2 h-4 w-4" />
                New Evaluation
              </Link>
            </Button>
          </div>
        }
      />

      <div className="mt-8">
        <DataTable<Evaluation>
          data={evaluations}
          keyExtractor={(e) => e.id}
          emptyTitle="No evaluation suites found"
          emptyDescription="Start benchmarking your Assistants and Prompts."
          emptyAction={
            <Button asChild variant="outline">
              <Link href={'/evaluations/new' as Route}>
                <Plus className="mr-2 h-4 w-4" />
                Create Suite
              </Link>
            </Button>
          }
          columns={[
            {
              header: 'Suite Name',
              cell: (e) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CheckSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/evaluations/${e.id}/overview` as Route} className="font-medium hover:underline">
                      {e.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{e.id.split('-')[0]}</p>
                  </div>
                </div>
              )
            },
            {
              header: 'Type',
              cell: (e) => <Badge variant="secondary">{e.type}</Badge>
            },
            {
              header: 'Created',
              cell: (e) => (
                <span className="text-sm text-muted-foreground">
                  {new Date(e.createdAt).toLocaleDateString()}
                </span>
              )
            }
          ]}
        />
      </div>
    </ContentWrapper>
  );
}

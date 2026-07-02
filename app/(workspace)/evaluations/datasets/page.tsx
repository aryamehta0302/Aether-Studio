import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { Button } from '@/shared/ui';
import { Plus, Database } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { DataTable } from '@/shared/components/ui/data-table';
import { datasetRepository } from '@/features/evaluations/repositories/dataset.repository';
import type { EvaluationDataset } from '@prisma/client';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function DatasetsListPage() {
  const { workspaceId } = await getActiveWorkspace();
  const datasets = await datasetRepository.listAll(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Evaluation Datasets"
        description="Manage the ground-truth test data used to score your AI systems."
        breadcrumbs={[
          { label: 'Evaluations', href: '/evaluations' },
          { label: 'Datasets' }
        ]}
        actions={
          <Button asChild className="rounded-2xl">
            <Link href={'/evaluations/datasets/new' as Route}>
              <Plus className="mr-2 h-4 w-4" />
              New Dataset
            </Link>
          </Button>
        }
      />

      <div className="mt-8">
        <DataTable<EvaluationDataset>
          data={datasets}
          keyExtractor={(d) => d.id}
          columns={[
            {
              header: 'Dataset Name',
              cell: (d) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Database className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/evaluations/datasets/${d.id}` as Route} className="font-medium hover:underline">
                      {d.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{d.id.split('-')[0]}</p>
                  </div>
                </div>
              )
            },
            {
              header: 'Created',
              cell: (d) => (
                <span className="text-sm text-muted-foreground">
                  {new Date(d.createdAt).toLocaleDateString()}
                </span>
              )
            }
          ]}
        />
      </div>
    </ContentWrapper>
  );
}

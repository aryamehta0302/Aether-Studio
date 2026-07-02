import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { promptVariableRepository } from '@/features/prompt-studio/repositories/prompt-variable.repository';
import { DataTable } from '@/shared/components/ui/data-table';
import { Badge } from '@/shared/ui';
import type { PromptVariable } from '@prisma/client';

export default async function PromptVariablesPage({ params }: { params: Promise<{ promptId: string }> }) {
  const variables = await promptVariableRepository.listByPrompt((await params).promptId);

  return (
    <DashboardLayout>
      <DashboardSection title="Prompt Variables" description="Manage reusable injection points for your prompt templates.">
        <DashboardCard>
          <DataTable<PromptVariable>
            data={variables}
            keyExtractor={(v) => v.id}
            emptyTitle="No variables defined"
            emptyDescription="Use variables like {{USER_NAME}} in your prompt content to inject runtime data."
            columns={[
              {
                header: 'Variable Name',
                cell: (v) => <span className="font-mono bg-muted px-2 py-1 rounded text-sm">{v.name}</span>
              },
              {
                header: 'Type',
                cell: (v) => <Badge variant="secondary">{v.type}</Badge>
              },
              {
                header: 'Required',
                cell: (v) => (
                  <Badge variant={v.isRequired ? "default" : "outline"}>
                    {v.isRequired ? "Yes" : "No"}
                  </Badge>
                )
              },
              {
                header: 'Default Value',
                cell: (v) => <span className="text-sm text-muted-foreground">{v.defaultValue || '—'}</span>
              }
            ]}
          />
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

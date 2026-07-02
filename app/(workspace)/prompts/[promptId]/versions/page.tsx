import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { promptVersionRepository } from '@/features/prompt-studio/repositories/prompt-version.repository';
import { DataTable } from '@/shared/components/ui/data-table';
import { Badge, Button } from '@/shared/ui';
import type { PromptVersion } from '@prisma/client';
import { duplicatePromptVersionAction, publishPromptVersionAction } from '@/features/prompt-studio/actions/prompt.actions';

export default async function PromptVersionsPage({ params }: { params: Promise<{ promptId: string }> }) {
  const versions = await promptVersionRepository.listByPrompt((await params).promptId);

  return (
    <DashboardLayout>
      <DashboardSection title="Version Timeline" description="Immutable history of all prompt changes.">
        <DashboardCard>
          <DataTable<PromptVersion>
            data={versions}
            keyExtractor={(v) => v.id}
            columns={[
              {
                header: 'Version',
                cell: (v) => <span className="font-mono">v{v.versionNumber}</span>
              },
              {
                header: 'Title',
                cell: (v) => <span className="font-medium">{v.title}</span>
              },
              {
                header: 'Status',
                cell: (v) => {
                  const colors = {
                    DRAFT: 'bg-muted text-muted-foreground',
                    REVIEW: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
                    APPROVED: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
                    PUBLISHED: 'bg-primary/10 text-primary border-primary/20',
                    ARCHIVED: 'bg-destructive/10 text-destructive border-destructive/20'
                  };
                  return (
                    <Badge variant="outline" className={colors[v.status]}>
                      {v.status}
                    </Badge>
                  );
                }
              },
              {
                header: 'Created',
                cell: (v) => <span className="text-sm text-muted-foreground">{v.createdAt.toLocaleDateString()}</span>
              },
              {
                header: 'Actions',
                cell: (v) => (
                  <div className="flex items-center gap-2">
                    <form action={async () => {
                      'use server';
                      await duplicatePromptVersionAction(v.id);
                    }}>
                      <Button type="submit" variant="outline" size="sm">Duplicate</Button>
                    </form>
                    {v.status !== 'PUBLISHED' && v.status !== 'ARCHIVED' && (
                      <form action={async () => {
                        'use server';
                        await publishPromptVersionAction(v.id);
                      }}>
                        <Button type="submit" size="sm">Publish</Button>
                      </form>
                    )}
                  </div>
                )
              }
            ]}
          />
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

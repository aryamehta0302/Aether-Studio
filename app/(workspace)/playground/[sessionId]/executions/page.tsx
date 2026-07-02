import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { playgroundExecutionRepository } from '@/features/playground/repositories/playground-execution.repository';
import { DataTable } from '@/shared/components/ui/data-table';
import { Badge } from '@/shared/ui';
import type { PlaygroundExecution } from '@prisma/client';

export default async function PlaygroundExecutionsPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const executions = await playgroundExecutionRepository.listBySession((await params).sessionId);

  return (
    <DashboardLayout>
      <DashboardSection title="Execution Traces" description="Inspect raw model requests, latency, token usage, and simulated costs.">
        <DashboardCard>
          <DataTable<PlaygroundExecution>
            data={executions}
            keyExtractor={(e) => e.id}
            columns={[
              {
                header: 'Status',
                cell: (e) => <Badge variant="outline">{e.status}</Badge>
              },
              {
                header: 'Provider',
                cell: (e) => <span className="font-medium">{e.modelProvider}</span>
              },
              {
                header: 'Latency',
                cell: (e) => <span className="font-mono text-sm">{e.latencyMs}ms</span>
              },
              {
                header: 'Tokens (In/Out)',
                cell: (e) => <span className="font-mono text-sm">{e.inputTokens} / {e.outputTokens}</span>
              },
              {
                header: 'Timestamp',
                cell: (e) => <span className="text-sm text-muted-foreground">{e.createdAt.toLocaleTimeString()}</span>
              }
            ]}
          />
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

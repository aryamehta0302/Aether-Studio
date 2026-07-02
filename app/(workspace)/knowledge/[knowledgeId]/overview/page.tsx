import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { knowledgeRepository } from '@/features/knowledge/repositories/knowledge.repository';
import { notFound } from 'next/navigation';

export default async function KnowledgeOverviewPage({ params }: { params: Promise<{ knowledgeId: string }> }) {
  const { knowledgeId } = await params;
  const source = await knowledgeRepository.findById(knowledgeId);
  if (!source) {
    notFound();
  }

  return (
    <DashboardLayout>
      <DashboardSection title="Status & Metrics" description="Current synchronization and volume statistics.">
        <DashboardCard>
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-4">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Sync Status</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold">{source.syncStatus}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Documents</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold">{source.documentCount.toLocaleString()}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Chunks</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold">{source.chunkCount.toLocaleString()}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Total Size</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold">{(source.totalSizeBytes / 1024 / 1024).toFixed(2)} MB</dd>
            </div>
          </dl>
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

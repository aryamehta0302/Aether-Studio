import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { evaluationRepository } from '@/features/evaluations/repositories/evaluation.repository';
import { notFound } from 'next/navigation';

export default async function EvaluationOverviewPage({ params }: { params: Promise<{ evaluationId: string }> }) {
  const evaluation = await evaluationRepository.findById((await params).evaluationId);
  if (!evaluation) notFound();

  return (
    <DashboardLayout>
      <DashboardSection title="Configuration" description="Current setup for this evaluation suite.">
        <DashboardCard>
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Suite Type</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold">{evaluation.type}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Target Dataset</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold font-mono text-xs">{evaluation.datasetId}</dd>
            </div>
          </dl>
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

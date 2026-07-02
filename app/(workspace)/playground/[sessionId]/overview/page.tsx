import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { playgroundSessionRepository } from '@/features/playground/repositories/playground-session.repository';
import { notFound } from 'next/navigation';

export default async function PlaygroundOverviewPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const session = await playgroundSessionRepository.findById((await params).sessionId);
  if (!session) notFound();

  return (
    <DashboardLayout>
      <DashboardSection title="Session Configuration" description="Current setup for this playground session.">
        <DashboardCard>
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Execution Mode</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold">{session.executionMode}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Assistant Bound</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold">{session.assistantId ? 'Yes' : 'No'}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Prompt Version Bound</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold">{session.promptVersionId ? 'Yes' : 'No'}</dd>
            </div>
          </dl>
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

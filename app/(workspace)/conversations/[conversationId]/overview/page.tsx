import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { conversationRepository } from '@/features/conversations/repositories/conversation.repository';
import { notFound } from 'next/navigation';

export default async function ConversationOverviewPage({ params }: { params: Promise<{ conversationId: string }> }) {
  const { conversationId } = await params;
  const conversation = await conversationRepository.findById(conversationId);
  if (!conversation) notFound();

  return (
    <DashboardLayout>
      <DashboardSection title="Execution Metadata" description="Top-level information regarding this session.">
        <DashboardCard>
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Request ID</dt>
              <dd className="mt-1 text-sm text-foreground font-mono">{conversation.requestId || 'N/A'}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Trace Count</dt>
              <dd className="mt-1 text-sm text-foreground font-semibold">{conversation.traces.length}</dd>
            </div>
          </dl>
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

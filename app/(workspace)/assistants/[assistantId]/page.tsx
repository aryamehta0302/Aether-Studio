import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { assistantRepository } from '@/features/assistants/repositories/assistant.repository';
import { notFound } from 'next/navigation';

export default async function AssistantGeneralSettings({ params }: { params: Promise<{ assistantId: string }> }) {
  const { assistantId } = await params;
  const assistant = await assistantRepository.findById(assistantId);
  if (!assistant) {
    notFound();
  }

  return (
    <DashboardLayout>
      <DashboardSection title="General Configuration" description="View base settings for this assistant.">
        <DashboardCard>
          <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Model Provider</dt>
              <dd className="mt-1 text-sm text-foreground">{assistant.modelProvider}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Model</dt>
              <dd className="mt-1 text-sm text-foreground">{assistant.model}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Default Temperature</dt>
              <dd className="mt-1 text-sm text-foreground">{assistant.defaultTemperature}</dd>
            </div>
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-muted-foreground">Default Max Tokens</dt>
              <dd className="mt-1 text-sm text-foreground">{assistant.defaultMaxTokens}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-muted-foreground">Workspace Slug</dt>
              <dd className="mt-1 text-sm text-foreground font-mono bg-muted p-2 rounded-md">{assistant.slug}</dd>
            </div>
          </dl>
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

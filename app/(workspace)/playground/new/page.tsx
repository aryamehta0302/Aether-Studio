import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { Button, Input } from '@/shared/ui';
import { createPlaygroundSessionAction } from '@/features/playground/actions/playground.actions';
import { redirect } from 'next/navigation';
import { assistantRepository } from '@/features/assistants/repositories/assistant.repository';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function NewPlaygroundSessionPage() {
  const { workspaceId } = await getActiveWorkspace();
  const assistants = await assistantRepository.listAll(workspaceId);

  async function handleSubmit(formData: FormData) {
    'use server';
    
    const data = {
      name: formData.get('name') as string,
      assistantId: formData.get('assistantId') as string || undefined,
      executionMode: formData.get('executionMode') as any,
    };

    const session = await createPlaygroundSessionAction(data);
    redirect(`/playground/${session.id}/messages`);
  }

  return (
    <ContentWrapper>
      <PageHeader
        title="New Playground Session"
        description="Initialize a controlled environment to test your models and prompts."
        breadcrumbs={[
          { label: 'Playground', href: '/playground' },
          { label: 'New' }
        ]}
      />

      <form action={handleSubmit} className="mt-8 max-w-4xl">
        <DashboardLayout>
          <DashboardSection title="Session Details">
            <DashboardCard>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Session Name</label>
                  <Input id="name" name="name" placeholder="e.g., Testing Support Prompt v3" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="executionMode" className="text-sm font-medium">Execution Mode</label>
                  <select id="executionMode" name="executionMode" className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required>
                    <option value="CHAT">Chat</option>
                    <option value="COMPLETION">Completion</option>
                    <option value="AGENT">Agent (Tools)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="assistantId" className="text-sm font-medium">Target Assistant (Optional)</label>
                  <select id="assistantId" name="assistantId" className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm">
                    <option value="">None (Scratchpad)</option>
                    {assistants.map(a => (
                      <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </DashboardCard>
          </DashboardSection>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline">Cancel</Button>
            <Button type="submit">Create Session</Button>
          </div>
        </DashboardLayout>
      </form>
    </ContentWrapper>
  );
}

import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { Button, Input } from '@/shared/ui';
import { createPromptAction } from '@/features/prompt-studio/actions/prompt.actions';
import { redirect } from 'next/navigation';
import { assistantRepository } from '@/features/assistants/repositories/assistant.repository';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function NewPromptPage() {
  const { workspaceId } = await getActiveWorkspace();
  // We need to fetch assistants to let the user pick which assistant this prompt is for
  const assistants = await assistantRepository.listAll(workspaceId);

  async function handleSubmit(formData: FormData) {
    'use server';
    
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      assistantId: formData.get('assistantId') as string,
      initialContent: formData.get('initialContent') as string,
    };

    const prompt = await createPromptAction(data);
    redirect(`/prompts/${prompt.id}/overview`);
  }

  return (
    <ContentWrapper>
      <PageHeader
        title="Create Prompt"
        description="Initialize a new versioned prompt for an AI assistant."
        breadcrumbs={[
          { label: 'Prompt Studio', href: '/prompts' },
          { label: 'New' }
        ]}
      />

      <form action={handleSubmit} className="mt-8 max-w-4xl">
        <DashboardLayout>
          <DashboardSection title="General Information">
            <DashboardCard>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Prompt Name</label>
                  <Input id="name" name="name" placeholder="e.g., Customer Support System Prompt" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="description" className="text-sm font-medium">Description</label>
                  <Input id="description" name="description" placeholder="Brief description of the prompt..." />
                </div>
                <div className="space-y-2">
                  <label htmlFor="assistantId" className="text-sm font-medium">Target Assistant</label>
                  <select id="assistantId" name="assistantId" className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required>
                    <option value="" disabled selected>Select an assistant...</option>
                    {assistants.map(a => (
                      <option key={a.id} value={a.id}>{a.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </DashboardCard>
          </DashboardSection>

          <DashboardSection title="Initial Content">
            <DashboardCard>
              <div className="space-y-2">
                <label htmlFor="initialContent" className="text-sm font-medium">System Prompt</label>
                <textarea 
                  id="initialContent" 
                  name="initialContent" 
                  className="flex min-h-[200px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                  placeholder="You are a helpful assistant..."
                  required
                />
                <p className="text-xs text-muted-foreground">You can edit this in the full editor later.</p>
              </div>
            </DashboardCard>
          </DashboardSection>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline">Cancel</Button>
            <Button type="submit">Create Prompt</Button>
          </div>
        </DashboardLayout>
      </form>
    </ContentWrapper>
  );
}

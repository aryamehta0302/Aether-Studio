import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { Button, Input } from '@/shared/ui';
import { createAssistantAction } from '@/features/assistants/actions/assistant.actions';
import { redirect } from 'next/navigation';

export default function NewAssistantPage() {
  async function handleSubmit(formData: FormData) {
    'use server';
    
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      modelProvider: formData.get('modelProvider') as string,
      model: formData.get('model') as string,
      defaultTemperature: parseFloat(formData.get('defaultTemperature') as string),
      defaultMaxTokens: parseInt(formData.get('defaultMaxTokens') as string, 10),
      visibility: formData.get('visibility') as 'PRIVATE' | 'WORKSPACE'
    };

    const assistant = await createAssistantAction(data);
    redirect(`/assistants/${assistant.id}`);
  }

  return (
    <ContentWrapper>
      <PageHeader
        title="Create Assistant"
        description="Configure a new AI assistant for your enterprise workspace."
        breadcrumbs={[
          { label: 'Assistants', href: '/assistants' },
          { label: 'New' }
        ]}
      />

      <form action={handleSubmit} className="mt-8 max-w-3xl">
        <DashboardLayout>
          <DashboardSection title="General Information">
            <DashboardCard>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Assistant Name</label>
                  <Input id="name" name="name" placeholder="e.g., Customer Support Bot v2" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="description" className="text-sm font-medium">Description</label>
                  <Input id="description" name="description" placeholder="Brief description of capabilities..." />
                </div>
                <div className="space-y-2">
                  <label htmlFor="visibility" className="text-sm font-medium">Visibility</label>
                  <select id="visibility" name="visibility" className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" defaultValue="WORKSPACE">
                    <option value="WORKSPACE">Workspace (Visible to all members)</option>
                    <option value="PRIVATE">Private (Visible only to you and admins)</option>
                  </select>
                </div>
              </div>
            </DashboardCard>
          </DashboardSection>

          <DashboardSection title="Model Configuration">
            <DashboardCard>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="modelProvider" className="text-sm font-medium">Provider</label>
                    <select id="modelProvider" name="modelProvider" className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm" defaultValue="openai">
                      <option value="openai">OpenAI</option>
                      <option value="anthropic">Anthropic</option>
                      <option value="google">Google</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="model" className="text-sm font-medium">Model</label>
                    <Input id="model" name="model" defaultValue="gpt-4" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="defaultTemperature" className="text-sm font-medium">Temperature</label>
                    <Input id="defaultTemperature" name="defaultTemperature" type="number" step="0.1" min="0" max="2" defaultValue="0.7" required />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="defaultMaxTokens" className="text-sm font-medium">Max Tokens</label>
                    <Input id="defaultMaxTokens" name="defaultMaxTokens" type="number" min="1" max="128000" defaultValue="2048" required />
                  </div>
                </div>
              </div>
            </DashboardCard>
          </DashboardSection>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline">Cancel</Button>
            <Button type="submit">Create Assistant</Button>
          </div>
        </DashboardLayout>
      </form>
    </ContentWrapper>
  );
}

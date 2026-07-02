import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { Button, Input } from '@/shared/ui';
import { createKnowledgeAction } from '@/features/knowledge/actions/knowledge.actions';
import { redirect } from 'next/navigation';
import { providerRegistry } from '@/features/knowledge/providers';

export default function NewKnowledgePage() {
  const providers = providerRegistry.getAllProviders();

  async function handleSubmit(formData: FormData) {
    'use server';
    
    const data = {
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      sourceType: formData.get('sourceType') as any,
    };

    const source = await createKnowledgeAction(data);
    redirect(`/knowledge/${source.id}/overview`);
  }

  return (
    <ContentWrapper>
      <PageHeader
        title="Add Knowledge Source"
        description="Configure a new data source to sync into the enterprise Knowledge Hub."
        breadcrumbs={[
          { label: 'Knowledge Hub', href: '/knowledge' },
          { label: 'New' }
        ]}
      />

      <form action={handleSubmit} className="mt-8 max-w-4xl">
        <DashboardLayout>
          <DashboardSection title="1. Select Provider">
            <DashboardCard>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {providers.map(p => (
                  <label key={p.type} className="relative flex cursor-pointer rounded-lg border border-border bg-background p-4 shadow-sm focus:outline-none transition-all hover:bg-surface/50">
                    <input type="radio" name="sourceType" value={p.type} className="sr-only" required />
                    <span className="flex flex-1">
                      <span className="flex flex-col">
                        <span className="block text-sm font-medium text-foreground">{p.name}</span>
                        <span className="mt-1 flex items-center text-xs text-muted-foreground">{p.description}</span>
                      </span>
                    </span>
                    <span className="pointer-events-none absolute -inset-px rounded-lg border-2 border-transparent peer-checked:border-primary" aria-hidden="true"></span>
                  </label>
                ))}
              </div>
            </DashboardCard>
          </DashboardSection>

          <DashboardSection title="2. General Information">
            <DashboardCard>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Source Name</label>
                  <Input id="name" name="name" placeholder="e.g., Support Knowledge Base, Q3 Financials" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="description" className="text-sm font-medium">Description</label>
                  <Input id="description" name="description" placeholder="Brief description of the contents..." />
                </div>
              </div>
            </DashboardCard>
          </DashboardSection>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline">Cancel</Button>
            <Button type="submit">Create Source</Button>
          </div>
        </DashboardLayout>
      </form>
    </ContentWrapper>
  );
}

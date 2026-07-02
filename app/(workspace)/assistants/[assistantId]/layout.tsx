import type { ReactNode } from 'react';
import { assistantRepository } from '@/features/assistants/repositories/assistant.repository';
import { notFound } from 'next/navigation';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import Link from 'next/link';
import { Badge } from '@/shared/ui';
import type { Route } from 'next';

export default async function AssistantDetailLayout({ children, params }: { children: ReactNode; params: Promise<{ assistantId: string }> }) {
  const { assistantId } = await params;
  const assistant = await assistantRepository.findById(assistantId);
  if (!assistant) {
    notFound();
  }

  const tabs = [
    { label: 'General', href: `/assistants/${assistantId}` },
    { label: 'Prompt', href: `/assistants/${assistantId}/prompt` },
    { label: 'Knowledge', href: `/assistants/${assistantId}/knowledge` },
    { label: 'Playground', href: `/assistants/${assistantId}/playground` },
    { label: 'Evaluations', href: `/assistants/${assistantId}/evaluations` },
    { label: 'Analytics', href: `/assistants/${assistantId}/analytics` },
    { label: 'Deployments', href: `/assistants/${assistantId}/deployments` },
    { label: 'Conversations', href: `/assistants/${assistantId}/conversations` }
  ];

  return (
    <ContentWrapper>
      <PageHeader
        title={assistant.name}
        description={assistant.description || 'No description provided.'}
        breadcrumbs={[
          { label: 'Assistants', href: '/assistants' },
          { label: assistant.name }
        ]}
        actions={
          <Badge variant="outline" className="text-sm px-3 py-1">
            {assistant.status}
          </Badge>
        }
      />

      <div className="mt-4 border-b border-border">
        <nav className="flex items-center gap-6 overflow-x-auto" aria-label="Tabs">
          {tabs.map((tab) => (
            <Link
              key={tab.label}
              href={tab.href as Route}
              className="border-b-2 border-transparent px-1 py-3 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:text-foreground"
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-8">
        {children}
      </div>
    </ContentWrapper>
  );
}

import type { ReactNode } from 'react';
import { knowledgeRepository } from '@/features/knowledge/repositories/knowledge.repository';
import { notFound } from 'next/navigation';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import Link from 'next/link';
import { Badge } from '@/shared/ui';
import type { Route } from 'next';

export default async function KnowledgeDetailLayout({ children, params }: { children: ReactNode; params: Promise<{ knowledgeId: string }> }) {
  const { knowledgeId } = await params;
  const source = await knowledgeRepository.findById(knowledgeId);
  if (!source) {
    notFound();
  }

  const tabs = [
    { label: 'Overview', href: `/knowledge/${knowledgeId}/overview` },
    { label: 'Documents', href: `/knowledge/${knowledgeId}/documents` },
    { label: 'Synchronization', href: `/knowledge/${knowledgeId}/synchronization` },
    { label: 'Assistants', href: `/knowledge/${knowledgeId}/assistants` },
    { label: 'Analytics', href: `/knowledge/${knowledgeId}/analytics` },
    { label: 'Settings', href: `/knowledge/${knowledgeId}/settings` }
  ];

  return (
    <ContentWrapper>
      <PageHeader
        title={source.name}
        description={source.description || 'No description provided.'}
        breadcrumbs={[
          { label: 'Knowledge Hub', href: '/knowledge' },
          { label: source.name }
        ]}
        actions={
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-sm px-3 py-1">
              {source.sourceType}
            </Badge>
            <Badge variant="outline" className="text-sm px-3 py-1">
              {source.status}
            </Badge>
          </div>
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

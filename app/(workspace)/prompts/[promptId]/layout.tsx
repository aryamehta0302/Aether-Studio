import type { ReactNode } from 'react';
import { promptRepository } from '@/features/prompt-studio/repositories/prompt.repository';
import { notFound } from 'next/navigation';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import Link from 'next/link';
import type { Route } from 'next';

export default async function PromptDetailLayout({ children, params }: { children: ReactNode; params: Promise<{ promptId: string }> }) {
  const { promptId } = await params;
  const prompt = await promptRepository.findById(promptId);
  if (!prompt) {
    notFound();
  }

  const tabs = [
    { label: 'Overview', href: `/prompts/${promptId}/overview` },
    { label: 'Editor', href: `/prompts/${promptId}/editor` },
    { label: 'Versions', href: `/prompts/${promptId}/versions` },
    { label: 'Variables', href: `/prompts/${promptId}/variables` },
    { label: 'Analytics', href: `/prompts/${promptId}/analytics` },
    { label: 'Settings', href: `/prompts/${promptId}/settings` }
  ];

  return (
    <ContentWrapper>
      <PageHeader
        title={prompt.name}
        description={prompt.description || 'No description provided.'}
        breadcrumbs={[
          { label: 'Prompt Studio', href: '/prompts' },
          { label: prompt.name }
        ]}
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

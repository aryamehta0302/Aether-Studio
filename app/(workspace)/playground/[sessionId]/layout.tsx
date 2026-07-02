import type { ReactNode } from 'react';
import { playgroundSessionRepository } from '@/features/playground/repositories/playground-session.repository';
import { notFound } from 'next/navigation';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';

export default async function PlaygroundDetailLayout({ children, params }: { children: ReactNode; params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params;
  const session = await playgroundSessionRepository.findById(sessionId);
  if (!session) {
    notFound();
  }

  const tabs = [
    { label: 'Overview', href: `/playground/${sessionId}/overview` },
    { label: 'Messages', href: `/playground/${sessionId}/messages` },
    { label: 'Variables', href: `/playground/${sessionId}/variables` },
    { label: 'Executions', href: `/playground/${sessionId}/executions` },
    { label: 'Analytics', href: `/playground/${sessionId}/analytics` },
    { label: 'Settings', href: `/playground/${sessionId}/settings` }
  ];

  return (
    <ContentWrapper>
      <PageHeader
        title={session.name}
        description={`Testing environment for ${session.executionMode.toLowerCase()} mode.`}
        breadcrumbs={[
          { label: 'Playground', href: '/playground' },
          { label: session.name }
        ]}
        actions={
          <Badge variant="secondary">{session.executionMode}</Badge>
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

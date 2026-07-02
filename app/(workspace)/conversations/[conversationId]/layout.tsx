import type { ReactNode } from 'react';
import { conversationRepository } from '@/features/conversations/repositories/conversation.repository';
import { notFound } from 'next/navigation';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';

export default async function ConversationReplayLayout({ children, params }: { children: ReactNode; params: Promise<{ conversationId: string }> }) {
  const { conversationId } = await params;
  const conversation = await conversationRepository.findById(conversationId);
  if (!conversation) {
    notFound();
  }

  const tabs = [
    { label: 'Overview', href: `/conversations/${conversationId}/overview` },
    { label: 'Messages', href: `/conversations/${conversationId}/messages` },
    { label: 'Traces', href: `/conversations/${conversationId}/traces` },
    { label: 'Steps', href: `/conversations/${conversationId}/steps` },
    { label: 'Feedback', href: `/conversations/${conversationId}/feedback` },
    { label: 'Analytics', href: `/conversations/${conversationId}/analytics` },
    { label: 'Settings', href: `/conversations/${conversationId}/settings` }
  ];

  return (
    <ContentWrapper>
      <PageHeader
        title={`Replay: ${conversation.sessionId || conversationId.split('-')[0]}`}
        description={`Full execution trace and history.`}
        breadcrumbs={[
          { label: 'Conversations', href: '/conversations' },
          { label: conversation.sessionId || conversationId.split('-')[0] }
        ]}
        actions={
          <Badge variant="secondary">{conversation.status}</Badge>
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

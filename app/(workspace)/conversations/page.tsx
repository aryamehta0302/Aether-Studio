import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { DataTable } from '@/shared/components/ui/data-table';
import { conversationRepository } from '@/features/conversations/repositories/conversation.repository';
import type { Conversation } from '@prisma/client';
import { Activity, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function ConversationsListPage() {
  const { workspaceId } = await getActiveWorkspace();
  const conversations = await conversationRepository.listAll(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Conversation Replay"
        description="Observe and debug assistant executions with full tracing contexts."
        actions={
          <Badge variant="secondary" className="rounded-2xl px-4 py-2 text-sm font-medium">
            <Activity className="mr-2 h-4 w-4" />
            Live Monitoring
          </Badge>
        }
      />

      <div className="mt-8">
        <DataTable
          data={conversations}
          keyExtractor={(c) => c.id}
          emptyTitle="No conversations found"
          emptyDescription="As your assistants execute, replays and traces will populate here."
          columns={[
            {
              header: 'Session',
              cell: (c) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/conversations/${c.id}/overview` as Route} className="font-medium hover:underline">
                      {c.sessionId || c.id.split('-')[0]}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {c.requestId ? `Req: ${c.requestId.substring(0, 8)}` : 'No Request ID'}
                    </p>
                  </div>
                </div>
              )
            },
            {
              header: 'Status',
              cell: (c) => <Badge variant="outline">{c.status}</Badge>
            },
            {
              header: 'Created',
              cell: (c) => (
                <span className="text-sm text-muted-foreground">
                  {new Date(c.createdAt).toLocaleDateString()}
                </span>
              )
            }
          ]}
        />
      </div>
    </ContentWrapper>
  );
}

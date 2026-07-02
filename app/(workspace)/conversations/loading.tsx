import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { LoadingState } from '@/shared/components/dashboard';

export default function ConversationsLoading() {
  return (
    <ContentWrapper>
      <div className="border-b border-border pb-5 mb-8">
        <div className="h-8 w-64 animate-pulse rounded-2xl bg-muted/50 mb-2" />
        <div className="h-4 w-96 animate-pulse rounded bg-muted/50" />
      </div>
      <LoadingState />
    </ContentWrapper>
  );
}

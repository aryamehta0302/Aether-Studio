'use client';

import { ErrorState } from '@/shared/components/dashboard';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { Button } from '@/shared/ui';

export default function AssistantsError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <ContentWrapper className="flex h-[50vh] items-center justify-center">
      <div className="max-w-md w-full">
        <ErrorState 
          title="Failed to load Assistants" 
          description={error.message || "An unexpected error occurred while loading the assistant list."}
        />
        <div className="mt-4 flex justify-center">
          <Button onClick={() => reset()} variant="outline">Try again</Button>
        </div>
      </div>
    </ContentWrapper>
  );
}

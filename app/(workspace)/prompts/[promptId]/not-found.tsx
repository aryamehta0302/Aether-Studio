import { NotFoundState } from '@/shared/components/dashboard';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { Button } from '@/shared/ui';
import Link from 'next/link';

export default function PromptDetailNotFound() {
  return (
    <ContentWrapper className="flex h-[50vh] items-center justify-center">
      <div className="max-w-md w-full">
        <NotFoundState 
          title="Prompt Not Found" 
          description="The prompt you are looking for does not exist."
        />
        <div className="mt-4 flex justify-center">
          <Button asChild variant="outline">
            <Link href="/prompts">Return to Prompts</Link>
          </Button>
        </div>
      </div>
    </ContentWrapper>
  );
}

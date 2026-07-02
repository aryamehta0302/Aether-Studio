import { NotFoundState } from '@/shared/components/dashboard';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { Button } from '@/shared/ui';
import Link from 'next/link';

export default function ReleaseCenterNotFound() {
  return (
    <ContentWrapper className="flex h-[50vh] items-center justify-center">
      <div className="max-w-md w-full">
        <NotFoundState 
          title="Release Not Found" 
          description="The release or deployment you are looking for does not exist."
        />
        <div className="mt-4 flex justify-center">
          <Button asChild variant="outline">
            <Link href="/releases">Return to Release Center</Link>
          </Button>
        </div>
      </div>
    </ContentWrapper>
  );
}

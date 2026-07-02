import { NotFoundState } from '@/shared/components/dashboard';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { Button } from '@/shared/ui';
import Link from 'next/link';

export default function OverviewNotFound() {
  return (
    <ContentWrapper className="flex h-[50vh] items-center justify-center">
      <div className="max-w-md w-full">
        <NotFoundState 
          title="Workspace Not Found" 
          description="The workspace overview you are looking for does not exist or you don't have access to it."
        />
        <div className="mt-4 flex justify-center">
          <Button asChild variant="outline">
            <Link href="/">Return home</Link>
          </Button>
        </div>
      </div>
    </ContentWrapper>
  );
}

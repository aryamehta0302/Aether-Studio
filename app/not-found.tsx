import Link from 'next/link';

import { EmptyState } from '@/shared/components/dashboard';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl items-center px-6">
      <EmptyState
        title="Page not found"
        description="The requested route does not exist yet in this foundation milestone."
        action={
          <Link className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90" href="/overview">
            Return to overview
          </Link>
        }
      />
    </div>
  );
}

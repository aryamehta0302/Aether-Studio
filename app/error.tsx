'use client';

import { useEffect } from 'react';

import { ErrorState } from '@/shared/components/dashboard';
import { Button } from '@/shared/ui';

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <div className="mx-auto flex min-h-screen max-w-2xl items-center px-6">
          <div className="space-y-6">
            <ErrorState title="Application error" description={error.message} />
            <Button onClick={reset}>Try again</Button>
          </div>
        </div>
      </body>
    </html>
  );
}

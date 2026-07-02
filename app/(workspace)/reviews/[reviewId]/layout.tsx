import type { ReactNode } from 'react';
import { reviewRepository } from '@/features/review-queue/repositories/review.repository';
import { notFound } from 'next/navigation';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';

export default async function ReviewLayout({ children, params }: { children: ReactNode; params: Promise<{ reviewId: string }> }) {
  const { reviewId } = await params;
  const review = await reviewRepository.findById(reviewId);
  if (!review) {
    notFound();
  }

  const tabs = [
    { label: 'Overview', href: `/reviews/${reviewId}/overview` },
    { label: 'Workflow', href: `/reviews/${reviewId}/workflow` },
    { label: 'Comments', href: `/reviews/${reviewId}/comments` },
    { label: 'Activity', href: `/reviews/${reviewId}/activity` },
    { label: 'History', href: `/reviews/${reviewId}/history` },
    { label: 'Settings', href: `/reviews/${reviewId}/settings` }
  ];

  return (
    <ContentWrapper>
      <PageHeader
        title={review.title}
        description={`Review Request: ${review.targetType.replace('_', ' ')}`}
        breadcrumbs={[
          { label: 'Review Queue', href: '/reviews' },
          { label: review.title }
        ]}
        actions={
          <Badge variant="secondary">{review.status}</Badge>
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

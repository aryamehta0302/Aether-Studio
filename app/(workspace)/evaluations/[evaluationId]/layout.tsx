import type { ReactNode } from 'react';
import { evaluationRepository } from '@/features/evaluations/repositories/evaluation.repository';
import { notFound } from 'next/navigation';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';

export default async function EvaluationDetailLayout({ children, params }: { children: ReactNode; params: Promise<{ evaluationId: string }> }) {
  const { evaluationId } = await params;
  const evaluation = await evaluationRepository.findById(evaluationId);
  if (!evaluation) {
    notFound();
  }

  const tabs = [
    { label: 'Overview', href: `/evaluations/${evaluationId}/overview` },
    { label: 'Runs', href: `/evaluations/${evaluationId}/runs` },
    { label: 'Results', href: `/evaluations/${evaluationId}/results` },
    { label: 'Metrics', href: `/evaluations/${evaluationId}/metrics` },
    { label: 'Analytics', href: `/evaluations/${evaluationId}/analytics` },
    { label: 'Settings', href: `/evaluations/${evaluationId}/settings` }
  ];

  return (
    <ContentWrapper>
      <PageHeader
        title={evaluation.name}
        description={`Evaluation suite for benchmarking models and prompts.`}
        breadcrumbs={[
          { label: 'Evaluations', href: '/evaluations' },
          { label: evaluation.name }
        ]}
        actions={
          <Badge variant="secondary">{evaluation.type}</Badge>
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

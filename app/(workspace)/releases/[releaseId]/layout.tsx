import type { ReactNode } from 'react';
import { releaseRepository } from '@/features/release-center/repositories/release.repository';
import { notFound } from 'next/navigation';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';

export default async function ReleaseLayout({ children, params }: { children: ReactNode; params: Promise<{ releaseId: string }> }) {
  const { releaseId } = await params;
  const release = await releaseRepository.findById(releaseId);
  if (!release) {
    notFound();
  }

  const tabs = [
    { label: 'Overview', href: `/releases/${releaseId}/overview` },
    { label: 'Deployments', href: `/releases/${releaseId}/deployments` },
    { label: 'Approvals', href: `/releases/${releaseId}/approvals` },
    { label: 'Artifacts', href: `/releases/${releaseId}/artifacts` },
    { label: 'Rollback', href: `/releases/${releaseId}/rollback` },
    { label: 'Audit Log', href: `/releases/${releaseId}/audit` },
    { label: 'Settings', href: `/releases/${releaseId}/settings` }
  ];

  return (
    <ContentWrapper>
      <PageHeader
        title={release.name}
        description={release.description || 'Enterprise Deployment Artifact'}
        breadcrumbs={[
          { label: 'Release Center', href: '/releases' },
          { label: release.name }
        ]}
        actions={
          <Badge variant="secondary">{release.status}</Badge>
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

import type { ReactNode } from 'react';
import { dashboardRepository } from '@/features/analytics/repositories/dashboard.repository';
import { notFound } from 'next/navigation';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';

export default async function AnalyticsDashboardLayout({ children, params }: { children: ReactNode; params: Promise<{ dashboardId: string }> }) {
  const { dashboardId } = await params;
  const dashboard = await dashboardRepository.findById(dashboardId);
  if (!dashboard) {
    notFound();
  }

  const tabs = [
    { label: 'Overview', href: `/analytics/${dashboardId}/overview` },
    { label: 'Widgets', href: `/analytics/${dashboardId}/widgets` },
    { label: 'Reports', href: `/analytics/${dashboardId}/reports` },
    { label: 'Exports', href: `/analytics/${dashboardId}/exports` },
    { label: 'Settings', href: `/analytics/${dashboardId}/settings` }
  ];

  return (
    <ContentWrapper>
      <PageHeader
        title={dashboard.name}
        description={dashboard.description || 'Enterprise BI Dashboard.'}
        breadcrumbs={[
          { label: 'Analytics', href: '/analytics' },
          { label: dashboard.name }
        ]}
        actions={
          <Badge variant="secondary">v{dashboard.version}</Badge>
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

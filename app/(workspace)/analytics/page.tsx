import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { PageHeader } from '@/shared/components/layout/page-header';
import { DataTable } from '@/shared/components/ui/data-table';
import { dashboardRepository } from '@/features/analytics/repositories/dashboard.repository';
import { BarChart3, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';
import { Badge } from '@/shared/ui';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function AnalyticsListPage() {
  const { workspaceId } = await getActiveWorkspace();
  const dashboards = await dashboardRepository.listAll(workspaceId);

  return (
    <ContentWrapper>
      <PageHeader
        title="Analytics & Governance"
        description="Enterprise business intelligence and observability layer."
        actions={
          <Badge variant="secondary" className="rounded-2xl px-4 py-2 text-sm font-medium">
            <BarChart3 className="mr-2 h-4 w-4" />
            New Dashboard
          </Badge>
        }
      />

      <div className="mt-8">
        <DataTable
          data={dashboards}
          keyExtractor={(d) => d.id}
          emptyTitle="No dashboards created"
          emptyDescription="Build custom widget layouts mapping metrics from any domain."
          columns={[
            {
              header: 'Dashboard',
              cell: (d) => (
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <LayoutDashboard className="h-5 w-5" />
                  </div>
                  <div>
                    <Link href={`/analytics/${d.id}/overview` as Route} className="font-medium hover:underline">
                      {d.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {d._count.widgets} widgets
                    </p>
                  </div>
                </div>
              )
            },
            {
              header: 'Refresh Policy',
              cell: (d) => <Badge variant="outline">{d.refreshPolicy}</Badge>
            },
            {
              header: 'Updated',
              cell: (d) => (
                <span className="text-sm text-muted-foreground">
                  {new Date(d.updatedAt).toLocaleDateString()}
                </span>
              )
            }
          ]}
        />
      </div>
    </ContentWrapper>
  );
}

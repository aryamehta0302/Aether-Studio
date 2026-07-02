import {
  DashboardLayout,
  DashboardGrid,
  DashboardSection,
  MetricCard,
  ActivityCard,
  StatusCard,
  DashboardCard
} from '@/shared/components/dashboard';
import { PageHeader } from '@/shared/components/layout/page-header';
import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { overviewService } from '@/features/overview/services/overview.service';
import { Button } from '@/shared/ui';
import { Settings, Sparkles, Brain, FileSearch, ShieldCheck, Server } from 'lucide-react';
import Link from 'next/link';
import type { Route } from 'next';

export default async function OverviewPage() {
  const summary = await overviewService.getWorkspaceSummary('current-workspace');

  return (
    <ContentWrapper>
      <DashboardLayout>
        <PageHeader 
          title="Workspace Overview" 
          description={`Monitoring ${summary.workspaceName} (${summary.activeEnvironment})`}
          actions={
            <Button asChild variant="outline" className="rounded-2xl">
              <Link href={'/settings' as Route}>
                <Settings className="mr-2 h-4 w-4" />
                Workspace Settings
              </Link>
            </Button>
          }
        />

        <DashboardSection title="Core Metrics">
          <DashboardGrid cols={3}>
            <MetricCard metric={{ ...summary.metrics.assistants, icon: <Sparkles className="h-5 w-5" /> }} />
            <MetricCard metric={{ ...summary.metrics.knowledgeSources, icon: <Brain className="h-5 w-5" /> }} />
            <MetricCard metric={{ ...summary.metrics.evaluations, icon: <ShieldCheck className="h-5 w-5" /> }} />
          </DashboardGrid>
        </DashboardSection>

        <DashboardGrid cols={2} className="lg:grid-cols-[2fr_1fr] items-start">
          <DashboardSection title="Recent Activity">
            <DashboardCard className="h-full">
              <div className="space-y-4">
                {summary.recentActivity.map((activity) => {
                  const iconMap = {
                    assistant: <Sparkles className="h-4 w-4" />,
                    prompt: <FileSearch className="h-4 w-4" />,
                    evaluation: <ShieldCheck className="h-4 w-4" />,
                    deployment: <Server className="h-4 w-4" />,
                    knowledge: <Brain className="h-4 w-4" />
                  };
                  return (
                    <ActivityCard
                      key={activity.id}
                      title={activity.title}
                      description={activity.description}
                      timestamp={activity.timestamp}
                      icon={iconMap[activity.type]}
                    />
                  );
                })}
              </div>
            </DashboardCard>
          </DashboardSection>

          <DashboardSection title="Requires Attention">
            <div className="space-y-4">
              {summary.attentionItems.map((item) => (
                <StatusCard
                  key={item.id}
                  title={item.title}
                  description={item.description}
                  status={item.status}
                  action={
                    item.actionHref && item.actionLabel ? (
                      <Button asChild variant="outline" size="sm" className="w-full">
                        <Link href={item.actionHref as Route}>{item.actionLabel}</Link>
                      </Button>
                    ) : undefined
                  }
                />
              ))}
            </div>
          </DashboardSection>
        </DashboardGrid>
      </DashboardLayout>
    </ContentWrapper>
  );
}

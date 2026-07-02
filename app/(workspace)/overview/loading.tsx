import { ContentWrapper } from '@/shared/components/layout/content-wrapper';
import { DashboardLayout, DashboardGrid, SkeletonCard, DashboardSection } from '@/shared/components/dashboard';

export default function OverviewLoading() {
  return (
    <ContentWrapper>
      <DashboardLayout>
        <div className="border-b border-border pb-5 mb-8">
          <div className="h-8 w-64 animate-pulse rounded-2xl bg-muted/50 mb-2" />
          <div className="h-4 w-96 animate-pulse rounded bg-muted/50" />
        </div>
        
        <DashboardSection title="Core Metrics">
          <DashboardGrid cols={3}>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </DashboardGrid>
        </DashboardSection>

        <DashboardGrid cols={2} className="lg:grid-cols-[2fr_1fr] items-start mt-8">
          <DashboardSection title="Recent Activity">
            <SkeletonCard />
          </DashboardSection>
          <DashboardSection title="Requires Attention">
            <SkeletonCard />
          </DashboardSection>
        </DashboardGrid>
      </DashboardLayout>
    </ContentWrapper>
  );
}

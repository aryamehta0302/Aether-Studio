import { ContentWrapper } from '../layout/content-wrapper';
import { PageHeader } from '../layout/page-header';
import { EmptyState } from '../dashboard/states';

export function FeaturePlaceholder({ feature, description }: { feature: string; description?: string }) {
  return (
    <ContentWrapper>
      <div className="space-y-6 py-6">
        <PageHeader
          title={feature}
          description={description ?? `${feature} will be implemented in a later milestone. This page exists only as a route placeholder.`}
          breadcrumbs={[{ label: 'Workspace', href: '/overview' }, { label: feature }]}
        />
        <EmptyState
          title={`${feature} placeholder`}
          description="Milestone 3 establishes the enterprise workspace shell. Business logic begins in later milestones."
        />
      </div>
    </ContentWrapper>
  );
}

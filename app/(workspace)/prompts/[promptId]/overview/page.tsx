import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { promptRepository } from '@/features/prompt-studio/repositories/prompt.repository';
import { promptVersionRepository } from '@/features/prompt-studio/repositories/prompt-version.repository';
import { notFound } from 'next/navigation';

export default async function PromptOverviewPage({ params }: { params: Promise<{ promptId: string }> }) {
  const { promptId } = await params;
  const prompt = await promptRepository.findById(promptId);
  if (!prompt) notFound();

  const activeVersion = prompt.activeVersionId 
    ? await promptVersionRepository.findById(prompt.activeVersionId) 
    : null;

  return (
    <DashboardLayout>
      <DashboardSection title="Current Active Version" description="The version currently deployed to the Assistant.">
        <DashboardCard>
          {activeVersion ? (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium">v{activeVersion.versionNumber}: {activeVersion.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">Published on {activeVersion.publishedAt?.toLocaleDateString()}</p>
                </div>
              </div>
              <div className="p-4 bg-muted rounded-md overflow-x-auto text-sm font-mono whitespace-pre-wrap">
                {activeVersion.content}
              </div>
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-muted-foreground">No version has been published yet.</p>
            </div>
          )}
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

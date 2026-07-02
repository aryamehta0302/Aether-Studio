import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { promptVersionRepository } from '@/features/prompt-studio/repositories/prompt-version.repository';
import { Button } from '@/shared/ui';

export default async function PromptEditorPage({ params }: { params: Promise<{ promptId: string }> }) {
  // Normally we would allow the user to select which DRAFT version to edit.
  // For this placeholder, we fetch the latest version.
  const latestVersion = await promptVersionRepository.findLatestByPrompt((await params).promptId);

  return (
    <DashboardLayout>
      <DashboardSection title="Editor" description="Edit and refine your prompt content.">
        <DashboardCard>
          {latestVersion ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">
                  Editing v{latestVersion.versionNumber} ({latestVersion.status})
                </span>
                <Button disabled={latestVersion.status !== 'DRAFT'}>Save Draft</Button>
              </div>
              
              {/* In the future this will be replaced with Monaco or CodeMirror */}
              <textarea 
                className="w-full min-h-[400px] font-mono text-sm p-4 bg-muted border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                defaultValue={latestVersion.content}
                disabled={latestVersion.status !== 'DRAFT'}
              />
            </div>
          ) : (
            <p>No draft versions available.</p>
          )}
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}

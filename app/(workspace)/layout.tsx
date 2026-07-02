import type { ReactNode } from 'react';
import { WorkspaceShell } from '@/shared/components/shell';
import { WorkspaceProvider } from '@/core/workspace/provider';
import { getActiveWorkspace } from '@/core/auth/workspace-context';

export default async function WorkspaceLayout({ children }: { children: ReactNode }) {
  const workspaceData = await getActiveWorkspace();

  const initialWorkspace = {
    id: workspaceData.workspaceId,
    name: workspaceData.workspaceName,
    slug: workspaceData.workspaceSlug,
    role: workspaceData.role,
  };

  return (
    <WorkspaceProvider initialWorkspace={initialWorkspace}>
      <WorkspaceShell>{children}</WorkspaceShell>
    </WorkspaceProvider>
  );
}

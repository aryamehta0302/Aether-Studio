import { createContext, useContext } from 'react';
import type { Role } from '@/core/permissions/rbac';

export interface WorkspaceContextValue {
  currentWorkspace: {
    id: string;
    name: string;
    slug: string;
  } | null;
  currentMembership: {
    id: string;
    role: Role;
  } | null;
  workspaces: Array<{
    id: string;
    name: string;
    slug: string;
    role: Role;
  }>;
  isLoading: boolean;
}

export const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}

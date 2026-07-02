'use client';

import { type ReactNode, useMemo } from 'react';
import { WorkspaceContext, type WorkspaceContextValue } from './context';
import type { Role } from '@/core/permissions/rbac';

interface WorkspaceData {
  id: string;
  name: string;
  slug: string;
  role: Role;
}

export function WorkspaceProvider({ 
  children, 
  initialWorkspace 
}: { 
  children: ReactNode;
  initialWorkspace: WorkspaceData;
}) {
  const value = useMemo<WorkspaceContextValue>(() => {
    return {
      currentWorkspace: initialWorkspace,
      currentMembership: { id: 'membership-id', role: initialWorkspace.role },
      workspaces: [initialWorkspace], // In a real app we'd fetch all user's workspaces
      isLoading: false
    };
  }, [initialWorkspace]);

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

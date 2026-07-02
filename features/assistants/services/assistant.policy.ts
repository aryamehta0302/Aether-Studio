import { Role } from '@prisma/client';
import type { Assistant } from '@prisma/client';

export interface PolicyContext {
  userId: string;
  workspaceId: string;
  role: Role;
}

export class AssistantPolicyService {
  canCreate(context: PolicyContext): boolean {
    // Only Admins and AI Engineers can create assistants
    return ['ADMIN', 'AI_ENGINEER'].includes(context.role);
  }

  canUpdate(context: PolicyContext, assistant: Assistant): boolean {
    if (assistant.workspaceId !== context.workspaceId) return false;
    
    // Admins and AI Engineers can update any assistant in the workspace
    if (['ADMIN', 'AI_ENGINEER'].includes(context.role)) return true;
    
    // Creators can update their own assistants
    if (assistant.createdById === context.userId) return true;

    return false;
  }

  canDelete(context: PolicyContext, assistant: Assistant): boolean {
    if (assistant.workspaceId !== context.workspaceId) return false;
    
    // Only Admins can delete assistants globally
    if (context.role === 'ADMIN') return true;

    // AI Engineers can delete their own assistants
    if (context.role === 'AI_ENGINEER' && assistant.createdById === context.userId) return true;

    return false;
  }

  canView(context: PolicyContext, assistant: Assistant): boolean {
    if (assistant.workspaceId !== context.workspaceId) return false;
    
    if (assistant.visibility === 'PRIVATE') {
      return ['ADMIN'].includes(context.role) || assistant.createdById === context.userId;
    }

    return true; // WORKSPACE visibility means anyone in the workspace can view
  }
}

export const assistantPolicyService = new AssistantPolicyService();

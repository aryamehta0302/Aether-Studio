import { Role } from '@prisma/client';
import type { Prompt, PromptVersion } from '@prisma/client';

export interface PolicyContext {
  userId: string;
  workspaceId: string;
  role: Role;
}

export class PromptPolicyService {
  canCreate(context: PolicyContext): boolean {
    return ['ADMIN', 'AI_ENGINEER', 'PROMPT_ENGINEER'].includes(context.role);
  }

  canEdit(context: PolicyContext, prompt: Prompt): boolean {
    if (prompt.workspaceId !== context.workspaceId) return false;
    if (['ADMIN', 'PROMPT_ENGINEER'].includes(context.role)) return true;
    if (prompt.createdById === context.userId) return true;
    return false;
  }

  canEditVersion(context: PolicyContext, version: PromptVersion, prompt: Prompt): boolean {
    if (!this.canEdit(context, prompt)) return false;
    
    // Immutable Check: Only DRAFT versions can be edited.
    if (version.status !== 'DRAFT') return false;
    
    return true;
  }

  canPublish(context: PolicyContext, prompt: Prompt): boolean {
    if (prompt.workspaceId !== context.workspaceId) return false;
    return ['ADMIN', 'AI_ENGINEER', 'PROMPT_ENGINEER'].includes(context.role);
  }

  canView(context: PolicyContext, prompt: Prompt): boolean {
    if (prompt.workspaceId !== context.workspaceId) return false;
    return true;
  }
}

export const promptPolicyService = new PromptPolicyService();

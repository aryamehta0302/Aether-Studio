import { Role } from '@prisma/client';
import type { KnowledgeSource } from '@prisma/client';

export interface PolicyContext {
  userId: string;
  workspaceId: string;
  role: Role;
}

export class KnowledgePolicyService {
  canCreate(context: PolicyContext): boolean {
    // Admins, AI Engineers, and Knowledge Managers can create sources
    return ['ADMIN', 'AI_ENGINEER', 'KNOWLEDGE_MANAGER'].includes(context.role);
  }

  canUpdate(context: PolicyContext, source: KnowledgeSource): boolean {
    if (source.workspaceId !== context.workspaceId) return false;
    
    // Admins and Knowledge Managers can update any source in the workspace
    if (['ADMIN', 'KNOWLEDGE_MANAGER'].includes(context.role)) return true;
    
    // Creators can update their own sources
    if (source.createdById === context.userId) return true;

    return false;
  }

  canDelete(context: PolicyContext, source: KnowledgeSource): boolean {
    if (source.workspaceId !== context.workspaceId) return false;
    
    // Admins and Knowledge Managers can delete sources globally
    if (['ADMIN', 'KNOWLEDGE_MANAGER'].includes(context.role)) return true;

    return false;
  }

  canView(context: PolicyContext, source: KnowledgeSource): boolean {
    if (source.workspaceId !== context.workspaceId) return false;
    // Everyone in the workspace can view knowledge sources
    return true; 
  }

  canSync(context: PolicyContext, source: KnowledgeSource): boolean {
    return this.canUpdate(context, source);
  }
}

export const knowledgePolicyService = new KnowledgePolicyService();

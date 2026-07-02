import type { KnowledgeSource } from '@prisma/client';
import { knowledgeRepository, type CreateKnowledgeInput, type UpdateKnowledgeInput } from '../repositories/knowledge.repository';
import { knowledgePolicyService, type PolicyContext } from './knowledge.policy';
import { knowledgeSyncService } from './knowledge.sync';

function generateSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export class KnowledgeService {
  async createKnowledge(context: PolicyContext, data: Omit<CreateKnowledgeInput, 'slug' | 'workspaceId' | 'createdById'>): Promise<KnowledgeSource> {
    if (!knowledgePolicyService.canCreate(context)) {
      throw new Error('Unauthorized to create knowledge source');
    }

    let slug = generateSlug(data.name);
    let counter = 1;
    let existing = await knowledgeRepository.findBySlug(context.workspaceId, slug);
    
    while (existing) {
      slug = `${generateSlug(data.name)}-${counter}`;
      existing = await knowledgeRepository.findBySlug(context.workspaceId, slug);
      counter++;
    }

    const source = await knowledgeRepository.create({
      ...data,
      slug,
      workspaceId: context.workspaceId,
      createdById: context.userId,
    });

    return source;
  }

  async updateKnowledge(context: PolicyContext, id: string, data: UpdateKnowledgeInput): Promise<KnowledgeSource> {
    const source = await knowledgeRepository.findById(id);
    if (!source) throw new Error('Knowledge source not found');
    
    if (!knowledgePolicyService.canUpdate(context, source)) {
      throw new Error('Unauthorized to update knowledge source');
    }

    return knowledgeRepository.update(id, {
      ...data,
      updatedById: context.userId
    });
  }

  async deleteKnowledge(context: PolicyContext, id: string): Promise<KnowledgeSource> {
    const source = await knowledgeRepository.findById(id);
    if (!source) throw new Error('Knowledge source not found');
    
    if (!knowledgePolicyService.canDelete(context, source)) {
      throw new Error('Unauthorized to delete knowledge source');
    }

    return knowledgeRepository.delete(id);
  }

  async getKnowledge(context: PolicyContext, id: string): Promise<KnowledgeSource> {
    const source = await knowledgeRepository.findById(id);
    if (!source) throw new Error('Knowledge source not found');

    if (!knowledgePolicyService.canView(context, source)) {
      throw new Error('Unauthorized to view knowledge source');
    }

    return source;
  }

  async attachToAssistant(context: PolicyContext, assistantId: string, knowledgeSourceId: string): Promise<void> {
    const source = await knowledgeRepository.findById(knowledgeSourceId);
    if (!source) throw new Error('Knowledge source not found');

    if (!knowledgePolicyService.canUpdate(context, source)) {
      throw new Error('Unauthorized to attach knowledge source');
    }

    await knowledgeRepository.attachAssistant(assistantId, knowledgeSourceId, context.userId);
  }

  async detachFromAssistant(context: PolicyContext, assistantId: string, knowledgeSourceId: string): Promise<void> {
    const source = await knowledgeRepository.findById(knowledgeSourceId);
    if (!source) throw new Error('Knowledge source not found');

    if (!knowledgePolicyService.canUpdate(context, source)) {
      throw new Error('Unauthorized to detach knowledge source');
    }

    await knowledgeRepository.detachAssistant(assistantId, knowledgeSourceId);
  }
}

export const knowledgeService = new KnowledgeService();

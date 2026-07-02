import type { Assistant } from '@prisma/client';
import { assistantRepository, type CreateAssistantInput, type UpdateAssistantInput } from '../repositories/assistant.repository';
import { assistantPolicyService, type PolicyContext } from './assistant.policy';

function generateSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export class AssistantService {
  async createAssistant(context: PolicyContext, data: Omit<CreateAssistantInput, 'slug' | 'workspaceId' | 'createdById' | 'status' | 'updatedById' | 'defaultSystemPromptId' | 'metadata' | 'configuration'>): Promise<Assistant> {
    if (!assistantPolicyService.canCreate(context)) {
      throw new Error('Unauthorized to create assistant');
    }

    let slug = generateSlug(data.name);
    let counter = 1;
    let existing = await assistantRepository.findBySlug(context.workspaceId, slug);
    
    // Simple collision resolution
    while (existing) {
      slug = `${generateSlug(data.name)}-${counter}`;
      existing = await assistantRepository.findBySlug(context.workspaceId, slug);
      counter++;
    }

    return assistantRepository.create({
      ...data,
      slug,
      workspaceId: context.workspaceId,
      createdById: context.userId,
    });
  }

  async updateAssistant(context: PolicyContext, id: string, data: UpdateAssistantInput): Promise<Assistant> {
    const assistant = await assistantRepository.findById(id);
    if (!assistant) throw new Error('Assistant not found');
    
    if (!assistantPolicyService.canUpdate(context, assistant)) {
      throw new Error('Unauthorized to update assistant');
    }

    // If name is changing, we DO NOT automatically change the slug to prevent breaking links.
    // Slug remains immutable unless explicitly requested (which we don't support in this MVP).

    return assistantRepository.update(id, {
      ...data,
      updatedById: context.userId
    });
  }

  async deleteAssistant(context: PolicyContext, id: string): Promise<Assistant> {
    const assistant = await assistantRepository.findById(id);
    if (!assistant) throw new Error('Assistant not found');
    
    if (!assistantPolicyService.canDelete(context, assistant)) {
      throw new Error('Unauthorized to delete assistant');
    }

    return assistantRepository.delete(id);
  }

  async getAssistant(context: PolicyContext, id: string): Promise<Assistant> {
    const assistant = await assistantRepository.findById(id);
    if (!assistant) throw new Error('Assistant not found');

    if (!assistantPolicyService.canView(context, assistant)) {
      throw new Error('Unauthorized to view assistant');
    }

    return assistant;
  }
}

export const assistantService = new AssistantService();

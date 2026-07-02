import type { Prompt } from '@prisma/client';
import { promptRepository, type CreatePromptInput, type UpdatePromptInput } from '../repositories/prompt.repository';
import { promptVersionService } from './prompt.version.service';
import { promptPolicyService, type PolicyContext } from './prompt.policy';

function generateSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export class PromptService {
  async createPrompt(context: PolicyContext, data: Omit<CreatePromptInput, 'slug' | 'workspaceId' | 'createdById'> & { initialContent: string }): Promise<Prompt> {
    if (!promptPolicyService.canCreate(context)) {
      throw new Error('Unauthorized to create prompt');
    }

    let slug = generateSlug(data.name);
    let counter = 1;
    let existing = await promptRepository.findBySlug(context.workspaceId, slug);
    
    while (existing) {
      slug = `${generateSlug(data.name)}-${counter}`;
      existing = await promptRepository.findBySlug(context.workspaceId, slug);
      counter++;
    }

    const { initialContent, ...promptData } = data;

    const prompt = await promptRepository.create({
      ...promptData,
      slug,
      workspaceId: context.workspaceId,
      createdById: context.userId,
    });

    // Create initial v1 draft
    await promptVersionService.createInitialVersion(prompt.id, 'Initial Draft', initialContent, context.userId);

    return prompt;
  }

  async updatePromptMetadata(context: PolicyContext, id: string, data: UpdatePromptInput): Promise<Prompt> {
    const prompt = await promptRepository.findById(id);
    if (!prompt) throw new Error('Prompt not found');
    
    if (!promptPolicyService.canEdit(context, prompt)) {
      throw new Error('Unauthorized to update prompt');
    }

    return promptRepository.update(id, {
      ...data,
      updatedById: context.userId
    });
  }

  async deletePrompt(context: PolicyContext, id: string): Promise<Prompt> {
    const prompt = await promptRepository.findById(id);
    if (!prompt) throw new Error('Prompt not found');
    
    // We reuse canEdit for deletion for simplicity in this milestone
    if (!promptPolicyService.canEdit(context, prompt)) {
      throw new Error('Unauthorized to delete prompt');
    }

    return promptRepository.delete(id);
  }
}

export const promptService = new PromptService();

import { promptVersionRepository } from '../repositories/prompt-version.repository';
import { promptRepository } from '../repositories/prompt.repository';
import { assistantRepository } from '@/features/assistants/repositories/assistant.repository';
import type { PromptVersion } from '@prisma/client';

export class PromptPublishService {
  async publishVersion(versionId: string, userId: string): Promise<PromptVersion> {
    const version = await promptVersionRepository.findById(versionId);
    if (!version) throw new Error('Version not found');
    
    // For now we allow DRAFT or APPROVED to be published.
    if (version.status === 'ARCHIVED') {
      throw new Error('Cannot publish an archived version');
    }

    // 1. Mark version as published
    const published = await promptVersionRepository.markPublished(versionId, userId);

    // 2. Set as active on Prompt
    await promptRepository.update(version.promptId, {
      activeVersionId: versionId,
      updatedById: userId
    });

    // 3. Update the Assistant to point to this published version
    const prompt = await promptRepository.findById(version.promptId);
    if (prompt && prompt.assistantId) {
      // In a real app we would have an update method in assistantRepository that takes AssistantUpdateInput
      // which we will use here.
      await assistantRepository.update(prompt.assistantId, {
        publishedPromptVersionId: versionId
      } as any);
    }

    return published;
  }
}

export const promptPublishService = new PromptPublishService();

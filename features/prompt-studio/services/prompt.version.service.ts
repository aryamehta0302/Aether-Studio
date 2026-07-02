import { promptVersionRepository, type CreatePromptVersionInput } from '../repositories/prompt-version.repository';
import type { PromptVersion } from '@prisma/client';

export class PromptVersionService {
  async createInitialVersion(promptId: string, title: string, content: string, userId: string): Promise<PromptVersion> {
    return promptVersionRepository.create({
      promptId,
      versionNumber: 1,
      title,
      content,
      createdById: userId
    });
  }

  async duplicateVersion(versionId: string, userId: string): Promise<PromptVersion> {
    const original = await promptVersionRepository.findById(versionId);
    if (!original) throw new Error('Original version not found');

    const latest = await promptVersionRepository.findLatestByPrompt(original.promptId);
    const nextVersionNumber = latest ? latest.versionNumber + 1 : 1;

    return promptVersionRepository.create({
      promptId: original.promptId,
      versionNumber: nextVersionNumber,
      title: `${original.title} (Copy)`,
      content: original.content,
      createdById: userId,
      status: 'DRAFT'
    });
  }

  async checkImmutability(versionId: string): Promise<void> {
    const version = await promptVersionRepository.findById(versionId);
    if (!version) throw new Error('Version not found');
    if (version.status !== 'DRAFT') {
      throw new Error('Version is immutable and cannot be updated');
    }
  }
}

export const promptVersionService = new PromptVersionService();

import { PromptVersionStatus, type PromptVersion } from '@prisma/client';
import { promptVersionRepository } from '../repositories/prompt-version.repository';

export class PromptLifecycleService {
  async markReview(id: string, userId: string): Promise<PromptVersion> {
    const version = await promptVersionRepository.findById(id);
    if (!version) throw new Error('Prompt version not found');
    if (version.status !== 'DRAFT') throw new Error(`Cannot transition from ${version.status} to REVIEW`);

    return promptVersionRepository.updateStatus(id, 'REVIEW', userId);
  }

  async markApproved(id: string, userId: string): Promise<PromptVersion> {
    const version = await promptVersionRepository.findById(id);
    if (!version) throw new Error('Prompt version not found');
    if (version.status !== 'REVIEW') throw new Error(`Cannot transition from ${version.status} to APPROVED`);

    return promptVersionRepository.updateStatus(id, 'APPROVED', userId);
  }

  async markArchived(id: string, userId: string): Promise<PromptVersion> {
    const version = await promptVersionRepository.findById(id);
    if (!version) throw new Error('Prompt version not found');
    if (version.status === 'PUBLISHED') throw new Error('Cannot archive an active PUBLISHED version directly.');

    return promptVersionRepository.updateStatus(id, 'ARCHIVED', userId);
  }
}

export const promptLifecycleService = new PromptLifecycleService();

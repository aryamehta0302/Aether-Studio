import { AssistantStatus, type Assistant } from '@prisma/client';
import { assistantRepository } from '../repositories/assistant.repository';

export class AssistantLifecycleService {
  async publish(assistantId: string, userId: string): Promise<Assistant> {
    const assistant = await assistantRepository.findById(assistantId);
    if (!assistant) throw new Error('Assistant not found');
    if (assistant.status !== 'DRAFT' && assistant.status !== 'PAUSED') {
      throw new Error(`Cannot publish assistant from status ${assistant.status}`);
    }

    return assistantRepository.update(assistantId, {
      status: 'ACTIVE',
      updatedById: userId
    });
  }

  async pause(assistantId: string, userId: string): Promise<Assistant> {
    const assistant = await assistantRepository.findById(assistantId);
    if (!assistant) throw new Error('Assistant not found');
    if (assistant.status !== 'ACTIVE') {
      throw new Error(`Cannot pause assistant from status ${assistant.status}`);
    }

    return assistantRepository.update(assistantId, {
      status: 'PAUSED',
      updatedById: userId
    });
  }

  async archive(assistantId: string, userId: string): Promise<Assistant> {
    const assistant = await assistantRepository.findById(assistantId);
    if (!assistant) throw new Error('Assistant not found');
    if (assistant.status === 'ARCHIVED') {
      return assistant;
    }

    return assistantRepository.update(assistantId, {
      status: 'ARCHIVED',
      archivedAt: new Date(),
      updatedById: userId
    });
  }
}

export const assistantLifecycleService = new AssistantLifecycleService();

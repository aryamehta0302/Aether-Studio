import { KnowledgeStatus, KnowledgeSyncStatus, type KnowledgeSource } from '@prisma/client';
import { knowledgeRepository } from '../repositories/knowledge.repository';

export class KnowledgeLifecycleService {
  async markReady(id: string, userId: string): Promise<KnowledgeSource> {
    const source = await knowledgeRepository.findById(id);
    if (!source) throw new Error('Knowledge source not found');
    if (source.status !== 'DRAFT') {
      throw new Error(`Cannot transition to READY from status ${source.status}`);
    }

    return knowledgeRepository.update(id, {
      status: 'READY',
      updatedById: userId
    });
  }

  async markSyncing(id: string, userId: string): Promise<KnowledgeSource> {
    const source = await knowledgeRepository.findById(id);
    if (!source) throw new Error('Knowledge source not found');
    
    return knowledgeRepository.update(id, {
      syncStatus: 'SYNCING',
      updatedById: userId
    });
  }

  async markSynced(id: string, userId: string): Promise<KnowledgeSource> {
    const source = await knowledgeRepository.findById(id);
    if (!source) throw new Error('Knowledge source not found');

    return knowledgeRepository.update(id, {
      syncStatus: 'SYNCED',
      lastSyncedAt: new Date(),
      updatedById: userId
    });
  }

  async markSyncFailed(id: string, error: string, userId: string): Promise<KnowledgeSource> {
    return knowledgeRepository.update(id, {
      syncStatus: 'FAILED',
      lastError: error,
      updatedById: userId
    });
  }

  async archive(id: string, userId: string): Promise<KnowledgeSource> {
    const source = await knowledgeRepository.findById(id);
    if (!source) throw new Error('Knowledge source not found');
    if (source.status === 'ARCHIVED') return source;

    return knowledgeRepository.update(id, {
      status: 'ARCHIVED',
      archivedAt: new Date(),
      updatedById: userId
    });
  }
}

export const knowledgeLifecycleService = new KnowledgeLifecycleService();

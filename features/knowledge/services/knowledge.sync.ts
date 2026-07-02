import { knowledgeLifecycleService } from './knowledge.lifecycle';

export class KnowledgeSyncService {
  async triggerSync(id: string, userId: string): Promise<void> {
    // In Milestone 5, we only orchestrate the state transitions, not the actual indexing/syncing logic.
    await knowledgeLifecycleService.markSyncing(id, userId);
    
    // Simulate background sync job
    setTimeout(async () => {
      try {
        await knowledgeLifecycleService.markSynced(id, userId);
      } catch (e) {
        console.error("Failed mock sync:", e);
      }
    }, 2000);
  }
}

export const knowledgeSyncService = new KnowledgeSyncService();

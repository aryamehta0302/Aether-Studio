import { rollbackRepository } from '../repositories/rollback.repository';

export class ReleaseRollbackService {
  async triggerRollback(deploymentId: string, reason: string) {
    return rollbackRepository.create({
      deploymentId,
      rollbackReason: reason
    });
  }
}

export const releaseRollbackService = new ReleaseRollbackService();

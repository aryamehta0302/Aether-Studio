import { auditRepository } from '../repositories/audit.repository';

export class ReleaseAuditService {
  async logAction(releaseId: string, actorId: string, action: string) {
    return auditRepository.create({
      releaseId,
      actorId,
      action
    });
  }
}

export const releaseAuditService = new ReleaseAuditService();

import { auditRepository } from '../repositories/audit.repository';

export class ReviewAuditService {
  async logEvent(reviewItemId: string, actorId: string, eventType: string, previousState?: any, newState?: any) {
    return auditRepository.create({
      reviewItemId,
      actorId,
      eventType,
      previousState: previousState || null,
      newState: newState || null
    });
  }
}

export const reviewAuditService = new ReviewAuditService();

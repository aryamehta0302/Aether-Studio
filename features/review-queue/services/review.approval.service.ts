import { decisionRepository } from '../repositories/decision.repository';

export class ReviewApprovalService {
  async submitDecision(reviewItemId: string, reviewerId: string, decision: 'APPROVE' | 'REJECT' | 'REQUEST_CHANGES', comment?: string) {
    return decisionRepository.create({
      reviewItemId,
      reviewerId,
      decision,
      comment
    });
  }
}

export const reviewApprovalService = new ReviewApprovalService();

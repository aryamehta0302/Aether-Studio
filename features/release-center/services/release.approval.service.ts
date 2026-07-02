import { approvalRepository } from '../repositories/approval.repository';

export class ReleaseApprovalService {
  async approveDeployment(deploymentId: string, reviewerId: string) {
    return approvalRepository.create({
      deploymentId,
      reviewerId,
      status: 'APPROVE'
    });
  }
}

export const releaseApprovalService = new ReleaseApprovalService();

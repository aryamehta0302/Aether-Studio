import { assignmentRepository } from '../repositories/assignment.repository';

export class ReviewAssignmentService {
  async assignReview(reviewItemId: string, assigneeId: string) {
    return assignmentRepository.create({
      reviewItemId,
      assigneeId,
      status: 'ASSIGNED'
    });
  }
}

export const reviewAssignmentService = new ReviewAssignmentService();

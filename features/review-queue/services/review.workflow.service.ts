import { reviewRepository } from '../repositories/review.repository';

export class ReviewWorkflowService {
  async startWorkflow(reviewItemId: string, workflowId: string) {
    // Hooks for future multi-stage execution engine
    return { status: 'STARTED' };
  }
}

export const reviewWorkflowService = new ReviewWorkflowService();

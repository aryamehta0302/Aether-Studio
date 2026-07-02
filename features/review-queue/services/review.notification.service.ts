export class ReviewNotificationService {
  async notifyAssignee(assignmentId: string) {
    // Abstraction for future delivery hook
  }
  async notifyStatusChange(reviewItemId: string) {
    // Abstraction for future delivery hook
  }
}

export const reviewNotificationService = new ReviewNotificationService();

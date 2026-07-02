import { commentRepository } from '../repositories/comment.repository';

export class ReviewCommentService {
  async addComment(reviewItemId: string, authorId: string, content: string) {
    return commentRepository.create({
      reviewItemId,
      authorId,
      content
    });
  }
}

export const reviewCommentService = new ReviewCommentService();

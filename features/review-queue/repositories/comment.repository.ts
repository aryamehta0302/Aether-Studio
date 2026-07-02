import { PrismaClient, Prisma, type ReviewComment } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateCommentInput = Prisma.ReviewCommentUncheckedCreateInput;

export class CommentRepository {
  async create(data: CreateCommentInput): Promise<ReviewComment> {
    return prisma.reviewComment.create({ data });
  }
}

export const commentRepository = new CommentRepository();

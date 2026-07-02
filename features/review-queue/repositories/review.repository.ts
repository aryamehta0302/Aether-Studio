import { PrismaClient, Prisma, type ReviewItem } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateReviewItemInput = Prisma.ReviewItemUncheckedCreateInput;

export class ReviewRepository {
  async create(data: CreateReviewItemInput): Promise<ReviewItem> {
    return prisma.reviewItem.create({ data });
  }

  async findById(id: string) {
    return prisma.reviewItem.findUnique({
      where: { id },
      include: {
        assignments: true,
        workflow: true,
        createdBy: true,
      }
    });
  }

  async listPending(workspaceId: string) {
    return prisma.reviewItem.findMany({
      where: { 
        workspaceId, 
        status: { in: ['PENDING', 'ASSIGNED', 'IN_PROGRESS'] }
      },
      orderBy: { createdAt: 'desc' },
      include: { assignments: true, createdBy: true }
    });
  }
}

export const reviewRepository = new ReviewRepository();

import { PrismaClient, Prisma, type ReviewAssignment } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateAssignmentInput = Prisma.ReviewAssignmentUncheckedCreateInput;

export class AssignmentRepository {
  async create(data: CreateAssignmentInput): Promise<ReviewAssignment> {
    return prisma.reviewAssignment.create({ data });
  }

  async listForAssignee(assigneeId: string) {
    return prisma.reviewAssignment.findMany({
      where: { assigneeId, status: { in: ['ASSIGNED'] } },
      include: { reviewItem: true }
    });
  }
}

export const assignmentRepository = new AssignmentRepository();

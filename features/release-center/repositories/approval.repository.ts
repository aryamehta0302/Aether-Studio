import { PrismaClient, Prisma, type ReleaseApproval } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateApprovalInput = Prisma.ReleaseApprovalUncheckedCreateInput;

export class ApprovalRepository {
  async create(data: CreateApprovalInput): Promise<ReleaseApproval> {
    return prisma.releaseApproval.create({ data });
  }
}

export const approvalRepository = new ApprovalRepository();

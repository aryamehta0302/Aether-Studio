import { PrismaClient, Prisma, type ReviewDecision } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateDecisionInput = Prisma.ReviewDecisionUncheckedCreateInput;

export class DecisionRepository {
  async create(data: CreateDecisionInput): Promise<ReviewDecision> {
    return prisma.reviewDecision.create({ data });
  }
}

export const decisionRepository = new DecisionRepository();

import { PrismaClient, Prisma, type ReviewWorkflow } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateWorkflowInput = Prisma.ReviewWorkflowUncheckedCreateInput;

export class WorkflowRepository {
  async create(data: CreateWorkflowInput): Promise<ReviewWorkflow> {
    return prisma.reviewWorkflow.create({ data });
  }
}

export const workflowRepository = new WorkflowRepository();

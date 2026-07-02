import { PrismaClient, Prisma, type ConversationStep } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateStepInput = Prisma.ConversationStepUncheckedCreateInput;

export class StepRepository {
  async create(data: CreateStepInput): Promise<ConversationStep> {
    return prisma.conversationStep.create({ data });
  }
}

export const stepRepository = new StepRepository();

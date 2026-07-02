import { PrismaClient, Prisma, type ConversationTrace } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateTraceInput = Prisma.ConversationTraceUncheckedCreateInput;
export type UpdateTraceInput = Prisma.ConversationTraceUncheckedUpdateInput;

export class TraceRepository {
  async create(data: CreateTraceInput): Promise<ConversationTrace> {
    return prisma.conversationTrace.create({ data });
  }

  async update(id: string, data: UpdateTraceInput): Promise<ConversationTrace> {
    return prisma.conversationTrace.update({ where: { id }, data });
  }

  async findById(id: string): Promise<ConversationTrace | null> {
    return prisma.conversationTrace.findUnique({
      where: { id },
      include: { steps: { orderBy: { sequenceNumber: 'asc' } } }
    });
  }
}

export const traceRepository = new TraceRepository();

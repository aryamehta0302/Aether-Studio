import { PrismaClient, Assistant, Prisma } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateAssistantInput = Prisma.AssistantUncheckedCreateInput;
export type UpdateAssistantInput = Prisma.AssistantUncheckedUpdateInput;

export class AssistantRepository {
  async create(data: CreateAssistantInput): Promise<Assistant> {
    return prisma.assistant.create({ data });
  }

  async update(id: string, data: UpdateAssistantInput): Promise<Assistant> {
    return prisma.assistant.update({
      where: { id },
      data: {
        ...data,
        version: { increment: 1 }
      }
    });
  }

  async findById(id: string): Promise<Assistant | null> {
    return prisma.assistant.findUnique({
      where: { id }
    });
  }

  async findBySlug(workspaceId: string, slug: string): Promise<Assistant | null> {
    return prisma.assistant.findUnique({
      where: { workspaceId_slug: { workspaceId, slug } }
    });
  }

  // Explicit listing methods without implicit soft-delete filtering
  async listAll(workspaceId: string): Promise<Assistant[]> {
    return prisma.assistant.findMany({
      where: { workspaceId },
      orderBy: { updatedAt: 'desc' }
    });
  }

  async listActive(workspaceId: string): Promise<Assistant[]> {
    return prisma.assistant.findMany({
      where: { 
        workspaceId,
        status: 'ACTIVE',
        deletedAt: null 
      },
      orderBy: { updatedAt: 'desc' }
    });
  }

  async listArchived(workspaceId: string): Promise<Assistant[]> {
    return prisma.assistant.findMany({
      where: { 
        workspaceId,
        status: 'ARCHIVED'
      },
      orderBy: { updatedAt: 'desc' }
    });
  }

  async delete(id: string): Promise<Assistant> {
    return prisma.assistant.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }
}

export const assistantRepository = new AssistantRepository();

import { PrismaClient, Prisma, type KnowledgeSource, type AssistantKnowledgeLink } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateKnowledgeInput = Prisma.KnowledgeSourceUncheckedCreateInput;
export type UpdateKnowledgeInput = Prisma.KnowledgeSourceUncheckedUpdateInput;

export class KnowledgeRepository {
  async create(data: CreateKnowledgeInput): Promise<KnowledgeSource> {
    return prisma.knowledgeSource.create({ data });
  }

  async update(id: string, data: UpdateKnowledgeInput): Promise<KnowledgeSource> {
    return prisma.knowledgeSource.update({
      where: { id },
      data: {
        ...data,
        version: { increment: 1 }
      }
    });
  }

  async findById(id: string): Promise<KnowledgeSource | null> {
    return prisma.knowledgeSource.findUnique({
      where: { id }
    });
  }

  async findBySlug(workspaceId: string, slug: string): Promise<KnowledgeSource | null> {
    return prisma.knowledgeSource.findUnique({
      where: { workspaceId_slug: { workspaceId, slug } }
    });
  }

  async listActive(workspaceId: string): Promise<KnowledgeSource[]> {
    return prisma.knowledgeSource.findMany({
      where: { 
        workspaceId,
        status: { notIn: ['ARCHIVED'] },
        deletedAt: null
      },
      orderBy: { updatedAt: 'desc' }
    });
  }

  async listArchived(workspaceId: string): Promise<KnowledgeSource[]> {
    return prisma.knowledgeSource.findMany({
      where: { 
        workspaceId,
        status: 'ARCHIVED'
      },
      orderBy: { updatedAt: 'desc' }
    });
  }

  async listAll(workspaceId: string): Promise<KnowledgeSource[]> {
    return prisma.knowledgeSource.findMany({
      where: { workspaceId },
      orderBy: { updatedAt: 'desc' }
    });
  }

  async delete(id: string): Promise<KnowledgeSource> {
    return prisma.knowledgeSource.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }

  // Junction table operations
  async attachAssistant(assistantId: string, knowledgeSourceId: string, attachedById: string): Promise<AssistantKnowledgeLink> {
    return prisma.assistantKnowledgeLink.create({
      data: {
        assistantId,
        knowledgeSourceId,
        attachedById
      }
    });
  }

  async detachAssistant(assistantId: string, knowledgeSourceId: string): Promise<void> {
    await prisma.assistantKnowledgeLink.delete({
      where: {
        assistantId_knowledgeSourceId: {
          assistantId,
          knowledgeSourceId
        }
      }
    });
  }
}

export const knowledgeRepository = new KnowledgeRepository();

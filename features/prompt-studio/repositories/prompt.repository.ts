import { PrismaClient, Prisma, type Prompt } from '@prisma/client';

const prisma = new PrismaClient();

export type CreatePromptInput = Prisma.PromptUncheckedCreateInput;
export type UpdatePromptInput = Prisma.PromptUncheckedUpdateInput;

export class PromptRepository {
  async create(data: CreatePromptInput): Promise<Prompt> {
    return prisma.prompt.create({ data });
  }

  async update(id: string, data: UpdatePromptInput): Promise<Prompt> {
    return prisma.prompt.update({
      where: { id },
      data
    });
  }

  async findById(id: string): Promise<Prompt | null> {
    return prisma.prompt.findUnique({
      where: { id }
    });
  }

  async findBySlug(workspaceId: string, slug: string): Promise<Prompt | null> {
    return prisma.prompt.findUnique({
      where: { workspaceId_slug: { workspaceId, slug } }
    });
  }

  async listActive(workspaceId: string): Promise<Prompt[]> {
    return prisma.prompt.findMany({
      where: { 
        workspaceId,
        deletedAt: null
      },
      orderBy: { updatedAt: 'desc' }
    });
  }

  async listAll(workspaceId: string): Promise<Prompt[]> {
    return prisma.prompt.findMany({
      where: { workspaceId },
      orderBy: { updatedAt: 'desc' }
    });
  }

  async delete(id: string): Promise<Prompt> {
    return prisma.prompt.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }
}

export const promptRepository = new PromptRepository();

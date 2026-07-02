import { PrismaClient, Prisma, type PromptVersion } from '@prisma/client';

const prisma = new PrismaClient();

export type CreatePromptVersionInput = Prisma.PromptVersionUncheckedCreateInput;

export class PromptVersionRepository {
  async create(data: CreatePromptVersionInput): Promise<PromptVersion> {
    return prisma.promptVersion.create({ data });
  }

  async findById(id: string): Promise<PromptVersion | null> {
    return prisma.promptVersion.findUnique({
      where: { id }
    });
  }

  async findLatestByPrompt(promptId: string): Promise<PromptVersion | null> {
    return prisma.promptVersion.findFirst({
      where: { promptId },
      orderBy: { versionNumber: 'desc' }
    });
  }

  async listByPrompt(promptId: string): Promise<PromptVersion[]> {
    return prisma.promptVersion.findMany({
      where: { promptId },
      orderBy: { versionNumber: 'desc' }
    });
  }

  async updateStatus(id: string, status: any, userId: string): Promise<PromptVersion> {
    return prisma.promptVersion.update({
      where: { id },
      data: { status }
    });
  }

  async markPublished(id: string, userId: string): Promise<PromptVersion> {
    return prisma.promptVersion.update({
      where: { id },
      data: { 
        status: 'PUBLISHED',
        publishedAt: new Date(),
        publishedById: userId
      }
    });
  }
}

export const promptVersionRepository = new PromptVersionRepository();

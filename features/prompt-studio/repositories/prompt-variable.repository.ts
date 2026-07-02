import { PrismaClient, Prisma, type PromptVariable } from '@prisma/client';

const prisma = new PrismaClient();

export type CreatePromptVariableInput = Prisma.PromptVariableUncheckedCreateInput;
export type UpdatePromptVariableInput = Prisma.PromptVariableUncheckedUpdateInput;

export class PromptVariableRepository {
  async create(data: CreatePromptVariableInput): Promise<PromptVariable> {
    return prisma.promptVariable.create({ data });
  }

  async update(id: string, data: UpdatePromptVariableInput): Promise<PromptVariable> {
    return prisma.promptVariable.update({
      where: { id },
      data
    });
  }

  async findById(id: string): Promise<PromptVariable | null> {
    return prisma.promptVariable.findUnique({
      where: { id }
    });
  }

  async listByPrompt(promptId: string): Promise<PromptVariable[]> {
    return prisma.promptVariable.findMany({
      where: { promptId },
      orderBy: { name: 'asc' }
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.promptVariable.delete({
      where: { id }
    });
  }
}

export const promptVariableRepository = new PromptVariableRepository();

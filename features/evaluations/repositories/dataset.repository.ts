import { PrismaClient, Prisma, type EvaluationDataset } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateDatasetInput = Prisma.EvaluationDatasetUncheckedCreateInput;
export type CreateDatasetItemInput = Prisma.EvaluationDatasetItemUncheckedCreateInput;

export class DatasetRepository {
  async create(data: CreateDatasetInput): Promise<EvaluationDataset> {
    return prisma.evaluationDataset.create({ data });
  }

  async listAll(workspaceId: string): Promise<EvaluationDataset[]> {
    return prisma.evaluationDataset.findMany({
      where: { workspaceId },
      orderBy: { createdAt: 'desc' }
    });
  }

  async createItem(data: CreateDatasetItemInput) {
    return prisma.evaluationDatasetItem.create({ data });
  }

  async getItems(datasetId: string) {
    return prisma.evaluationDatasetItem.findMany({
      where: { datasetId },
      orderBy: { createdAt: 'asc' }
    });
  }
}

export const datasetRepository = new DatasetRepository();

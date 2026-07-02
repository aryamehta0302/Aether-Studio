import { datasetRepository } from '../repositories/dataset.repository';

export class EvaluationDatasetService {
  async createDataset(workspaceId: string, name: string, description?: string) {
    return datasetRepository.create({
      workspaceId,
      name,
      description,
      createdById: 'mock-user-id'
    });
  }
}

export const evaluationDatasetService = new EvaluationDatasetService();

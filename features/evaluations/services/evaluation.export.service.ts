export class EvaluationExportService {
  async exportDataset(datasetId: string, format: 'json' | 'csv') {
    // Architecture hook for data egress
    return { data: 'mock-export' };
  }
}

export const evaluationExportService = new EvaluationExportService();

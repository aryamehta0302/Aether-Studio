export class ConversationExportService {
  async exportTrace(traceId: string, format: 'json' | 'csv' = 'json') {
    // Architecture hook for Datadog APM, LangSmith, etc export
    return { status: 'mock-export' };
  }
}

export const conversationExportService = new ConversationExportService();

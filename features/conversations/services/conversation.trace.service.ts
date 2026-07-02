import { traceRepository, type CreateTraceInput, type UpdateTraceInput } from '../repositories/trace.repository';
import { stepRepository, type CreateStepInput } from '../repositories/step.repository';

export class ConversationTraceService {
  async startTrace(data: CreateTraceInput) {
    // Architecture hook for OpenTelemetry span creation
    return traceRepository.create({ ...data, status: 'RUNNING' });
  }

  async addStep(traceId: string, data: Omit<CreateStepInput, 'traceId'>) {
    return stepRepository.create({ traceId, ...data });
  }

  async endTrace(id: string, data: UpdateTraceInput) {
    // Architecture hook for OpenTelemetry span ending
    return traceRepository.update(id, { ...data, status: 'COMPLETED' });
  }
}

export const conversationTraceService = new ConversationTraceService();

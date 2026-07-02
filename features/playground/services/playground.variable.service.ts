import { playgroundVariableSetRepository } from '../repositories/playground-variable.repository';

export class PlaygroundVariableService {
  async setVariables(sessionId: string, variables: Record<string, any>) {
    const existing = await playgroundVariableSetRepository.findBySession(sessionId);
    if (existing) {
      return playgroundVariableSetRepository.update(existing.id, { variables });
    }
    return playgroundVariableSetRepository.create({
      sessionId,
      variables
    });
  }

  async getVariables(sessionId: string) {
    const set = await playgroundVariableSetRepository.findBySession(sessionId);
    return set ? set.variables : {};
  }
}

export const playgroundVariableService = new PlaygroundVariableService();

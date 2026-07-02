import { environmentRepository } from '../repositories/environment.repository';

export class ReleaseEnvironmentService {
  async listEnvironments(workspaceId: string) {
    return environmentRepository.list(workspaceId);
  }
}

export const releaseEnvironmentService = new ReleaseEnvironmentService();

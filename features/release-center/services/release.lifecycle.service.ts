import { releaseRepository } from '../repositories/release.repository';

export class ReleaseLifecycleService {
  async createRelease(workspaceId: string, name: string, createdById: string) {
    return releaseRepository.create({
      workspaceId,
      name,
      createdById,
      status: 'DRAFT'
    });
  }
}

export const releaseLifecycleService = new ReleaseLifecycleService();

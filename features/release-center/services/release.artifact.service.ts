import { artifactRepository } from '../repositories/artifact.repository';
import type { ReleaseTargetType } from '@prisma/client';

export class ReleaseArtifactService {
  async linkArtifact(releaseId: string, targetType: ReleaseTargetType, targetId: string) {
    return artifactRepository.create({
      releaseId,
      targetType,
      // Extrapolate based on enum logic here
    });
  }
}

export const releaseArtifactService = new ReleaseArtifactService();

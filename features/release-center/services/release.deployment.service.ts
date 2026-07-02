import { deploymentRepository } from '../repositories/deployment.repository';

export class ReleaseDeploymentService {
  async executeDeployment(releaseVersionId: string, environmentId: string) {
    return deploymentRepository.create({
      releaseVersionId,
      environmentId,
      status: 'PENDING'
    });
  }
}

export const releaseDeploymentService = new ReleaseDeploymentService();

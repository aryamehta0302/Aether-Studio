'use server';

import { revalidatePath } from 'next/cache';
import { CreateDeploymentSchema, type CreateDeploymentData } from '../schemas/release.schema';
import { releaseDeploymentService } from '../services/release.deployment.service';

export async function submitDeploymentAction(data: CreateDeploymentData) {
  const parsed = CreateDeploymentSchema.parse(data);

  const deployment = await releaseDeploymentService.executeDeployment(
    parsed.releaseVersionId,
    parsed.environmentId
  );
  
  revalidatePath('/releases');
  return deployment;
}

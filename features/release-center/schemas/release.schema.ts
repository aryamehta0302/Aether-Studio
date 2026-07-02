import { z } from 'zod';

export const CreateDeploymentSchema = z.object({
  releaseVersionId: z.string().uuid(),
  environmentId: z.string().uuid(),
});

export type CreateDeploymentData = z.infer<typeof CreateDeploymentSchema>;

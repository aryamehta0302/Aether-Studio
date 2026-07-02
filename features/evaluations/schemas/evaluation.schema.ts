import { z } from 'zod';

export const CreateEvaluationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(64),
  datasetId: z.string().uuid(),
  assistantId: z.string().uuid().optional().nullable(),
  promptVersionId: z.string().uuid().optional().nullable(),
  type: z.enum(['AUTOMATED', 'HUMAN', 'HYBRID']).default('AUTOMATED')
});

export type CreateEvaluationData = z.infer<typeof CreateEvaluationSchema>;

import { z } from 'zod';

export const CreateReviewDecisionSchema = z.object({
  decision: z.enum(['APPROVE', 'REJECT', 'REQUEST_CHANGES']),
  comment: z.string().optional()
});

export type CreateReviewDecisionData = z.infer<typeof CreateReviewDecisionSchema>;

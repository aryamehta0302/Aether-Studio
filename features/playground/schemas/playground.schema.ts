import { z } from 'zod';

export const CreatePlaygroundSessionSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(64),
  assistantId: z.string().uuid().optional().nullable(),
  promptVersionId: z.string().uuid().optional().nullable(),
  executionMode: z.enum(['CHAT', 'COMPLETION', 'AGENT', 'BATCH', 'TOOL_CALL']).default('CHAT')
});

export type CreatePlaygroundSessionData = z.infer<typeof CreatePlaygroundSessionSchema>;

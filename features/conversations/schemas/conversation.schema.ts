import { z } from 'zod';

export const CreateConversationSchema = z.object({
  assistantId: z.string().uuid().optional().nullable(),
  promptVersionId: z.string().uuid().optional().nullable(),
  evaluationId: z.string().uuid().optional().nullable(),
  playgroundSessionId: z.string().uuid().optional().nullable(),
  requestId: z.string().optional().nullable(),
  sessionId: z.string().optional().nullable()
});

export type CreateConversationData = z.infer<typeof CreateConversationSchema>;

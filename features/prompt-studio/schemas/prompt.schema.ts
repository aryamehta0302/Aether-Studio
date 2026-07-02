import { z } from 'zod';

export const CreatePromptSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(64),
  description: z.string().max(500).optional().nullable(),
  assistantId: z.string().uuid(),
  initialContent: z.string().min(1, 'Prompt content is required')
});

export const UpdatePromptSchema = z.object({
  name: z.string().min(2).max(64).optional(),
  description: z.string().max(500).optional().nullable(),
});

export type CreatePromptData = z.infer<typeof CreatePromptSchema>;
export type UpdatePromptData = z.infer<typeof UpdatePromptSchema>;

import { z } from 'zod';
import { AssistantStatus, AssistantVisibility } from '@prisma/client';

export const CreateAssistantSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(64, 'Name must be at most 64 characters'),
  description: z.string().max(500, 'Description must be at most 500 characters').optional().nullable(),
  modelProvider: z.string().min(1, 'Model provider is required'),
  model: z.string().min(1, 'Model is required'),
  defaultTemperature: z.number().min(0).max(2).default(0.7),
  defaultMaxTokens: z.number().min(1).max(32000).default(2048),
  visibility: z.nativeEnum(AssistantVisibility).default('WORKSPACE')
});

export const UpdateAssistantSchema = CreateAssistantSchema.partial().extend({
  status: z.nativeEnum(AssistantStatus).optional()
});

export type CreateAssistantData = z.infer<typeof CreateAssistantSchema>;
export type UpdateAssistantData = z.infer<typeof UpdateAssistantSchema>;

import { z } from 'zod';
import { KnowledgeSourceType, KnowledgeStatus, KnowledgeSyncStatus } from '@prisma/client';

export const CreateKnowledgeSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(64, 'Name must be at most 64 characters'),
  description: z.string().max(500, 'Description must be at most 500 characters').optional().nullable(),
  sourceType: z.nativeEnum(KnowledgeSourceType),
  configuration: z.any().optional(), // In production, this would be validated per-sourceType using discriminator
});

export const UpdateKnowledgeSchema = CreateKnowledgeSchema.partial().extend({
  status: z.nativeEnum(KnowledgeStatus).optional(),
  syncStatus: z.nativeEnum(KnowledgeSyncStatus).optional(),
});

export type CreateKnowledgeData = z.infer<typeof CreateKnowledgeSchema>;
export type UpdateKnowledgeData = z.infer<typeof UpdateKnowledgeSchema>;

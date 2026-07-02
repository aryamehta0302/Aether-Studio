'use server';

import { revalidatePath } from 'next/cache';
import { CreateKnowledgeSchema, UpdateKnowledgeSchema, type CreateKnowledgeData, type UpdateKnowledgeData } from '../schemas/knowledge.schema';
import { knowledgeService } from '../services/knowledge.service';
import { knowledgeLifecycleService } from '../services/knowledge.lifecycle';
import { Role } from '@prisma/client';
import { createSupabaseServerClient } from '@/core/supabase/server';

async function getAuthContext() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  // Hardcode for now, normally fetched from the user's active membership
  return {
    userId: user.id,
    workspaceId: 'mock-workspace-id', 
    role: 'ADMIN' as Role
  };
}

export async function createKnowledgeAction(data: CreateKnowledgeData) {
  const parsed = CreateKnowledgeSchema.parse(data);
  const context = await getAuthContext();

  const source = await knowledgeService.createKnowledge(context, {
    ...parsed,
    description: parsed.description ?? null,
    configuration: parsed.configuration ?? null
  });
  
  revalidatePath('/knowledge');
  return source;
}

export async function updateKnowledgeAction(id: string, data: UpdateKnowledgeData) {
  const parsed = UpdateKnowledgeSchema.parse(data);
  const context = await getAuthContext();

  const source = await knowledgeService.updateKnowledge(context, id, {
    ...parsed,
    description: parsed.description ?? undefined,
    configuration: parsed.configuration ?? undefined
  });
  
  revalidatePath('/knowledge');
  revalidatePath(`/knowledge/${id}`);
  return source;
}

export async function archiveKnowledgeAction(id: string) {
  const context = await getAuthContext();
  const source = await knowledgeLifecycleService.archive(id, context.userId);
  revalidatePath('/knowledge');
  revalidatePath(`/knowledge/${id}`);
  return source;
}

export async function deleteKnowledgeAction(id: string) {
  const context = await getAuthContext();
  const source = await knowledgeService.deleteKnowledge(context, id);
  revalidatePath('/knowledge');
  return source;
}

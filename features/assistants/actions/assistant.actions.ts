'use server';

import { revalidatePath } from 'next/cache';
import { CreateAssistantSchema, UpdateAssistantSchema, type CreateAssistantData, type UpdateAssistantData } from '../schemas/assistant.schema';
import { assistantService } from '../services/assistant.service';
import { assistantLifecycleService } from '../services/assistant.lifecycle';
// In a real app we'd get this from the session
import { Role } from '@prisma/client';
import { createSupabaseServerClient } from '@/core/supabase/server';

async function getAuthContext() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  // Hardcode for now, normally fetched from the user's active membership
  return {
    userId: user.id,
    workspaceId: 'mock-workspace-id', // TODO: Get from active workspace context (cookies)
    role: 'ADMIN' as Role
  };
}

export async function createAssistantAction(data: CreateAssistantData) {
  const parsed = CreateAssistantSchema.parse(data);
  const context = await getAuthContext();

  const assistant = await assistantService.createAssistant(context, {
    ...parsed,
    description: parsed.description ?? null
  });
  
  revalidatePath('/assistants');
  return assistant;
}

export async function updateAssistantAction(id: string, data: UpdateAssistantData) {
  const parsed = UpdateAssistantSchema.parse(data);
  const context = await getAuthContext();

  const assistant = await assistantService.updateAssistant(context, id, {
    ...parsed,
    description: parsed.description ?? undefined
  });
  
  revalidatePath('/assistants');
  revalidatePath(`/assistants/${id}`);
  return assistant;
}

export async function archiveAssistantAction(id: string) {
  const context = await getAuthContext();
  const assistant = await assistantLifecycleService.archive(id, context.userId);
  revalidatePath('/assistants');
  revalidatePath(`/assistants/${id}`);
  return assistant;
}

export async function deleteAssistantAction(id: string) {
  const context = await getAuthContext();
  const assistant = await assistantService.deleteAssistant(context, id);
  revalidatePath('/assistants');
  return assistant;
}

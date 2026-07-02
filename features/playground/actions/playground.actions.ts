'use server';

import { revalidatePath } from 'next/cache';
import { CreatePlaygroundSessionSchema, type CreatePlaygroundSessionData } from '../schemas/playground.schema';
import { playgroundService } from '../services/playground.service';
import { createSupabaseServerClient } from '@/core/supabase/server';

async function getAuthContext() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  return {
    userId: user.id,
    workspaceId: 'mock-workspace-id'
  };
}

export async function createPlaygroundSessionAction(data: CreatePlaygroundSessionData) {
  const parsed = CreatePlaygroundSessionSchema.parse(data);
  const context = await getAuthContext();

  const session = await playgroundService.createSession({
    ...parsed,
    workspaceId: context.workspaceId,
    createdById: context.userId
  });
  
  revalidatePath('/playground');
  return session;
}

export async function runPlaygroundExecutionAction(sessionId: string, userMessage: string, provider: string, model: string) {
  const execution = await playgroundService.runChatExecution(sessionId, userMessage, provider, model);
  revalidatePath(`/playground/${sessionId}/messages`);
  revalidatePath(`/playground/${sessionId}/executions`);
  return execution;
}

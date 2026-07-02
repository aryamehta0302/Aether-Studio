'use server';

import { revalidatePath } from 'next/cache';
import { CreatePromptSchema, type CreatePromptData } from '../schemas/prompt.schema';
import { promptService } from '../services/prompt.service';
import { promptVersionService } from '../services/prompt.version.service';
import { promptPublishService } from '../services/prompt.publish.service';
import { Role } from '@prisma/client';
import { createSupabaseServerClient } from '@/core/supabase/server';

async function getAuthContext() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  return {
    userId: user.id,
    workspaceId: 'mock-workspace-id', 
    role: 'ADMIN' as Role
  };
}

export async function createPromptAction(data: CreatePromptData) {
  const parsed = CreatePromptSchema.parse(data);
  const context = await getAuthContext();

  const prompt = await promptService.createPrompt(context, parsed);
  
  revalidatePath('/prompts');
  return prompt;
}

export async function duplicatePromptVersionAction(versionId: string) {
  const context = await getAuthContext();
  const version = await promptVersionService.duplicateVersion(versionId, context.userId);
  revalidatePath(`/prompts/${version.promptId}/versions`);
  return version;
}

export async function publishPromptVersionAction(versionId: string) {
  const context = await getAuthContext();
  const version = await promptPublishService.publishVersion(versionId, context.userId);
  revalidatePath(`/prompts/${version.promptId}/versions`);
  revalidatePath(`/prompts/${version.promptId}/overview`);
  return version;
}

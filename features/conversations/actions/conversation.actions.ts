'use server';

import { revalidatePath } from 'next/cache';
import { CreateConversationSchema, type CreateConversationData } from '../schemas/conversation.schema';
import { conversationRepository } from '../repositories/conversation.repository';
import { createSupabaseServerClient } from '@/core/supabase/server';

async function getAuthContext() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  return {
    userId: user.id,
    workspaceId: 'mock-workspace-id' // Temporarily mocked
  };
}

export async function createConversationAction(data: CreateConversationData) {
  const parsed = CreateConversationSchema.parse(data);
  const context = await getAuthContext();

  const conversation = await conversationRepository.create({
    ...parsed,
    workspaceId: context.workspaceId
  });
  
  revalidatePath('/conversations');
  return conversation;
}

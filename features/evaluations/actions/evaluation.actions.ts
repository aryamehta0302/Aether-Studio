'use server';

import { revalidatePath } from 'next/cache';
import { CreateEvaluationSchema, type CreateEvaluationData } from '../schemas/evaluation.schema';
import { evaluationService } from '../services/evaluation.service';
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

export async function createEvaluationAction(data: CreateEvaluationData) {
  const parsed = CreateEvaluationSchema.parse(data);
  const context = await getAuthContext();

  const evaluation = await evaluationService.createEvaluation({
    ...parsed,
    workspaceId: context.workspaceId,
    createdById: context.userId
  });
  
  revalidatePath('/evaluations');
  return evaluation;
}

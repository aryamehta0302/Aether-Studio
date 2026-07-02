'use server';

import { revalidatePath } from 'next/cache';
import { CreateReviewDecisionSchema, type CreateReviewDecisionData } from '../schemas/review.schema';
import { reviewApprovalService } from '../services/review.approval.service';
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

export async function submitReviewDecisionAction(reviewItemId: string, data: CreateReviewDecisionData) {
  const parsed = CreateReviewDecisionSchema.parse(data);
  const context = await getAuthContext();

  const decision = await reviewApprovalService.submitDecision(
    reviewItemId,
    context.userId,
    parsed.decision,
    parsed.comment
  );
  
  revalidatePath(`/reviews/${reviewItemId}`);
  revalidatePath('/reviews');
  return decision;
}

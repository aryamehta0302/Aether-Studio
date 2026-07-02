'use server';

import { revalidatePath } from 'next/cache';
import { CreateDashboardSchema, type CreateDashboardData } from '../schemas/analytics.schema';
import { dashboardRepository } from '../repositories/dashboard.repository';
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

export async function createDashboardAction(data: CreateDashboardData) {
  const parsed = CreateDashboardSchema.parse(data);
  const context = await getAuthContext();

  const slug = parsed.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const dashboard = await dashboardRepository.create({
    ...parsed,
    slug,
    workspaceId: context.workspaceId,
    createdById: context.userId
  });
  
  revalidatePath('/analytics');
  return dashboard;
}

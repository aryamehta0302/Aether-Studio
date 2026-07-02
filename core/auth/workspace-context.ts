import { createSupabaseServerClient } from '@/core/supabase/server';
import { prisma } from '@/core/database/prisma';
import { redirect } from 'next/navigation';

import { cache } from 'react';

/**
 * Resolves the current user's active workspace from the database.
 * 
 * This is the canonical way to get the workspace context in Server Components.
 * It authenticates the user via Supabase, then looks up their first membership.
 * 
 * If the user is not authenticated or has no workspace, it redirects.
 */
export const getActiveWorkspace = cache(async () => {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/sign-in');
  }

  const membership = await prisma.membership.findFirst({
    where: { profileId: user.id },
    include: { workspace: true },
    orderBy: { createdAt: 'asc' },
  });

  if (!membership) {
    // User exists in auth but has no workspace — edge case
    // For now, redirect to sign-in. In a full app, this would go to an onboarding page.
    redirect('/sign-in');
  }

  return {
    workspaceId: membership.workspace.id,
    workspaceSlug: membership.workspace.slug,
    workspaceName: membership.workspace.name,
    profileId: user.id,
    role: membership.role,
  };
});

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

import { environment } from '@/core/config/env';

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    environment.NEXT_PUBLIC_SUPABASE_URL,
    environment.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Can be ignored if middleware is refreshing user sessions.
          }
        },
      },
    }
  );
}

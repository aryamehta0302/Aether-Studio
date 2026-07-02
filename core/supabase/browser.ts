import { createBrowserClient } from '@supabase/ssr';

import { environment } from '@/core/config/env';

export function createSupabaseBrowserClient() {
  return createBrowserClient(
    environment.NEXT_PUBLIC_SUPABASE_URL,
    environment.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

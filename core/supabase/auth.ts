import { createSupabaseBrowserClient } from './browser';
import { createSupabaseServerClient } from './server';

export function createSupabaseAuthPlaceholder() {
  return {
    browser: createSupabaseBrowserClient(),
    server: createSupabaseServerClient(),
    signIn: async () => undefined,
    signOut: async () => undefined
  };
}

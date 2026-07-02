import { createSupabaseBrowserClient } from './browser';
import { createSupabaseServerClient } from './server';

export function createSupabaseStorageClient(context: 'browser' | 'server' = 'server') {
  return context === 'browser' ? createSupabaseBrowserClient() : createSupabaseServerClient();
}

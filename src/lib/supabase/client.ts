import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

/**
 * Client-side Supabase client
 * Use this in Client Components (with 'use client' directive)
 * This creates a singleton instance for browser use
 */
export function createBrowserClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
  }

  return createClient<Database>(supabaseUrl, supabaseKey);
}

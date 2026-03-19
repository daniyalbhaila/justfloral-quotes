/**
 * Supabase client utilities
 *
 * Usage:
 * - Server Components: import { createServerClient } from '@/lib/supabase'
 * - Client Components: import { createBrowserClient } from '@/lib/supabase/client'
 * - Admin operations: import { createAdminClient } from '@/lib/supabase/server'
 */

export { createServerClient, createAdminClient } from './server';
export { createBrowserClient } from './client';
export type { Database, Tables, TablesInsert, TablesUpdate } from './types';

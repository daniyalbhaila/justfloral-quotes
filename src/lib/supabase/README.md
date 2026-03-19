# Supabase Client Utilities

This directory contains the Supabase client setup with full TypeScript support.

## Files

- `server.ts` - Server-side clients (Server Components, API routes, Server Actions)
- `client.ts` - Browser client (Client Components)
- `types.ts` - Auto-generated TypeScript types from database schema
- `index.ts` - Convenient exports

## Usage Examples

### Server Components

```tsx
import { createServerClient } from '@/lib/supabase';

export default async function ClientsPage() {
  const supabase = createServerClient();

  const { data: clients } = await supabase
    .from('clients')
    .select('*')
    .order('created_at', { ascending: false });

  return <div>{/* render clients */}</div>;
}
```

### Client Components

```tsx
'use client';

import { createBrowserClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';

export function ServiceCatalog() {
  const [items, setItems] = useState([]);
  const supabase = createBrowserClient();

  useEffect(() => {
    supabase
      .from('service_catalog')
      .select('*')
      .eq('is_active', true)
      .then(({ data }) => setItems(data || []));
  }, []);

  return <div>{/* render catalog items */}</div>;
}
```

### API Routes (Admin)

```tsx
import { createAdminClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const supabase = createAdminClient();

  // Admin operations with service role key
  const { data, error } = await supabase
    .from('bookings')
    .insert({ /* ... */ });

  return NextResponse.json({ data, error });
}
```

### TypeScript Types

```tsx
import type { Tables, TablesInsert } from '@/lib/supabase';

// Row type (for reading data)
type Client = Tables<'clients'>;

// Insert type (for creating new records)
type NewClient = TablesInsert<'clients'>;

// Usage
const newClient: NewClient = {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '555-1234'
};
```

## Regenerating Types

When the database schema changes, regenerate types with:

```bash
# Using Supabase MCP (if available)
# Types will be automatically generated

# Or manually using Supabase CLI
npx supabase gen types typescript --project-id apbdabrevzfxoghattej > src/lib/supabase/types.ts
```

## Environment Variables

Required in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=your_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key  # Only for admin operations
```

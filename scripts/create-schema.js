const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL');
  process.exit(1);
}

if (!supabaseServiceKey) {
  console.error('\n⚠️  Missing SUPABASE_SERVICE_ROLE_KEY in .env.local');
  console.error('\nTo run migrations, you need the service role key from:');
  console.error('https://supabase.com/dashboard/project/YOUR_PROJECT/settings/api\n');
  console.error('Add it to .env.local as:');
  console.error('SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here\n');
  process.exit(1);
}

// Use service role key for admin operations
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function createSchema() {
  console.log('Creating database schema using service role key...\n');

  const migrationPath = path.join(__dirname, '../supabase/migrations/20260318_initial_schema.sql');
  const sql = fs.readFileSync(migrationPath, 'utf8');

  console.log('SQL file loaded. Execute this SQL in your Supabase SQL Editor:\n');
  console.log('https://supabase.com/dashboard/project/apbdabrevzfxoghattej/sql/new\n');
  console.log('Or save to clipboard and paste in the SQL Editor.\n');
  console.log('='.repeat(80));
  console.log(sql);
  console.log('='.repeat(80));

  console.log('\nAfter running the SQL, verify with: node scripts/list-db-tables.js\n');
}

createSchema().catch(console.error);

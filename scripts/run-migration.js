const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function runMigration() {
  console.log('Running database migration...\n');

  const migrationPath = path.join(__dirname, '../supabase/migrations/20260318_initial_schema.sql');
  const sql = fs.readFileSync(migrationPath, 'utf8');

  // Split SQL into individual statements
  const statements = sql
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0 && !s.startsWith('--'));

  console.log(`Found ${statements.length} SQL statements to execute\n`);

  for (let i = 0; i < statements.length; i++) {
    const statement = statements[i];

    // Skip comments
    if (statement.startsWith('--')) continue;

    console.log(`Executing statement ${i + 1}/${statements.length}...`);

    const { data, error } = await supabase.rpc('exec_sql', { sql_query: statement + ';' });

    if (error) {
      console.error(`Error on statement ${i + 1}:`, error.message);
      console.error('Statement:', statement.substring(0, 100) + '...');

      // Try to continue with other statements
      continue;
    }

    console.log(`✓ Statement ${i + 1} completed`);
  }

  console.log('\n✓ Migration completed!\n');

  // Verify tables were created
  console.log('Verifying tables...\n');
  const tables = ['clients', 'bookings', 'events', 'event_items', 'service_catalog', 'payments', 'email_logs', 'settings'];

  for (const table of tables) {
    const { count, error } = await supabase
      .from(table)
      .select('*', { count: 'exact', head: true });

    if (error) {
      console.log(`✗ ${table}: ${error.message}`);
    } else {
      console.log(`✓ ${table}: exists (${count} rows)`);
    }
  }
}

runMigration().catch(console.error);

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function listTables() {
  console.log('Connecting to Supabase...\n');
  console.log('URL:', supabaseUrl);

  // Query to get all tables in the public schema
  const { data, error } = await supabase
    .from('information_schema.tables')
    .select('table_name')
    .eq('table_schema', 'public');

  if (error) {
    console.error('Error fetching tables:', error.message);

    // Try alternative approach - query the pg_catalog
    console.log('\nTrying alternative query...\n');

    const { data: tables, error: err } = await supabase.rpc('get_tables');

    if (err) {
      console.error('Alternative query also failed:', err.message);
      console.log('\nNo tables found or insufficient permissions.');
      console.log('The database might be empty or you need to create the schema first.');
      return;
    }

    console.log('Tables:', tables);
    return;
  }

  if (!data || data.length === 0) {
    console.log('No tables found in the database.');
    console.log('The database schema has not been created yet.');
    return;
  }

  console.log('Tables in database:');
  data.forEach(table => {
    console.log(`  - ${table.table_name}`);
  });
}

listTables().catch(console.error);

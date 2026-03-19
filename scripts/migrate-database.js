const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const dbPassword = process.env.SUPABASE_DB_PASS;

if (!supabaseUrl || !dbPassword) {
  console.error('Missing required environment variables');
  console.error('Required: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_DB_PASS');
  process.exit(1);
}

// Extract project ID from Supabase URL
const projectId = supabaseUrl.replace('https://', '').replace('.supabase.co', '');

// Construct PostgreSQL connection string
const connectionString = `postgresql://postgres:${dbPassword}@db.${projectId}.supabase.co:5432/postgres`;

async function runMigration() {
  const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
  });

  try {
    console.log('Connecting to PostgreSQL database...\n');
    await client.connect();
    console.log('✓ Connected successfully!\n');

    const migrationPath = path.join(__dirname, '../supabase/migrations/20260318_initial_schema.sql');
    const sql = fs.readFileSync(migrationPath, 'utf8');

    console.log('Running migration...\n');
    await client.query(sql);
    console.log('✓ Migration completed successfully!\n');

    // Verify tables were created
    console.log('Verifying tables...\n');
    const result = await client.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);

    console.log('Created tables:');
    result.rows.forEach(row => {
      console.log(`  ✓ ${row.table_name}`);
    });

    console.log('\n✓ Database schema is ready!\n');

  } catch (error) {
    console.error('Error running migration:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

runMigration();

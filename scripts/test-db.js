require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Error: SUPABASE_URL or SUPABASE_ANON_KEY missing in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  console.log('Connecting to:', supabaseUrl);
  
  // Try to fetch one row from profiles (even if it's empty, it tests the connection/table existence)
  const { data, error } = await supabase.from('profiles').select('*').limit(1);

  if (error) {
    console.error('❌ Connection failed:', error.message);
    if (error.message.includes('relation "public.profiles" does not exist')) {
      console.log('💡 Hint: You need to run the SQL script in the Supabase SQL Editor first!');
    }
  } else {
    console.log('✅ Connection successful! Supabase is responding.');
    console.log('Data received (empty array is fine):', data);
  }
}

testConnection();

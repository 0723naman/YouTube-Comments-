import { createClient } from '@supabase/supabase-js';

// Using the provided keys directly for the client-side app
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dfuzrvtjaluvupfzoqwl.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_DiuScJgA8tdQxsb2LXQm4A_OLN2_1iM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
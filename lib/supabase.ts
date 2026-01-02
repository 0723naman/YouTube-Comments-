import { createClient } from '@supabase/supabase-js';

// In browser environments (ESM), process is not defined. 
// We use the hardcoded keys provided for this client-side application.
const supabaseUrl = 'https://dfuzrvtjaluvupfzoqwl.supabase.co';
const supabaseAnonKey = 'sb_publishable_DiuScJgA8tdQxsb2LXQm4A_OLN2_1iM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
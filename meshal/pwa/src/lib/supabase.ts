import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://cgoxwkuxxsuykivapkvd.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_2QABbngK6MenOZi-T4Ebwg_AtVRKtOg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  }
});

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://hsrrlopubdnfjkholrkd.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_LLApMrmVc5L1SXLiC2Yh1w_bPRldscG';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  }
});

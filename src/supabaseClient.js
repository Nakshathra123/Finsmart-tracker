import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://osorvdbzcdukuyxuubpq.supabase.co';
const supabaseAnonKey = 'sb_publishable_NHx8iulnONXIE4Cnjea76w_E5orNBjQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
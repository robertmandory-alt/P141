import { createClient } from '@supabase/supabase-js';

// --- Supabase Configuration ---
const supabaseUrl: string | undefined = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey: string | undefined = import.meta.env.VITE_SUPABASE_ANON_KEY;
// --------------------------------------------------------------------

// Configuration validation
if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Supabase configuration is missing");
    throw new Error("Supabase URL and Anon Key are required");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

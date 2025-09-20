import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnoneKey = import.meta.env.VITE_SUPABASE_ANONE_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnoneKey);

import { createClient } from '@supabase/supabase-js';

// Get the environment variables from your .env file
// NOTE: Use 'VITE_...' prefix if you created your project with Vite.
// Use 'REACT_APP_...' prefix if you created your project with create-react-app.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || process.env.REACT_APP_SUPABASE_ANON_KEY;

// Check if keys are loaded (helpful for debugging)
if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Supabase environment variables are missing! Check your .env.local file.");
}

// Create and export the Supabase client instance
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
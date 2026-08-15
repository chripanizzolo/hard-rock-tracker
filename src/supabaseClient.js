import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://clmywyhsughtnrfnlqdh.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNsbXl3eWhzdWdodG5yZm5scWRoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY3MzMxMTYsImV4cCI6MjEwMjMwOTExNn0._oUNdc-DXBRgKAKDU4e0v-242XIvScxzts2hfC26pSM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
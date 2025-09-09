// src/services/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://zywgnaonfhpplgknfwft.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5d2duYW9uZmhwcGxna25md2Z0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMTY5NjcsImV4cCI6MjA3MTc5Mjk2N30.tWyhBj85B5LynlLH09yypbBEnFq_1LSId_c4IE-pi6s';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

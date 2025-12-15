import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://byeszvmgotcmoiozmrqq.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5ZXN6dm1nb3RjbW9pb3ptcnFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU3NjA3NDYsImV4cCI6MjA4MTMzNjc0Nn0.Dm8B6CV1Y4gibYnK9wf5da2Px06hE0yekgxDYQ1TioU';

export const supabase = createClient(supabaseUrl, supabaseKey);
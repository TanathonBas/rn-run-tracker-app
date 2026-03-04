import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xiflfpjvmyntrgobuyqo.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhpZmxmcGp2bXludHJnb2J1eXFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI1OTkwNDksImV4cCI6MjA4ODE3NTA0OX0.UfHy05KekWEE5dD4ggPPh0JX6RhxkUA2FMZsDfgSRmQ";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

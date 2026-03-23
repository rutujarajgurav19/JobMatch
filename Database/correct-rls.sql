-- ✅ FIXED CONTACTS RLS - Copy ALL and run in Supabase Dashboard > SQL Editor
-- Solves 42601 "only WITH CHECK expression allowed for INSERT" + 42501 RLS violation.

-- 1. Drop ALL existing policies FIRST
DROP POLICY IF EXISTS "Public insert contacts" ON contacts;
DROP POLICY IF EXISTS "Allow all inserts" ON contacts;
DROP POLICY IF EXISTS "Allow admin reads" ON contacts;
DROP POLICY IF EXISTS "Users can view own contacts" ON contacts;
DROP POLICY IF EXISTS "Allow anon/public INSERT contacts" ON contacts;

-- 2. Table schema (safe, user_id nullable)
CREATE TABLE IF NOT EXISTS contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. RLS RESET
ALTER TABLE contacts DISABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- 4. INSERT POLICY CORRECTED (no USING for INSERT)
CREATE POLICY "Allow public INSERT contacts" ON contacts 
FOR INSERT TO anon, authenticated 
WITH CHECK (true);

-- 5. Service role full access
CREATE POLICY "Service role full access" ON contacts 
FOR ALL TO service_role 
USING (true) WITH CHECK (true);

-- 6. Auth read own
CREATE POLICY "Users read own contacts" ON contacts 
FOR SELECT TO authenticated 
USING (auth.uid()::uuid = user_id);

-- 7. VERIFY
SELECT tablename, policyname, cmd, roles FROM pg_policies WHERE tablename='contacts';

-- 8. FINAL TEST (run last)
INSERT INTO contacts (name, email, subject, message) 
VALUES ('Fixed Test', 'test@supabase.com', '42601 Fixed', 'Public insert works!') RETURNING *;

-- Run ALL → See test row → Contact form will work!


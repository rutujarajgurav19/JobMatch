-- ULTIMATE RLS FIX - Copy ALL & Run in Supabase SQL Editor

-- == CONTACTS ==
ALTER TABLE contacts DISABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ON contacts;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all inserts" ON contacts FOR INSERT TO anon, authenticated, service_role USING (true) WITH CHECK (true);
CREATE POLICY "Allow admin reads" ON contacts FOR SELECT TO service_role USING (true);

-- == FEEDBACK ==
ALTER TABLE feedback DISABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS ON feedback;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all inserts" ON feedback FOR INSERT TO anon, authenticated, service_role USING (true) WITH CHECK (true);
CREATE POLICY "Allow admin reads" ON feedback FOR SELECT TO service_role USING (true);

-- == VERIFY ==
SELECT tablename, policyname, roles, cmd FROM pg_policies 
WHERE tablename IN ('contacts','feedback');

-- == TEST INSERT ==
INSERT INTO contacts (name,email,subject,message) VALUES ('Supabase Test','test@supabase.com','RLS Test','This should work!');
SELECT * FROM contacts ORDER BY created_at DESC LIMIT 1;


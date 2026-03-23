-- Final Policy (No ALTER needed)
-- Run in Supabase SQL Editor

-- Delete all existing storage policies
DROP POLICY IF EXISTS "Auth upload resumes" ON storage.objects;
DROP POLICY IF EXISTS "Public resume view" ON storage.objects;
DROP POLICY IF EXISTS "Give anon users access to JPG images in folder i5g8va_0" ON storage.objects;
DROP POLICY IF EXISTS "Give anon users access to JPG images in folder i5g8va_1" ON storage.objects;

-- Add universal resume policies
CREATE POLICY "Resumes INSERT" ON storage.objects 
FOR INSERT WITH CHECK (
  bucket_id = 'resumes'
);

CREATE POLICY "Resumes SELECT" ON storage.objects 
FOR SELECT USING (
  bucket_id = 'resumes'
);

-- Verify
SELECT policyname, roles, cmd FROM pg_policies WHERE tablename = 'objects' AND schemaname = 'storage';

-- Test upload now works!


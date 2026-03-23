-- Company Profiles Database Schema + Data + Policies (No Logo)
-- Run this in Supabase SQL Editor AFTER mvp_all_data.sql

-- 1. Drop if exists
DROP TABLE IF EXISTS employer_profiles CASCADE;

-- 2. Create table (no logo_url field)
CREATE TABLE employer_profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  company_size TEXT NOT NULL CHECK (company_size IN ('1-10', '11-50', '51-200', '201+')),
  industry TEXT NOT NULL,
  website TEXT,
  description TEXT,
  location TEXT NOT NULL,
  hiring_contact TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Enable RLS
ALTER TABLE employer_profiles ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies
CREATE POLICY "Employers own profile" ON employer_profiles
FOR ALL USING (auth.uid()::uuid = user_id);

CREATE POLICY "Public read profiles" ON employer_profiles
FOR SELECT USING (true);

-- 5. Sample Data
INSERT INTO employer_profiles (user_id, company_name, company_size, industry, website, description, location, hiring_contact) VALUES
((SELECT id FROM users WHERE email = 'employer1@jobmatch.com'), 'TechCorp', '51-200', 'Software Development', 'https://techcorp.com', 'Leading software company.', 'New York, NY', 'hr@techcorp.com'),
((SELECT id FROM users WHERE email = 'employer2@jobmatch.com'), 'StartupXYZ', '11-50', 'SaaS', 'https://startupxyz.com', 'Fast-growing SaaS startup.', 'San Francisco, CA', 'jobs@startupxyz.com');

-- Verify
SELECT COUNT(*) as profiles_created FROM employer_profiles;


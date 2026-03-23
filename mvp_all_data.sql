-- ONE FINAL SQL FILE FOR ALL MVP DATA + SCHEMA

-- 1. Schema
DROP TABLE IF EXISTS profiles CASCADE;
DROP TABLE IF EXISTS applications CASCADE;
DROP TABLE IF EXISTS jobs CASCADE;
DROP TABLE IF EXISTS users CASCADE;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('job_seeker', 'employer', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id UUID REFERENCES users(id),
  employer_name TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  skills TEXT[],
  experience_required INTEGER DEFAULT 0,
  location TEXT,
  salary INTEGER,
  type TEXT DEFAULT 'full-time' CHECK (type IN ('full-time', 'part-time', 'contract', 'remote')),
  posted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);

CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  cover_letter TEXT,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'shortlisted', 'rejected'))
);

CREATE TABLE profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  skills TEXT[],
  experience INTEGER DEFAULT 0,
  location TEXT,
  bio TEXT,
  desired_role TEXT,
  resume_url TEXT,
  education JSONB,
  certifications TEXT[],
  languages TEXT[],
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Employers (login employer1@jobmatch.com / pass123)
INSERT INTO users (name, email, role) VALUES 
('TechCorp HR', 'employer1@jobmatch.com', 'employer'),
('Startup HR', 'employer2@jobmatch.com', 'employer');

-- 3. Seekers (login seeker1@jobmatch.com / pass123)
INSERT INTO users (name, email, role) VALUES 
('John Doe', 'seeker1@jobmatch.com', 'job_seeker'),
('Jane Smith', 'seeker2@jobmatch.com', 'job_seeker');

-- 4. Admin
INSERT INTO users (name, email, role) VALUES 
('Admin', 'admin@jobmatch.com', 'admin');

-- 5. 5 Jobs
INSERT INTO jobs (employer_id, employer_name, title, description, skills, experience_required, location, salary, type) VALUES
((SELECT id FROM users WHERE email = 'employer1@jobmatch.com'), 'TechCorp', 'Senior Frontend Developer', 'React job portal', ARRAY['React', 'TypeScript', 'Tailwind'], 3, 'Remote', 120000, 'full-time'),
((SELECT id FROM users WHERE email = 'employer1@jobmatch.com'), 'TechCorp', 'Backend Engineer', 'Node/Supabase APIs', ARRAY['Node.js', 'Supabase'], 4, 'NYC', 130000, 'full-time'),
((SELECT id FROM users WHERE email = 'employer2@jobmatch.com'), 'Startup', 'Full Stack Developer', 'End-to-end web', ARRAY['React', 'Node', 'Supabase'], 2, 'SF', 110000, 'full-time'),
((SELECT id FROM users WHERE email = 'employer1@jobmatch.com'), 'TechCorp', 'DevOps', 'CI/CD pipelines', ARRAY['Docker', 'AWS'], 5, 'Remote', 140000, 'contract'),
((SELECT id FROM users WHERE email = 'employer2@jobmatch.com'), 'Startup', 'UI Designer', 'Job portal designs', ARRAY['Figma', 'Tailwind'], 1, 'Remote', 90000, 'part-time');

-- 6. Profiles
INSERT INTO profiles (user_id, skills, experience, location, bio, desired_role) VALUES
((SELECT id FROM users WHERE email = 'seeker1@jobmatch.com'), ARRAY['React', 'TS'], 3, 'Remote', 'Frontend dev', 'Senior Dev'),
((SELECT id FROM users WHERE email = 'seeker2@jobmatch.com'), ARRAY['Node', 'React'], 2, 'SF', 'Fullstack', 'Fullstack Dev'),
((SELECT id FROM users WHERE email = 'employer1@jobmatch.com'), ARRAY['Recruiting'], 10, 'NYC', 'HR', 'Employer');

-- 7. Apps
INSERT INTO applications (job_id, user_id, cover_letter, status) VALUES
((SELECT id FROM jobs LIMIT 1), (SELECT id FROM users WHERE email = 'seeker1@jobmatch.com'), 'Interested!', 'pending'),
((SELECT id FROM jobs LIMIT 1 OFFSET 1), (SELECT id FROM users WHERE email = 'seeker2@jobmatch.com'), 'Perfect match', 'shortlisted');

-- Verify
SELECT 'Ready! Users:' || (SELECT COUNT(*) FROM users) || ' Jobs:' || (SELECT COUNT(*) FROM jobs) AS status;


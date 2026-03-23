# Supabase Setup Guide

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create an account
2. Click "New Project"
3. Fill in your project details and wait for it to be set up

## 2. Get Your Project Credentials

1. Go to your project dashboard
2. Click on "Settings" → "API"
3. Copy your Project URL and anon/public key

## 3. Configure Environment Variables

1. Copy `.env.example` to `.env`
2. Fill in your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 4. Create Database Tables

Run these SQL commands in your Supabase SQL Editor:

### Users Table
```sql
-- Drop the existing table if it exists (be careful with this in production!)
DROP TABLE IF EXISTS users CASCADE;

-- Recreate with correct schema
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('job_seeker', 'employer', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS and add policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all users" ON users FOR SELECT USING (true);
CREATE POLICY "Users can insert their own record" ON users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own record" ON users FOR UPDATE USING (auth.uid() = id);
```

### Jobs Table
```sql
CREATE TABLE jobs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  employer_id UUID REFERENCES users(id),
  employer_name TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  skills TEXT[],
  experience_required INTEGER DEFAULT 0,
  location TEXT,
  salary INTEGER,
  type TEXT DEFAULT 'full-time' CHECK (type IN ('full-time', 'part-time', 'contract', 'freelance')),
  posted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);
```

### Applications Table
```sql
CREATE TABLE applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  cover_letter TEXT,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewed', 'accepted', 'rejected'))
);
```

### Profiles Table
```sql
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
```

### Profiles Table Schema

```sql
-- Complete profiles table schema with all fields
CREATE TABLE profiles (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  skills TEXT[], -- Array of skill strings
  experience INTEGER DEFAULT 0, -- Years of experience
  location TEXT, -- Location string
  bio TEXT, -- Biography text
  desired_role TEXT, -- Desired job role
  resume_url TEXT, -- URL to uploaded resume file
  education JSONB, -- JSON array of education objects: [{"degree": "BS Computer Science", "university": "Stanford", "year": 2020}]
  certifications TEXT[], -- Array of certification strings
  languages TEXT[], -- Array of language strings
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Example education JSONB structure:
-- [
--   {
--     "degree": "Bachelor of Science in Computer Science",
--     "university": "Stanford University",
--     "year": 2020
--   },
--   {
--     "degree": "Master of Science in Software Engineering",
--     "university": "MIT",
--     "year": 2022
--   }
-- ]

-- Example certifications array: ["AWS Certified Solutions Architect", "Google Cloud Professional Developer"]
-- Example languages array: ["English", "Spanish", "French"]
```

### Update Existing Profiles Table (if already created)
If you already have the profiles table created, run this SQL to add the new columns:

```sql
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS resume_url TEXT;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS education JSONB;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS certifications TEXT[];
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS languages TEXT[];
```

## 5. Create Storage Bucket for Resumes

Your application uses Supabase Storage for resume uploads. You need to create a storage bucket called 'resumes':

1. Go to your Supabase Dashboard → Storage
2. Click "Create bucket"
3. Enter bucket name: `resumes`
4. Set bucket to **Public** (this allows public access to resume files via URLs)
5. Click "Create bucket"

### Storage Policies (Optional but Recommended)

To control access to the resumes bucket, you can create policies:

1. Go to Storage → resumes → Policies
2. Create a policy for SELECT (allow public read):
   - Policy name: `Public read access`
   - Allowed operation: SELECT
   - Policy definition: `true` (allows anyone to read)
3. Create a policy for INSERT (allow authenticated users to upload):
   - Policy name: `Authenticated users can upload`
   - Allowed operation: INSERT
   - Policy definition: `auth.role() = 'authenticated'`

**Note**: If you set the bucket to public, the SELECT policy above is not strictly necessary, but it's good practice to define explicit policies.

## 6. Insert Admin User

To create an admin user, you need to insert into both auth.users and users table. Since auth.users is managed by Supabase Auth, you can create the admin user through the Supabase Dashboard or use the following approach:

### Option 1: Manual Creation via Dashboard (Recommended)
1. Go to Supabase Dashboard → Authentication → Users
2. Click "Add user"
3. Enter email: `admin@jobmatch.com`
4. Enter password: `admin123` (or your preferred password)
5. Set "Auto confirm user" to true
6. Click "Create user"
7. **Important**: After creating the user, click on the user in the list to view details and copy the "User ID" (UUID) from the user details page. This is the actual ID from the `auth.users` table.

Then run this SQL to add the admin to your users table. **Critical**: Replace `'YOUR_ACTUAL_USER_ID_HERE'` with the exact User ID you copied from the dashboard. Do not use a made-up UUID - it must match the ID from `auth.users`:

```sql
INSERT INTO users (id, name, email, role, created_at)
VALUES ('YOUR_ACTUAL_USER_ID_HERE', 'Admin User', 'admin@jobmatch.com', 'admin', NOW());
```

**Example** (replace with your actual UUID from the dashboard):
```sql
INSERT INTO users (id, name, email, role, created_at)
VALUES ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Admin User', 'admin@jobmatch.com', 'admin', NOW());
```

**Note**: The foreign key constraint requires the ID to exist in `auth.users` first. If you get a foreign key error, double-check that you're using the correct User ID from the Authentication → Users page.

### Option 3: Register via App (Easiest)
For development, you can register the admin user directly through your application:

1. Go to your app's registration page
2. Select "Admin" from the role tabs
3. Enter:
   - Email: `admin@jobmatch.com`
   - Password: `admin123`
   - Name: `Admin User`
4. Click register

This will automatically create both the auth user and the users table record with admin role.

### Option 2: Using SQL (for development only)
For development purposes, you can temporarily disable RLS and insert directly:

```sql
-- Temporarily disable RLS for users table
ALTER TABLE users DISABLE ROW LEVEL SECURITY;

-- Insert admin user (this creates a record in users table, but auth.users needs to be handled separately)
-- Note: This won't create the auth user. For testing, register the admin through your app or dashboard.

-- Re-enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
```

**Important**: For production, always create admin users through proper authentication flows and never disable RLS.

## 6. Enable Row Level Security (Optional but Recommended)

For production, enable RLS and create policies:

```sql
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY "Users can view all users" ON users
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own record" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own record" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Jobs table policies
CREATE POLICY "Users can view all jobs" ON jobs
  FOR SELECT USING (true);

CREATE POLICY "Employers can create jobs" ON jobs
  FOR INSERT WITH CHECK (auth.uid() = employer_id);

CREATE POLICY "Employers can update their own jobs" ON jobs
  FOR UPDATE USING (auth.uid() = employer_id);

CREATE POLICY "Employers can delete their own jobs" ON jobs
  FOR DELETE USING (auth.uid() = employer_id);

-- Applications table policies
CREATE POLICY "Users can view applications for their jobs" ON applications
  FOR SELECT USING (
    auth.uid() IN (
      SELECT employer_id FROM jobs WHERE id = job_id
    ) OR auth.uid() = user_id
  );

CREATE POLICY "Users can apply for jobs" ON applications
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own applications" ON applications
  FOR UPDATE USING (auth.uid() = user_id);

-- Profiles table policies
CREATE POLICY "Users can view their own profile" ON profiles
  FOR ALL USING (auth.uid() = user_id);
```

## 6. Test the Setup

1. Start your development server: `npm run dev`
2. Try registering a new user
3. Fill out a job seeker profile
4. Check your Supabase dashboard to see if data is being saved

## Troubleshooting

- **Connection Issues**: Make sure your `.env` file is in the root directory and Vite is restarted
- **Table Errors**: Double-check your SQL syntax and table relationships
- **Permission Errors**: Ensure your anon key has the right permissions in Supabase
- **Rate Limiting**: For development testing, set rate limits to high values (e.g., 1000 requests per hour) in Authentication → Rate Limits. Supabase doesn't allow 0, so use a large number like 1000 for unlimited-like behavior during development. Remember to set appropriate limits for production!
- **Email Confirmation**: For development, disable email confirmation in Authentication → Settings → Enable email confirmations = false. This allows users to be automatically signed in after registration.
- **RLS Issues**: If getting 401/406 errors on user operations, temporarily disable RLS for the users table: `ALTER TABLE users DISABLE ROW LEVEL SECURITY;` Remember to re-enable RLS and create proper policies for production.
- **406 Errors on User Queries**: If you get 406 errors when querying users (like getUserByEmail), it might be RLS blocking anonymous queries. Try disabling RLS temporarily: `ALTER TABLE users DISABLE ROW LEVEL SECURITY;`
- **Rate Limit Errors (429)**: If getting "email rate limit exceeded", disable signup rate limiting in Authentication → Rate Limits → set "Signup" to 0 (unlimited) for development.

## Development Testing Without Rate Limits

If you're hitting rate limits during development, you can temporarily disable them:

1. Go to your Supabase Dashboard
2. Navigate to Authentication → Rate Limits
3. Set "Signup" limit to 0 (unlimited)
4. Test your registration functionality
5. **Important**: Re-enable rate limiting before deploying to production

## Migration from Firebase

If you're migrating from Firebase:

1. Export your data from Firebase
2. Transform the data to match Supabase schema
3. Import data using Supabase's import tools or custom scripts
4. Update your application code (already done in this setup)
5. Test thoroughly before going live

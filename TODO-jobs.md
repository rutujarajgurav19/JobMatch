# Fix FeaturedJobs Real DB Integration

## Information Gathered
FeaturedJobs uses mockJobs, JobDetails uses Context.jobs from Supabase.

## Plan
Edit FeaturedJobs.tsx: use useJobPortal().jobs.slice(0,3)

## Steps
- [x] Edit FeaturedJobs.tsx
- [ ] Test landing -> job details flow


# Fix Contacts RLS Insert Error

Status: SQL fixed for 42601 error - rerun in Supabase

## Steps:

- [x] **Step 1**: Update `src/lib/supabaseServices.ts` - conditionally insert `user_id` only if provided (omit for public forms)
- [x] **Step 2**: Update `correct-rls.sql` - comprehensive RLS policy: drop existing, enable RLS, allow anon INSERT with CHECK(true), service_role SELECT
- [ ] **Step 3**: User runs `correct-rls.sql` in Supabase Dashboard → SQL Editor → Run
- [ ] **Step 4**: Test contact form - submit should succeed, no 42501 error
- [ ] **Step 5**: Verify in Supabase → Table Editor → contacts - new row with null user_id
- [ ] **Done**: Mark complete, attempt_completion

**Next action**: Editing files per plan.


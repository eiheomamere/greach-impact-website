-- ============================================================================
-- GREACH IMPACT ACADEMY - SECURITY, RLS PERFORMANCE & BLOG EXCERPTS MIGRATION (v6)
-- 1. Backfills empty blog_posts summaries/excerpts from canonical posts.json.
-- 2. Moves SECURITY DEFINER helper is_super_admin() to non-exposed schema 'private'
--    and drops exposed public.is_admin() / public.is_super_admin() (fixes lint 0029).
-- 3. Consolidates all 8 duplicate permissive RLS policies (fixes lint 0006).
-- 4. Adds explicit service_role-only policies on 4 internal tables (fixes lint 0008).
-- ============================================================================

-- 1. Backfill empty blog summaries/excerpts
UPDATE public.blog_posts SET summary = 'I used to freeze up every time I saw a spreadsheet. Here is the exact 3-step process I used to go from terrified beginner to professional analyst.', excerpt = 'I used to freeze up every time I saw a spreadsheet. Here is the exact 3-step process I used to go from terrified beginner to professional analyst.' WHERE id = '1' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'You don''t need to be a computer scientist to understand your numbers. Here is why developing a ''data eye'' is the single most valuable skill for a business owner today.', excerpt = 'You don''t need to be a computer scientist to understand your numbers. Here is why developing a ''data eye'' is the single most valuable skill for a business owner today.' WHERE id = '2' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Good intentions aren''t enough—you need numbers to back them up. Here is how we use simple Excel tracking to ensure every donation and grant reaches the right hands.', excerpt = 'Good intentions aren''t enough—you need numbers to back them up. Here is how we use simple Excel tracking to ensure every donation and grant reaches the right hands.' WHERE id = '3' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'I built dashboards for over 20 companies this year. These 5 Power BI features consistently make the biggest impression on clients and stakeholders.', excerpt = 'I built dashboards for over 20 companies this year. These 5 Power BI features consistently make the biggest impression on clients and stakeholders.' WHERE id = '4' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'If you are manually copying and pasting data, you are wasting your life. Here is one keyboard trick that completely revolutionized my daily workflow.', excerpt = 'If you are manually copying and pasting data, you are wasting your life. Here is one keyboard trick that completely revolutionized my daily workflow.' WHERE id = '5' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Tech tutorials love to show off complex code. But as a data analyst, your real job is not to write code—it''s to solve business problems. Here is the difference.', excerpt = 'Tech tutorials love to show off complex code. But as a data analyst, your real job is not to write code—it''s to solve business problems. Here is the difference.' WHERE id = '6' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = '80% of data analysis is actually just cleaning the data. Here is my go-to, no-nonsense workflow for taking a messy spreadsheet and making it report-ready.', excerpt = '80% of data analysis is actually just cleaning the data. Here is my go-to, no-nonsense workflow for taking a messy spreadsheet and making it report-ready.' WHERE id = '7' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Tracking inventory used to require endless Excel files. This is how I helped a logistics company cut their tracking time by 80% using Power BI.', excerpt = 'Tracking inventory used to require endless Excel files. This is how I helped a logistics company cut their tracking time by 80% using Power BI.' WHERE id = '8' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'The STAR method is great, but most data analysts fail because they don''t structure their answers correctly. Here is the ''Data STAR'' framework I teach.', excerpt = 'The STAR method is great, but most data analysts fail because they don''t structure their answers correctly. Here is the ''Data STAR'' framework I teach.' WHERE id = '9' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Don''t make your manager read a table of numbers—show them the highlights. Conditional formatting is the best way to draw attention to what actually matters.', excerpt = 'Don''t make your manager read a table of numbers—show them the highlights. Conditional formatting is the best way to draw attention to what actually matters.' WHERE id = '10' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'A question I get asked every single day. Here is the honest, unfiltered truth about where to invest your time as a beginner data analyst.', excerpt = 'A question I get asked every single day. Here is the honest, unfiltered truth about where to invest your time as a beginner data analyst.' WHERE id = '11' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'When I hire data analysts, I don''t look at their CV. I look at the dashboard they built for the interview. Here is how to create one that makes them say ''Yes.''', excerpt = 'When I hire data analysts, I don''t look at their CV. I look at the dashboard they built for the interview. Here is how to create one that makes them say ''Yes.''' WHERE id = '12' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'I used to dread cleaning spreadsheets. Then I discovered Power Query, and it literally cut my processing time by 90%. Here is my favorite feature.', excerpt = 'I used to dread cleaning spreadsheets. Then I discovered Power Query, and it literally cut my processing time by 90%. Here is my favorite feature.' WHERE id = '13' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Data doesn''t lie, but people do—sometimes by accident. Here are the most common mistakes that lead to bad analysis, and how to avoid them.', excerpt = 'Data doesn''t lie, but people do—sometimes by accident. Here are the most common mistakes that lead to bad analysis, and how to avoid them.' WHERE id = '14' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Your data is only as powerful as your ability to tell the story behind it. Here is how I choose the right chart for the right message in Power BI.', excerpt = 'Your data is only as powerful as your ability to tell the story behind it. Here is how I choose the right chart for the right message in Power BI.' WHERE id = '15' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Tech changes fast. I don''t have time to take 6-month courses. Here is my practical, hyper-efficient method for learning a new tool while working on real clients.', excerpt = 'Tech changes fast. I don''t have time to take 6-month courses. Here is my practical, hyper-efficient method for learning a new tool while working on real clients.' WHERE id = '16' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'If you are struggling to calculate ''Year-to-Date'' or ''Previous Month'' in Power BI, you are missing one crucial step. Here is why you need a Date Table.', excerpt = 'If you are struggling to calculate ''Year-to-Date'' or ''Previous Month'' in Power BI, you are missing one crucial step. Here is why you need a Date Table.' WHERE id = '17' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'You don''t have to know VBA to look like an expert. These 3 simple Excel tricks will make your boss think you''ve been doing this for years.', excerpt = 'You don''t have to know VBA to look like an expert. These 3 simple Excel tricks will make your boss think you''ve been doing this for years.' WHERE id = '18' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'I''ve learned the hard way: ''More is not better'' when it comes to dashboards. Here is why we should treat dashboards like menus—and focus on the appetizers.', excerpt = 'I''ve learned the hard way: ''More is not better'' when it comes to dashboards. Here is why we should treat dashboards like menus—and focus on the appetizers.' WHERE id = '19' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Excel is powerful, but SQL is its big brother. Even if you use Power BI, learning SQL makes you a better, faster, more hire-able analyst.', excerpt = 'Excel is powerful, but SQL is its big brother. Even if you use Power BI, learning SQL makes you a better, faster, more hire-able analyst.' WHERE id = '20' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Profit margin is a standard metric, but calculating it dynamically based on region and time is tricky. Here is the DAX formula I use for my clients.', excerpt = 'Profit margin is a standard metric, but calculating it dynamically based on region and time is tricky. Here is the DAX formula I use for my clients.' WHERE id = '21' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Real estate is a data-heavy industry. I helped a property agency visualize their listings, sales, and agent performance in one single dashboard.', excerpt = 'Real estate is a data-heavy industry. I helped a property agency visualize their listings, sales, and agent performance in one single dashboard.' WHERE id = '22' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Being a great analyst isn''t just about code—it''s about translating complicated numbers into simple words. Here are my top rules for humanizing your data.', excerpt = 'Being a great analyst isn''t just about code—it''s about translating complicated numbers into simple words. Here are my top rules for humanizing your data.' WHERE id = '23' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'I''ve seen entire communities transformed simply because a local leader learned how to read a simple Excel chart. Data literacy is not a luxury; it''s a necessity.', excerpt = 'I''ve seen entire communities transformed simply because a local leader learned how to read a simple Excel chart. Data literacy is not a luxury; it''s a necessity.' WHERE id = '24' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'You don''t need a million-dollar budget to teach data skills. Here is exactly how I organize free, high-impact workshops for local communities.', excerpt = 'You don''t need a million-dollar budget to teach data skills. Here is exactly how I organize free, high-impact workshops for local communities.' WHERE id = '25' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Sorting and filtering are the most underrated skills in Excel. Here are the advanced tips I use to sift through massive datasets in seconds.', excerpt = 'Sorting and filtering are the most underrated skills in Excel. Here are the advanced tips I use to sift through massive datasets in seconds.' WHERE id = '26' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Before jumping into complex tools, mastering Excel logic and practical formulas is what gets you hired and solves real business problems.', excerpt = 'Before jumping into complex tools, mastering Excel logic and practical formulas is what gets you hired and solves real business problems.' WHERE id = '27' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'If you want to break into the data field but don''t know where to start, here is a realistic, week-by-week roadmap that I use to coach my students.', excerpt = 'If you want to break into the data field but don''t know where to start, here is a realistic, week-by-week roadmap that I use to coach my students.' WHERE id = '28' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'NGOs are often drowning in paperwork. Here is how we built a simple Power BI dashboard for a non-profit to visually prove their impact to international donors.', excerpt = 'NGOs are often drowning in paperwork. Here is how we built a simple Power BI dashboard for a non-profit to visually prove their impact to international donors.' WHERE id = '29' AND COALESCE(TRIM(summary), '') = '';
UPDATE public.blog_posts SET summary = 'Before I could teach data analytics to others, I had to learn it myself. This is the story of how a simple Excel spreadsheet changed my personal finances.', excerpt = 'Before I could teach data analytics to others, I had to learn it myself. This is the story of how a simple Excel spreadsheet changed my personal finances.' WHERE id = '30' AND COALESCE(TRIM(summary), '') = '';

-- 2. Create private non-PostgREST-exposed schema for SECURITY DEFINER role check
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;
GRANT USAGE ON SCHEMA private TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION private.is_super_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, pg_temp
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN false;
  END IF;
  RETURN EXISTS (
    SELECT 1
    FROM auth.users
    WHERE id = auth.uid()
      AND raw_app_meta_data->>'role' = 'super_admin'
  );
END;
$$;

REVOKE ALL ON FUNCTION private.is_super_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION private.is_super_admin() TO anon, authenticated, service_role;

-- 3. Update single-policy tables to use (SELECT private.is_super_admin())
DROP POLICY IF EXISTS "Super Admin Manage Access Codes V1Final" ON public.access_codes;
CREATE POLICY "Super Admin Manage Access Codes V2" ON public.access_codes
  FOR ALL TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));

DROP POLICY IF EXISTS "Super Admin View Audit Logs V1Final" ON public.audit_logs;
CREATE POLICY "Super Admin View Audit Logs V2" ON public.audit_logs
  FOR SELECT TO authenticated
  USING ((SELECT private.is_super_admin()));

DROP POLICY IF EXISTS "Super Admin Manage Certificates V1Final" ON public.issued_certificates;
CREATE POLICY "Super Admin Manage Certificates V2" ON public.issued_certificates
  FOR ALL TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));

DROP POLICY IF EXISTS "Super Admin Manage Presence V1Final" ON public.student_presence;
CREATE POLICY "Super Admin Manage Presence V2" ON public.student_presence
  FOR ALL TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));

DROP POLICY IF EXISTS "Super Admin Manage SubAdmins V1Final" ON public.sub_admins;
CREATE POLICY "Super Admin Manage SubAdmins V2" ON public.sub_admins
  FOR ALL TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));

-- 4. Consolidate the 8 duplicate permissive RLS policies (zero overlapping SELECT/INSERT)

-- 4a. blog_posts
DROP POLICY IF EXISTS "Super Admin Manage Blog Posts V1Final" ON public.blog_posts;
DROP POLICY IF EXISTS "Public Read Blog Posts" ON public.blog_posts;
DROP POLICY IF EXISTS "Read Published Blog Posts Anon V2" ON public.blog_posts;
DROP POLICY IF EXISTS "Read Blog Posts Auth V2" ON public.blog_posts;
CREATE POLICY "Read Published Blog Posts Anon V2" ON public.blog_posts
  FOR SELECT TO anon
  USING (status = 'Published');
CREATE POLICY "Read Blog Posts Auth V2" ON public.blog_posts
  FOR SELECT TO authenticated
  USING (status = 'Published' OR (SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Insert Blog Posts V2" ON public.blog_posts
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Update Blog Posts V2" ON public.blog_posts
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Delete Blog Posts V2" ON public.blog_posts
  FOR DELETE TO authenticated
  USING ((SELECT private.is_super_admin()));

-- 4b. course_prices
DROP POLICY IF EXISTS "Super Admin Manage Course Prices V1Final" ON public.course_prices;
DROP POLICY IF EXISTS "Public Read Course Prices" ON public.course_prices;
CREATE POLICY "Read Course Prices V2" ON public.course_prices
  FOR SELECT TO anon, authenticated
  USING (true);
CREATE POLICY "Super Admin Insert Course Prices V2" ON public.course_prices
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Update Course Prices V2" ON public.course_prices
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Delete Course Prices V2" ON public.course_prices
  FOR DELETE TO authenticated
  USING ((SELECT private.is_super_admin()));

-- 4c. course_schedules
DROP POLICY IF EXISTS "Super Admin Manage Course Schedules V1Final" ON public.course_schedules;
DROP POLICY IF EXISTS "Public Read Course Schedules" ON public.course_schedules;
CREATE POLICY "Read Course Schedules V2" ON public.course_schedules
  FOR SELECT TO anon, authenticated
  USING (true);
CREATE POLICY "Super Admin Insert Course Schedules V2" ON public.course_schedules
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Update Course Schedules V2" ON public.course_schedules
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Delete Course Schedules V2" ON public.course_schedules
  FOR DELETE TO authenticated
  USING ((SELECT private.is_super_admin()));

-- 4d. students
DROP POLICY IF EXISTS "Super Admin Manage Students V1Final" ON public.students;
DROP POLICY IF EXISTS "Student Read Own Record V1Final" ON public.students;
CREATE POLICY "Read Students V2" ON public.students
  FOR SELECT TO authenticated
  USING ((SELECT private.is_super_admin()) OR (SELECT auth.uid()) = user_id);
CREATE POLICY "Super Admin Insert Students V2" ON public.students
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Update Students V2" ON public.students
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Delete Students V2" ON public.students
  FOR DELETE TO authenticated
  USING ((SELECT private.is_super_admin()));

-- 4e. orders
DROP POLICY IF EXISTS "Super Admin Manage Orders V1Final" ON public.orders;
DROP POLICY IF EXISTS "Student View Own Orders V1Final" ON public.orders;
CREATE POLICY "Read Orders V2" ON public.orders
  FOR SELECT TO authenticated
  USING (
    (SELECT private.is_super_admin())
    OR student_id::text = ((SELECT students.id FROM public.students WHERE students.user_id = (SELECT auth.uid())))::text
  );
CREATE POLICY "Super Admin Insert Orders V2" ON public.orders
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Update Orders V2" ON public.orders
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Delete Orders V2" ON public.orders
  FOR DELETE TO authenticated
  USING ((SELECT private.is_super_admin()));

-- 4f. access_code_redemptions
DROP POLICY IF EXISTS "Super Admin Manage Redemptions V1Final" ON public.access_code_redemptions;
DROP POLICY IF EXISTS "Students View Own Redemptions V1Final" ON public.access_code_redemptions;
CREATE POLICY "Read Redemptions V2" ON public.access_code_redemptions
  FOR SELECT TO authenticated
  USING (
    (SELECT private.is_super_admin())
    OR student_id::text = ((SELECT students.id FROM public.students WHERE students.user_id = (SELECT auth.uid())))::text
  );
CREATE POLICY "Super Admin Insert Redemptions V2" ON public.access_code_redemptions
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Update Redemptions V2" ON public.access_code_redemptions
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Delete Redemptions V2" ON public.access_code_redemptions
  FOR DELETE TO authenticated
  USING ((SELECT private.is_super_admin()));

-- 4g. project_submissions
DROP POLICY IF EXISTS "Super Admin Manage Submissions V1Final" ON public.project_submissions;
DROP POLICY IF EXISTS "Students View Own Submissions" ON public.project_submissions;
DROP POLICY IF EXISTS "Students Insert Own Submissions" ON public.project_submissions;
CREATE POLICY "Read Submissions V2" ON public.project_submissions
  FOR SELECT TO authenticated
  USING (
    (SELECT private.is_super_admin())
    OR student_id::text = ((SELECT students.id FROM public.students WHERE students.user_id = (SELECT auth.uid())))::text
  );
CREATE POLICY "Insert Submissions V2" ON public.project_submissions
  FOR INSERT TO authenticated
  WITH CHECK (
    (SELECT private.is_super_admin())
    OR student_id::text = ((SELECT students.id FROM public.students WHERE students.user_id = (SELECT auth.uid())))::text
  );
CREATE POLICY "Super Admin Update Submissions V2" ON public.project_submissions
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_super_admin()))
  WITH CHECK ((SELECT private.is_super_admin()));
CREATE POLICY "Super Admin Delete Submissions V2" ON public.project_submissions
  FOR DELETE TO authenticated
  USING ((SELECT private.is_super_admin()));

-- 4h. storage.objects payment_receipts policies (migrate from public.is_super_admin to private.is_super_admin)
DROP POLICY IF EXISTS "payment_receipts_super_admin_only" ON storage.objects;
CREATE POLICY "payment_receipts_super_admin_only" ON storage.objects
  AS PERMISSIVE FOR ALL TO authenticated
  USING (
    bucket_id = 'payment_receipts'::text
    AND (SELECT private.is_super_admin())
    AND (((SELECT auth.jwt()) ->> 'aal'::text) = 'aal2'::text)
  )
  WITH CHECK (
    bucket_id = 'payment_receipts'::text
    AND (SELECT private.is_super_admin())
    AND (((SELECT auth.jwt()) ->> 'aal'::text) = 'aal2'::text)
  );

DROP POLICY IF EXISTS "payment_receipts_restrict_non_admin" ON storage.objects;
CREATE POLICY "payment_receipts_restrict_non_admin" ON storage.objects
  AS RESTRICTIVE FOR ALL TO public
  USING (
    bucket_id <> 'payment_receipts'::text
    OR ((SELECT private.is_super_admin()) AND (((SELECT auth.jwt()) ->> 'aal'::text) = 'aal2'::text))
  )
  WITH CHECK (
    bucket_id <> 'payment_receipts'::text
    OR ((SELECT private.is_super_admin()) AND (((SELECT auth.jwt()) ->> 'aal'::text) = 'aal2'::text))
  );

-- 5. Drop now-unused exposed public.is_admin() and public.is_super_admin()
DROP FUNCTION IF EXISTS public.is_admin();
DROP FUNCTION IF EXISTS public.is_super_admin();

-- 6. Explicit service_role-only policies on fail-closed internal tables (fixes lint 0008)
DROP POLICY IF EXISTS "Service role only auth_rate_limits" ON public.auth_rate_limits;
CREATE POLICY "Service role only auth_rate_limits" ON public.auth_rate_limits
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role only certificate_events" ON public.certificate_events;
CREATE POLICY "Service role only certificate_events" ON public.certificate_events
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role only course_completion_records" ON public.course_completion_records;
CREATE POLICY "Service role only course_completion_records" ON public.course_completion_records
  FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Service role only email_notifications" ON public.email_notifications;
CREATE POLICY "Service role only email_notifications" ON public.email_notifications
  FOR ALL TO service_role USING (true) WITH CHECK (true);

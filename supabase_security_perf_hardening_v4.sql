-- ============================================================================
-- GREACH IMPACT ACADEMY - SECURITY & PERFORMANCE HARDENING MIGRATION (v4)
-- Resolves live Supabase Production Security & Performance Advisor findings:
--   1. Revokes public anon/authenticated EXECUTE on SECURITY DEFINER helper RPCs
--      (Lint 0028 & 0029: public.rls_auto_enable)
--   2. Wraps auth.uid() inside (SELECT auth.uid()) in 5 student RLS policies
--      to eliminate per-row re-evaluation (Lint 0003: auth_rls_initplan)
--   3. Adds 8 covering indexes for unindexed foreign keys (Lint 0001)
-- ============================================================================

-- 1. Lock down SECURITY DEFINER trigger/helper function from public PostgREST RPC execution
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public' AND p.proname = 'rls_auto_enable'
  ) THEN
    REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM PUBLIC;
    REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM anon;
    REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM authenticated;
  END IF;
END $$;

-- 2. Optimize 5 RLS policies with InitPlan (SELECT auth.uid()) to avoid per-row re-evaluation
DROP POLICY IF EXISTS "Student Read Own Record V1Final" ON public.students;
CREATE POLICY "Student Read Own Record V1Final"
  ON public.students FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = user_id);

DROP POLICY IF EXISTS "Student View Own Orders V1Final" ON public.orders;
CREATE POLICY "Student View Own Orders V1Final"
  ON public.orders FOR SELECT TO authenticated
  USING (
    (student_id)::text = (
      (SELECT students.id FROM public.students WHERE students.user_id = (SELECT auth.uid()))
    )::text
  );

DROP POLICY IF EXISTS "Students View Own Redemptions V1Final" ON public.access_code_redemptions;
CREATE POLICY "Students View Own Redemptions V1Final"
  ON public.access_code_redemptions FOR SELECT TO authenticated
  USING (
    (student_id)::text = (
      (SELECT students.id FROM public.students WHERE students.user_id = (SELECT auth.uid()))
    )::text
  );

DROP POLICY IF EXISTS "Students View Own Submissions" ON public.project_submissions;
CREATE POLICY "Students View Own Submissions"
  ON public.project_submissions FOR SELECT TO authenticated
  USING (
    (student_id)::text = (
      (SELECT students.id FROM public.students WHERE students.user_id = (SELECT auth.uid()))
    )::text
  );

DROP POLICY IF EXISTS "Students Insert Own Submissions" ON public.project_submissions;
CREATE POLICY "Students Insert Own Submissions"
  ON public.project_submissions FOR INSERT TO authenticated
  WITH CHECK (
    (student_id)::text = (
      (SELECT students.id FROM public.students WHERE students.user_id = (SELECT auth.uid()))
    )::text
  );

-- 3. Add covering indexes for all 8 unindexed foreign keys
CREATE INDEX IF NOT EXISTS idx_access_codes_student_id_fk ON public.access_codes (student_id);
CREATE INDEX IF NOT EXISTS idx_course_completion_approved_by_fk ON public.course_completion_records (approved_by);
CREATE INDEX IF NOT EXISTS idx_course_completion_course_id_fk ON public.course_completion_records (course_id);
CREATE INDEX IF NOT EXISTS idx_course_completion_revoked_by_fk ON public.course_completion_records (revoked_by);
CREATE INDEX IF NOT EXISTS idx_issued_certs_reissue_of_fk ON public.issued_certificates (reissue_of);
CREATE INDEX IF NOT EXISTS idx_issued_certs_revoked_by_fk ON public.issued_certificates (revoked_by);
CREATE INDEX IF NOT EXISTS idx_project_submissions_reviewed_by_fk ON public.project_submissions (reviewed_by);
CREATE INDEX IF NOT EXISTS idx_sub_admins_user_id_fk ON public.sub_admins (user_id);

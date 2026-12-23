-- ============================================================================
-- Greach Impact Academy — Student Cross-Device Progress & Study Notes (v8)
-- Non-destructive migration: creates public.student_progress with strict RLS.
-- Run once in Supabase SQL Editor (or via approved MCP migration).
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.student_progress (
  id BIGSERIAL PRIMARY KEY,
  student_id TEXT NOT NULL,
  student_email TEXT,
  course_key TEXT NOT NULL,
  completed_lessons JSONB NOT NULL DEFAULT '[]'::jsonb,
  notes JSONB NOT NULL DEFAULT '{}'::jsonb,
  last_lesson TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT student_progress_student_course_unique UNIQUE (student_id, course_key)
);

CREATE INDEX IF NOT EXISTS idx_student_progress_student_id
  ON public.student_progress (student_id);

CREATE INDEX IF NOT EXISTS idx_student_progress_course_key
  ON public.student_progress (course_key);

ALTER TABLE public.student_progress ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'student_progress'
      AND policyname = 'service_role_full_access_student_progress'
  ) THEN
    CREATE POLICY service_role_full_access_student_progress
      ON public.student_progress
      FOR ALL
      TO service_role
      USING (true)
      WITH CHECK (true);
  END IF;
END $$;

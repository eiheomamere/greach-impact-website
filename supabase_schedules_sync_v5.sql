-- ============================================================================
-- GREACH IMPACT ACADEMY - COURSE SCHEDULES SYNC MIGRATION (v5)
-- Seeds Statistics for Data Analysts & Python for Beginners into
-- public.course_schedules and refreshes expired complete_course start_date.
-- ============================================================================

INSERT INTO public.course_schedules (course_id, start_date, delivery_mode, time_slot, is_self_paced, updated_by)
VALUES
  ('statistics', '2027-01-14', 'live', 'Thursdays & Fridays • 07:00 PM WAT – 09:00 PM WAT', false, 'System Migration v5'),
  ('python', '2027-01-16', 'live', 'Saturdays & Sundays • 05:00 PM WAT – 07:00 PM WAT', false, 'System Migration v5')
ON CONFLICT (course_id) DO NOTHING;

UPDATE public.course_schedules
SET start_date = '2027-02-12',
    time_slot = 'Fridays & Saturdays • 07:00 PM WAT – 09:00 PM WAT',
    updated_by = 'System Migration v5',
    updated_at = NOW()
WHERE course_id = 'complete_course'
  AND start_date < '2027-01-01';

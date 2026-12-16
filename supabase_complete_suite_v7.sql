-- ============================================================================
-- GREACH IMPACT ACADEMY - COMPLETE ANALYTICS SUITE PRICING & DURATION SYNC (v7)
-- Updates complete_course to ₦25,000 discounted (₦120,000 regular, 79% OFF)
-- over a 3-month duration (Feb 12 – May 15, 2027).
-- ============================================================================

INSERT INTO public.course_prices (course_id, course_name, original_price, promo_price, discount_pct, currency, updated_by, updated_at)
VALUES (
  'complete_course',
  'Complete Analytics Suite (3 Months · All 7 Tracks)',
  120000,
  25000,
  79,
  'NGN',
  'System Migration v7',
  NOW()
)
ON CONFLICT (course_id) DO UPDATE
SET course_name    = EXCLUDED.course_name,
    original_price = EXCLUDED.original_price,
    promo_price    = EXCLUDED.promo_price,
    discount_pct   = EXCLUDED.discount_pct,
    updated_by     = EXCLUDED.updated_by,
    updated_at     = NOW();

UPDATE public.course_schedules
SET start_date = '2027-02-12',
    time_slot  = 'Fridays & Saturdays • 07:00 PM WAT – 09:00 PM WAT',
    updated_by = 'System Migration v7',
    updated_at = NOW()
WHERE course_id = 'complete_course';

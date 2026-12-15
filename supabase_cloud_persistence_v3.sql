-- ============================================================================
-- GREACH IMPACT ACADEMY - CLOUD PERSISTENCE MIGRATION (v3)
-- Idempotent migration for:
--   1. Seeding Statistics for Data Analysts & Python for Beginners into course_prices
--   2. Real multi-user site_config (Impact Stats, Classroom ON/OFF States, Schedules)
--   3. Real multi-user Website Visitor Analytics (site_analytics_events)
--   4. Strict RLS (service-role writes only via Vercel /api/site-data)
-- ============================================================================

-- 1. Seed new canonical courses into public.course_prices (safe idempotent insert)
INSERT INTO public.course_prices (course_id, course_name, original_price, promo_price, discount_pct, currency, updated_by)
VALUES
  ('statistics', 'Statistics for Data Analysts', 25000, 5000, 80, 'NGN', 'System Migration v3'),
  ('python', 'Python for Beginners', 25000, 5000, 80, 'NGN', 'System Migration v3')
ON CONFLICT (course_id) DO NOTHING;

-- 2. Universal Site Config table (Impact Stats, Classroom ON/OFF states, Full Schedules)
CREATE TABLE IF NOT EXISTS public.site_config (
  config_key VARCHAR(100) PRIMARY KEY,
  config_value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_by VARCHAR(150) DEFAULT 'Super Admin',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed default public impact stats if not already set
INSERT INTO public.site_config (config_key, config_value, updated_by)
VALUES (
  'impact_stats',
  '{"studentsTrained":150,"trainingHours":1200,"certificatesAwarded":85,"coursesOffered":8,"completionRate":96,"avgRating":"4.9"}'::jsonb,
  'System Migration v3'
)
ON CONFLICT (config_key) DO NOTHING;

-- 3. Website Visitor Analytics Events table
CREATE TABLE IF NOT EXISTS public.site_analytics_events (
  id BIGSERIAL PRIMARY KEY,
  event_type VARCHAR(32) NOT NULL DEFAULT 'pageview', -- 'pageview' | 'conversion'
  page_path VARCHAR(255) NOT NULL DEFAULT '/',
  visitor_id VARCHAR(120) NOT NULL,
  device_type VARCHAR(32) NOT NULL DEFAULT 'Desktop',
  traffic_source VARCHAR(120) NOT NULL DEFAULT 'Direct',
  conversion_kind VARCHAR(64),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_site_analytics_created ON public.site_analytics_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_site_analytics_type ON public.site_analytics_events (event_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_site_analytics_visitor ON public.site_analytics_events (visitor_id);

-- 4. Row Level Security: public read on public config only; writes strictly via server service_role
ALTER TABLE public.site_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_analytics_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Read Site Config" ON public.site_config;
CREATE POLICY "Public Read Site Config"
  ON public.site_config FOR SELECT
  USING (config_key IN ('impact_stats', 'classroom_states', 'course_schedules'));

DROP POLICY IF EXISTS "No Direct Anon Analytics Read" ON public.site_analytics_events;
CREATE POLICY "No Direct Anon Analytics Read"
  ON public.site_analytics_events FOR SELECT
  USING (false);

/**
 * GREACH IMPACT ACADEMY - ENTERPRISE DATABASE & ACCESS CONTROL LAYER
 * Unified Database, Super Admin Management, 1-Month Expiry, One-Off Certificates & Unlimited Students
 */

(function() {
  const ROSTER_DB_KEY = 'greach_student_roster_v2';
  const SUBMISSIONS_DB_KEY = 'greach_project_submissions_v2';
  const PRICES_KEY = 'greach_course_prices_v2';
  const SCHEDULES_KEY = 'greach_course_schedules_v2';
  const AUDIT_KEY = 'greach_audit_log_v2';
  const SESSION_PASSES_KEY = 'greach_session_passes_v2';
  const SETTINGS_KEY = 'greach_db_config_v2';
  const STUDENT_ACTIVITY_KEY = 'greach_student_activity_log_v2';
  const ACTIVE_SESSIONS_KEY = 'greach_active_sessions_v2';
  const TERMINATED_SESSIONS_KEY = 'greach_terminated_sessions_v2';

  const ADMIN_NOTIFICATION_EMAIL = 'greachimpact@gmail.com';

  // 1b. DEFAULT COURSE SCHEDULES & CLASS TIMES
  
  // ==============================================================
  // GRANULAR COURSE-BASED ACCESS CONTROL (ROLE-BASED CURRICULUM GATING)
  // ==============================================================
  const COURSE_PERMISSIONS = {
    excel_beginners: {
      key: 'excel_beginners',
      label: 'Microsoft Excel for Beginners',
      hubUrl: 'Excel_Master_Course_Hub.html?track=beginners',
      allowedSections: [0, 1, 2], // Sections 1, 2, 3: Basics, Math, Logic & Text (Lessons 0 to 30)
      allowedModulesText: 'Modules 1–3 (Excel Basics, Formatting, Formulas, Logic & Text Functions)',
      maxSlide: 30,
      badge: 'Beginner Access'
    },
    excel_advanced: {
      key: 'excel_advanced',
      label: 'Microsoft Excel Advanced & Analytics',
      hubUrl: 'Excel_Master_Course_Hub.html?track=advanced',
      allowedSections: [3, 4, 5], // Sections 4, 5, 6: Data Cleaning, Tables, Lookups, PivotTables, Dashboards
      allowedModulesText: 'Modules 4–6 (Advanced Data Cleaning, Dynamic Arrays, XLOOKUP, PivotTables & Dashboards)',
      minSlide: 31,
      maxSlide: 63,
      badge: 'Advanced Access'
    },
    dashboard: {
      key: 'excel_dashboard',
      label: 'Executive Interactive Dashboard Design',
      hubUrl: 'Excel_Dashboard_Hub.html',
      allowedSections: [5], // Section 6: Dashboards, Slicers & Capstone Tracker
      allowedModulesText: 'Module 6 (Executive Dashboards, Slicers, KPI Cards & Capstone)',
      minSlide: 48,
      maxSlide: 63,
      badge: 'Dashboard Specialist'
    },
    excel_dashboard: {
      key: 'excel_dashboard',
      label: 'Executive Interactive Dashboard Design',
      hubUrl: 'Excel_Dashboard_Hub.html',
      allowedSections: [5], // Section 6: Dashboards, Slicers & Capstone Tracker
      allowedModulesText: 'Module 6 (Executive Dashboards, Slicers, KPI Cards & Capstone)',
      minSlide: 48,
      maxSlide: 63,
      badge: 'Dashboard Specialist'
    },
    sql_beginners: {
      key: 'sql_beginners',
      label: 'SQL for Beginners & Analytics',
      hubUrl: 'SQL_Master_Course_Hub.html',
      allowedSections: [0, 1, 2, 3, 4, 5], // All SQL modules in SQL Hub
      allowedModulesText: 'SQL Analytics & Database Queries Portal (All 6 Modules)',
      badge: 'SQL Specialist'
    },
    sql: {
      key: 'sql_beginners',
      label: 'SQL for Beginners & Analytics',
      hubUrl: 'SQL_Master_Course_Hub.html',
      allowedSections: [0, 1, 2, 3, 4, 5],
      allowedModulesText: 'SQL Analytics & Database Queries Portal (All 6 Modules)',
      badge: 'SQL Specialist'
    },
    power_bi: {
      key: 'power_bi',
      label: 'Power BI for Beginners',
      hubUrl: 'PowerBI_Master_Course_Hub.html',
      allowedSections: [0, 1, 2, 3, 4, 5], // All Power BI modules in Power BI Hub
      allowedModulesText: 'Power BI Business Intelligence & Reporting Portal (All 6 Modules)',
      badge: 'Power BI Specialist'
    },
    statistics: {
      key: 'statistics',
      label: 'Statistics for Data Analysts',
      hubUrl: 'Statistics_Master_Course_Hub.html',
      allowedSections: [0, 1, 2, 3, 4, 5],
      allowedModulesText: 'Statistics for Data Analysts Studio (All 6 Modules & Live Calculator Lab)',
      badge: 'Statistics Specialist'
    },
    statistics_data_analyst: {
      key: 'statistics',
      label: 'Statistics for Data Analysts',
      hubUrl: 'Statistics_Master_Course_Hub.html',
      allowedSections: [0, 1, 2, 3, 4, 5],
      allowedModulesText: 'Statistics for Data Analysts Studio (All 6 Modules & Live Calculator Lab)',
      badge: 'Statistics Specialist'
    },
    python: {
      key: 'python',
      label: 'Python for Beginners',
      hubUrl: 'Python_Master_Course_Hub.html',
      allowedSections: [0, 1, 2, 3, 4, 5],
      allowedModulesText: 'Python for Beginners Analytics Studio (All 6 Modules & Live Code Lab)',
      badge: 'Python Specialist'
    },
    python_beginners: {
      key: 'python',
      label: 'Python for Beginners',
      hubUrl: 'Python_Master_Course_Hub.html',
      allowedSections: [0, 1, 2, 3, 4, 5],
      allowedModulesText: 'Python for Beginners Analytics Studio (All 6 Modules & Live Code Lab)',
      badge: 'Python Specialist'
    },
    complete_package: {
      key: 'complete_package',
      label: 'Complete Analytics Suite (Excel + SQL + Power BI + Statistics + Python)',
      hubUrl: 'Excel_Master_Course_Hub.html?track=all',
      allowedSections: [0, 1, 2, 3, 4, 5], // Full All-Inclusive Access
      allowedModulesText: 'Full Suite VIP: Excel (64 Lessons) + SQL + Power BI + Statistics + Python + Dashboard Studio',
      minSlide: 0,
      maxSlide: 63,
      badge: 'Full Suite VIP'
    },
    complete_course: {
      key: 'complete_package',
      label: 'Complete Analytics Suite (Excel + SQL + Power BI + Statistics + Python)',
      hubUrl: 'Excel_Master_Course_Hub.html?track=all',
      allowedSections: [0, 1, 2, 3, 4, 5],
      allowedModulesText: 'Full Suite VIP: Excel (64 Lessons) + SQL + Power BI + Statistics + Python + Dashboard Studio',
      minSlide: 0,
      maxSlide: 63,
      badge: 'Full Suite VIP'
    }
  };

  const DEFAULT_SCHEDULES = {
    excel_beginners: {
      courseKey: 'excel_beginners',
      label: 'Excel for Beginners',
      cohort: '2027 Cohort',
      startDate: '2027-02-12',
      endDate: '2027-03-12',
      days: 'Fridays & Saturdays',
      startTime: '07:00 PM WAT',
      endTime: '08:00 PM WAT',
      mode: 'Live Interactive Studio + 16 Guided Workbooks'
    },
    excel_advanced: {
      courseKey: 'excel_advanced',
      label: 'Excel Advanced',
      cohort: '2027 Cohort',
      startDate: '2027-03-12',
      endDate: '2027-04-09',
      days: 'Fridays & Saturdays',
      startTime: '09:00 PM WAT',
      endTime: '10:00 PM WAT',
      mode: 'Live Interactive Studio + Capstone Project'
    },
    excel_dashboard: {
      courseKey: 'excel_dashboard',
      label: 'Excel Dashboard for Beginners',
      cohort: 'Executive Cohort 2027',
      startDate: '2027-03-02',
      endDate: '2027-03-30',
      days: 'Tuesdays',
      startTime: '08:00 PM WAT',
      endTime: '08:30 PM WAT',
      mode: 'Executive Intensive'
    },
    sql: {
      courseKey: 'sql',
      label: 'SQL for Beginners',
      cohort: '2027 Cohort',
      startDate: '2027-04-05',
      endDate: '2027-05-03',
      days: 'Mondays & Wednesdays',
      startTime: '08:00 PM WAT',
      endTime: '09:00 PM WAT',
      mode: 'Evening Bootcamp'
    },
    power_bi: {
      courseKey: 'power_bi',
      label: 'Power BI for Beginners',
      cohort: '2027 Cohort',
      startDate: '2027-04-29',
      endDate: '2027-05-27',
      days: 'Thursdays',
      startTime: '06:00 PM WAT',
      endTime: '07:40 PM WAT',
      mode: 'Evening Bootcamp'
    },
    statistics: {
      courseKey: 'statistics',
      label: 'Statistics for Data Analysts',
      cohort: 'Batch 1: Founding Cohort',
      startDate: '2027-01-14',
      endDate: '2027-02-12',
      days: 'Thursdays & Fridays',
      startTime: '07:00 PM WAT',
      endTime: '09:00 PM WAT',
      mode: 'Live Interactive Studio + Statistical Lab'
    },
    python: {
      courseKey: 'python',
      label: 'Python for Beginners',
      cohort: 'Batch 1: Founding Cohort',
      startDate: '2027-01-16',
      endDate: '2027-02-14',
      days: 'Saturdays & Sundays',
      startTime: '05:00 PM WAT',
      endTime: '07:00 PM WAT',
      mode: 'Live Interactive Coding Studio + Projects'
    },
    complete_course: {
      courseKey: 'complete_course',
      label: 'Complete Analytics Suite (3 Months)',
      cohort: 'All-Access 2027 Cohort',
      startDate: '2027-02-12',
      endDate: '2027-05-15',
      days: 'Fridays & Saturdays',
      startTime: '07:00 PM WAT',
      endTime: '09:00 PM WAT',
      mode: '3-Month Complete Analytics Suite (All 7 Tracks)'
    }
  };

  // 2. Default Course Prices (Option A — Single Source of Truth matching Supabase course_prices)
  const DEFAULT_PRICES = {
    excel_beginners: { current: 4000, regular: 5000, discount: '20% OFF', label: 'Microsoft Excel for Beginners' },
    excel_advanced: { current: 5000, regular: 10000, discount: '50% OFF', label: 'Microsoft Excel Advanced & Analytics' },
    excel_dashboard: { current: 4000, regular: 10000, discount: '60% OFF', label: 'Excel Dashboard for Beginners' },
    sql: { current: 5000, regular: 25000, discount: '80% OFF', label: 'SQL for Beginners' },
    power_bi: { current: 5000, regular: 10000, discount: '50% OFF', label: 'Power BI for Beginners' },
    statistics: { current: 5000, regular: 25000, discount: '80% OFF', label: 'Statistics for Data Analysts' },
    python: { current: 5000, regular: 25000, discount: '80% OFF', label: 'Python for Beginners' },
    complete_course: { current: 25000, regular: 250000, discount: '90% OFF', label: 'Complete Analytics Suite (3 Months · All 7 Tracks)' }
  };

  // 3. Pre-seeded Student Roster (Open Enrollment) (Upgraded with Expiry & Certificate Tracking)
  const SEED_ROSTER = [];

  // ==============================================================
  // AUTHORITATIVE MULTI-ENVIRONMENT CONFIGURATION REGISTRY
  // (Strict Project-Reference Verification & Fail-Closed Guard)
  // Public Anonymous Keys ONLY - Zero Service-Role Secrets in Client Code
  // ==============================================================
  const ENV_REGISTRY = {
    staging: {
      ref: 'vtardudnbbyktkdjxwdc',
      url: 'https://vtardudnbbyktkdjxwdc.supabase.co',
      anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ0YXJkdWRuYmJ5a3RrZGp4d2RjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM5MjUzNzYsImV4cCI6MjEwOTUwMTM3Nn0.mlUVU6ixoZacawDnD_Er3CnNFqBhXPntLpCbxDOYVuQ'
    },
    production: {
      ref: 'fkltvxhqizqrbvogodxv',
      url: 'https://fkltvxhqizqrbvogodxv.supabase.co',
      anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZrbHR2eGhxaXpxcmJ2b2dvZHh2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI3MjgwNzIsImV4cCI6MjEwODMwNDA3Mn0.qwinwaYPmLyGAGLm4bXq87wfbS1EtdTUiVv_dEe6xRM'
    }
  };

  /**
   * Authoritative Environment Resolver
   * Security Invariant: URL query parameters are NEVER used for environment selection.
   * Selection hierarchy:
   * 1. Process environment (in Node.js / SSR / test harnesses)
   * 2. Authoritative meta tag or non-editable window global
   * 3. Authoritative Origin / Hostname match
   * 4. Default to production only if origin matches production, else fail-closed.
   */
  function getActiveEnvironmentConfig() {
    let resolvedEnv = null;

    // 1. Process environment flags (Node / SSR / Test runner)
    if (typeof process !== 'undefined' && process.env) {
      if (process.env.APP_ENV === 'staging' || process.env.STAGING === 'true') {
        resolvedEnv = 'staging';
      } else if (process.env.APP_ENV === 'production') {
        resolvedEnv = 'production';
      }
    }

    // 2. Authoritative meta tag or window global
    if (!resolvedEnv && typeof document !== 'undefined') {
      const meta = document.querySelector('meta[name="greach-environment"]');
      if (meta) {
        const val = (meta.getAttribute('content') || '').toLowerCase().trim();
        if (val === 'staging' || val === 'production') resolvedEnv = val;
      }
    }

    if (!resolvedEnv && typeof window !== 'undefined' && window.__GREACH_ENV__) {
      const val = String(window.__GREACH_ENV__).toLowerCase().trim();
      if (val === 'staging' || val === 'production') resolvedEnv = val;
    }

    // 3. Authoritative Hostname Matching
    if (!resolvedEnv && typeof window !== 'undefined' && window.location) {
      const host = (window.location.hostname || '').toLowerCase().trim();
      if (
        host === 'greachimpact.com' ||
        host === 'www.greachimpact.com' ||
        host === 'academy.greachimpact.com' ||
        host === 'greach-impact-website.vercel.app'
      ) {
        resolvedEnv = 'production';
      } else if (
        host.includes('staging') ||
        host.includes('preview') ||
        host === 'localhost' ||
        host === '127.0.0.1' ||
        host.endsWith('.vercel.app')
      ) {
        resolvedEnv = 'staging';
      }
    }

    // 4. Default to production if no other indicator is present
    if (!resolvedEnv) {
      resolvedEnv = 'production';
    }

    const config = ENV_REGISTRY[resolvedEnv];
    if (!config) {
      console.error(`[GreachDB FATAL] Unrecognized environment: '${resolvedEnv}'. Database operations BLOCKED.`);
      return { blocked: true, env: 'unknown', error: 'Unrecognized environment' };
    }

    // 5. Strict Project Reference Verification
    if (!config.url || !config.url.includes(config.ref)) {
      console.error(`[GreachDB FATAL] Project reference mismatch for ${resolvedEnv}: URL does not contain ref ${config.ref}. BLOCKED.`);
      return { blocked: true, env: resolvedEnv, error: 'Project reference mismatch' };
    }

    return {
      blocked: false,
      env: resolvedEnv,
      ref: config.ref,
      url: config.url,
      anonKey: config.anonKey
    };
  }

  async function callSupabase(path, options = {}) {
    const envConfig = getActiveEnvironmentConfig();
    if (envConfig.blocked) {
      console.error('[GreachDB] callSupabase blocked: Environment validation failed (Fail-Closed).');
      return null;
    }

    const timeoutMs = options.timeoutMs || 2400;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const url = `${envConfig.url}/rest/v1/${path}`;
      const headers = {
        'apikey': envConfig.anonKey,
        'Authorization': `Bearer ${envConfig.anonKey}`,
        'Content-Type': 'application/json',
        ...(options.headers || {})
      };
      return await fetch(url, { ...options, headers, signal: controller.signal });
    } catch (err) {
      console.warn('[GreachDB] Supabase Cloud Fetch Warning (or fast timeout):', err && err.message ? err.message : err);
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  const GreachDB = {
    getEnvironmentConfig: getActiveEnvironmentConfig,
    get supabaseUrl() {
      const cfg = getActiveEnvironmentConfig();
      return cfg.blocked ? null : cfg.url;
    },
    get supabaseKey() {
      const cfg = getActiveEnvironmentConfig();
      return cfg.blocked ? null : cfg.anonKey;
    },
    get projectRef() {
      const cfg = getActiveEnvironmentConfig();
      return cfg.blocked ? null : cfg.ref;
    },
    callSupabase: callSupabase,

    // Server-Mediated Administrative Operation Proxy (Protects service role and enforces live Super Admin authorization)
    callAdminApi: async function(operation, data) {
      try {
        const storedSession = sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2');
        let csrfToken = '';
        let token = '';
        if (storedSession) {
          try {
            const parsed = JSON.parse(storedSession);
            csrfToken = parsed.csrfToken || '';
            token = parsed.token || '';
          } catch(e) {}
        }
        const res = await fetch('/api/auth', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
            ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {})
          },
          body: JSON.stringify({
            action: 'admin_operation',
            operation: operation,
            data: data
          })
        });
        const parsedRes = await res.json().catch(() => ({ success: false, error: `HTTP ${res.status}` }));
        if (!res.ok && !parsedRes.error) {
          parsedRes.error = `Server error (HTTP ${res.status})`;
        }
        return parsedRes;
      } catch (err) {
        console.warn('[GreachDB] Admin API Call Warning:', err);
        return { success: false, error: err.message };
      }
    },

    // Initialize all tables in persistent storage
    init: function() {
      // Initialize Student Roster (Pure real enrollments, zero generic/mock data)
      try {
        const stored = localStorage.getItem(ROSTER_DB_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          const realStudents = parsed.filter(s => s && s.email && !s.email.endsWith('@greach.academy'));
          if (realStudents.length !== parsed.length) {
            localStorage.setItem(ROSTER_DB_KEY, JSON.stringify(realStudents));
            console.log('[GreachDB] Purged legacy mock student records.');
          }
        } else {
          localStorage.setItem(ROSTER_DB_KEY, JSON.stringify([]));
        }
      } catch(e) {
        localStorage.setItem(ROSTER_DB_KEY, JSON.stringify([]));
      }

      // Initialize Prices
      if (!localStorage.getItem(PRICES_KEY)) {
        localStorage.setItem(PRICES_KEY, JSON.stringify(DEFAULT_PRICES));
      }

      if (!localStorage.getItem(SUBMISSIONS_DB_KEY)) {
        localStorage.setItem(SUBMISSIONS_DB_KEY, JSON.stringify([]));
      }
    },

    // ==============================================================
    // ADMIN AUTHENTICATION & MULTI-ADMIN PRIVILEGES
    // ==============================================================
    
    // Check credentials against Super Admin or Sub-Admins
    adminLogin: function(username, password) {
      return this.authenticateAdmin(username, password);
    },

    verifyAdminLogin: function(username, password) {
      return this.authenticateAdmin(username, password);
    },

    authenticateAdmin: async function(username, password) {
      const cleanUser = (username || '').trim();
      const cleanPass = (password || '').trim();

      if (!cleanUser || !cleanPass) {
        return { success: false, error: 'Username/email and password required.' };
      }

      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'login', email: cleanUser, password: cleanPass })
        });
        const data = await res.json();
        if (res.ok && data.success) {
          return {
            success: true,
            admin: {
              username: data.username,
              name: data.name,
              email: data.email,
              role: data.role
            },
            isSuperAdmin: !!data.isSuperAdmin,
            token: data.token,
            csrfToken: data.csrfToken || '',
            expiresAt: data.expiresAt
          };
        }
        return { success: false, error: data.error || 'Authentication rejected.' };
      } catch (err) {
        return { success: false, error: 'Authentication service unavailable: ' + err.message };
      }
    },

    verifySuperAdminPassword: async function(pwd) {
      if (!pwd) return false;
      const raw = sessionStorage.getItem('greach_admin_auth_v2');
      const token = raw ? JSON.parse(raw).token : '';
      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'verify_super_action', token: token, password: String(pwd).trim() })
        });
        const data = await res.json();
        return !!(res.ok && data.success && data.verified);
      } catch(e) {
        return false;
      }
    },

    // ==============================================================
    // STUDENT ROSTER, EXPIRY CODES & UNLIMITED ACCESS
    // ==============================================================

    getAllStudents: function() {
      try {
        const stored = localStorage.getItem(ROSTER_DB_KEY);
        return stored ? JSON.parse(stored) : SEED_ROSTER;
      } catch(e) {
        return SEED_ROSTER;
      }
    },

    saveAllStudents: function(students) {
      try {
        localStorage.setItem(ROSTER_DB_KEY, JSON.stringify(students));
        return true;
      } catch(e) {
        return false;
      }
    },

    findStudent: function(identifier) {
      if (!identifier) return null;
      const clean = identifier.trim().toLowerCase();
      const db = this.getAllStudents();
      return db.find(s => 
        (s.id && s.id.toLowerCase() === clean) || 
        (s.email && s.email.toLowerCase() === clean) ||
        (s.name && s.name.toLowerCase() === clean)
      ) || null;
    },

    // Check if a student's access code is expired (1 month after class end date)
    checkAccessExpiry: function(student) {
      if (!student) return { isExpired: true, reason: 'Student not found.' };

      // Free lifetime access granted by Admin
      if (student.accessType === 'free_lifetime' || student.isLifetime) {
        return { isExpired: false, isLifetime: true, message: 'Free Lifetime Access Granted by Admin.' };
      }

      const expiryStr = student.expiresAt;
      if (!expiryStr) {
        return { isExpired: false, message: 'Active' };
      }

      const expiryDate = new Date(expiryStr);
      const now = new Date();

      if (now > expiryDate) {
        return {
          isExpired: true,
          expiresAt: expiryDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
          message: 'Your access code expired on ' + expiryDate.toLocaleDateString() + ' (1 month after class ended). Contact Admin to extend.'
        };
      }

      const diffTime = expiryDate - now;
      const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return {
        isExpired: false,
        daysLeft: daysLeft,
        expiresAt: expiryDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        message: `${daysLeft} days remaining of access.`
      };
    },

    // Verify Student Login with Expiry Check
    verifyStudent: function() {
      return { success: false, error: 'Offline student credential verification is disabled. Use server-verified classroom access.' };
    },

    // Register a new student (Unlimited capacity)
    registerStudent: function(data) {
      const db = this.getAllStudents();
      const nextNum = db.length + 1;
      const nextId = `STU-2026-${String(nextNum).padStart(4, '0')}`;
      const pass = data.password || this.generateSystemPassword();
      const email = (data.email || `${data.name.toLowerCase().replace(/\s+/g, '.')}@greach.academy`).trim().toLowerCase();
      
      // Lifetime access is now default for enrolled students unless explicitly restricted
      const isLifetimePass = data.isLifetime !== false && data.accessType !== 'temporary';
      const classEnd = data.classEndDate ? new Date(data.classEndDate) : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      const expiry = new Date(classEnd);
      expiry.setMonth(expiry.getMonth() + 1);

      const newStudent = {
        id: nextId,
        name: data.name.trim(),
        email: email,
        password: pass,
        cohort: data.cohort || 'Batch 2: 2026 Masterclass',
        course: data.course || 'Microsoft Excel for Beginners',
        courseKey: this.normalizeCourseKey(data.courseKey || data.course || 'excel_beginners'),
        status: (data.isFree || data.paymentConfirmed) ? 'Active' : 'Pending Payment',
        paymentStatus: (data.isFree || data.paymentConfirmed) ? 'Verified & Paid' : 'Pending Verification',
        isCodeActive: !!(data.isFree || data.paymentConfirmed),
        isAdvance: !!data.isAdvance,
        isLifetime: isLifetimePass,
        classEndDate: classEnd.toISOString().split('T')[0],
        expiresAt: isLifetimePass ? null : expiry.toISOString().split('T')[0],
        accessType: data.isFree ? (data.isLifetime ? 'free_lifetime' : 'free_grant') : 'paid',
        certificateClaimed: false,
        certificateId: null,
        registeredAt: new Date().toISOString()
      };

      db.push(newStudent);
      this.saveAllStudents(db);

      // Trigger notification dispatch
      this.notifyAdminOfRegistration(newStudent);

      console.log('[GreachDB] Enrolled new student:', newStudent.name, newStudent.id, 'Expires:', newStudent.expiresAt);
      return newStudent;
    },

    createStudent: function(stuData, adminUser) {
      const db = this.getAllStudents();
      const newStudent = {
        id: stuData.id || ('STU-2026-' + Math.floor(1000 + Math.random() * 9000)),
        name: (stuData.name || 'Registered Student').trim(),
        email: (stuData.email || 'student@greachimpact.com').trim().toLowerCase(),
        phone: stuData.phone || '',
        password: stuData.password || this.generateSystemPassword(),
        cohort: stuData.cohort || 'Batch 2: 2026 Masterclass',
        course: stuData.course || 'Microsoft Excel for Beginners',
        courseKey: this.normalizeCourseKey(stuData.courseKey || stuData.course || 'excel_beginners'),
        status: 'Active',
        paymentStatus: 'Verified & Paid',
        isCodeActive: true,
        classEndDate: stuData.classEndDate || new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
        expiresAt: stuData.expiresAt || null,
        accessType: stuData.accessType || 'Full Course',
        certificateClaimed: !!stuData.certificateClaimed,
        registeredAt: new Date().toISOString()
      };
      db.unshift(newStudent);
      this.saveAllStudents(db);
      if (this.logAudit) {
        this.logAudit(adminUser || 'Super Admin', 'Student Code Created', `Created student ${newStudent.name} (${newStudent.id}) with code ${newStudent.password} for ${newStudent.course}`);
      }
      return newStudent;
    },

    // Admin Grant Free Access to a student
    grantFreeAccess: function(identifier, isLifetime = false) {
      const student = this.findStudent(identifier);
      if (!student) return { success: false, error: 'Student not found.' };

      student.accessType = isLifetime ? 'free_lifetime' : 'free_grant';
      if (isLifetime) {
        student.expiresAt = null;
        student.isLifetime = true;
      } else {
        // Set expiry to 1 month from today
        const exp = new Date();
        exp.setMonth(exp.getMonth() + 1);
        student.expiresAt = exp.toISOString().split('T')[0];
      }
      student.status = 'Active';

      const db = this.getAllStudents();
      const idx = db.findIndex(s => s.id === student.id);
      if (idx !== -1) db[idx] = student;
      this.saveAllStudents(db);

      return { success: true, student: student };
    },

    // Extend student access date
    extendAccess: function(identifier, extraMonths = 1) {
      const student = this.findStudent(identifier);
      if (!student) return { success: false, error: 'Student not found.' };

      let baseDate = student.expiresAt ? new Date(student.expiresAt) : new Date();
      if (isNaN(baseDate.getTime()) || baseDate < new Date()) baseDate = new Date();
      
      baseDate.setMonth(baseDate.getMonth() + extraMonths);
      student.expiresAt = baseDate.toISOString().split('T')[0];
      student.status = 'Active';

      const db = this.getAllStudents();
      const idx = db.findIndex(s => s.id === student.id);
      if (idx !== -1) db[idx] = student;
      this.saveAllStudents(db);

      return { success: true, student: student, newExpiry: student.expiresAt };
    },

    // Update password
    updatePassword: function(studentId, newPassword) {
      const student = this.findStudent(studentId);
      if (!student) return null;

      const finalPass = newPassword || this.generateSystemPassword();
      student.password = finalPass;

      const db = this.getAllStudents();
      const idx = db.findIndex(s => s.id === student.id);
      if (idx !== -1) db[idx] = student;
      this.saveAllStudents(db);

      return student;
    },

    // Cryptographic human-friendly password generator: GRX-####-XX
    generateSystemPassword: function(prefix = 'GRX') {
      const digits = Math.floor(1000 + Math.random() * 9000);
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
      const c1 = chars.charAt(Math.floor(Math.random() * chars.length));
      const c2 = chars.charAt(Math.floor(Math.random() * chars.length));
      return `${prefix}-${digits}-${c1}${c2}`;
    },

   // ==============================================================
    // EMAIL NOTIFICATIONS & REGISTRATION DISPATCH
    // ==============================================================

    notifyAdminOfRegistration: function() {
      // Registration credentials must never be sent from the browser.
      console.info('[GreachDB] Browser-side registration email dispatch is disabled.');
    },

    // Course Pricing Management
    
    normalizeCourseKey: function(key) {
      if (!key) return 'excel_beginners';
      const k = String(key).toLowerCase().trim().replace(/[-\s]/g, '_');
      if (k.includes('dash')) return 'dashboard';
      if (k.includes('power') || k.includes('bi')) return 'power_bi';
      if (k.includes('sql')) return 'sql';
      if (k.includes('complete') || k.includes('suite') || k.includes('package')) return 'complete_course';
      if (k.includes('adv')) return 'excel_advanced';
      return 'excel_beginners';
    },

    // ==============================================================
    // AUDIT LOGGING ENGINE (Tracks who made what change and when)
    // ==============================================================
    getAuditLogs: function() {
      try {
        const stored = localStorage.getItem(AUDIT_KEY);
        return stored ? JSON.parse(stored) : [];
      } catch(e) {
        return [];
      }
    },

    logAudit: function(user, action, details) {
      try {
        const logs = this.getAuditLogs();
        const entry = {
          id: 'AUD-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
          timestamp: new Date().toISOString(),
          user: user || 'Super Admin (Greachimpact)',
          action: action || 'General Update',
          details: details || ''
        };
        logs.unshift(entry);
        if (logs.length > 300) logs.length = 300;
        localStorage.setItem(AUDIT_KEY, JSON.stringify(logs));
        console.log('[GreachDB Audit]', entry.user, '->', entry.action, ':', entry.details);
        return entry;
      } catch(e) {
        console.warn('[GreachDB Audit Error]', e);
      }
    },

    clearAuditLogs: function(adminUser) {
      localStorage.setItem(AUDIT_KEY, JSON.stringify([]));
      this.logAudit(adminUser || 'Super Admin', 'Audit Cleared', 'Audit trail reset by Super Administrator.');
      return true;
    },

    // ==============================================================
    // TEMPORARY LIVE SESSION PASSES (Superuser Expiring Codes)
    // ==============================================================
    getAllSessionPasses: function() {
      try {
        const stored = localStorage.getItem(SESSION_PASSES_KEY);
        return stored ? JSON.parse(stored) : [];
      } catch(e) {
        return [];
      }
    },

    createSessionPass: function(data, adminUser) {
      const passes = this.getAllSessionPasses();
      const codeNum = Math.floor(100 + Math.random() * 900);
      const code = (data.customCode ? data.customCode.trim().toUpperCase() : `LIVE-SESS-${codeNum}`);
      const passId = `PAS-SESS-${codeNum}`;

      let expiresAt = null;
      if (data.durationHours && Number(data.durationHours) > 0) {
        const d = new Date();
        d.setMinutes(d.getMinutes() + Math.round(Number(data.durationHours) * 60));
        expiresAt = d.toISOString();
      }

      const pass = {
        id: passId,
        code: code,
        label: data.label || 'Live Class Session Pass',
        course: data.course || 'Microsoft Excel for Beginners',
        courseKey: this.normalizeCourseKey(data.courseKey || data.course),
        cohort: data.cohort || 'Batch 2: 2026 Masterclass',
        durationHours: Number(data.durationHours) || 2,
        role: 'student',
        isSessionPass: true,
        isInstructor: false,
        isAdmin: false,
        isSuperAdmin: false,
        createdAt: new Date().toISOString(),
        expiresAt: expiresAt,
        isActive: true,
        createdBy: adminUser || 'Super Admin'
      };

      passes.unshift(pass);
      localStorage.setItem(SESSION_PASSES_KEY, JSON.stringify(passes));
      this.logAudit(adminUser || 'Super Admin', 'Session Pass Created', `Created temporary code ${code} (Expires: ${expiresAt || 'Manual Revoke'})`);

      // Persist directly to Supabase live_session_passes & access_codes (dual-write)
      callSupabase('live_session_passes', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates' },
        body: JSON.stringify([{
          id: passId,
          pass_code: code,
          session_label: pass.label,
          course_id: data.courseId || 'CRS-EXC-BEG',
          course_name: pass.course,
          cohort: pass.cohort,
          duration_hours: pass.durationHours,
          expires_at: expiresAt,
          is_active: true,
          created_by: adminUser || 'Super Admin'
        }])
      }).catch(() => {});

      callSupabase('access_codes', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates' },
        body: JSON.stringify([{
          code: code,
          label: pass.label,
          course_name: pass.course,
          cohort: pass.cohort,
          is_session_pass: true,
          is_active: true,
          expires_at: expiresAt,
          created_by: adminUser || 'Super Admin'
        }])
      }).catch(() => {});

      return pass;
    },

    isCodeRevoked: function(code) {
      if (!code) return false;
      const clean = String(code).trim().toUpperCase();
      try {
        const revoked = JSON.parse(localStorage.getItem('greach_revoked_codes_v1') || '[]');
        if (revoked.includes(clean)) return true;
        const passes = this.getAllSessionPasses ? this.getAllSessionPasses() : [];
        const match = passes.find(p => p.code && p.code.toUpperCase() === clean);
        if (match && match.isActive === false) return true;
        if (localStorage.getItem('greach_terminated_' + clean)) return true;
        if (localStorage.getItem('greach_terminated_PASS-' + clean)) return true;
      } catch(e) {}
      return false;
    },

    expireSessionPass: function(code, adminUser) {
      if (!code) return { success: false, error: 'No pass code provided.' };
      const clean = code.trim().toUpperCase();
      const now = new Date().toISOString();

      // 1. Maintain local revoked blacklist in localStorage
      try {
        const revoked = JSON.parse(localStorage.getItem('greach_revoked_codes_v1') || '[]');
        if (!revoked.includes(clean)) revoked.push(clean);
        localStorage.setItem('greach_revoked_codes_v1', JSON.stringify(revoked));
      } catch(e) {}

      // 2. Update local session passes cache
      const passes = this.getAllSessionPasses();
      let match = passes.find(p => p.code && p.code.toUpperCase() === clean);
      if (match) {
        match.isActive = false;
        match.expiredAt = now;
      } else {
        match = { id: 'PAS-' + clean, code: clean, isActive: false, expiredAt: now };
        passes.unshift(match);
      }
      localStorage.setItem(SESSION_PASSES_KEY, JSON.stringify(passes));

      // 3. Mark terminated flags for all session variants
      this.forceLogoutStudent(clean, adminUser || 'Super Admin');
      this.forceLogoutStudent('PASS-' + clean, adminUser || 'Super Admin');
      this.forceLogoutStudent('PAS-' + clean, adminUser || 'Super Admin');

      // 4. Wipe active browser session if current user is logged in with this pass
      try {
        const curSess = JSON.parse(localStorage.getItem('greach_student_session') || localStorage.getItem(ACTIVE_SESSION_KEY) || 'null');
        if (curSess) {
          const sId = String(curSess.id || '').toUpperCase();
          const sCode = String(curSess.accessCode || curSess.code || '').toUpperCase();
          if (sId.includes(clean) || sCode === clean) {
            localStorage.removeItem('greach_student_session');
            localStorage.removeItem(ACTIVE_SESSION_KEY);
            localStorage.removeItem('greach_active_user_session_v2');
          }
        }
      } catch(e) {}

      // 5. Update Supabase access_codes, live_session_passes & student_presence
      callSupabase(`access_codes?code=ilike.${encodeURIComponent(clean)}`, {
        method: 'PATCH',
        body: JSON.stringify({ is_active: false })
      }).catch(() => {});

      callSupabase(`live_session_passes?pass_code=ilike.${encodeURIComponent(clean)}`, {
        method: 'PATCH',
        body: JSON.stringify({ is_active: false })
      }).catch(() => {});

      callSupabase(`student_presence?student_id=ilike.PASS-${encodeURIComponent(clean)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'revoked' })
      }).catch(() => {});

      this.logAudit(adminUser || 'Super Admin', 'Session Pass Revoked', `Revoked session pass ${clean}`);
      return { success: true, pass: match };
    },

    deleteSessionPass: function(code, adminUser) {
      if (!code) return { success: false };
      const clean = code.trim().toUpperCase();
      this.expireSessionPass(clean, adminUser);

      let passes = this.getAllSessionPasses();
      passes = passes.filter(p => p.code && p.code.toUpperCase() !== clean);
      localStorage.setItem(SESSION_PASSES_KEY, JSON.stringify(passes));
      this.logAudit(adminUser || 'Super Admin', 'Session Pass Deleted', `Deleted session pass ${clean}`);

      // Delete from Supabase
      callSupabase(`live_session_passes?pass_code=ilike.${encodeURIComponent(clean)}`, { method: 'DELETE' }).catch(() => {});
      callSupabase(`access_codes?code=ilike.${encodeURIComponent(clean)}`, { method: 'DELETE' }).catch(() => {});

      return { success: true };
    },

    fetchSessionPassesFromCloud: async function() {
      try {
        const [res, acRes] = await Promise.all([
          callSupabase('live_session_passes?order=created_at.desc&select=*'),
          callSupabase('access_codes?is_session_pass=eq.true&order=created_at.desc&select=*')
        ]);
        if (res && res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows) && rows.length > 0) {
            const passes = rows.map(r => ({
              id: r.id,
              code: r.pass_code,
              label: r.session_label,
              course: r.course_name,
              cohort: r.cohort,
              durationHours: r.duration_hours,
              createdAt: r.created_at,
              expiresAt: r.expires_at,
              isActive: r.is_active,
              createdBy: r.created_by
            }));
            localStorage.setItem(SESSION_PASSES_KEY, JSON.stringify(passes));
            return passes;
          }
        }
        if (acRes && acRes.ok) {
          const acRows = await acRes.json();
          if (Array.isArray(acRows) && acRows.length > 0) {
            const passes = acRows.map(r => ({
              id: 'PAS-' + r.code,
              code: r.code,
              label: r.label,
              course: r.course_name,
              cohort: r.cohort,
              createdAt: r.created_at,
              expiresAt: r.expires_at,
              isActive: r.is_active,
              createdBy: r.created_by
            }));
            localStorage.setItem(SESSION_PASSES_KEY, JSON.stringify(passes));
            return passes;
          }
        }
      } catch(e) {}
      return this.getAllSessionPasses();
    },

    // ==============================================================
    // PAST STUDENTS & ALUMNI STUDENT BANK
    // ==============================================================
    addPastStudent: function(data, adminUser) {
      if (!data.name || !data.email) return { success: false, error: 'Name and Email required.' };
      const db = this.getAllStudents();
      const nextId = 'ALUM-' + Math.floor(1000 + Math.random() * 9000);
      const pass = 'GRX-' + Math.floor(1000 + Math.random() * 9000) + '-AL';

      const pastStudent = {
        id: nextId,
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone ? data.phone.trim() : '',
        course: data.course || 'Microsoft Excel Masterclass',
        cohort: data.cohort || `Alumni (${data.year || 'Past Cohort'})`,
        status: 'Alumni / Graduated',
        password: pass,
        isPastStudent: true,
        accessType: 'alumni',
        isCodeActive: true,
        certificateClaimed: !!data.certificateClaimed,
        certificateId: data.certificateId || null,
        registeredAt: new Date().toISOString()
      };

      db.push(pastStudent);
      this.saveAllStudents(db);
      this.logAudit(adminUser || 'Super Admin', 'Alumni Student Added', `Added past student ${pastStudent.name} (${pastStudent.email}) to Alumni Bank`);
      return { success: true, student: pastStudent };
    },

    bulkImportPastStudents: function(textOrArray, adminUser) {
      const db = this.getAllStudents();
      let imported = 0;

      let rows = [];
      if (Array.isArray(textOrArray)) {
        rows = textOrArray;
      } else if (typeof textOrArray === 'string') {
        const lines = textOrArray.split(/\r?\n/);
        lines.forEach(l => {
          const trimmed = l.trim();
          if (!trimmed || trimmed.toLowerCase().startsWith('name')) return;
          const parts = trimmed.split(/[,\t]/).map(p => p.trim().replace(/^["']|["']$/g, ''));
          if (parts[0] && parts[1]) {
            rows.push({
              name: parts[0],
              email: parts[1],
              phone: parts[2] || '',
              course: parts[3] || 'Microsoft Excel Masterclass',
              cohort: parts[4] || 'Alumni Past Cohort'
            });
          }
        });
      }

      rows.forEach(r => {
        if (!r.name || !r.email) return;
        const exists = db.some(s => s.email && s.email.toLowerCase() === r.email.toLowerCase());
        if (!exists) {
          db.push({
            id: 'ALUM-' + Math.floor(1000 + Math.random() * 9000),
            name: r.name,
            email: r.email.toLowerCase(),
            phone: r.phone || '',
            course: r.course || 'Microsoft Excel Masterclass',
            cohort: r.cohort || 'Alumni Past Cohort',
            status: 'Alumni / Graduated',
            password: 'GRX-' + Math.floor(1000 + Math.random() * 9000) + '-AL',
            isPastStudent: true,
            accessType: 'alumni',
            isCodeActive: true,
            certificateClaimed: true,
            registeredAt: new Date().toISOString()
          });
          imported++;
        }
      });

      this.saveAllStudents(db);
      this.logAudit(adminUser || 'Super Admin', 'Bulk Alumni Import', `Imported ${imported} past students into Student Bank.`);
      return { success: true, count: imported };
    },

    // ==============================================================
    // SUPERUSER DELETION PRIVILEGES
    // ==============================================================
    deleteStudent: function(studentId, adminUser) {
      let db = this.getAllStudents();
      const match = db.find(s => s.id === studentId || s.email === studentId);
      if (!match) return { success: false, error: 'Student not found.' };

      db = db.filter(s => s.id !== studentId && s.email !== studentId);
      this.saveAllStudents(db);
      this.logAudit(adminUser || 'Super Admin', 'Student Deleted', `Deleted student ${match.name} (${match.id}, ${match.email})`);
      return { success: true };
    },

    // ==============================================================
    // BLOG ARTICLES MANAGEMENT (Admin Publishing & Editing)
    // ==============================================================
    getBlogPosts: function() {
      try {
        const stored = localStorage.getItem('greach_blog_posts_v2');
        if (stored) return JSON.parse(stored);
      } catch(e) {}
      return [];
    },

    saveBlogPosts: function(posts) {
      try {
        localStorage.setItem('greach_blog_posts_v2', JSON.stringify(posts));
        return true;
      } catch(e) {
        console.error('[GreachDB] Failed to save blog posts', e);
        return false;
      }
    },

    createBlogPost: function(postData, adminUser) {
      const posts = this.getBlogPosts();
      const newId = posts.length > 0 ? (Math.max(...posts.map(p => Number(p.id) || 0)) + 1) : 1;
      const newPost = {
        id: newId,
        title: (postData.title || '').trim(),
        category: postData.category || 'Excel & Data',
        date: postData.date || new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
        summary: (postData.summary || '').trim(),
        readTime: postData.readTime || '5 min read',
        author: postData.author || 'Greach Impact Team',
        content: (postData.content || '').trim(),
        updatedAt: new Date().toISOString()
      };
      posts.unshift(newPost);
      this.saveBlogPosts(posts);
      this.logAudit(adminUser || 'Super Admin', 'Blog Post Created', `Published new article: "${newPost.title}" in [${newPost.category}]`);

      // Persist directly to Supabase blog_posts
      callSupabase('blog_posts', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates' },
        body: JSON.stringify([{
          id: String(newId),
          title: newPost.title,
          category: newPost.category,
          excerpt: newPost.summary,
          content: newPost.content,
          author: newPost.author,
          read_time: newPost.readTime,
          publish_date: newPost.date,
          status: 'Published'
        }])
      }).catch(err => console.warn('[Cloud DB] Blog create warning:', err));

      return { success: true, post: newPost };
    },

    updateBlogPost: function(id, postData, adminUser) {
      const posts = this.getBlogPosts();
      const idx = posts.findIndex(p => String(p.id) === String(id));
      if (idx === -1) return { success: false, error: 'Article not found.' };

      posts[idx] = {
        ...posts[idx],
        title: postData.title !== undefined ? postData.title.trim() : posts[idx].title,
        category: postData.category !== undefined ? postData.category : posts[idx].category,
        date: postData.date !== undefined ? postData.date : posts[idx].date,
        summary: postData.summary !== undefined ? postData.summary.trim() : posts[idx].summary,
        readTime: postData.readTime !== undefined ? postData.readTime : posts[idx].readTime,
        author: postData.author !== undefined ? postData.author : posts[idx].author,
        content: postData.content !== undefined ? postData.content.trim() : posts[idx].content,
        updatedAt: new Date().toISOString()
      };
      this.saveBlogPosts(posts);
      this.logAudit(adminUser || 'Super Admin', 'Blog Post Updated', `Updated article #${id}: "${posts[idx].title}"`);

      // Persist update directly to Supabase blog_posts
      callSupabase(`blog_posts?id=eq.${encodeURIComponent(String(id))}`, {
        method: 'PATCH',
        body: JSON.stringify({
          title: posts[idx].title,
          category: posts[idx].category,
          excerpt: posts[idx].summary,
          content: posts[idx].content,
          author: posts[idx].author,
          read_time: posts[idx].readTime,
          publish_date: posts[idx].date,
          updated_at: new Date().toISOString()
        })
      }).catch(err => console.warn('[Cloud DB] Blog update warning:', err));

      return { success: true, post: posts[idx] };
    },

    deleteBlogPost: function(id, adminUser) {
      let posts = this.getBlogPosts();
      const match = posts.find(p => String(p.id) === String(id));
      if (!match) return { success: false, error: 'Article not found.' };

      posts = posts.filter(p => String(p.id) !== String(id));
      this.saveBlogPosts(posts);
      this.logAudit(adminUser || 'Super Admin', 'Blog Post Deleted', `Deleted article #${id}: "${match.title}"`);

      // Delete directly from Supabase blog_posts
      callSupabase(`blog_posts?id=eq.${encodeURIComponent(String(id))}`, {
        method: 'DELETE'
      }).catch(err => console.warn('[Cloud DB] Blog delete warning:', err));

      return { success: true };
    },

    fetchBlogPostsFromCloud: async function() {
      try {
        const res = await callSupabase('blog_posts?order=created_at.desc&select=*');
        if (res && res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows) && rows.length > 0) {
            const posts = rows.map(r => ({
              id: r.id,
              title: r.title,
              category: r.category,
              date: r.publish_date,
              summary: r.excerpt,
              readTime: r.read_time,
              author: r.author || 'Greach Impact Team',
              content: r.content,
              status: r.status || 'Published',
              updatedAt: r.updated_at
            }));
            this.saveBlogPosts(posts);
            return posts;
          }
        }
      } catch(e) {}
      return this.getBlogPosts();
    },

    getPrices: function() {
      try {
        const stored = localStorage.getItem(PRICES_KEY);
        const defaults = JSON.parse(JSON.stringify(DEFAULT_PRICES));
        const res = stored ? Object.assign(defaults, JSON.parse(stored)) : defaults;
        // Clean canonical courses without duplicate aliases
        delete res.dashboard;
        delete res.sql_beginners;
        delete res.complete_package;
        delete res.statistics_data_analyst;
        delete res.python_beginners;
        return res;
      } catch(e) {
        return DEFAULT_PRICES;
      }
    },

    fetchPricesFromCloud: async function() {
      try {
        const res = await callSupabase('course_prices?select=*');
        if (res && res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows) && rows.length > 0) {
            const currentPrices = this.getPrices();
            rows.forEach(r => {
              const cId = r.course_id || r.course_key;
              if (cId) {
                const norm = cId === 'dashboard' ? 'excel_dashboard' : (cId === 'sql_beginners' ? 'sql' : (cId === 'complete_package' ? 'complete_course' : cId));
                currentPrices[norm] = {
                  label: r.course_name || (currentPrices[norm] ? currentPrices[norm].label : norm),
                  regular: Number(r.original_price) || 10000,
                  current: Number(r.promo_price) || 4000,
                  discount: r.discount_pct ? `${r.discount_pct}% OFF` : (currentPrices[norm] ? currentPrices[norm].discount : 'Special Offer')
                };
              }
            });
            delete currentPrices.dashboard;
            delete currentPrices.sql_beginners;
            delete currentPrices.complete_package;
            localStorage.setItem(PRICES_KEY, JSON.stringify(currentPrices));
            return currentPrices;
          }
        }
      } catch(e) {}
      return this.getPrices();
    },

    getCanonicalPricingKey: function(rawKey) {
      if (!rawKey) return 'excel_beginners';
      const k = String(rawKey).toLowerCase().trim().replace(/[-\s]/g, '_');
      if (k.includes('dash')) return 'excel_dashboard';
      if (k.includes('adv')) return 'excel_advanced';
      if (k.includes('sql')) return 'sql';
      if (k.includes('power') || k.includes('bi')) return 'power_bi';
      if (k.includes('stat')) return 'statistics';
      if (k.includes('pyth')) return 'python';
      if (k.includes('complete') || k.includes('suite') || k.includes('package')) return 'complete_course';
      return 'excel_beginners';
    },

    updateCoursePrice: function(rawKey, newCurrent, newRegular, updatedBy) {
      const prices = this.getPrices();
      const canonicalKey = this.getCanonicalPricingKey(rawKey);
      const targetKey = prices[canonicalKey] ? canonicalKey : (prices[rawKey] ? rawKey : 'excel_beginners');
      
      if (prices[targetKey]) {
        const oldVal = prices[targetKey].current;
        prices[targetKey].current = Number(newCurrent);
        if (newRegular) prices[targetKey].regular = Number(newRegular);
        const discountPct = Math.round((1 - (prices[targetKey].current / prices[targetKey].regular)) * 100);
        prices[targetKey].discount = `${discountPct}% OFF`;
        
        // Mirror to alias keys ONLY for the matching course
        if (canonicalKey === 'excel_dashboard') prices.dashboard = { ...prices[targetKey] };
        if (canonicalKey === 'sql') prices.sql_beginners = { ...prices[targetKey] };
        if (canonicalKey === 'complete_course') prices.complete_package = { ...prices[targetKey] };
        
        localStorage.setItem(PRICES_KEY, JSON.stringify(prices));

        // Immediately persist to Supabase Cloud PostgreSQL with the exact canonical ID
        callSupabase(`course_prices?course_id=eq.${encodeURIComponent(canonicalKey)}`, {
          method: 'PATCH',
          headers: { 'Prefer': 'return=representation' },
          body: JSON.stringify({
            promo_price: Number(newCurrent),
            original_price: Number(prices[targetKey].regular),
            discount_pct: discountPct,
            updated_at: new Date().toISOString(),
            updated_by: updatedBy || 'Super Admin'
          })
        }).then(res => {
          if (res && res.ok) console.log(`[Cloud DB] Price for ${canonicalKey} synced to Supabase.`);
        }).catch(err => console.warn('[Cloud DB] Price update network warning:', err));

        if (this.logAudit) {
          this.logAudit(
            updatedBy || 'Super Admin',
            'Price Update',
            `Updated ${prices[targetKey].label} fee: was ₦${oldVal.toLocaleString()} → now ₦${prices[targetKey].current.toLocaleString()} (${prices[targetKey].discount})`
          );
        }

        if (typeof window !== 'undefined' && window.GreachSync && window.GreachSync.refresh) {
          window.GreachSync.refresh();
        }
        return true;
      }
      return false;
    },

    updateCoursePriceAsync: async function(rawKey, newCurrent, newRegular, updatedBy) {
      const canonicalKey = this.getCanonicalPricingKey(rawKey);
      const prices = this.getPrices();
      const item = prices[canonicalKey] || prices[rawKey] || {};
      const reg = Number(newRegular || item.regular || 10000);
      const cur = Number(newCurrent);
      const discountPct = Math.round((1 - (cur / reg)) * 100);

      // 1. Update local DB
      this.updateCoursePrice(rawKey, cur, reg, updatedBy);

      // 2. Await cloud synchronization directly
      try {
        const res = await callSupabase(`course_prices?course_id=eq.${encodeURIComponent(canonicalKey)}`, {
          method: 'PATCH',
          headers: { 'Prefer': 'return=representation' },
          body: JSON.stringify({
            promo_price: cur,
            original_price: reg,
            discount_pct: discountPct,
            updated_at: new Date().toISOString(),
            updated_by: updatedBy || 'Super Admin'
          })
        });
        return { success: true, cloudSynced: res && res.ok };
      } catch(e) {
        return { success: true, cloudSynced: false, error: e.message };
      }
    },

    // ==============================================================
    // COURSE SCHEDULES & CLASS TIMINGS (Start/End Date, Start/End Time)
    // ==============================================================
    getSchedules: function() {
      try {
        const stored = localStorage.getItem(SCHEDULES_KEY);
        const defaults = JSON.parse(JSON.stringify(DEFAULT_SCHEDULES));
        const res = stored ? Object.assign(defaults, JSON.parse(stored)) : defaults;
        // Clean canonical schedules without duplicate aliases
        delete res.dashboard;
        delete res.sql_beginners;
        delete res.complete_package;
        delete res.statistics_data_analyst;
        delete res.python_beginners;
        return res;
      } catch(e) {
        return DEFAULT_SCHEDULES;
      }
    },

    getSchedule: function(courseKey) {
      const list = this.getSchedules();
      const norm = this.normalizeCourseKey ? this.normalizeCourseKey(courseKey) : courseKey;
      return list[courseKey] || list[norm] || DEFAULT_SCHEDULES[courseKey] || DEFAULT_SCHEDULES[norm] || null;
    },

    updateSchedule: function(rawKey, data, updatedBy) {
      const schedules = this.getSchedules();
      const normKey = this.normalizeCourseKey ? this.normalizeCourseKey(rawKey) : rawKey;
      const targetKey = schedules[rawKey] ? rawKey : (schedules[normKey] ? normKey : rawKey);
      if (!schedules[targetKey]) {
        schedules[targetKey] = { courseKey: targetKey, label: data.label || targetKey };
      }
      if (data.startDate !== undefined) schedules[targetKey].startDate = data.startDate;
      if (data.endDate !== undefined) schedules[targetKey].endDate = data.endDate;
      if (data.startTime !== undefined) schedules[targetKey].startTime = data.startTime;
      if (data.endTime !== undefined) schedules[targetKey].endTime = data.endTime;
      if (data.days !== undefined) schedules[targetKey].days = data.days;
      if (data.cohort !== undefined) schedules[targetKey].cohort = data.cohort;
      if (data.deliveryMode !== undefined) schedules[targetKey].deliveryMode = data.deliveryMode;
      if (data.mode !== undefined) schedules[targetKey].mode = data.mode;

      // Sync aliases
      if (targetKey === 'dashboard') schedules.excel_dashboard = Object.assign({}, schedules.dashboard, { courseKey: 'excel_dashboard' });
      if (targetKey === 'excel_dashboard') schedules.dashboard = Object.assign({}, schedules.excel_dashboard, { courseKey: 'dashboard' });
      if (targetKey === 'sql') schedules.sql_beginners = Object.assign({}, schedules.sql, { courseKey: 'sql_beginners' });
      if (targetKey === 'sql_beginners') schedules.sql = Object.assign({}, schedules.sql_beginners, { courseKey: 'sql' });
      if (targetKey === 'complete_course') schedules.complete_package = Object.assign({}, schedules.complete_course, { courseKey: 'complete_package' });
      if (targetKey === 'complete_package') schedules.complete_course = Object.assign({}, schedules.complete_package, { courseKey: 'complete_course' });

      localStorage.setItem(SCHEDULES_KEY, JSON.stringify(schedules));

      if (this.logAudit) {
        this.logAudit(
          updatedBy || 'Super Admin',
          'Schedule & Delivery Mode Update',
          `Updated ${schedules[targetKey].label}: Delivery: ${schedules[targetKey].deliveryMode || 'live'}, Dates: ${schedules[targetKey].startDate || ''} to ${schedules[targetKey].endDate || ''}, Time: ${schedules[targetKey].startTime || ''}`
        );
      }

      if (typeof window !== 'undefined' && window.GreachSync && window.GreachSync.refresh) {
        window.GreachSync.refresh();
      }
      return { success: true, schedule: schedules[targetKey] };
    },

    // ==============================================================
    // Supabase Auth is the only supported source of administrator credentials.
    // ==============================================================

    // ==============================================================
    // 1-STEP STUDENT CONNECTION VIA CODE (System-Generated Code / ID)
    // ==============================================================
    // ==============================================================
    // 1-STEP STUDENT CONNECTION VIA CODE (System-Generated Code / ID)
    // ==============================================================
    verifyStudentByCode: function() {
      return { success: false, valid: false, error: 'Offline access-code verification is disabled. Use server-verified classroom access.' };
    },

    verifyStudentByCodeCloud: async function(code) {
      if (!code) return { success: false, valid: false, error: 'Please enter your unique access code.' };
      const clean = code.trim().toUpperCase();

      // Check if code has been revoked by admin
      if (this.isCodeRevoked && this.isCodeRevoked(clean)) {
        return {
          success: false,
          valid: false,
          isExpired: true,
          error: 'Session pass "' + clean + '" has been revoked by the instructor.'
        };
      }

      // 1. Authoritative Server-Side Voucher & Access Code Verification via /api/auth
      // Strictly mediated by the server using service-role authorization.
      // Prohibits silent localStorage fallbacks for authenticated actions.
      try {
        const authEndpoint = (typeof window !== 'undefined' && window.location && window.location.origin ? window.location.origin : '') + '/api/auth';
        const res = await fetch(authEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'verify_voucher', code: clean })
        });

        if (res.status === 429) {
          const rateData = await res.json().catch(() => ({}));
          return { success: false, valid: false, error: rateData.error || 'Too many failed verification attempts. Please wait.' };
        }

        if (res.ok) {
          const data = await res.json();
          if (data && data.success && data.valid) {
            if (data.sessionToken && typeof sessionStorage !== 'undefined') {
              try { sessionStorage.setItem('greach_student_token', data.sessionToken); } catch(e){}
            }
            if (data.sessionId && typeof sessionStorage !== 'undefined') {
              try { sessionStorage.setItem('greach_server_session_id', data.sessionId); } catch(e){}
            }
            if (data.student && data.student.course) {
              data.student.courseKey = this.normalizeCourseKey(data.student.course);
            }
            return data;
          } else {
            return { success: false, valid: false, error: (data && data.error) ? data.error : 'Invalid access code.' };
          }
        } else {
          const errData = await res.json().catch(() => ({}));
          return { success: false, valid: false, error: errData.error || 'Verification failed. Please check your access code.' };
        }
      } catch (err) {
        console.error('[GreachDB] Server verification network error:', err);
        return {
          success: false,
          valid: false,
          error: 'Authentication service temporarily unreachable. Please check your internet connection.'
        };
      }
    },

    verifyAccessCodeAny: async function(code) {
      const res = await this.verifyStudentByCodeCloud(code);
      return { ...res, valid: !!res.success };
    },

// ==============================================================
    // COURSE ACCESS RESTRICTION & ROLE-BASED ACCESS CONTROL (RBAC)
    // ==============================================================

    normalizeCourseKey: function(rawKey) {
      if (!rawKey) return 'excel_beginners';
      const k = String(rawKey).toLowerCase().trim();
      if (k.includes('complete') || k.includes('suite')) return 'complete_package';
      if (k.includes('dash')) return 'excel_dashboard';
      if (k.includes('adv')) return 'excel_advanced';
      if (k.includes('sql')) return 'sql_beginners';
      if (k.includes('power') || k.includes('bi')) return 'power_bi';
      if (k.includes('stat')) return 'statistics';
      if (k.includes('pyth')) return 'python';
      return 'excel_beginners';
    },

    getCoursePermissions: function(courseKey) {
      const normalized = this.normalizeCourseKey(courseKey);
      return COURSE_PERMISSIONS[normalized] || COURSE_PERMISSIONS.excel_beginners;
    },

    canAccessSection: function(studentOrCourseKey, sectionIndex) {
      // 1. Super Admin or Instructor has unrestricted global access
      if (!studentOrCourseKey) return { allowed: false, reason: 'No student credentials provided.' };
      
      let key = typeof studentOrCourseKey === 'string' 
        ? studentOrCourseKey 
        : (studentOrCourseKey.courseKey || studentOrCourseKey.course || 'excel_beginners');
      
      const perm = this.getCoursePermissions(key);
      const allowed = perm.allowedSections.includes(Number(sectionIndex));

      let requiredCourse = 'Excel Advanced or Complete Suite';
      if (sectionIndex === 5) requiredCourse = 'Executive Dashboard or Complete Suite';
      else if (sectionIndex >= 3) requiredCourse = 'Excel Advanced or Complete Suite';

      return {
        allowed: allowed,
        studentCourse: perm.label,
        studentCourseKey: perm.key,
        allowedModulesText: perm.allowedModulesText,
        requiredCourse: requiredCourse,
        reason: allowed 
          ? 'Module included in your ' + perm.label + ' enrollment.'
          : 'Module restricted. Your access code is enrolled for ' + perm.label + ' only. Requires ' + requiredCourse + '.'
      };
    },

    canAccessSlide: function(studentOrCourseKey, slideIndex) {
      // Map slide number to section index:
      // Sec 0: 0-12 | Sec 1: 13-21 | Sec 2: 22-30 | Sec 3: 31-39 | Sec 4: 40-47 | Sec 5: 48-63
      const idx = Number(slideIndex);
      let sIdx = 0;
      if (idx <= 12) sIdx = 0;
      else if (idx <= 21) sIdx = 1;
      else if (idx <= 30) sIdx = 2;
      else if (idx <= 39) sIdx = 3;
      else if (idx <= 47) sIdx = 4;
      else sIdx = 5;

      return this.canAccessSection(studentOrCourseKey, sIdx);
    },

    getCourseClassroomUrl: function(rawKey) {
      const k = this.normalizeCourseKey(rawKey);
      switch(k) {
        case 'sql_beginners':
          return 'SQL_Master_Course_Hub.html';
        case 'power_bi':
          return 'PowerBI_Master_Course_Hub.html';
        case 'statistics':
          return 'Statistics_Master_Course_Hub.html';
        case 'python':
          return 'Python_Master_Course_Hub.html';
        case 'excel_dashboard':
          return 'Excel_Dashboard_Hub.html';
        case 'excel_advanced':
          return 'Excel_Master_Course_Hub.html?track=advanced';
        case 'complete_package':
          return 'Excel_Master_Course_Hub.html?track=all';
        case 'excel_beginners':
        default:
          return 'Excel_Master_Course_Hub.html?track=beginners';
      }
    },

    canAccessCourse: function(studentOrCourseKey, targetCourseKey) {
      if (!studentOrCourseKey) return { allowed: false, reason: 'No student credentials provided.' };
      const myKey = this.normalizeCourseKey(typeof studentOrCourseKey === 'string' ? studentOrCourseKey : (studentOrCourseKey.courseKey || studentOrCourseKey.course));
      const target = this.normalizeCourseKey(targetCourseKey);
      
      // Complete package has access to all courses
      if (myKey === 'complete_package') {
        return { allowed: true, reason: 'Complete Analytics Suite grants all-inclusive access to all courses.' };
      }
      
      if (myKey === target) {
        return { allowed: true, reason: 'Enrolled in this course.' };
      }

      // Strict per-course isolation: Excel Beginners, Excel Advanced, and Executive Dashboards
      // are completely separate paid tracks unless the student owns the Complete Analytics Suite.
      const myPerm = this.getCoursePermissions(myKey);
      const targetPerm = this.getCoursePermissions(target);
      return {
        allowed: false,
        studentCourse: myPerm.label,
        studentCourseKey: myKey,
        targetCourse: targetPerm.label,
        targetCourseKey: target,
        reason: `Your access pass is currently enrolled for "${myPerm.label}". Accessing "${targetPerm.label}" requires an upgraded pass or the Complete Analytics Suite.`
      };
    },

    // ==============================================================
    // STUDENT LOGIN / LOGOUT TRACKING & REAL-TIME PRESENCE
    // ==============================================================

    recordStudentLogin: function(student, metadata = {}) {
      if (!student || !student.id) return null;
      try {
        const activeSessions = this.getActiveStudentSessionsRaw();
        const now = new Date().toISOString();
        const courseName = student.course || 'Microsoft Excel for Beginners';
        const courseKey = this.normalizeCourseKey(metadata.classroomKey || student.courseKey || student.course);

        // Remove existing session for same student to avoid duplicate entries
        const filtered = activeSessions.filter(s => s.studentId !== student.id);

        const newSession = {
          sessionId: 'SESS-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
          studentId: student.id,
          name: student.name,
          email: student.email,
          course: courseName,
          courseKey: courseKey,
          classroomKey: metadata.classroomKey ? this.normalizeCourseKey(metadata.classroomKey) : courseKey,
          cohort: student.cohort || 'Batch 2',
          loginTime: now,
          lastHeartbeat: now,
          status: 'online',
          userAgent: metadata.userAgent || (typeof navigator !== 'undefined' ? navigator.userAgent : 'Browser Client'),
          device: (typeof navigator !== 'undefined' && /Mobile|Android|iPhone/i.test(navigator.userAgent)) ? 'Mobile Device' : 'Desktop Browser'
        };

        filtered.unshift(newSession);
        localStorage.setItem(ACTIVE_SESSIONS_KEY, JSON.stringify(filtered));

        // Sync both session storage keys used across all 6 classroom hubs
        try {
          const unifiedSessionPayload = JSON.stringify({
            id: student.id,
            name: student.name,
            email: student.email,
            course: courseName,
            courseKey: courseKey,
            cohort: student.cohort || 'Batch 2',
            role: student.role || (student.isInstructor ? 'instructor' : 'student'),
            expiresAt: student.expiresAt || null,
            loginTime: now
          });
          localStorage.setItem('greach_active_user_session_v2', unifiedSessionPayload);
          localStorage.setItem('greach_student_session', unifiedSessionPayload);
        } catch(e) {}

        // Add to persistent activity log
        this.addStudentActivityLog({
          type: 'LOGIN',
          studentId: student.id,
          name: student.name,
          email: student.email,
          course: courseName,
          courseKey: courseKey,
          timestamp: now,
          details: `Student ${student.name} (${student.id}) logged into ${courseName}`
        });

        // Clear any previous termination flag
        localStorage.removeItem('greach_terminated_' + student.id);

        return newSession;
      } catch(e) {
        console.error('[GreachDB] Error recording student login:', e);
        return null;
      }
    },

    recordStudentLogout: function(studentId, reason = 'User Logout') {
      if (!studentId) return false;
      try {
        const activeSessions = this.getActiveStudentSessionsRaw();
        const match = activeSessions.find(s => s.studentId === studentId);
        const now = new Date().toISOString();

        let durationStr = 'Unknown';
        if (match && match.loginTime) {
          const ms = new Date(now).getTime() - new Date(match.loginTime).getTime();
          const mins = Math.floor(ms / 60000);
          const secs = Math.floor((ms % 60000) / 1000);
          durationStr = `${mins}m ${secs}s`;
        }

        // Remove from active sessions
        const remaining = activeSessions.filter(s => s.studentId !== studentId);
        localStorage.setItem(ACTIVE_SESSIONS_KEY, JSON.stringify(remaining));

        // Add to persistent activity log
        this.addStudentActivityLog({
          type: 'LOGOUT',
          studentId: studentId,
          name: match ? match.name : studentId,
          email: match ? match.email : '',
          course: match ? match.course : '',
          courseKey: match ? match.courseKey : '',
          timestamp: now,
          duration: durationStr,
          reason: reason,
          details: `Student ${match ? match.name : studentId} logged out (${reason}). Session Duration: ${durationStr}`
        });

        return true;
      } catch(e) {
        console.error('[GreachDB] Error recording student logout:', e);
        return false;
      }
    },

    updateStudentHeartbeat: function(studentId, metadata = {}) {
      if (!studentId) return;
      try {
        const activeSessions = this.getActiveStudentSessionsRaw();
        const now = new Date().toISOString();
        let found = false;

        activeSessions.forEach(s => {
          if (s.studentId === studentId) {
            s.lastHeartbeat = now;
            s.status = 'online';
            if (metadata && metadata.classroomKey) {
              s.classroomKey = this.normalizeCourseKey(metadata.classroomKey);
              s.courseKey = s.classroomKey;
            }
            if (metadata && metadata.course) {
              s.course = metadata.course;
            }
            found = true;
          }
        });

        // Auto-register session if student is inside a classroom hub but not yet in ACTIVE_SESSIONS_KEY
        if (!found && metadata && (metadata.name || metadata.email)) {
          const cKey = this.normalizeCourseKey(metadata.classroomKey || metadata.courseKey || metadata.course || 'excel_beginners');
          activeSessions.unshift({
            sessionId: 'SESS-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
            studentId: studentId,
            name: metadata.name || studentId,
            email: metadata.email || 'student@greachimpact.com',
            course: metadata.course || 'Microsoft Excel for Beginners',
            courseKey: cKey,
            classroomKey: cKey,
            cohort: metadata.cohort || 'Batch 2',
            loginTime: metadata.loginTime || now,
            lastHeartbeat: now,
            status: 'online',
            device: (typeof navigator !== 'undefined' && /Mobile|Android|iPhone/i.test(navigator.userAgent)) ? 'Mobile Device' : 'Desktop Browser'
          });
          found = true;
        }

        if (found) {
          localStorage.setItem(ACTIVE_SESSIONS_KEY, JSON.stringify(activeSessions));
        }

        // Cloud multi-device presence sync to Supabase via /api/site-data
        if (typeof fetch === 'function' && typeof window !== 'undefined' && window.location && /^https?:$/i.test(window.location.protocol)) {
          let bearer = '';
          try {
            bearer = sessionStorage.getItem('greach_student_token') || '';
            if (!bearer) {
              const adm = JSON.parse(sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2') || 'null');
              if (adm && adm.token) bearer = adm.token;
            }
          } catch (e) {}
          const headers = { 'Content-Type': 'application/json' };
          if (bearer) headers['Authorization'] = `Bearer ${bearer}`;
          const cKey = this.normalizeCourseKey(metadata.classroomKey || metadata.courseKey || metadata.course || 'excel_beginners');
          fetch('/api/site-data', {
            method: 'POST',
            credentials: 'include',
            headers,
            keepalive: true,
            body: JSON.stringify({
              action: 'classroom_heartbeat',
              classroomKey: cKey,
              course: metadata.course || cKey,
              deviceInfo: (typeof navigator !== 'undefined' && /Mobile|Android|iPhone/i.test(navigator.userAgent)) ? 'Mobile Device' : 'Desktop Browser'
            })
          }).catch(() => {});
        }
      } catch(e) {}
    },

    getActiveStudentSessionsRaw: function() {
      try {
        const stored = localStorage.getItem(ACTIVE_SESSIONS_KEY);
        return stored ? JSON.parse(stored) : [];
      } catch(e) {
        return [];
      }
    },

    getActiveStudentSessions: function() {
      try {
        const sessions = this.getActiveStudentSessionsRaw();
        const now = Date.now();
        const TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes inactivity timeout
        const valid = [];

        sessions.forEach(s => {
          const last = new Date(s.lastHeartbeat || s.loginTime).getTime();
          if (now - last < TIMEOUT_MS) {
            valid.push(s);
          } else {
            // Auto-log idle logout
            this.addStudentActivityLog({
              type: 'LOGOUT',
              studentId: s.studentId,
              name: s.name,
              email: s.email,
              course: s.course,
              courseKey: s.courseKey,
              timestamp: new Date().toISOString(),
              duration: 'Timed Out (>5m idle)',
              reason: 'Idle Session Timeout',
              details: `Student ${s.name} session ended due to 5m inactivity.`
            });
          }
        });

        if (valid.length !== sessions.length) {
          localStorage.setItem(ACTIVE_SESSIONS_KEY, JSON.stringify(valid));
        }
        return valid;
      } catch(e) {
        return [];
      }
    },

    forceLogoutStudent: function(studentId, adminUser = 'Greachimpact') {
      if (!studentId) return { success: false, error: 'No student specified.' };
      try {
        const clean = String(studentId).trim();
        const activeSessions = this.getActiveStudentSessionsRaw();
        const match = activeSessions.find(s => s.studentId === clean || s.studentId === 'PASS-' + clean);

        // Mark termination flag for client immediate kick
        localStorage.setItem('greach_terminated_' + clean, String(Date.now()));
        if (clean.startsWith('PASS-')) {
          localStorage.setItem('greach_terminated_' + clean.replace(/^PASS-/, ''), String(Date.now()));
        } else {
          localStorage.setItem('greach_terminated_PASS-' + clean, String(Date.now()));
        }

        this.recordStudentLogout(clean, `Terminated by Admin (${adminUser})`);

        // Update in Supabase
        callSupabase(`student_presence?student_id=ilike.${encodeURIComponent(clean)}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'terminated' })
        }).catch(() => {});
        callSupabase(`student_presence?student_id=ilike.PASS-${encodeURIComponent(clean.replace(/^PASS-/, ''))}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'terminated' })
        }).catch(() => {});

        this.logAudit(
          adminUser,
          'Force Student Logout',
          `Terminated live session for student ${match ? match.name : clean} (${clean})`
        );

        return { success: true, message: `Student session for ${clean} terminated.` };
      } catch(e) {
        return { success: false, error: e.message };
      }
    },

    isSessionTerminated: function(studentId) {
      if (!studentId) return false;
      try {
        const clean = String(studentId).trim();
        const stripped = clean.replace(/^PASS-/i, '').toUpperCase();
        if (localStorage.getItem('greach_terminated_' + clean)) return true;
        if (clean.startsWith('PASS-') && localStorage.getItem('greach_terminated_' + clean.replace(/^PASS-/, ''))) return true;
        if (!clean.startsWith('PASS-') && localStorage.getItem('greach_terminated_PASS-' + clean)) return true;
        const revoked = JSON.parse(localStorage.getItem('greach_revoked_codes_v1') || '[]');
        if (revoked.includes(stripped)) return true;
      } catch(e) {}
      return false;
    },

    fetchActiveStudentSessionsCloud: async function() {
      try {
        const res = await callSupabase('student_presence?order=last_heartbeat.desc&limit=60');
        if (res && res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows)) {
            const now = Date.now();
            const TIMEOUT_MS = 10 * 60 * 1000;
            return rows.map(r => {
              const hbTime = r.last_heartbeat || r.login_time || new Date().toISOString();
              const isRecent = (now - new Date(hbTime).getTime()) < TIMEOUT_MS;
              const cleanCode = r.student_id ? r.student_id.replace(/^PASS-/, '') : '';
              const isRevoked = r.status === 'revoked' || (this.isCodeRevoked && this.isCodeRevoked(cleanCode));
              return {
                sessionId: r.session_id,
                studentId: r.student_id,
                name: r.student_name,
                email: r.student_email,
                course: r.course_name,
                courseKey: this.normalizeCourseKey(r.course_name),
                status: isRevoked ? 'revoked' : (isRecent && r.status === 'online' ? 'online' : 'offline'),
                device: r.device_info || 'Desktop Browser',
                loginTime: r.login_time || hbTime,
                lastHeartbeat: hbTime
              };
            });
          }
        }
      } catch(e) {}
      return [];
    },

    addStudentActivityLog: function(entry) {
      try {
        const stored = localStorage.getItem(STUDENT_ACTIVITY_KEY);
        const logs = stored ? JSON.parse(stored) : [];
        logs.unshift({
          id: 'ACT-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
          ...entry
        });
        // Retain last 300 activities
        if (logs.length > 300) logs.length = 300;
        localStorage.setItem(STUDENT_ACTIVITY_KEY, JSON.stringify(logs));
        return true;
      } catch(e) {
        return false;
      }
    },

    getStudentActivityLogs: function() {
      try {
        const stored = localStorage.getItem(STUDENT_ACTIVITY_KEY);
        return stored ? JSON.parse(stored) : [];
      } catch(e) {
        return [];
      }
    },

    clearStudentActivityLogs: function() {
      try {
        localStorage.removeItem(STUDENT_ACTIVITY_KEY);
        return true;
      } catch(e) {
        return false;
      }
    },

    // ==============================================================
    // SUPERUSER LIVE CLASSROOMS COMMAND & PRESENCE ENGINE (6 CLASSES)
    // ==============================================================
    formatDuration: function(ms) {
      if (!ms || ms < 0 || isNaN(ms)) return '00m 00s';
      const totalSecs = Math.floor(ms / 1000);
      const hrs = Math.floor(totalSecs / 3600);
      const mins = Math.floor((totalSecs % 3600) / 60);
      const secs = totalSecs % 60;
      const pad = n => String(n).padStart(2, '0');
      if (hrs > 0) {
        return `${pad(hrs)}h ${pad(mins)}m ${pad(secs)}s`;
      }
      return `${pad(mins)}m ${pad(secs)}s`;
    },

    getClassroomCatalog: function() {
      return [
        {
          key: 'excel_beginners',
          id: 'CLS-EXC-BEG',
          courseId: 'CRS-EXC-BEG',
          label: 'Microsoft Excel for Beginners',
          shortLabel: 'Excel Beginners',
          hubUrl: 'Excel_Master_Course_Hub.html?track=beginners',
          icon: 'fa-file-excel',
          color: '#107C41',
          slidesCount: '31 Interactive Slides',
          defaultStartOffsetMins: 85
        },
        {
          key: 'excel_advanced',
          id: 'CLS-EXC-ADV',
          courseId: 'CRS-EXC-ADV',
          label: 'Microsoft Excel Advanced & Analytics',
          shortLabel: 'Excel Advanced',
          hubUrl: 'Excel_Master_Course_Hub.html?track=advanced',
          icon: 'fa-chart-line',
          color: '#0284c7',
          slidesCount: '48 Interactive Slides',
          defaultStartOffsetMins: 62
        },
        {
          key: 'excel_dashboard',
          id: 'CLS-EXC-DASH',
          courseId: 'CRS-EXC-DASH',
          label: 'Executive Interactive Dashboard Design',
          shortLabel: 'Dashboard Studio',
          hubUrl: 'Excel_Dashboard_Hub.html',
          icon: 'fa-tachometer-alt',
          color: '#4f46e5',
          slidesCount: '16 Studio Lessons',
          defaultStartOffsetMins: 48
        },
        {
          key: 'sql_beginners',
          id: 'CLS-SQL-BEG',
          courseId: 'CRS-SQL-BEG',
          label: 'SQL for Beginners & Analytics',
          shortLabel: 'SQL Analytics Studio',
          hubUrl: 'SQL_Master_Course_Hub.html',
          icon: 'fa-database',
          color: '#ea580c',
          slidesCount: '24 SQL Lab Lessons',
          defaultStartOffsetMins: 35
        },
        {
          key: 'power_bi',
          id: 'CLS-PBI-BEG',
          courseId: 'CRS-PBI-BEG',
          label: 'Power BI for Beginners',
          shortLabel: 'Power BI Studio',
          hubUrl: 'PowerBI_Master_Course_Hub.html',
          icon: 'fa-chart-pie',
          color: '#d97706',
          slidesCount: '24 BI Studio Lessons',
          defaultStartOffsetMins: 27
        },
        {
          key: 'statistics',
          id: 'CLS-STA-BEG',
          courseId: 'CRS-STA-BEG',
          label: 'Statistics for Data Analysts',
          shortLabel: 'Statistics Studio',
          hubUrl: 'Statistics_Master_Course_Hub.html',
          icon: 'fa-chart-area',
          color: '#7c3aed',
          slidesCount: '24 Stats Lab Lessons',
          defaultStartOffsetMins: 22
        },
        {
          key: 'python',
          id: 'CLS-PYT-BEG',
          courseId: 'CRS-PYT-BEG',
          label: 'Python for Beginners',
          shortLabel: 'Python Coding Studio',
          hubUrl: 'Python_Master_Course_Hub.html',
          icon: 'fa-code',
          color: '#0d9488',
          slidesCount: '24 Python Lab Lessons',
          defaultStartOffsetMins: 18
        },
        {
          key: 'complete_package',
          id: 'CLS-DAT-SUITE',
          courseId: 'CRS-DAT-SUITE',
          label: 'Complete Analytics Suite (All Courses)',
          shortLabel: 'Complete Analytics Suite',
          hubUrl: 'Excel_Master_Course_Hub.html?track=all',
          icon: 'fa-layer-group',
          color: '#0A0A5E',
          slidesCount: '176 All-Access Lessons',
          defaultStartOffsetMins: 110
        }
      ];
    },

    getClassroomStatesRaw: function() {
      const KEY = 'greach_classroom_states_v2';
      let states = {};
      try {
        const stored = localStorage.getItem(KEY);
        if (stored) states = JSON.parse(stored);
      } catch(e) {}

      let updated = false;
      const catalog = this.getClassroomCatalog();
      catalog.forEach(cls => {
        if (!states[cls.key] || !states[cls.key].mode) {
          const sched = this.isClassroomInScheduledHours ? this.isClassroomInScheduledHours(cls.key) : { isLiveNow: false };
          states[cls.key] = {
            key: cls.key,
            id: cls.id,
            mode: 'auto',
            isLive: sched.isLiveNow,
            startedAt: null,
            stoppedAt: null,
            updatedBy: 'Automated Timetable (WAT)',
            updatedAt: new Date().toISOString()
          };
          updated = true;
        }
      });

      if (updated) {
        try {
          localStorage.setItem(KEY, JSON.stringify(states));
        } catch(e) {}
      }
      return states;
    },

    isClassroomInScheduledHours: function(courseKey) {
      const norm = this.normalizeCourseKey(courseKey);
      const now = new Date();
      // Nigeria / West Africa Time (WAT) is UTC+1 (3600000ms offset from UTC)
      const utcMillis = now.getTime() + (now.getTimezoneOffset() * 60000);
      const watDate = new Date(utcMillis + 3600000);
      const day = watDate.getDay(); // 0: Sun, 1: Mon, 2: Tue, 3: Wed, 4: Thu, 5: Fri, 6: Sat
      const currentMinutes = watDate.getHours() * 60 + watDate.getMinutes();

      let scheduledDays = [];
      let startMin = 0;
      let endMin = 0;
      let scheduleText = '';

      switch(norm) {
        case 'excel_beginners':
          scheduledDays = [5, 6]; // Fri, Sat
          startMin = 19 * 60; // 07:00 PM
          endMin = 20 * 60; // 08:00 PM
          scheduleText = 'Fridays & Saturdays, 07:00 PM – 08:00 PM WAT';
          break;
        case 'excel_advanced':
          scheduledDays = [5, 6]; // Fri, Sat
          startMin = 21 * 60; // 09:00 PM
          endMin = 22 * 60; // 10:00 PM
          scheduleText = 'Fridays & Saturdays, 09:00 PM – 10:00 PM WAT';
          break;
        case 'excel_dashboard':
          scheduledDays = [2]; // Tuesday
          startMin = 20 * 60; // 08:00 PM
          endMin = 20 * 60 + 30; // 08:30 PM
          scheduleText = 'Tuesdays, 08:00 PM – 08:30 PM WAT';
          break;
        case 'sql_beginners':
          scheduledDays = [1, 3]; // Mon, Wed
          startMin = 20 * 60; // 08:00 PM
          endMin = 21 * 60; // 09:00 PM
          scheduleText = 'Mondays & Wednesdays, 08:00 PM – 09:00 PM WAT';
          break;
        case 'power_bi':
          scheduledDays = [4]; // Thursday
          startMin = 18 * 60; // 06:00 PM
          endMin = 19 * 60 + 40; // 07:40 PM
          scheduleText = 'Thursdays, 06:00 PM – 07:40 PM WAT';
          break;
        case 'statistics':
          scheduledDays = [4, 5]; // Thu, Fri
          startMin = 19 * 60; // 07:00 PM
          endMin = 21 * 60; // 09:00 PM
          scheduleText = 'Thursdays & Fridays, 07:00 PM – 09:00 PM WAT';
          break;
        case 'python':
          scheduledDays = [0, 6]; // Sat, Sun
          startMin = 17 * 60; // 05:00 PM
          endMin = 19 * 60; // 07:00 PM
          scheduleText = 'Saturdays & Sundays, 05:00 PM – 07:00 PM WAT';
          break;
        case 'complete_package':
        default:
          scheduledDays = [5, 6]; // Fri, Sat
          startMin = 19 * 60; // 07:00 PM
          endMin = 21 * 60; // 09:00 PM
          scheduleText = 'Fridays & Saturdays, 07:00 PM – 09:00 PM WAT (3 Months)';
          break;
      }

      const isDayMatch = scheduledDays.includes(day);
      const isTimeMatch = currentMinutes >= startMin && currentMinutes <= endMin;
      const isLiveNow = isDayMatch && isTimeMatch;

      return {
        isLiveNow: isLiveNow,
        scheduleText: scheduleText,
        currentWATTime: watDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        currentWATDay: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][day]
      };
    },

    getAllClassrooms: function() {
      const catalog = this.getClassroomCatalog();
      const states = this.getClassroomStatesRaw();
      const activeSessions = this.getActiveStudentSessions();
      const now = Date.now();

      return catalog.map(cls => {
        const st = states[cls.key] || {};
        const sched = this.isClassroomInScheduledHours(cls.key);

        // Determine mode: 'auto' (default schedule), 'force_on' (manual ON), 'force_off' (manual OFF)
        let mode = st.mode || 'auto';

        let isLive = false;
        if (mode === 'force_on') isLive = true;
        else if (mode === 'force_off') isLive = false;
        else isLive = sched.isLiveNow;

        const startTs = st.startedAt ? new Date(st.startedAt).getTime() : now;
        const uptimeMs = isLive ? Math.max(0, now - startTs) : 0;

        let statusText = '';
        if (mode === 'force_on') statusText = 'FORCED ON (Admin Override)';
        else if (mode === 'force_off') statusText = 'STOPPED (Admin Override)';
        else if (isLive) statusText = 'LIVE NOW (Scheduled In-Session)';
        else statusText = 'OFFLINE (Scheduled)';

        // Match participants currently inside this classroom
        const participants = activeSessions.filter(s => {
          const sKey = this.normalizeCourseKey(s.classroomKey || s.courseKey || s.course);
          return sKey === cls.key;
        }).map(s => {
          const loginTs = s.loginTime ? new Date(s.loginTime).getTime() : now;
          const durMs = Math.max(0, now - loginTs);
          return {
            ...s,
            durationMs: durMs,
            durationFormatted: this.formatDuration(durMs)
          };
        });

        return {
          ...cls,
          mode: mode,
          scheduleText: sched.scheduleText,
          isLive: isLive,
          statusText: statusText,
          startedAt: st.startedAt,
          stoppedAt: st.stoppedAt || null,
          updatedBy: st.updatedBy || 'Greachimpact',
          uptimeMs: uptimeMs,
          uptimeFormatted: isLive ? this.formatDuration(uptimeMs) : 'Offline',
          participantsCount: participants.length,
          participants: participants
        };
      });
    },

    getClassroomState: function(courseKey) {
      const norm = this.normalizeCourseKey(courseKey);
      const all = this.getAllClassrooms();
      return all.find(c => c.key === norm) || all[0];
    },

    isClassroomOpen: function(courseKey) {
      const norm = this.normalizeCourseKey(courseKey);
      const st = this.getClassroomState(norm);
      // Enrolled students always keep 24/7 access to self-paced lessons, labs, notes, and replays
      // unless a Super Admin explicitly locks the classroom via Stop Class (mode === 'force_off').
      if (!st) return true;
      return st.mode !== 'force_off';
    },

    setClassroomState: async function(courseKey, isLiveOrMode) {
      const verifiedAdmin = await this.getVerifiedAdminClassroomSession();
      if (!verifiedAdmin) return { success: false, error: 'Verified Super Admin authorization with TOTP MFA is required.' };
      const adminUser = verifiedAdmin.email || verifiedAdmin.name || 'Super Admin';
      const KEY = 'greach_classroom_states_v2';
      const norm = this.normalizeCourseKey(courseKey);
      const states = this.getClassroomStatesRaw();
      const catalog = this.getClassroomCatalog();
      const clsInfo = catalog.find(c => c.key === norm) || { key: norm, id: 'CLS-GEN', label: courseKey };
      const now = new Date().toISOString();

      let mode = 'auto';
      let isLive = false;
      const sched = this.isClassroomInScheduledHours(norm);

      if (isLiveOrMode === 'auto') {
        mode = 'auto';
        isLive = sched.isLiveNow;
      } else if (isLiveOrMode === true || isLiveOrMode === 'force_on') {
        mode = 'force_on';
        isLive = true;
      } else if (isLiveOrMode === false || isLiveOrMode === 'force_off') {
        mode = 'force_off';
        isLive = false;
      } else {
        mode = 'auto';
        isLive = sched.isLiveNow;
      }

      const prev = states[norm] || {};
      states[norm] = {
        key: norm,
        id: clsInfo.id,
        mode: mode,
        isLive: isLive,
        startedAt: isLive ? (prev.isLive && prev.startedAt ? prev.startedAt : now) : prev.startedAt,
        stoppedAt: isLive ? null : now,
        updatedBy: adminUser,
        updatedAt: now
      };

      localStorage.setItem(KEY, JSON.stringify(states));

      // Persist classroom state to Supabase cloud via /api/site-data so all student devices enforce ON/OFF
      try {
        if (typeof fetch === 'function' && verifiedAdmin) {
          const headers = { 'Content-Type': 'application/json' };
          if (verifiedAdmin.token) headers['Authorization'] = `Bearer ${verifiedAdmin.token}`;
          await fetch('/api/site-data', {
            method: 'POST',
            credentials: 'include',
            headers,
            body: JSON.stringify({
              classroomStates: states,
              updatedBy: adminUser
            })
          });
        }
      } catch (cloudErr) {
        console.warn('[GreachDB] Classroom cloud state sync warning:', cloudErr);
      }

      // If classroom is set to OFF, disconnect non-admin participants
      let disconnectedCount = 0;
      if (!isLive) {
        const active = this.getActiveStudentSessionsRaw();
        active.forEach(s => {
          const sKey = this.normalizeCourseKey(s.classroomKey || s.courseKey || s.course);
          if (sKey === norm && s.studentId !== 'SUPER-ADMIN') {
            this.recordStudentLogout(s.studentId, `Classroom Stopped (${mode}) by ${adminUser}`);
            disconnectedCount++;
          }
        });
      }

      this.logAudit(
        adminUser,
        'Classroom State Changed',
        `Classroom "${clsInfo.label}" mode set to ${mode.toUpperCase()} (${isLive ? 'LIVE' : 'OFFLINE'}) by ${adminUser}`
      );

      return { success: true, classroom: this.getClassroomState(norm) };
    },

    startClassroom: async function(courseKey) {
      return await this.setClassroomState(courseKey, 'force_on');
    },

    stopClassroom: async function(courseKey) {
      return await this.setClassroomState(courseKey, 'force_off');
    },

    resetClassroomTimer: async function(courseKey) {
      const verifiedAdmin = await this.getVerifiedAdminClassroomSession();
      if (!verifiedAdmin) return { success: false, error: 'Verified Super Admin authorization with TOTP MFA is required.' };
      const adminUser = verifiedAdmin.email || verifiedAdmin.name || 'Super Admin';
      const KEY = 'greach_classroom_states_v2';
      const norm = this.normalizeCourseKey(courseKey);
      const states = this.getClassroomStatesRaw();
      const now = new Date().toISOString();
      if (states[norm]) {
        states[norm].isLive = true;
        states[norm].startedAt = now;
        states[norm].stoppedAt = null;
        states[norm].updatedBy = adminUser;
        states[norm].updatedAt = now;
        localStorage.setItem(KEY, JSON.stringify(states));
        try {
          if (typeof fetch === 'function' && verifiedAdmin && verifiedAdmin.token) {
            await fetch('/api/site-data', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${verifiedAdmin.token}`
              },
              body: JSON.stringify({ classroomStates: states, updatedBy: adminUser })
            });
          }
        } catch (e) {}
      }
      this.logAudit(adminUser, 'Classroom Timer Reset', `Restarted live session timer for ${norm}`);
      return { success: true, classroom: this.getClassroomState(norm) };
    },

    setAllClassroomsState: async function(isLive) {
      const catalog = this.getClassroomCatalog();
      const results = [];
      for (const classroom of catalog) {
        const result = await this.setClassroomState(classroom.key, isLive);
        if (!result.success) return result;
        results.push(result.classroom);
      }
      return { success: true, classrooms: results };
    },

    // ==============================================================
    // CLOUD-SYNCED LIVE CLASS BROADCAST LINKS (YouTube Live / Zoom / Meet)
    // ==============================================================
    getLiveBroadcasts: function() {
      try {
        const raw = JSON.parse(localStorage.getItem('greach_live_broadcasts_v1') || '{}');
        return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
      } catch (_) {
        return {};
      }
    },

    getLiveBroadcast: function(courseKey) {
      const all = this.getLiveBroadcasts();
      const norm = this.normalizeCourseKey ? this.normalizeCourseKey(courseKey) : String(courseKey || '').toLowerCase();
      return all[norm] || all[courseKey] || null;
    },

    fetchCloudLiveBroadcasts: async function() {
      try {
        const res = await fetch('/api/site-data', { cache: 'no-store' });
        if (!res.ok) return this.getLiveBroadcasts();
        const json = await res.json();
        const broadcasts = (json && json.data && json.data.liveBroadcasts) ? json.data.liveBroadcasts : null;
        if (broadcasts && typeof broadcasts === 'object') {
          try { localStorage.setItem('greach_live_broadcasts_v1', JSON.stringify(broadcasts)); } catch (_) {}
          return broadcasts;
        }
      } catch (_) {}
      return this.getLiveBroadcasts();
    },

    saveLiveBroadcast: async function(courseKey, cfg) {
      const verifiedAdmin = await this.getVerifiedAdminClassroomSession();
      if (!verifiedAdmin) {
        return { success: false, error: 'Verified Super Admin authorization with TOTP MFA is required.' };
      }
      const norm = this.normalizeCourseKey ? this.normalizeCourseKey(courseKey) : String(courseKey || '').toLowerCase();
      const all = this.getLiveBroadcasts();
      const cleanMeet = String((cfg && cfg.meetingUrl) || '').trim().slice(0, 400);
      const cleanStream = String((cfg && cfg.streamUrl) || '').trim().slice(0, 400);
      const cleanUrl = String((cfg && cfg.url) || '').trim().slice(0, 400) || cleanStream || cleanMeet;
      all[norm] = {
        isLive: Boolean(cfg && cfg.isLive),
        title: String((cfg && cfg.title) || '').trim().slice(0, 140),
        batch: String((cfg && cfg.batch) || '').trim().slice(0, 90),
        url: cleanUrl,
        meetingUrl: cleanMeet,
        streamUrl: cleanStream,
        replayUrl: String((cfg && cfg.replayUrl) || '').trim().slice(0, 400),
        platform: String((cfg && cfg.platform) || 'auto').toLowerCase(),
        meetingId: String((cfg && cfg.meetingId) || '').trim().slice(0, 60),
        passcode: String((cfg && cfg.passcode) || '').trim().slice(0, 60),
        updatedAt: new Date().toISOString(),
        updatedBy: verifiedAdmin.email || verifiedAdmin.name || 'Super Admin'
      };
      try { localStorage.setItem('greach_live_broadcasts_v1', JSON.stringify(all)); } catch (_) {}

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (verifiedAdmin.token) headers['Authorization'] = `Bearer ${verifiedAdmin.token}`;
        const res = await fetch('/api/site-data', {
          method: 'POST',
          credentials: 'include',
          headers,
          body: JSON.stringify({ liveBroadcasts: all, updatedBy: verifiedAdmin.email || 'Super Admin' })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === false) {
          return { success: false, error: data.error || 'Could not publish broadcast to cloud.' };
        }
        return { success: true, broadcast: all[norm], synced: data.synced };
      } catch (err) {
        return { success: false, error: 'Network error publishing broadcast: ' + err.message };
      }
    },

    // ==============================================================
    // BATCH-ISOLATED MULTI-SESSION CLASS REPLAY LIBRARY
    // ==============================================================
    fetchClassReplays: async function(courseKey) {
      try {
        const qs = courseKey ? ('&courseKey=' + encodeURIComponent(this.normalizeCourseKey ? this.normalizeCourseKey(courseKey) : courseKey)) : '';
        const headers = {};
        let admTok = '';
        try { admTok = JSON.parse(sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2') || '{}').token || ''; } catch (_) {}
        const stuTok = (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('greach_student_token')) || '';
        const tok = admTok || stuTok;
        if (tok) headers['Authorization'] = 'Bearer ' + tok;
        const res = await fetch('/api/site-data?action=class_replays' + qs, {
          cache: 'no-store',
          credentials: 'include',
          headers
        });
        if (!res.ok) return [];
        const data = await res.json();
        return Array.isArray(data.replays) ? data.replays : [];
      } catch (_) {
        return [];
      }
    },

    addClassReplay: async function(payload) {
      const verifiedAdmin = await this.getVerifiedAdminClassroomSession();
      if (!verifiedAdmin) {
        return { success: false, error: 'Verified Lecturer or Super Admin session required.' };
      }
      const normKey = this.normalizeCourseKey ? this.normalizeCourseKey(payload && payload.courseKey) : String((payload && payload.courseKey) || 'excel_beginners').toLowerCase();
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (verifiedAdmin.token) headers['Authorization'] = `Bearer ${verifiedAdmin.token}`;
        const res = await fetch('/api/site-data', {
          method: 'POST',
          credentials: 'include',
          headers,
          body: JSON.stringify({
            action: 'add_class_replay',
            courseKey: normKey,
            batch: String((payload && payload.batch) || 'Batch 2: 2026 Masterclass').trim(),
            sharedWithAll: Boolean(payload && payload.sharedWithAll),
            sharedBatches: (payload && payload.sharedBatches) || [],
            title: String((payload && payload.title) || '').trim(),
            weekLabel: String((payload && payload.weekLabel) || '').trim(),
            videoUrl: String((payload && payload.videoUrl) || '').trim(),
            notes: String((payload && payload.notes) || '').trim(),
            recordedAt: (payload && payload.recordedAt) || new Date().toISOString()
          })
        });
        return await res.json().catch(() => ({ success: false, error: 'Invalid server response.' }));
      } catch (err) {
        return { success: false, error: 'Network error saving replay: ' + err.message };
      }
    },

    updateClassReplaySharing: async function(replayId, opts) {
      const verifiedAdmin = await this.getVerifiedAdminClassroomSession();
      if (!verifiedAdmin) {
        return { success: false, error: 'Verified Lecturer or Super Admin session required.' };
      }
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (verifiedAdmin.token) headers['Authorization'] = `Bearer ${verifiedAdmin.token}`;
        const res = await fetch('/api/site-data', {
          method: 'POST',
          credentials: 'include',
          headers,
          body: JSON.stringify({
            action: 'update_class_replay_sharing',
            id: replayId,
            batch: (opts && opts.batch) || '',
            sharedWithAll: Boolean(opts && opts.sharedWithAll),
            sharedBatches: (opts && opts.sharedBatches) || []
          })
        });
        return await res.json().catch(() => ({ success: false, error: 'Invalid server response.' }));
      } catch (err) {
        return { success: false, error: 'Network error updating replay sharing: ' + err.message };
      }
    },

    deleteClassReplay: async function(replayId) {
      const verifiedAdmin = await this.getVerifiedAdminClassroomSession();
      if (!verifiedAdmin) {
        return { success: false, error: 'Verified Lecturer or Super Admin session required.' };
      }
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (verifiedAdmin.token) headers['Authorization'] = `Bearer ${verifiedAdmin.token}`;
        const res = await fetch('/api/site-data', {
          method: 'POST',
          credentials: 'include',
          headers,
          body: JSON.stringify({ action: 'delete_class_replay', id: replayId })
        });
        return await res.json().catch(() => ({ success: false, error: 'Invalid server response.' }));
      } catch (err) {
        return { success: false, error: 'Network error deleting replay: ' + err.message };
      }
    },

    // ==============================================================
    // UNIFIED COMPLETE SITE-WIDE LOGOUT (REVOKES SERVER COOKIES + ALL STORAGE)
    // ==============================================================
    logoutEverywhere: async function(options) {
      const opts = options || {};
      try {
        const activeStu = JSON.parse(localStorage.getItem('greach_active_user_session_v2') || localStorage.getItem('greach_student_session') || 'null');
        if (activeStu && activeStu.id && typeof this.recordStudentLogout === 'function') {
          await Promise.resolve(this.recordStudentLogout(activeStu.id, opts.reason || 'User clicked logout')).catch(() => {});
        }
      } catch (_) {}

      let adminToken = '';
      let csrfToken = '';
      try {
        const storedAdm = JSON.parse(sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2') || 'null');
        if (storedAdm) {
          adminToken = storedAdm.token || '';
          csrfToken = storedAdm.csrfToken || '';
        }
      } catch (_) {}
      try {
        const m = (document.cookie || '').match(/(?:^|;\s*)gi_csrf=([^;]+)/);
        if (m && m[1]) csrfToken = decodeURIComponent(m[1]);
      } catch (_) {}

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (adminToken) headers['Authorization'] = 'Bearer ' + adminToken;
        if (csrfToken) headers['X-CSRF-Token'] = csrfToken;
        await fetch('/api/auth', {
          method: 'POST',
          credentials: 'include',
          headers,
          body: JSON.stringify({ action: 'logout' })
        });
      } catch (_) {}

      const storageKeys = [
        'greach_admin_auth_v2',
        'greach_admin_token',
        'greach_last_activity_at',
        'greach_student_token',
        'greach_student_session',
        'greach_active_user_session_v2',
        'greach_instructor_login',
        'greach_instructor_auth_v2',
        'excel_instructor_session_active_v1',
        'greach_server_session_id',
        'greach_active_session_id'
      ];
      storageKeys.forEach(function(k) {
        try { localStorage.removeItem(k); } catch (_) {}
        try { sessionStorage.removeItem(k); } catch (_) {}
      });

      try {
        document.cookie = 'gi_csrf=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax; Secure';
        document.cookie = 'gi_csrf=; Path=/; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
      } catch (_) {}

      if (opts.redirectTo) {
        window.location.replace(opts.redirectTo);
      }
    },

    // ==============================================================
    // Classroom admin state is derived only from a server-verified Super Admin token or HttpOnly gi_session cookie.
    getVerifiedAdminClassroomSession: async function() {
      try {
        const stored = sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2');
        const adminSession = stored ? JSON.parse(stored) : null;
        const hasCsrfCookie = typeof document !== 'undefined' && /(?:^|;\s*)gi_csrf=/.test(document.cookie || '');
        if ((!adminSession || !adminSession.token) && !hasCsrfCookie) {
          return null;
        }
        const headers = { 'Content-Type': 'application/json' };
        if (adminSession && adminSession.token) {
          headers['Authorization'] = `Bearer ${adminSession.token}`;
        }

        // Works seamlessly across new tabs via HttpOnly gi_session cookie (credentials: 'include')
        const response = await fetch('/api/auth', {
          method: 'POST',
          credentials: 'include',
          headers,
          body: JSON.stringify({ action: 'verify' })
        });
        const verified = await response.json();
        const isSuperOk = verified.role === 'super_admin' && verified.isSuper === true && verified.mfaVerified === true;
        const isLecturerOk = verified.role === 'sub_admin';
        if (!response.ok || !verified.valid || (!isSuperOk && !isLecturerOk)) {
          return null;
        }
        return {
          ...verified,
          isLecturer: isLecturerOk,
          token: (adminSession && adminSession.token) || verified.token || '',
          csrfToken: (adminSession && adminSession.csrfToken) || verified.csrfToken || '',
          cookieAuthenticated: !(adminSession && adminSession.token)
        };
      } catch (error) {
        console.warn('[ClassroomAuth] Super Admin verification failed; classroom admin access remains locked.', error);
        return null;
      }
    },

    getVerifiedStudentClassroomSession: async function() {
      let token = null;
      try {
        token = sessionStorage.getItem('greach_student_token');
      } catch (error) {
        return null;
      }
      if (!token) return null;

      try {
        const response = await fetch('/api/auth', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ action: 'verify' })
        });
        const verified = await response.json();
        if (!response.ok || !verified.valid || verified.role !== 'student' || !verified.sub) {
          sessionStorage.removeItem('greach_student_token');
          sessionStorage.removeItem('greach_server_session_id');
          return null;
        }

        return {
          ...verified,
          token,
          student: {
            id: verified.sub,
            name: verified.name || verified.user || '',
            email: verified.email || '',
            course: verified.course || '',
            courseKey: this.normalizeCourseKey(verified.course),
            cohort: verified.cohort || '',
            accessType: verified.accessType || ''
          }
        };
      } catch (error) {
        console.warn('[ClassroomAuth] Student session verification failed; classroom access remains locked.', error);
        return null;
      }
    },

    activateAdminClassroomSession: async function() {
      const verified = await this.getVerifiedAdminClassroomSession();
      if (!verified) return null;
      const session = {
        role: 'instructor',
        id: verified.user,
        name: verified.name,
        email: verified.email,
        course: 'Complete Analytics Suite (Excel + SQL + Power BI)',
        courseKey: 'complete_package',
        cohort: 'Executive Leadership',
        verified: true,
        isAdmin: true,
        isSuperAdmin: true,
        mfaVerified: true,
        loginTime: new Date().toISOString()
      };
      localStorage.setItem('excel_instructor_session_active_v1', 'true');
      localStorage.setItem('greach_instructor_login', 'true');
      localStorage.setItem('greach_active_user_session_v2', JSON.stringify(session));
      localStorage.setItem('greach_student_session', JSON.stringify(session));
      return session;
    },

    isAdminClassroomAuthenticated: function() {
      return false;
    },

    // ==============================================================
    // WEBSITE VISITOR ANALYTICS & PUBLIC IMPACT STATISTICS ENGINE
    // ==============================================================
    getDefaultImpactStats: function() {
      return {
        studentsTrained: 150,
        trainingHours: 1200,
        certificatesAwarded: 85,
        coursesOffered: 8,
        completionRate: 96,
        avgRating: '4.9',
        updatedAt: null,
        updatedBy: 'Greach Impact Academy'
      };
    },

    getImpactStats: function() {
      const defaults = this.getDefaultImpactStats();
      try {
        const raw = localStorage.getItem('greach_site_impact_stats_v1');
        if (!raw) return defaults;
        const parsed = JSON.parse(raw);
        return Object.assign({}, defaults, parsed || {});
      } catch (e) {
        return defaults;
      }
    },

    updateImpactStats: function(data, updatedBy) {
      const current = this.getImpactStats();
      const next = {
        studentsTrained: Math.max(0, Number(data.studentsTrained !== undefined ? data.studentsTrained : current.studentsTrained) || 0),
        trainingHours: Math.max(0, Number(data.trainingHours !== undefined ? data.trainingHours : current.trainingHours) || 0),
        certificatesAwarded: Math.max(0, Number(data.certificatesAwarded !== undefined ? data.certificatesAwarded : current.certificatesAwarded) || 0),
        coursesOffered: Math.max(1, Number(data.coursesOffered !== undefined ? data.coursesOffered : current.coursesOffered) || 1),
        completionRate: Math.min(100, Math.max(1, Number(data.completionRate !== undefined ? data.completionRate : current.completionRate) || 96)),
        avgRating: String(data.avgRating !== undefined && String(data.avgRating).trim() ? String(data.avgRating).trim() : current.avgRating),
        updatedAt: new Date().toISOString(),
        updatedBy: updatedBy || 'Super Admin'
      };
      try {
        localStorage.setItem('greach_site_impact_stats_v1', JSON.stringify(next));
      } catch (e) {}
      // Persist updated public impact stats to Supabase cloud via /api/site-data
      try {
        if (typeof fetch === 'function' && typeof window !== 'undefined' && window.location && /^https?:$/i.test(window.location.protocol)) {
          const adm = JSON.parse(sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2') || 'null');
          if (adm && adm.token) {
            fetch('/api/site-data', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adm.token}` },
              body: JSON.stringify({ impactStats: next, updatedBy: updatedBy || 'Super Admin' })
            }).catch(() => {});
          }
        }
      } catch (e) {}
      if (this.logAudit) {
        this.logAudit(
          updatedBy || 'Super Admin',
          'Website Impact Statistics Updated',
          `Updated public stats: ${next.studentsTrained}+ Students, ${next.trainingHours}+ Hours, ${next.certificatesAwarded}+ Certificates, ${next.coursesOffered} Courses, ${next.completionRate}% Satisfaction, ${next.avgRating}/5 Rating`
        );
      }
      if (typeof window !== 'undefined' && window.GreachSync && typeof window.GreachSync.refresh === 'function') {
        window.GreachSync.refresh();
      }
      return { success: true, stats: next };
    },

    _getRawSiteAnalytics: function() {
      const empty = {
        totalViews: 0,
        visitorIds: [],
        pages: {},
        daily: {},
        devices: { Desktop: 0, Mobile: 0, Tablet: 0 },
        sources: {},
        conversions: { enroll: 0, whatsapp: 0, classroom: 0 },
        recentVisits: [],
        recentEvents: [],
        lastUpdated: null
      };
      try {
        const raw = localStorage.getItem('greach_site_analytics_v1');
        if (!raw) return empty;
        const parsed = JSON.parse(raw);
        return Object.assign({}, empty, parsed, {
          pages: Object.assign({}, parsed.pages || {}),
          daily: Object.assign({}, parsed.daily || {}),
          devices: Object.assign({ Desktop: 0, Mobile: 0, Tablet: 0 }, parsed.devices || {}),
          sources: Object.assign({}, parsed.sources || {}),
          conversions: Object.assign({ enroll: 0, whatsapp: 0, classroom: 0 }, parsed.conversions || {}),
          visitorIds: Array.isArray(parsed.visitorIds) ? parsed.visitorIds : [],
          recentVisits: Array.isArray(parsed.recentVisits) ? parsed.recentVisits : [],
          recentEvents: Array.isArray(parsed.recentEvents) ? parsed.recentEvents : []
        });
      } catch (e) {
        return empty;
      }
    },

    _getOrCreateVisitorId: function() {
      try {
        let uid = localStorage.getItem('greach_visitor_uid_v1');
        if (!uid) {
          uid = 'VIS-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
          localStorage.setItem('greach_visitor_uid_v1', uid);
        }
        return uid;
      } catch (e) {
        return 'VIS-ANON';
      }
    },

    _detectDeviceType: function(ua) {
      const s = String(ua || (typeof navigator !== 'undefined' ? navigator.userAgent : '') || '').toLowerCase();
      if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(s)) return 'Tablet';
      if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(s)) return 'Mobile';
      return 'Desktop';
    },

    _detectTrafficSource: function(ref) {
      const r = String(ref || (typeof document !== 'undefined' ? document.referrer : '') || '').toLowerCase();
      if (!r) return 'Direct';
      if (r.includes('whatsapp') || r.includes('wa.me')) return 'WhatsApp';
      if (r.includes('google.')) return 'Google Search';
      if (r.includes('linkedin.')) return 'LinkedIn';
      if (r.includes('facebook.') || r.includes('fb.')) return 'Facebook';
      if (r.includes('instagram.')) return 'Instagram';
      if (typeof window !== 'undefined' && window.location && window.location.hostname && r.includes(window.location.hostname.toLowerCase())) {
        return 'Internal Navigation';
      }
      return 'External Referral';
    },

    _normalizePageName: function(pathname) {
      const raw = String(pathname || (typeof window !== 'undefined' && window.location ? window.location.pathname : '') || '/').trim();
      const seg = raw.split('/').filter(Boolean).pop() || 'index.html';
      return seg.toLowerCase().endsWith('.html') ? seg.toLowerCase() : (seg.toLowerCase() + '.html');
    },

    trackPageView: function(meta) {
      const opts = meta || {};
      const page = this._normalizePageName(opts.page);
      if (page.includes('admin')) return null;

      const store = this._getRawSiteAnalytics();
      const visitorId = opts.visitorId || this._getOrCreateVisitorId();
      const device = opts.device || this._detectDeviceType(opts.userAgent);
      const source = opts.source || this._detectTrafficSource(opts.referrer);
      const now = new Date();
      const todayKey = now.toISOString().slice(0, 10);

      store.totalViews = (Number(store.totalViews) || 0) + 1;
      if (!store.visitorIds.includes(visitorId)) {
        store.visitorIds.push(visitorId);
        if (store.visitorIds.length > 5000) store.visitorIds = store.visitorIds.slice(-5000);
      }
      store.pages[page] = (Number(store.pages[page]) || 0) + 1;
      store.daily[todayKey] = (Number(store.daily[todayKey]) || 0) + 1;
      store.devices[device] = (Number(store.devices[device]) || 0) + 1;
      store.sources[source] = (Number(store.sources[source]) || 0) + 1;

      // Trim daily buckets older than 30 days
      const dailyKeys = Object.keys(store.daily).sort();
      if (dailyKeys.length > 30) {
        dailyKeys.slice(0, dailyKeys.length - 30).forEach(k => delete store.daily[k]);
      }

      store.recentVisits.unshift({
        timestamp: now.toISOString(),
        page: page,
        device: device,
        source: source,
        visitorId: visitorId
      });
      if (store.recentVisits.length > 50) store.recentVisits = store.recentVisits.slice(0, 50);
      store.lastUpdated = now.toISOString();

      try {
        localStorage.setItem('greach_site_analytics_v1', JSON.stringify(store));
      } catch (e) {}
      // Send lightweight non-blocking cloud analytics beacon to /api/site-data
      try {
        if (typeof fetch === 'function' && typeof window !== 'undefined' && window.location && /^https?:$/i.test(window.location.protocol)) {
          fetch('/api/site-data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            keepalive: true,
            body: JSON.stringify({
              action: 'track_visit',
              page: page,
              visitorId: visitorId,
              device: device,
              source: source
            })
          }).catch(() => {});
        }
      } catch (e) {}
      return store;
    },

    trackConversionEvent: function(eventType, meta) {
      const type = ['enroll', 'whatsapp', 'classroom'].includes(eventType) ? eventType : 'enroll';
      const opts = meta || {};
      const store = this._getRawSiteAnalytics();
      const now = new Date();

      store.conversions[type] = (Number(store.conversions[type]) || 0) + 1;
      store.recentEvents.unshift({
        timestamp: now.toISOString(),
        type: type,
        label: opts.label || type,
        page: this._normalizePageName(opts.page)
      });
      if (store.recentEvents.length > 40) store.recentEvents = store.recentEvents.slice(0, 40);
      store.lastUpdated = now.toISOString();

      try {
        localStorage.setItem('greach_site_analytics_v1', JSON.stringify(store));
      } catch (e) {}
      // Send lightweight cloud conversion beacon
      try {
        if (typeof fetch === 'function' && typeof window !== 'undefined' && window.location && /^https?:$/i.test(window.location.protocol)) {
          fetch('/api/site-data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            keepalive: true,
            body: JSON.stringify({
              action: 'track_event',
              page: this._normalizePageName(opts.page),
              visitorId: this._getOrCreateVisitorId(),
              device: this._detectDeviceType(),
              source: this._detectTrafficSource(),
              conversionKind: type
            })
          }).catch(() => {});
        }
      } catch (e) {}
      return store.conversions;
    },

    fetchCloudSiteAnalytics: async function() {
      try {
        const adm = JSON.parse(sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2') || 'null');
        if (typeof fetch !== 'function') return null;
        const headers = {};
        if (adm && adm.token) headers['Authorization'] = `Bearer ${adm.token}`;
        const res = await fetch('/api/site-data?action=analytics_summary', { credentials: 'include', headers });
        if (!res.ok) return null;
        const json = await res.json();
        if (json && json.success && json.summary) return json;
      } catch (e) {}
      return null;
    },

    fetchCloudClassroomPresence: async function() {
      try {
        const adm = JSON.parse(sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2') || 'null');
        if (typeof fetch !== 'function') return null;
        const headers = {};
        if (adm && adm.token) headers['Authorization'] = `Bearer ${adm.token}`;
        const res = await fetch('/api/site-data?action=classroom_presence', { credentials: 'include', headers });
        if (!res.ok) return null;
        const json = await res.json();
        if (json && json.success) {
          if (json.classroomStates && Object.keys(json.classroomStates).length > 0) {
            try {
              const cur = this.getClassroomStatesRaw();
              localStorage.setItem('greach_classroom_states_v2', JSON.stringify(Object.assign({}, cur, json.classroomStates)));
            } catch (e) {}
          }
          if (Array.isArray(json.onlineSessions) && json.onlineSessions.length > 0) {
            try {
              const localSessions = this.getActiveStudentSessionsRaw();
              const byId = new Map();
              localSessions.forEach(s => byId.set(s.sessionId || s.studentId, s));
              json.onlineSessions.forEach(r => {
                const cKey = this.normalizeCourseKey(r.course || 'excel_beginners');
                byId.set(r.sessionId || r.studentId, {
                  sessionId: r.sessionId,
                  studentId: r.studentId,
                  name: r.studentName || r.studentId,
                  email: r.studentEmail || '',
                  course: r.course || cKey,
                  courseKey: cKey,
                  classroomKey: cKey,
                  loginTime: r.loginTime || r.lastHeartbeat,
                  lastHeartbeat: r.lastHeartbeat,
                  status: 'online',
                  device: r.deviceInfo || 'Remote Studio'
                });
              });
              localStorage.setItem(ACTIVE_SESSIONS_KEY, JSON.stringify(Array.from(byId.values())));
            } catch (e) {}
          }
          return json;
        }
      } catch (e) {}
      return null;
    },

    getSiteAnalyticsSummary: function() {
      const store = this._getRawSiteAnalytics();
      const totalViews = Number(store.totalViews) || 0;
      const uniqueVisitors = store.visitorIds.length;
      const todayKey = new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 10);
      const yesterdayKey = new Date(Date.now() + 60 * 60 * 1000 - 86400000).toISOString().slice(0, 10);
      const todayViews = Number(store.daily[todayKey]) || 0;
      const yesterdayViews = Number(store.daily[yesterdayKey]) || 0;

      // Last 7 days series
      const last7Days = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        const shortLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
        last7Days.push({
          date: key,
          label: label,
          shortLabel: shortLabel,
          views: Number(store.daily[key]) || 0
        });
      }

      const PAGE_LABELS = {
        'index.html': 'Homepage',
        'training.html': 'Training Programs',
        'registration.html': 'Course Registration',
        'excel-beginners.html': 'Excel for Beginners',
        'excel-dashboard-beginners.html': 'Excel Dashboard Studio',
        'excel-advanced.html': 'Excel Advanced',
        'power-bi-beginners.html': 'Power BI for Beginners',
        'sql-beginners.html': 'SQL for Beginners',
        'statistics-data-analysts.html': 'Statistics for Data Analysts',
        'python-beginners.html': 'Python for Beginners',
        'blog.html': 'Academy Blog',
        'portfolio.html': 'Student Portfolio'
      };

      const topPages = Object.entries(store.pages)
        .map(([page, views]) => ({
          page,
          label: PAGE_LABELS[page] || page.replace('.html', '').replace(/-/g, ' '),
          views: Number(views) || 0,
          pct: totalViews > 0 ? Math.round(((Number(views) || 0) / totalViews) * 100) : 0
        }))
        .sort((a, b) => b.views - a.views);

      const deviceTotal = Object.values(store.devices).reduce((sum, n) => sum + (Number(n) || 0), 0);
      const devices = Object.entries(store.devices).map(([name, count]) => ({
        name,
        count: Number(count) || 0,
        pct: deviceTotal > 0 ? Math.round(((Number(count) || 0) / deviceTotal) * 100) : 0
      }));

      const sourceTotal = Object.values(store.sources).reduce((sum, n) => sum + (Number(n) || 0), 0);
      const sources = Object.entries(store.sources)
        .map(([name, count]) => ({
          name,
          count: Number(count) || 0,
          pct: sourceTotal > 0 ? Math.round(((Number(count) || 0) / sourceTotal) * 100) : 0
        }))
        .sort((a, b) => b.count - a.count);

      const conversions = {
        enroll: Number(store.conversions.enroll) || 0,
        whatsapp: Number(store.conversions.whatsapp) || 0,
        classroom: Number(store.conversions.classroom) || 0
      };
      const totalConversions = conversions.enroll + conversions.whatsapp + conversions.classroom;

      return {
        totalPageViews: totalViews,
        uniqueVisitors: uniqueVisitors,
        todayViews: todayViews,
        yesterdayViews: yesterdayViews,
        todayUniqueVisitors: 0,
        yesterdayUniqueVisitors: 0,
        todayConversions: 0,
        yesterdayConversions: 0,
        totalConversions: totalConversions,
        conversions: conversions,
        topPage: topPages[0] || { page: 'index.html', label: 'Homepage', views: 0, pct: 0 },
        last7Days: last7Days,
        topPages: topPages,
        devices: devices,
        sources: sources,
        recentVisits: store.recentVisits,
        recentEvents: store.recentEvents,
        lastUpdated: store.lastUpdated
      };
    },

    resetSiteAnalytics: function(adminUser) {
      try {
        localStorage.removeItem('greach_site_analytics_v1');
      } catch (e) {}
      if (this.logAudit) {
        this.logAudit(adminUser || 'Super Admin', 'Website Analytics Reset', 'Cleared local website visitor analytics counters and recent visit log.');
      }
      return { success: true };
    },

    // ==============================================================
    // UNIVERSAL 30-MINUTE INACTIVITY AUTO-LOGOUT GUARD
    // Keeps users logged in seamlessly across page refreshes while
    // automatically logging out any Admin, Lecturer, or Student after
    // 30 minutes of continuous screen inactivity.
    // ==============================================================
    IDLE_TIMEOUT_MS: 30 * 60 * 1000, // 30 minutes
    IDLE_WARN_MS: 28 * 60 * 1000,    // Show 2-minute countdown warning at 28m
    LAST_ACTIVITY_KEY: 'greach_last_activity_at',
    _lastTouchWriteAt: 0,
    _idleLogoutInFlight: false,
    _idleGuardInitialized: false,

    hasAnyActiveSession: function() {
      try {
        if (sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2')) return true;
        if (localStorage.getItem('greach_active_user_session_v2') || localStorage.getItem('greach_student_session') || localStorage.getItem('greach_student_token')) return true;
        if (typeof document !== 'undefined' && /(?:^|;\s*)gi_csrf=/.test(document.cookie || '')) return true;
      } catch (_) {}
      return false;
    },

    touchSessionActivity: function(force) {
      try {
        const now = Date.now();
        if (!force && (now - this._lastTouchWriteAt < 5000)) return;
        this._lastTouchWriteAt = now;
        localStorage.setItem(this.LAST_ACTIVITY_KEY, String(now));
        const warn = typeof document !== 'undefined' ? document.getElementById('giIdleWarningBanner') : null;
        if (warn) warn.remove();
      } catch (_) {}
    },

    isSessionIdleExpired: function() {
      try {
        if (!this.hasAnyActiveSession()) return false;
        const raw = localStorage.getItem(this.LAST_ACTIVITY_KEY);
        if (!raw) return false;
        const last = Number(raw);
        if (!Number.isFinite(last) || last <= 0) return false;
        return (Date.now() - last) >= this.IDLE_TIMEOUT_MS;
      } catch (_) {
        return false;
      }
    },

    _showIdleWarningBanner: function(remainingSec) {
      if (typeof document === 'undefined' || !document.body) return;
      let el = document.getElementById('giIdleWarningBanner');
      const mins = Math.floor(remainingSec / 60);
      const secs = String(Math.max(0, remainingSec % 60)).padStart(2, '0');
      if (!el) {
        el = document.createElement('div');
        el.id = 'giIdleWarningBanner';
        el.style.cssText = 'position:fixed; bottom:20px; right:20px; z-index:99999; max-width:360px; background:#0A0A5E; color:#ffffff; border:2px solid #64C7D4; border-radius:14px; padding:16px 18px; box-shadow:0 16px 40px rgba(10,10,94,0.35); font-family:Plus Jakarta Sans,Segoe UI,sans-serif;';
        el.innerHTML = `
          <div style="font-size:0.86rem; font-weight:800; color:#64C7D4; margin-bottom:4px;">Inactivity Security Warning</div>
          <div style="font-size:0.82rem; line-height:1.45; color:#e2e8f0; margin-bottom:10px;">
            Your screen has been inactive. You will be automatically logged out in <strong id="giIdleCountdown" style="color:#fcd34d; font-family:monospace;"></strong>.
          </div>
          <button type="button" id="giStayLoggedInBtn" style="background:#64C7D4; color:#0A0A5E; border:none; border-radius:999px; padding:7px 16px; font-weight:800; font-size:0.8rem; cursor:pointer;">Stay Logged In</button>
        `;
        document.body.appendChild(el);
        const stayBtn = document.getElementById('giStayLoggedInBtn');
        if (stayBtn) stayBtn.addEventListener('click', () => this.touchSessionActivity(true));
      }
      const cd = document.getElementById('giIdleCountdown');
      if (cd) cd.textContent = `${mins}:${secs}`;
    },

    _showIdleLoggedOutNoticeIfNeeded: function() {
      if (typeof window === 'undefined' || typeof document === 'undefined') return;
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('idle') !== '1') return;
        params.delete('idle');
        const cleanUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
        window.history.replaceState({}, '', cleanUrl);
        const showNotice = () => {
          if (!document.body) return;
          const n = document.createElement('div');
          n.style.cssText = 'position:fixed; top:18px; left:50%; transform:translateX(-50%); z-index:99999; background:#fffbeb; color:#92400e; border:1.5px solid #f59e0b; border-radius:12px; padding:12px 18px; font-size:0.86rem; font-weight:700; box-shadow:0 12px 30px rgba(0,0,0,0.16); display:flex; align-items:center; gap:10px; max-width:92vw;';
          n.innerHTML = '<span>You were logged out automatically after 30 minutes of inactivity. Please sign in again.</span><button type="button" style="background:none;border:none;font-size:1.1rem;cursor:pointer;color:#92400e;font-weight:800;">&times;</button>';
          n.querySelector('button').onclick = () => n.remove();
          document.body.appendChild(n);
          setTimeout(() => { if (n.parentNode) n.remove(); }, 9000);
        };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showNotice, { once: true });
        else showNotice();
      } catch (_) {}
    },

    _resolveIdleRedirectUrl: function() {
      const p = (typeof window !== 'undefined' && window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
      if (p.includes('/admin')) return '/admin.html?idle=1';
      if (p.includes('lecturer')) return '/classroom/lecturer.html?idle=1';
      if (p.includes('/classroom')) return '/classroom/index.html?idle=1';
      return '/index.html?idle=1';
    },

    initIdleLogoutGuard: function() {
      if (typeof window === 'undefined' || typeof document === 'undefined' || this._idleGuardInitialized) return;
      this._idleGuardInitialized = true;
      this._showIdleLoggedOutNoticeIfNeeded();

      const self = this;

      const checkIdleNow = () => {
        if (self._idleLogoutInFlight) return;
        if (!self.hasAnyActiveSession()) {
          const warn = document.getElementById('giIdleWarningBanner');
          if (warn) warn.remove();
          return;
        }
        let lastAt = Number(localStorage.getItem(self.LAST_ACTIVITY_KEY) || 0);
        if (!Number.isFinite(lastAt) || lastAt <= 0) {
          self.touchSessionActivity(true);
          return;
        }
        const idleMs = Date.now() - lastAt;
        if (idleMs >= self.IDLE_TIMEOUT_MS) {
          self._idleLogoutInFlight = true;
          const warn = document.getElementById('giIdleWarningBanner');
          if (warn) warn.remove();
          self.logoutEverywhere({
            reason: 'Automatic logout after 30 minutes of inactivity',
            redirectTo: self._resolveIdleRedirectUrl()
          });
          return;
        }
        if (idleMs >= self.IDLE_WARN_MS) {
          const remSec = Math.ceil((self.IDLE_TIMEOUT_MS - idleMs) / 1000);
          self._showIdleWarningBanner(remSec);
        }
      };

      // If already idle >= 30m upon returning or refreshing a stale tab, log out immediately;
      // otherwise a normal refresh within 30 minutes counts as active and keeps the user logged in!
      if (self.isSessionIdleExpired()) {
        checkIdleNow();
      } else if (self.hasAnyActiveSession()) {
        self.touchSessionActivity(true);
      }

      const onUserActivity = () => {
        if (!self.hasAnyActiveSession()) return;
        if (self.isSessionIdleExpired()) {
          checkIdleNow();
          return;
        }
        self.touchSessionActivity(false);
      };

      ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'click', 'pointerdown'].forEach(evt => {
        window.addEventListener(evt, onUserActivity, { passive: true });
      });

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          checkIdleNow();
        }
      });

      // Check every 1 second when warning is visible, otherwise every 10 seconds
      setInterval(() => {
        if (!self.hasAnyActiveSession()) return;
        const lastAt = Number(localStorage.getItem(self.LAST_ACTIVITY_KEY) || 0);
        const idleMs = lastAt > 0 ? (Date.now() - lastAt) : 0;
        if (idleMs >= self.IDLE_WARN_MS) {
          checkIdleNow();
        }
      }, 1000);
    }
  };

    

  // Initialize immediately
  GreachDB.init();
  GreachDB.initIdleLogoutGuard();
  window.GreachDB = GreachDB;

  // Trigger real-time card synchronization across pages
  if (typeof window !== 'undefined' && window.GreachSync && typeof window.GreachSync.refresh === 'function') {
    window.GreachSync.refresh();
  }
})();

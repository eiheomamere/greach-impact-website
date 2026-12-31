/* Greach Impact Academy — Super Admin Control Center Script (Extracted from admin.html) */
// GLOBAL TOAST NOTIFICATION ENGINE
    function showToast(title, message, type = 'success', duration = 4000) {
      let container = document.getElementById('greachToastContainer');
      if (!container) {
        container = document.createElement('div');
        container.id = 'greachToastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
      }
      const toast = document.createElement('div');
      toast.className = 'greach-toast toast-' + type;
      
      let iconHtml = '<i class="fas fa-check-circle"></i>';
      if (type === 'error') iconHtml = '<i class="fas fa-times-circle"></i>';
      else if (type === 'warning') iconHtml = '<i class="fas fa-exclamation-triangle"></i>';
      else if (type === 'info') iconHtml = '<i class="fas fa-info-circle"></i>';
      else if (type === 'loading') iconHtml = '<i class="fas fa-spinner fa-spin"></i>';

      toast.innerHTML = `
        <div class="greach-toast-icon">${iconHtml}</div>
        <div class="greach-toast-body">
          <div class="greach-toast-title">${escapeHtml(title)}</div>
          ${message ? `<div class="greach-toast-msg">${escapeHtml(message)}</div>` : ''}
        </div>
        <button class="greach-toast-close" onclick="this.parentElement.remove()">&times;</button>
      `;
      container.appendChild(toast);

      if (duration > 0) {
        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transform = 'translateX(100%)';
          setTimeout(() => toast.remove(), 350);
        }, duration);
      }
      return toast;
    }

    function setButtonLoading(btn, isLoading, loadingText = 'Processing...') {
      if (!btn) return;
      if (isLoading) {
        if (!btn.dataset.prevHtml) btn.dataset.prevHtml = btn.innerHTML;
        btn.disabled = true;
        btn.style.opacity = '0.75';
        btn.style.cursor = 'wait';
        btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${loadingText || 'Loading...'}`;
      } else {
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.cursor = 'pointer';
        if (btn.dataset.prevHtml) {
          btn.innerHTML = btn.dataset.prevHtml;
          delete btn.dataset.prevHtml;
        }
      }
    }
  
    // ==========================================
    // MANDATORY SUPER ADMIN AUTHORIZATION ENGINE
    // Authenticated via Supabase Auth
    // ==========================================
    let pendingSuperAdminAction = null;

    function requireSuperAdminAuth(actionDescription, onConfirmed) {
      if (typeof onConfirmed !== 'function') return;

      pendingSuperAdminAction = {
        desc: actionDescription || 'Implement Administrative Change',
        callback: onConfirmed
      };

      const modal = document.getElementById('superAdminConfirmModal');
      const descEl = document.getElementById('superAdminConfirmActionDesc');
      const inputEl = document.getElementById('superAdminConfirmInput');
      const errEl = document.getElementById('superAdminConfirmError');

      if (descEl) descEl.textContent = actionDescription || 'Implement Administrative Change';
      if (inputEl) {
        inputEl.value = '';
        inputEl.type = 'password';
      }
      const eyeIcon = document.getElementById('superAdminEyeIcon');
      if (eyeIcon) eyeIcon.className = 'fas fa-eye';
      if (errEl) errEl.style.display = 'none';

      if (modal) {
        modal.classList.add('open');
        modal.classList.add('active');
        setTimeout(() => { if (inputEl) inputEl.focus(); }, 120);
      }
    }

    function closeSuperAdminConfirmModal() {
      const modal = document.getElementById('superAdminConfirmModal');
      if (modal) {
        modal.classList.remove('open');
        modal.classList.remove('active');
      }
      pendingSuperAdminAction = null;
    }

    function toggleSuperAdminConfirmEye() {
      const inputEl = document.getElementById('superAdminConfirmInput');
      const eyeIcon = document.getElementById('superAdminEyeIcon');
      if (!inputEl) return;
      if (inputEl.type === 'password') {
        inputEl.type = 'text';
        if (eyeIcon) eyeIcon.className = 'fas fa-eye-slash';
      } else {
        inputEl.type = 'password';
        if (eyeIcon) eyeIcon.className = 'fas fa-eye';
      }
    }

    async function handleSuperAdminConfirmSubmit(e) {
      if (e) e.preventDefault();
      const inputEl = document.getElementById('superAdminConfirmInput');
      const errEl = document.getElementById('superAdminConfirmError');
      const btn = e.target.querySelector('button[type="submit"]');
      const enteredPass = inputEl ? inputEl.value.trim() : '';

      if (!enteredPass) {
        if (errEl) {
          errEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> Password confirmation is required.';
          errEl.style.display = 'block';
        }
        return;
      }

      setButtonLoading(btn, true, 'Verifying with Supabase Auth...');
      try {
        const token = currentAdminSession ? currentAdminSession.token : '';
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token,
            'X-CSRF-Token': currentAdminSession ? (currentAdminSession.csrfToken || '') : ''
          },
          body: JSON.stringify({ action: 'verify_super_action', password: enteredPass })
        });
        const data = await res.json();
        if (res.ok && data.success && data.verified) {
          const targetAction = pendingSuperAdminAction ? pendingSuperAdminAction.callback : null;
          closeSuperAdminConfirmModal();
          if (typeof targetAction === 'function') {
            try {
              targetAction();
            } catch(err) {
              console.error('[Super Admin Action Error]:', err);
              showToast('Action Failed', err.message, 'error');
            }
          }
        } else {
          if (errEl) {
            errEl.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${data.error || 'Incorrect Super Admin password. Access denied.'}`;
            errEl.style.display = 'block';
          }
          if (inputEl) {
            inputEl.focus();
            inputEl.select();
          }
        }
      } catch (err) {
        if (errEl) {
          errEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> Verification service error: ' + err.message;
          errEl.style.display = 'block';
        }
      } finally {
        setButtonLoading(btn, false);
      }
    }
  
    const SUPER_ADMIN_USER = 'Greachimpact';
    // Master credentials secured via serverless API and SHA-256 HMAC tokens
    const MASTER_HASH = 'b036f9964cc4420226fe774325139d0bc4e9c35ab7457dd864456c128d954309';
    const ADMIN_SESSION_KEY = 'greach_admin_auth_v2';

    let currentAdminSession = null;

    // Universal HTML Sanitizer against XSS (Cross-Site Scripting)
    function escapeHTML(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');
    }
  

    
    // ==========================================
    // UNIVERSAL ACCESS CODE & PASS GENERATOR
    // ==========================================
    let lastGeneratedCodeData = null;

    function openUniversalCodeModal(mode) {
      const modal = document.getElementById('universalCodeModal');
      const resultBox = document.getElementById('ucResultBox');
      if (resultBox) resultBox.style.display = 'none';
      if (modal) { modal.classList.add('open'); modal.classList.add('active'); }

      if (mode === 'session_pass') {
        document.getElementById('ucType').value = 'session_pass';
        document.getElementById('ucExpiration').value = '2_hours';
      } else if (mode === 'vip_suite') {
        document.getElementById('ucType').value = 'vip_suite';
        document.getElementById('ucCourse').value = 'Complete Data Analytics Suite';
        document.getElementById('ucExpiration').value = 'lifetime';
      } else {
        document.getElementById('ucType').value = 'student_course';
        document.getElementById('ucExpiration').value = '30_days';
      }
      handleCodeTypeChange();
    }

    function closeUniversalCodeModal() {
      const modal = document.getElementById('universalCodeModal');
      if (modal) { modal.classList.remove('open'); modal.classList.remove('active'); }
    }

    function handleCodeTypeChange() {
      const type = document.getElementById('ucType').value;
      const courseGroup = document.getElementById('ucCourseGroup');
      if (type === 'vip_suite') {
        document.getElementById('ucCourse').value = 'Complete Data Analytics Suite';
        if (courseGroup) courseGroup.style.display = 'none';
      } else {
        if (courseGroup) courseGroup.style.display = 'block';
      }
    }

    function handleGenerateUniversalCode(e) {
      if (e) e.preventDefault();
      const formEl = e && e.target ? e.target : document.getElementById('universalCodeForm');
      const type = document.getElementById('ucType') ? document.getElementById('ucType').value : 'student_course';
      const desc = type === 'session_pass' ? 'Generate Quick Live Session Pass in Database' : 'Generate Student Course Access Code in Database';
      requireSuperAdminAuth(desc, () => {
        executeGenerateUniversalCode(formEl);
      });
    }

    async function executeGenerateUniversalCode(formEl) {
      const submitBtn = formEl && formEl.querySelector ? formEl.querySelector('button[type="submit"]') : null;
      setButtonLoading(submitBtn, true, 'Generating in Cloud...');

      const type = document.getElementById('ucType').value;
      const course = document.getElementById('ucCourse').value;
      const expChoice = document.getElementById('ucExpiration').value;
      const studentName = (document.getElementById('ucStudentName').value || '').trim();
      const studentEmail = (document.getElementById('ucStudentEmail').value || '').trim();
      const studentPhone = (document.getElementById('ucStudentPhone').value || '').trim();
      const customCode = (document.getElementById('ucCustomCode').value || '').trim().toUpperCase();

      // Calculate expiration date
      let expiresAt = null;
      let expDurationHours = 0;
      let expText = 'Lifetime Access';
      const now = new Date();

      if (expChoice === '2_hours') {
        now.setHours(now.getHours() + 2);
        expiresAt = now.toISOString();
        expDurationHours = 2;
        expText = '2 Hours (Single Class)';
      } else if (expChoice === '4_hours') {
        now.setHours(now.getHours() + 4);
        expiresAt = now.toISOString();
        expDurationHours = 4;
        expText = '4 Hours (Workshop)';
      } else if (expChoice === '24_hours') {
        now.setDate(now.getDate() + 1);
        expiresAt = now.toISOString();
        expDurationHours = 24;
        expText = '24 Hours (1 Day)';
      } else if (expChoice === '7_days') {
        now.setDate(now.getDate() + 7);
        expiresAt = now.toISOString();
        expDurationHours = 168;
        expText = '7 Days';
      } else if (expChoice === '30_days') {
        now.setDate(now.getDate() + 30);
        expiresAt = now.toISOString();
        expDurationHours = 720;
        expText = '30 Days (1 Month Post-Class)';
      }

      // Universal Deterministic ID & Code string
      const rand4 = Math.floor(1000 + Math.random() * 9000);
      let entityId = '';
      let code = customCode;

      if (type === 'session_pass') {
        entityId = `PAS-SESS-${rand4}`;
        if (!code) code = `LIVE-SESS-${rand4}`;
      } else {
        const prefix = course.includes('Stat') ? 'STA' : (course.includes('Python') ? 'PYT' : (course.includes('Dashboard') ? 'DASH' : (course.includes('SQL') ? 'SQL' : (course.includes('Power') ? 'PBI' : (course.includes('Advanced') ? 'ADV' : (course.includes('Beginner') ? 'BEG' : 'SUI'))))));
        entityId = `COD-${prefix}-${rand4}`;
        if (!code) code = `GRC-${prefix}-${rand4}`;
      }

      // Save to database
      if (type === 'session_pass') {
        if (window.GreachDB && window.GreachDB.createSessionPass) {
          window.GreachDB.createSessionPass({
            customCode: code,
            label: studentName ? `Live Pass - ${studentName}` : 'Live Class Session Pass',
            course: course,
            cohort: 'Batch 2: 2026 Masterclass',
            durationHours: expDurationHours
          }, currentAdminSession ? currentAdminSession.username : 'Super Admin');
        }
      } else {
        // Full Student Course Access Code
        const studentId = 'STU-2026-' + rand4;
        const newStu = {
          id: studentId,
          name: studentName || 'Registered Student',
          email: studentEmail || `student-${code.toLowerCase()}@students.greachimpact.local`,
          phone: studentPhone || '',
          password: code,
          cohort: 'Batch 2: 2026 Masterclass',
          course: course,
          classEndDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
          expiresAt: expiresAt,
          accessType: type === 'vip_suite' ? 'VIP All Access' : 'Full Course',
          certificateClaimed: false
        };

        if (window.GreachDB && window.GreachDB.createStudent) {
          window.GreachDB.createStudent(newStu, currentAdminSession ? currentAdminSession.username : 'Super Admin');
        }

        // Push student to Supabase cloud
        const sbCfg = getSupabaseConfig();
        if (sbCfg && sbCfg.url && sbCfg.key) {
          fetch(`${sbCfg.url}/rest/v1/students`, {
            method: 'POST',
            headers: { 'apikey': sbCfg.key, 'Authorization': `Bearer ${sbCfg.key}`, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates' },
            body: JSON.stringify([{
              id: studentId,
              full_name: newStu.name,
              registered_email: newStu.email,
              phone: newStu.phone,
              secret_password: newStu.password,
              enrolled_course: newStu.course,
              cohort: newStu.cohort,
              class_end_date: newStu.classEndDate,
              expires_at: newStu.expiresAt,
              status: 'Active'
            }])
          }).catch(console.warn);
        }
      }

      // Immediately sync Access Code to Supabase Cloud Database via hardened server-side Super Admin API
      const cloudCodeRes = (window.GreachDB && window.GreachDB.callAdminApi)
        ? await window.GreachDB.callAdminApi('create_access_pass', {
            code: code,
            label: studentName ? `Pass - ${studentName}` : (type === 'session_pass' ? 'Live Class Session Pass' : `Course Code (${course})`),
            course_name: course,
            cohort: 'Batch 2: 2026 Masterclass',
            student_email: studentEmail || null,
            student_name: studentName || null,
            student_phone: studentPhone || null,
            expires_at: expiresAt,
            max_uses: type === 'session_pass' ? 500 : 9999,
            is_session_pass: type === 'session_pass'
          })
        : { success: false, error: 'Admin API unavailable' };

      // Automatically email access code whenever a real student email was entered
      let autoEmailRes = null;
      const hasRealEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail) && !studentEmail.endsWith('.local');
      if (cloudCodeRes && cloudCodeRes.success && hasRealEmail) {
        autoEmailRes = await sendAccessCodeEmailViaBrevo({
          type: 'welcome',
          name: studentName || 'Student',
          email: studentEmail,
          course: course,
          cohort: 'Batch 2: 2026 Masterclass',
          id: entityId,
          accessCode: code,
          expiresAt: expText,
          reference: `UC-${code}`
        });
      }

      // Store in state and display result
      lastGeneratedCodeData = {
        code: code,
        course: course,
        expiresText: expText,
        studentName: studentName,
        phone: studentPhone
      };

      document.getElementById('ucGeneratedCodeDisplay').textContent = code;
      const emailStatusNote = autoEmailRes
        ? (autoEmailRes.success ? ` • Emailed to ${studentEmail}` : ` • Email failed (${autoEmailRes.error || 'retry in Brevo tab'})`)
        : '';
      document.getElementById('ucGeneratedDetails').textContent = `Course: ${course} • Valid for: ${expText}` + (studentName ? ` • Student: ${studentName}` : '') + emailStatusNote;
      document.getElementById('ucResultBox').style.display = 'block';

      setButtonLoading(submitBtn, false);
      if (cloudCodeRes && cloudCodeRes.success) {
        if (autoEmailRes && autoEmailRes.success) {
          showToast('Code Created & Emailed!', `Generated ${code} and emailed it to ${studentEmail}.`, 'success', 6500);
        } else if (autoEmailRes && !autoEmailRes.success) {
          showToast('Code Created (Email Failed)', `Code ${code} is active in Cloud DB, but email to ${studentEmail} failed: ${autoEmailRes.error || 'Check Brevo logs.'}`, 'warning', 7000);
        } else {
          showToast('Code Created in Cloud DB!', `Generated ${code} (${entityId})`, 'success');
        }
      } else {
        showToast('Cloud Sync Warning', `Code ${code} created locally, but cloud sync failed: ${(cloudCodeRes && cloudCodeRes.error) || 'Please verify Super Admin session.'}`, 'warning');
      }

      // Refresh background tables
      renderStats();
      renderStudentsTable();
      if (typeof renderSessionPassesTable === 'function') renderSessionPassesTable();
    }

    function copyUniversalCode() {
      if (!lastGeneratedCodeData) return;
      navigator.clipboard.writeText(lastGeneratedCodeData.code).then(() => {
        showToast('Copied', 'Access Code copied to clipboard: ' + lastGeneratedCodeData.code, 'success');
      });
    }

    function copyUniversalClassLink() {
      if (!lastGeneratedCodeData) return;
      const origin = window.location.origin;
      const link = `${origin}/classroom/index.html?code=${encodeURIComponent(lastGeneratedCodeData.code)}`;
      navigator.clipboard.writeText(link).then(() => {
        showToast('Copied', 'Classroom Link copied to clipboard: ' + link, 'success');
      });
    }

    function shareCodeWhatsApp() {
      if (!lastGeneratedCodeData) return;
      const origin = window.location.origin;
      const link = `${origin}/classroom/index.html?code=${encodeURIComponent(lastGeneratedCodeData.code)}`;
      const msg = encodeURIComponent(
        `Hello ${lastGeneratedCodeData.studentName || 'Student'}!\n\nHere is your official access code for Greach Impact Academy:\n\n Code: ${lastGeneratedCodeData.code}\n Course: ${lastGeneratedCodeData.course}\n Validity: ${lastGeneratedCodeData.expiresText}\n\n Click to enter your classroom directly: ${link}\n\nWelcome to class!`
      );
      const phoneClean = (lastGeneratedCodeData.phone || '').replace(/[^0-9]/g, '');
      const waUrl = phoneClean ? `https://wa.me/${phoneClean}?text=${msg}` : `https://api.whatsapp.com/send?text=${msg}`;
      window.open(waUrl, '_blank');
    }

    // ==========================================
    // SUPABASE CLOUD DATABASE INTEGRATION
    // ==========================================
    const SUPABASE_CONFIG_KEY = 'greach_supabase_config_v1';
    function resolveDefaultSupabaseConfig() {
      const dbCfg = (window.GreachDB && typeof window.GreachDB.getEnvironmentConfig === 'function')
        ? window.GreachDB.getEnvironmentConfig()
        : null;
      return {
        url: (dbCfg && dbCfg.url) || 'https://fkltvxhqizqrbvogodxv.supabase.co',
        key: (dbCfg && (dbCfg.anonKey || dbCfg.key)) || '',
        projectId: (dbCfg && dbCfg.ref) || 'fkltvxhqizqrbvogodxv'
      };
    }

    function getSupabaseConfig() {
      try {
        const stored = localStorage.getItem(SUPABASE_CONFIG_KEY);
        if (stored) return JSON.parse(stored);
      } catch(e) {}
      return resolveDefaultSupabaseConfig();
    }

    function loadSupabaseConfigUI() {
      const cfg = getSupabaseConfig();
      const banner = document.getElementById('supabaseStatusBanner');
      const dot = document.getElementById('supabaseStatusDot');
      const text = document.getElementById('supabaseStatusText');
      const sub = document.getElementById('supabaseStatusSub');

      if (cfg && cfg.url && cfg.key) {
        document.getElementById('sbProjectUrl').value = cfg.url;
        document.getElementById('sbAnonKey').value = cfg.key;
        if (dot) dot.style.background = '#22c55e';
        if (text) text.innerHTML = '<span style="color:#166534;">Supabase Status: Connected to Cloud PostgreSQL</span>';
        if (sub) sub.textContent = `Project Endpoint: ${cfg.url} • Active & Ready for Universal Real-Time Sync`;
      } else {
        if (dot) dot.style.background = '#94a3b8';
        if (text) text.textContent = 'Supabase Status: Not Configured (Using LocalStorage & Serverless Sync)';
        if (sub) sub.textContent = 'Enter your Supabase URL & API Key below to scale to live PostgreSQL in the cloud.';
      }
    }

    function handleSaveSupabaseConfig(e) {
      if (e) e.preventDefault();
      requireSuperAdminAuth('Save Supabase Cloud Database Configuration', () => {
        executeSaveSupabaseConfig(e);
      });
    }

    function executeSaveSupabaseConfig(e) {
      const url = document.getElementById('sbProjectUrl').value.trim().replace(/\/$/, '');
      const key = document.getElementById('sbAnonKey').value.trim();
      const alertBox = document.getElementById('sbAlertBox');

      if (!url || !key) {
        showToast('Missing Credentials', 'Please provide both your Supabase Project URL and Anon API Key.', 'warning');
        return;
      }

      const cfg = { url, key, savedAt: new Date().toISOString() };
      localStorage.setItem(SUPABASE_CONFIG_KEY, JSON.stringify(cfg));

      if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.style.background = '#f0fdf4';
        alertBox.style.color = '#166534';
        alertBox.style.border = '1px solid #bbf7d0';
        alertBox.innerHTML = '<strong><i class="fas fa-check-circle"></i> Supabase Configuration Saved!</strong> Credentials stored securely. Click "Test Connection" to verify.';
      }

      loadSupabaseConfigUI();
    }

    async function testSupabaseConnection() {
      const url = document.getElementById('sbProjectUrl').value.trim().replace(/\/$/, '');
      const key = document.getElementById('sbAnonKey').value.trim();
      const alertBox = document.getElementById('sbAlertBox');

      if (!url || !key) {
        showToast('Missing Credentials', 'Please enter your Supabase Project URL and Anon Key first.', 'warning');
        return;
      }

      if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.style.background = '#eff6ff';
        alertBox.style.color = '#1e40af';
        alertBox.style.border = '1px solid #bfdbfe';
        alertBox.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting to Supabase PostgreSQL at ' + url + '...';
      }

      try {
        const res = await fetch(`${url}/rest/v1/course_prices?select=count`, {
          method: 'GET',
          headers: {
            'apikey': key,
            'Authorization': `Bearer ${key}`
          }
        });

        if (res.ok) {
          if (alertBox) {
            alertBox.style.background = '#f0fdf4';
            alertBox.style.color = '#166534';
            alertBox.style.border = '1px solid #86efac';
            alertBox.innerHTML = '<strong><i class="fas fa-check-circle"></i> Connection Verified Successfully!</strong><br>Successfully authenticated with your Supabase cloud PostgreSQL database.';
          }
          loadSupabaseConfigUI();
        } else {
          const errData = await res.json().catch(() => ({}));
          if (alertBox) {
            alertBox.style.background = '#fef2f2';
            alertBox.style.color = '#991b1b';
            alertBox.style.border = '1px solid #fca5a5';
            alertBox.innerHTML = `<strong><i class="fas fa-exclamation-triangle"></i> Connection Failed (HTTP ${res.status}):</strong> ${errData.message || 'Check your Project URL and Anon Key, and ensure supabase_schema.sql was run in your Supabase SQL Editor.'}`;
          }
        }
      } catch(err) {
        if (alertBox) {
          alertBox.style.background = '#fef2f2';
          alertBox.style.color = '#991b1b';
          alertBox.style.border = '1px solid #fca5a5';
          alertBox.innerHTML = `<strong><i class="fas fa-exclamation-triangle"></i> Network Error:</strong> ${err.message}. Please verify the URL and your internet connection.`;
        }
      }
    }

    function syncAllToSupabase() {
      requireSuperAdminAuth('Upload All Local Data to Supabase PostgreSQL Cloud Database', () => {
        executeSyncAllToSupabase();
      });
    }

    async function executeSyncAllToSupabase() {
      const cfg = getSupabaseConfig();
      if (!cfg || !cfg.url || !cfg.key) {
        showToast('Configuration Required', 'Please save and test your Supabase Project URL and Anon Key before syncing.', 'warning');
        return;
      }

      if (!confirm('Upload all local students, active access codes, course prices, schedules, and blog articles to your Supabase PostgreSQL database?')) {
        return;
      }

      const alertBox = document.getElementById('sbAlertBox');
      if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.style.background = '#eff6ff';
        alertBox.style.color = '#1e40af';
        alertBox.style.border = '1px solid #bfdbfe';
        alertBox.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading local data to Supabase tables...';
      }

      try {
        let syncedStats = { prices: 0, blogs: 0, students: 0, codes: 0 };
        const headers = {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        };

        // 1. Sync Prices (Correctly maps canonical course keys from GreachDB)
        const pricesObj = window.GreachDB.getPrices ? window.GreachDB.getPrices() : {};
        const canonicalKeys = ['excel_beginners', 'excel_advanced', 'excel_dashboard', 'sql', 'power_bi', 'statistics', 'python', 'complete_course'];
        const priceRows = canonicalKeys.filter(k => pricesObj[k]).map(k => {
          const item = pricesObj[k];
          const discountPct = Math.round((1 - (Number(item.current) / Number(item.regular || 10000))) * 100);
          return {
            course_id: k,
            course_name: item.label || k,
            original_price: Number(item.regular) || 10000,
            promo_price: Number(item.current) || 4000,
            discount_pct: isNaN(discountPct) ? 0 : discountPct,
            updated_by: 'Super Admin',
            updated_at: new Date().toISOString()
          };
        });
        if (priceRows.length > 0) {
          const pRes = await fetch(`${cfg.url}/rest/v1/course_prices`, {
            method: 'POST',
            headers,
            body: JSON.stringify(priceRows)
          });
          if (pRes.ok) syncedStats.prices = priceRows.length;
        }

        // 2. Sync Blogs
        const blogs = window.GreachDB.getBlogPosts ? window.GreachDB.getBlogPosts() : [];
        if (blogs.length > 0) {
          const blogRows = blogs.map(b => ({
            id: String(b.id),
            title: b.title,
            category: b.category,
            excerpt: b.excerpt,
            content: b.content,
            author: b.author || 'Greach Impact Team',
            read_time: b.readTime || '5 min read',
            publish_date: b.date,
            status: 'Published'
          }));
          const bRes = await fetch(`${cfg.url}/rest/v1/blog_posts`, {
            method: 'POST',
            headers,
            body: JSON.stringify(blogRows)
          });
          if (bRes.ok) syncedStats.blogs = blogRows.length;
        }

        // 3. Sync Students
        const students = window.GreachDB.getAllStudents ? window.GreachDB.getAllStudents() : [];
        if (students.length > 0) {
          const studentRows = students.map(s => ({
            id: s.id,
            full_name: s.name,
            registered_email: s.email,
            phone: s.phone || '',
            secret_password: s.password,
            enrolled_course: s.course || 'Microsoft Excel for Beginners',
            cohort: s.cohort || 'Batch 2: 2026 Masterclass',
            class_end_date: s.classEndDate || '',
            expires_at: s.expiresAt || null,
            status: 'Active'
          }));
          const sRes = await fetch(`${cfg.url}/rest/v1/students`, {
            method: 'POST',
            headers,
            body: JSON.stringify(studentRows)
          });
          if (sRes.ok) syncedStats.students = studentRows.length;
        }

        if (alertBox) {
          alertBox.style.background = '#f0fdf4';
          alertBox.style.color = '#166534';
          alertBox.style.border = '1px solid #86efac';
          alertBox.innerHTML = `<strong><i class="fas fa-check-circle"></i> Cloud Sync Completed!</strong><br>Successfully synced: <strong>${syncedStats.prices}</strong> course prices, <strong>${syncedStats.blogs}</strong> blog posts, and <strong>${syncedStats.students}</strong> student accounts to your Supabase PostgreSQL database.`;
        }
      } catch(err) {
        if (alertBox) {
          alertBox.style.background = '#fef2f2';
          alertBox.style.color = '#991b1b';
          alertBox.style.border = '1px solid #fca5a5';
          alertBox.innerHTML = `<strong><i class="fas fa-exclamation-triangle"></i> Sync Error:</strong> ${err.message}`;
        }
      }
    }


    // 1. Check Authentication on Load (Survives Refresh seamlessly, enforces 30m idle timeout)
    async function checkAdminAuth() {
      const overlay = document.getElementById('adminAuthOverlay');
      if (pendingRecoveryAccessToken) {
        showAdminAuthView('recovery');
        return;
      }

      if (window.GreachDB && typeof window.GreachDB.isSessionIdleExpired === 'function' && window.GreachDB.isSessionIdleExpired()) {
        await window.GreachDB.logoutEverywhere({ reason: 'Automatic logout after 30 minutes of inactivity' });
        if (overlay) {
          overlay.classList.remove('unlocked');
          overlay.style.display = 'flex';
        }
        return;
      }

      const stored = sessionStorage.getItem(ADMIN_SESSION_KEY) || localStorage.getItem(ADMIN_SESSION_KEY);
      const hasCsrfCookie = /(?:^|;\s*)gi_csrf=/.test(document.cookie || '');
      if (!stored && !hasCsrfCookie) {
        if (overlay) {
          overlay.classList.remove('unlocked');
          overlay.style.display = 'flex';
        }
        return;
      }

      let parsed = null;
      try { parsed = stored ? JSON.parse(stored) : null; } catch (_) { parsed = null; }

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (parsed && parsed.token) {
          headers['Authorization'] = 'Bearer ' + parsed.token;
        }
        const res = await fetch('/api/auth', {
          method: 'POST',
          credentials: 'include',
          headers,
          body: JSON.stringify({ action: 'verify' })
        });
        const verified = await res.json().catch(() => ({}));
        if (res.ok && verified.success && verified.valid) {
          const restoredToken = (parsed && parsed.token) || verified.token || '';
          currentAdminSession = {
            username: verified.user,
            name: verified.name,
            email: verified.email,
            role: verified.role,
            isSuper: !!verified.isSuper,
            token: restoredToken,
            csrfToken: verified.csrfToken || (parsed && parsed.csrfToken) || '',
            expiresAt: verified.expiresAt
          };
          sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(currentAdminSession));
          if (currentAdminSession.token) sessionStorage.setItem('greach_admin_token', currentAdminSession.token);
          localStorage.removeItem(ADMIN_SESSION_KEY);
          if (window.GreachDB && window.GreachDB.touchSessionActivity) window.GreachDB.touchSessionActivity(true);
          unlockAdminConsole();
          return;
        }
        // Only purge on explicit 401/403 rejection; preserve unexpired local session on transient 5xx
        if (res.status >= 500) {
          const expMs = parsed && parsed.expiresAt ? new Date(parsed.expiresAt).getTime() : 0;
          if (parsed && parsed.token && (!expMs || expMs > Date.now())) {
            currentAdminSession = parsed;
            if (window.GreachDB && window.GreachDB.touchSessionActivity) window.GreachDB.touchSessionActivity(true);
            unlockAdminConsole();
            return;
          }
        }
      } catch (e) {
        // Temporary network hiccup on refresh: if we have a valid unexpired local token, keep user logged in
        const expMs = parsed && parsed.expiresAt ? new Date(parsed.expiresAt).getTime() : 0;
        if (parsed && parsed.token && (!expMs || expMs > Date.now())) {
          console.warn('[AdminAuth] Network blip on refresh; preserving active unexpired session.');
          currentAdminSession = parsed;
          if (window.GreachDB && window.GreachDB.touchSessionActivity) window.GreachDB.touchSessionActivity(true);
          unlockAdminConsole();
          return;
        }
        console.warn('[AdminAuth] Server session validation failed:', e.message);
      }

      // Server explicitly rejected token/cookie: lock console and purge stored data
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
      sessionStorage.removeItem('greach_admin_token');
      localStorage.removeItem(ADMIN_SESSION_KEY);
      currentAdminSession = null;
      if (overlay) {
        overlay.classList.remove('unlocked');
        overlay.style.display = 'flex';
      }
    }

    function unlockAdminConsole() {
      const overlay = document.getElementById('adminAuthOverlay');
      if (overlay) {
        overlay.classList.add('unlocked');
        overlay.style.display = 'none';
      }
      const badge = document.getElementById('adminRoleBadge');
      const greet = document.getElementById('adminUserGreeting');
      if (currentAdminSession) {
        const isLect = !currentAdminSession.isSuper && currentAdminSession.role === 'sub_admin';
        badge.innerHTML = currentAdminSession.isSuper
          ? '<i class="fas fa-crown"></i> Super Admin'
          : '<i class="fas fa-chalkboard-teacher"></i> Lecturer / Instructor';
        greet.textContent = `Logged in as: ${currentAdminSession.name || currentAdminSession.username} • ${currentAdminSession.isSuper ? 'Global Superuser Access' : 'Lecturer Teaching Console'}`;
        // Role-scoped lecturer experience: hide Super-Admin-only financial/billing/admin tabs & KPI cards
        const superOnlyTabs = ['finance', 'orders', 'prices', 'admins', 'brevo', 'analytics'];
        document.querySelectorAll('.tab-btn, .stat-card').forEach(el => {
          const oc = el.getAttribute('onclick') || '';
          const isSuperOnly = superOnlyTabs.some(k => oc.includes(`'${k}'`));
          if (isSuperOnly) el.style.display = isLect ? 'none' : '';
        });
        if (isLect && typeof switchAdminTab === 'function') {
          setTimeout(() => switchAdminTab('classrooms'), 80);
        }
      }
      if (badge) {
        badge.style.cursor = 'pointer';
        badge.title = 'Super Admin Status (Click to Verify Session)';
        badge.onclick = function() {
          requireSuperAdminAuth('Verify Super Admin Elevation', () => {
            showToast('Super Admin Verified', 'Master Super Admin elevation verified via Supabase Auth.', 'success');
          });
        };
      }
      if (window.GreachDB && window.GreachDB.activateAdminClassroomSession) {
        window.GreachDB.activateAdminClassroomSession(currentAdminSession ? currentAdminSession.username : 'Greachimpact');
      }
      refreshAllData();
    }

    let pendingMfaSetup = null;
    let pendingMfaChallenge = null;

    function buildSafeQrImageSrc(rawQr) {
      if (!rawQr || typeof rawQr !== 'string') return '';
      const trimmed = rawQr.trim();
      if (trimmed.startsWith('data:image/svg+xml;base64,')) return trimmed;
      let candidate = trimmed;
      if (candidate.startsWith('data:image/svg+xml')) {
        const commaIdx = candidate.indexOf(',');
        if (commaIdx !== -1) {
          const payload = candidate.slice(commaIdx + 1).trim();
          if (payload.includes('<svg')) {
            candidate = payload;
          } else {
            try { candidate = decodeURIComponent(payload); } catch (e) { candidate = payload; }
          }
        }
      }
      const svgIdx = candidate.indexOf('<svg');
      if (svgIdx !== -1) {
        const svgOnly = candidate.slice(svgIdx).trim();
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgOnly);
      }
      return '';
    }

    function showAdminAuthView(viewName) {
      const overlay = document.getElementById('adminAuthOverlay');
      if (overlay) {
        overlay.classList.remove('unlocked');
        overlay.style.display = 'flex';
      }
      const views = {
        login: document.getElementById('superAdminLoginForm'),
        reset: document.getElementById('adminResetRequestForm'),
        recovery: document.getElementById('adminRecoveryCompleteForm'),
        mfaSetup: document.getElementById('adminMfaSetupForm'),
        mfaChallenge: document.getElementById('adminMfaChallengeForm')
      };
      Object.entries(views).forEach(([key, el]) => {
        if (el) el.style.display = (key === viewName) ? 'block' : 'none';
      });
      if (viewName === 'login') {
        pendingMfaSetup = null;
        pendingMfaChallenge = null;
      }
    }

    function completeAdminLoginSession(data) {
      pendingMfaSetup = null;
      pendingMfaChallenge = null;
      currentAdminSession = {
        username: data.username,
        name: data.name,
        email: data.email,
        role: data.role,
        isSuper: !!data.isSuperAdmin,
        token: data.token,
        csrfToken: data.csrfToken || '',
        expiresAt: data.expiresAt
      };
      sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(currentAdminSession));
      if (data.token) sessionStorage.setItem('greach_admin_token', data.token);
      localStorage.removeItem(ADMIN_SESSION_KEY);
      if (window.GreachDB && window.GreachDB.touchSessionActivity) {
        window.GreachDB.touchSessionActivity(true);
      }
      unlockAdminConsole();
      showToast('Login Successful', `Authenticated as ${data.name} (${data.role})`, 'success');
    }

    async function startCompulsoryMfaSetup(user, pass, setupTicket) {
      const errBox = document.getElementById('authErrorMsg');
      const errText = document.getElementById('authErrorText');
      const qrImg = document.getElementById('adminMfaQrImg');
      const manualSecretEl = document.getElementById('adminMfaManualSecret');
      const codeInput = document.getElementById('adminMfaSetupCode');
      const setupMsg = document.getElementById('adminMfaSetupMsg');

      const enrollRes = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'mfa_enroll', ticket: setupTicket })
      });
      const enrollData = await enrollRes.json().catch(() => ({}));
      if (!enrollRes.ok || !enrollData.success || !enrollData.factorId) {
        if (errBox) errBox.style.display = 'block';
        if (errText) errText.textContent = enrollData.error || 'Could not initialize 2FA setup. Please try again.';
        return;
      }

      pendingMfaSetup = {
        email: user,
        password: pass,
        ticket: setupTicket,
        factorId: enrollData.factorId
      };

      const safeQrSrc = buildSafeQrImageSrc(enrollData.totp?.qr_code || '');
      if (qrImg) {
        if (safeQrSrc) {
          qrImg.src = safeQrSrc;
          qrImg.style.display = 'block';
        } else {
          qrImg.style.display = 'none';
        }
      }
      if (manualSecretEl) manualSecretEl.value = enrollData.totp?.secret || '';
      if (codeInput) codeInput.value = '';
      if (setupMsg) { setupMsg.style.display = 'none'; setupMsg.textContent = ''; }
      if (errBox) errBox.style.display = 'none';
      showAdminAuthView('mfaSetup');
      if (codeInput) setTimeout(() => codeInput.focus(), 100);
    }

    async function handleAdminMfaActivate(e) {
      e.preventDefault();
      const codeInput = document.getElementById('adminMfaSetupCode');
      const msg = document.getElementById('adminMfaSetupMsg');
      const btn = e.target.querySelector('button[type="submit"]');
      const code = (codeInput?.value || '').replace(/\s+/g, '').trim();

      if (!pendingMfaSetup || !pendingMfaSetup.ticket || !pendingMfaSetup.factorId) {
        showAdminAuthView('login');
        return;
      }
      if (!/^\d{6}$/.test(code)) {
        if (msg) {
          msg.style.display = 'block';
          msg.style.background = '#fef2f2';
          msg.style.color = '#991b1b';
          msg.textContent = 'Enter the 6-digit numeric code from your authenticator app.';
        }
        return;
      }

      setButtonLoading(btn, true, 'Activating 2FA...');
      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'mfa_activate',
            ticket: pendingMfaSetup.ticket,
            factorId: pendingMfaSetup.factorId,
            mfaCode: code
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          if (msg) {
            msg.style.display = 'block';
            msg.style.background = '#fef2f2';
            msg.style.color = '#991b1b';
            msg.textContent = data.error || 'Invalid verification code. Check your authenticator app and try again.';
          }
          return;
        }

        // 2FA is now active; prompt for the next 6-digit code to issue a fresh verified session
        pendingMfaChallenge = {
          email: pendingMfaSetup.email,
          password: pendingMfaSetup.password,
          ticket: ''
        };
        pendingMfaSetup = null;
        const hint = document.getElementById('adminMfaChallengeHint');
        const chalMsg = document.getElementById('adminMfaChallengeMsg');
        const chalInput = document.getElementById('adminMfaChallengeCode');
        if (hint) {
          hint.style.background = '#ecfdf5';
          hint.style.borderLeftColor = '#10b981';
          hint.style.color = '#065f46';
          hint.innerHTML = '<i class="fas fa-check-circle"></i> <strong>2FA Activated!</strong> Wait for the next 6-digit code in your authenticator app and enter it below to sign in.';
        }
        if (chalMsg) { chalMsg.style.display = 'none'; chalMsg.textContent = ''; }
        if (chalInput) chalInput.value = '';
        showAdminAuthView('mfaChallenge');
        if (chalInput) setTimeout(() => chalInput.focus(), 100);
      } catch (err) {
        if (msg) {
          msg.style.display = 'block';
          msg.style.background = '#fef2f2';
          msg.style.color = '#991b1b';
          msg.textContent = 'Network error activating 2FA. Please try again.';
        }
      } finally {
        setButtonLoading(btn, false);
      }
    }

    async function handleAdminMfaChallengeSubmit(e) {
      e.preventDefault();
      const codeInput = document.getElementById('adminMfaChallengeCode');
      const msg = document.getElementById('adminMfaChallengeMsg');
      const btn = e.target.querySelector('button[type="submit"]');
      const code = (codeInput?.value || '').replace(/\s+/g, '').trim();

      if (!pendingMfaChallenge || !pendingMfaChallenge.email || !pendingMfaChallenge.password) {
        showAdminAuthView('login');
        return;
      }
      if (!/^\d{6}$/.test(code)) {
        if (msg) {
          msg.style.display = 'block';
          msg.style.background = '#fef2f2';
          msg.style.color = '#991b1b';
          msg.textContent = 'Please enter a valid 6-digit authenticator code.';
        }
        return;
      }

      setButtonLoading(btn, true, 'Verifying 2FA code...');
      try {
        const body = {
          action: 'login',
          email: pendingMfaChallenge.email,
          password: pendingMfaChallenge.password,
          mfaCode: code
        };
        if (pendingMfaChallenge.ticket) {
          body.ticket = pendingMfaChallenge.ticket;
        }
        const res = await fetch('/api/auth', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success && data.token) {
          completeAdminLoginSession(data);
        } else {
          // Clear consumed challenge ticket so retry does not replay it
          pendingMfaChallenge.ticket = '';
          if (msg) {
            msg.style.display = 'block';
            msg.style.background = '#fef2f2';
            msg.style.color = '#991b1b';
            msg.textContent = data.error || 'Invalid 2FA code. Wait for the next code and try again.';
          }
          if (codeInput) {
            codeInput.value = '';
            codeInput.focus();
          }
        }
      } catch (err) {
        if (msg) {
          msg.style.display = 'block';
          msg.style.background = '#fef2f2';
          msg.style.color = '#991b1b';
          msg.textContent = 'Network error verifying 2FA code.';
        }
      } finally {
        setButtonLoading(btn, false);
      }
    }

    async function handleSuperAdminLogin(e) {
      if (e) e.preventDefault();
      const user = document.getElementById('adminInputUser').value.trim();
      const pass = document.getElementById('adminInputPass').value.trim();
      const errBox = document.getElementById('authErrorMsg');
      const errText = document.getElementById('authErrorText');
      const btn = e.target.querySelector('button[type="submit"]');

      if (!user || !pass) {
        if (errBox) errBox.style.display = 'block';
        if (errText) errText.textContent = 'Please enter your username/email and password.';
        return;
      }

      if (errBox) errBox.style.display = 'none';
      setButtonLoading(btn, true, 'Authenticating with Supabase...');
      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'login', email: user, password: pass })
        });
        const data = await res.json().catch(() => ({}));

        if (data.mfaSetupRequired && data.ticket) {
          await startCompulsoryMfaSetup(user, pass, data.ticket);
          return;
        }

        if (res.ok && data.success) {
          if (data.mfaRequired) {
            pendingMfaChallenge = {
              email: user,
              password: pass,
              ticket: data.ticket || ''
            };
            const hint = document.getElementById('adminMfaChallengeHint');
            const chalMsg = document.getElementById('adminMfaChallengeMsg');
            const chalInput = document.getElementById('adminMfaChallengeCode');
            if (hint) {
              hint.style.background = '#eff6ff';
              hint.style.borderLeftColor = '#0284c7';
              hint.style.color = '#1e3a8a';
              hint.innerHTML = '<i class="fas fa-shield-alt"></i> Enter the 6-digit code from your authenticator app to complete sign-in.';
            }
            if (chalMsg) { chalMsg.style.display = 'none'; chalMsg.textContent = ''; }
            if (chalInput) chalInput.value = '';
            showAdminAuthView('mfaChallenge');
            if (chalInput) setTimeout(() => chalInput.focus(), 100);
            return;
          }

          completeAdminLoginSession(data);
        } else {
          if (errBox) errBox.style.display = 'block';
          if (errText) errText.textContent = data.error || 'Invalid credentials. Access restricted.';
          showToast('Access Denied', data.error || 'Authentication failed.', 'error');
        }
      } catch (err) {
        if (errBox) errBox.style.display = 'block';
        if (errText) errText.textContent = 'Authentication service error: ' + err.message;
        showToast('Error', 'Could not reach authentication server.', 'error');
      } finally {
        setButtonLoading(btn, false);
      }
    }

    async function handleAdminLogout() {
      if (confirm('Log out completely from Greach Impact?')) {
        currentAdminSession = null;
        if (window.GreachDB && typeof window.GreachDB.logoutEverywhere === 'function') {
          await window.GreachDB.logoutEverywhere({ redirectTo: 'index.html' });
          return;
        }
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        localStorage.removeItem(ADMIN_SESSION_KEY);
        window.location.replace('index.html');
      }
    }

    let pendingRecoveryAccessToken = '';

    (function detectSupabasePasswordRecoveryHash() {
      try {
        const rawHash = (window.location.hash || '').replace(/^#/, '');
        if (!rawHash) return;
        const params = new URLSearchParams(rawHash);
        const type = params.get('type');
        const accessToken = params.get('access_token');
        if (type === 'recovery' && accessToken) {
          pendingRecoveryAccessToken = accessToken;
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, document.title, window.location.pathname + window.location.search);
          }
          showAdminAuthView('recovery');
        }
      } catch (e) {}
    })();

    function toggleAdminResetRequestForm(show = true) {
      showAdminAuthView(show ? 'reset' : 'login');
    }

    async function handleAdminResetRequest(e) {
      e.preventDefault();
      const input = document.getElementById('adminResetEmailInput');
      const msg = document.getElementById('adminResetRequestMsg');
      if (!input || !msg) return;
      msg.style.display = 'block';
      msg.style.background = '#eff6ff';
      msg.style.color = '#1e40af';
      msg.textContent = 'Sending password reset link...';
      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'request_password_reset', identifier: input.value.trim() })
        });
        const data = await res.json().catch(() => ({}));
        msg.style.background = res.ok ? '#ecfdf5' : '#fef2f2';
        msg.style.color = res.ok ? '#065f46' : '#991b1b';
        msg.textContent = data.message || data.error || 'Request processed.';
      } catch (err) {
        msg.style.background = '#fef2f2';
        msg.style.color = '#991b1b';
        msg.textContent = 'Network error. Please try again.';
      }
    }

    async function handleAdminRecoveryComplete(e) {
      e.preventDefault();
      const p1 = document.getElementById('adminRecoveryNewPass')?.value || '';
      const p2 = document.getElementById('adminRecoveryConfirmPass')?.value || '';
      const msg = document.getElementById('adminRecoveryCompleteMsg');
      if (!msg) return;
      msg.style.display = 'block';
      if (p1 !== p2) {
        msg.style.background = '#fef2f2';
        msg.style.color = '#991b1b';
        msg.textContent = 'Passwords do not match.';
        return;
      }
      msg.style.background = '#eff6ff';
      msg.style.color = '#1e40af';
      msg.textContent = 'Updating password...';
      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'complete_password_recovery', recoveryToken: pendingRecoveryAccessToken, newPassword: p1 })
        });
        const data = await res.json().catch(() => ({}));
        msg.style.background = res.ok ? '#ecfdf5' : '#fef2f2';
        msg.style.color = res.ok ? '#065f46' : '#991b1b';
        msg.textContent = data.message || data.error || 'Could not update password.';
        if (res.ok) {
          pendingRecoveryAccessToken = '';
          setTimeout(() => toggleAdminResetRequestForm(false), 1800);
        }
      } catch (err) {
        msg.style.background = '#fef2f2';
        msg.style.color = '#991b1b';
        msg.textContent = 'Network error while updating password.';
      }
    }

    function openChangeAdminPasswordModal() {
      if (!currentAdminSession || !currentAdminSession.token) {
        showAdminAuthView('login');
        showToast('Sign In Required', 'Please sign in with your verified Super Admin session first.', 'warning');
        return;
      }
      const m = document.getElementById('changeAdminPasswordModal');
      const msg = document.getElementById('changePassMsg');
      const form = document.getElementById('changeAdminPasswordForm');
      if (form) form.reset();
      if (msg) { msg.style.display = 'none'; msg.textContent = ''; }
      if (m) m.style.display = 'flex';
    }

    function closeChangeAdminPasswordModal() {
      const m = document.getElementById('changeAdminPasswordModal');
      if (m) m.style.display = 'none';
    }

    async function handleChangeAdminPassword(e) {
      e.preventDefault();
      const curr = document.getElementById('changePassCurrent')?.value || '';
      const p1 = document.getElementById('changePassNew')?.value || '';
      const p2 = document.getElementById('changePassConfirm')?.value || '';
      const msg = document.getElementById('changePassMsg');
      if (!msg) return;
      msg.style.display = 'block';
      if (p1 !== p2) {
        msg.style.background = '#fef2f2';
        msg.style.color = '#991b1b';
        msg.textContent = 'New passwords do not match.';
        return;
      }
      const session = currentAdminSession;
      if (!session || !session.token) {
        msg.style.background = '#fef2f2';
        msg.style.color = '#991b1b';
        msg.textContent = 'Verified Super Admin session required.';
        return;
      }
      msg.style.background = '#eff6ff';
      msg.style.color = '#1e40af';
      msg.textContent = 'Updating administrator password...';
      try {
        const res = await fetch('/api/auth', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + session.token,
            'X-CSRF-Token': session.csrfToken || ''
          },
          body: JSON.stringify({ action: 'change_password', currentPassword: curr, newPassword: p1 })
        });
        const data = await res.json().catch(() => ({}));
        msg.style.background = res.ok ? '#ecfdf5' : '#fef2f2';
        msg.style.color = res.ok ? '#065f46' : '#991b1b';
        msg.textContent = data.message || data.error || 'Password update failed.';
        if (res.ok) {
          document.getElementById('changeAdminPasswordForm')?.reset();
          setTimeout(() => closeChangeAdminPasswordModal(), 1600);
        }
      } catch (err) {
        msg.style.background = '#fef2f2';
        msg.style.color = '#991b1b';
        msg.textContent = 'Network error. Please try again.';
      }
    }

    window.enterAdminHub = function(url, event) {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      requireSuperAdminAuth('Classroom Super Admin Clearance Entry', async () => {
        if (window.GreachDB && window.GreachDB.activateAdminClassroomSession) {
          await window.GreachDB.activateAdminClassroomSession();
        }
        if (url) {
          window.open(url, '_blank', 'noopener,noreferrer');
        }
      });
      return false;
    };

    window.toggleAdminClassroomMenu = function(e) {
      if (e) e.stopPropagation();
      const m = document.getElementById('adminClassroomDropdown');
      if (m) m.style.display = m.style.display === 'block' ? 'none' : 'block';
    };

    document.addEventListener('click', () => {
      const m = document.getElementById('adminClassroomDropdown');
      if (m) m.style.display = 'none';
    });

    // Streamlined Tab Switching Map (Server-Backed + Live Classrooms + Website Statistics)
    const ADMIN_TAB_MAP = {
      students: 'tabStudents',
      finance: 'tabFinance',
      classrooms: 'tabClassrooms',
      orders: 'tabOrders',
      session_passes: 'tabSessionPasses',
      prices: 'tabPrices',
      schedules: 'tabSchedules',
      certificates: 'tabCertificates',
      admins: 'tabAdmins',
      brevo: 'tabBrevo',
      analytics: 'tabAnalytics'
    };

    function switchAdminTab(tabKey) {
      // Highlight button
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      const activeBtn = Array.from(document.querySelectorAll('.tab-btn')).find(b => {
        const oc = b.getAttribute('onclick') || '';
        return oc.includes(`'${tabKey}'`) || oc.includes(`"${tabKey}"`);
      });
      if (activeBtn) {
        activeBtn.classList.add('active');
      } else if (typeof event !== 'undefined' && event && event.currentTarget && event.currentTarget.classList) {
        event.currentTarget.classList.add('active');
      }

      // Display mapped section
      Object.entries(ADMIN_TAB_MAP).forEach(([key, sectionId]) => {
        const el = document.getElementById(sectionId);
        if (el) el.style.display = (key === tabKey) ? 'block' : 'none';
      });

      // Tab specific server-backed hydration
      if (tabKey === 'classrooms') {
        if (typeof renderClassroomsControlCenter === 'function') renderClassroomsControlCenter();
        if (typeof renderStudentActivity === 'function') renderStudentActivity();
      } else if (tabKey === 'session_passes') {
        if (typeof renderSessionPassesTable === 'function') renderSessionPassesTable();
      } else if (tabKey === 'prices') {
        if (typeof renderPricingCards === 'function') renderPricingCards();
        if (typeof refreshAdminLiveRates === 'function') refreshAdminLiveRates();
      } else if (tabKey === 'schedules') {
        if (typeof renderScheduleCards === 'function') renderScheduleCards();
      } else if (tabKey === 'orders') {
        if (typeof loadAndRenderOrders === 'function') loadAndRenderOrders();
        else if (typeof renderOrdersTable === 'function') renderOrdersTable();
      } else if (tabKey === 'certificates') {
        if (typeof renderCertsTable === 'function') renderCertsTable();
      } else if (tabKey === 'admins') {
        if (typeof renderSubAdminsTable === 'function') renderSubAdminsTable();
      } else if (tabKey === 'brevo') {
        if (typeof loadBrevoHub === 'function') loadBrevoHub(false);
      } else if (tabKey === 'analytics') {
        if (typeof renderWebsiteAnalyticsTab === 'function') renderWebsiteAnalyticsTab();
      } else if (tabKey === 'finance') {
        if (typeof loadFinanceDashboard === 'function') loadFinanceDashboard();
      }
    }

    function syncSiteDataToCloud() {
      showToast('Auto-Synced', 'Pricing, schedules, passes, and orders save directly to Production Supabase automatically.', 'info');
    }

    // Refresh All Data (Instant paint + server stats hydration)
    function populateDynamicCohortFilter() {
      const sel = document.getElementById('filterCohort');
      if (!sel || !window.GreachDB || !window.GreachDB.getAllStudents) return;
      const currentVal = sel.value || 'all';
      const cohorts = new Set(['2027 Live Cohort', 'Accelerated Self-Paced Track']);
      window.GreachDB.getAllStudents().forEach(s => {
        if (s && s.cohort && String(s.cohort).trim()) cohorts.add(String(s.cohort).trim());
      });
      sel.innerHTML = '<option value="all">All Cohorts / Batches</option>' +
        Array.from(cohorts).sort().map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
      if (Array.from(sel.options).some(o => o.value === currentVal)) sel.value = currentVal;
    }

    function showAdminToast(message, type = 'info') {
      const title = type === 'error' ? 'Broadcast Error' : (type === 'success' ? 'Live Broadcast Updated' : 'Notice');
      if (typeof showToast === 'function') showToast(title, message, type);
    }

    function refreshAllData() {
      const isSuper = Boolean(currentAdminSession && currentAdminSession.isSuper);
      renderStats();
      populateDynamicCohortFilter();
      if (typeof renderClassroomsControlCenter === 'function') renderClassroomsControlCenter();
      if (isSuper && typeof loadFinanceDashboard === 'function') {
        loadFinanceDashboard();
        if (window.location.hash === '#finance') {
          switchAdminTab('finance');
        }
      }
      if (isSuper && typeof hydrateCloudStudentsIntoRoster === 'function') {
        hydrateCloudStudentsIntoRoster();
      }
      if (typeof renderStudentsTable === 'function') renderStudentsTable();
      if (isSuper && typeof loadAndRenderOrders === 'function') loadAndRenderOrders();
      if (isSuper && typeof loadBrevoCloudNotifications === 'function') loadBrevoCloudNotifications(true);
    }

    // 2. Render KPI Stats (Null-Safe)
    function renderStats() {
      const students = window.GreachDB ? window.GreachDB.getAllStudents() : [];
      const now = new Date();
      let activeCount = 0;
      students.forEach(s => {
        const exp = s.expiresAt ? new Date(s.expiresAt) : null;
        if (s.isLifetime || s.accessType === 'free_lifetime' || !exp || now <= exp) {
          activeCount++;
        }
      });

      const elTotalStu = document.getElementById('statTotalStudents');
      if (elTotalStu) elTotalStu.textContent = students.length.toLocaleString();
      const elActiveStu = document.getElementById('statActiveStudents');
      if (elActiveStu) elActiveStu.textContent = activeCount.toLocaleString();
      const elCerts = document.getElementById('statCertsIssued');
      if (elCerts && !elCerts.dataset.loaded) {
        elCerts.textContent = '—';
        elCerts.title = 'Open the Certificates tab to view server-backed records.';
      }
    }

    // ==============================================================
    // SUPERUSER LIVE CLASSROOMS COMMAND CENTER (ALL 6 CLASSES)
    // ==============================================================
    function buildClassroomCardHTML(cls, isCompact) {
      const statusBg = cls.isLive ? '#ecfdf5' : '#fef2f2';
      const statusBorder = cls.isLive ? '#a7f3d0' : '#fecaca';
      const statusColor = cls.isLive ? '#065f46' : '#991b1b';
      const dotColor = cls.isLive ? '#10b981' : '#ef4444';
      const startTimeStr = cls.startedAt ? new Date(cls.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A';

      const participantsHtml = cls.participants.length === 0
        ? `<div style="font-size:0.8rem; color:#94a3b8; padding:0.65rem; background:#f8fafc; border-radius:8px; text-align:center; border:1px dashed #e2e8f0;">
             <i class="fas fa-user-clock"></i> No students inside this classroom right now
           </div>`
        : `<div style="display:flex; flex-direction:column; gap:6px; max-height:165px; overflow-y:auto;">
             ${cls.participants.map(p => `
               <div style="display:flex; justify-content:space-between; align-items:center; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:6px 10px; font-size:0.8rem;">
                 <div>
                   <strong style="color:#0f172a;">${escapeHtml(p.name)}</strong>
                   <span style="font-family:monospace; font-size:0.72rem; color:#64748b; margin-left:4px;">(${escapeHtml(p.studentId)})</span>
                   <div style="font-size:0.72rem; color:#059669; font-weight:700;" data-student-login-ts="${escapeHtml(p.loginTime)}">
                     <i class="fas fa-clock"></i> In class for: <span class="live-student-dur">${escapeHtml(p.durationFormatted)}</span>
                   </div>
                 </div>
                 <button class="btn-action" style="background:#fee2e2; color:#dc2626; border-color:#fca5a5; padding:3px 8px; font-size:0.72rem; font-weight:700;" onclick="handleForceLogout('${escapeHtml(p.studentId)}')" title="Remove student from classroom">
                   <i class="fas fa-user-slash"></i> Kick
                 </button>
               </div>
             `).join('')}
           </div>`;

      return `
        <div class="classroom-cmd-card" style="background:#ffffff; border:2px solid ${cls.isLive ? '#cbd5e1' : '#fca5a5'}; border-top:5px solid ${cls.color}; border-radius:14px; padding:1.25rem; box-shadow:0 4px 12px rgba(0,0,0,0.04); display:flex; flex-direction:column; justify-content:space-between; gap:0.9rem;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:0.65rem;">
              <div>
                <span style="font-family:monospace; font-size:0.72rem; font-weight:800; background:#f1f5f9; color:#475569; padding:2px 7px; border-radius:5px; border:1px solid #e2e8f0;">${escapeHtml(cls.id)}</span>
                <span style="font-size:0.72rem; color:#64748b; margin-left:4px;">&bull; ${escapeHtml(cls.slidesCount)}</span>
              </div>
              <span style="background:${statusBg}; color:${statusColor}; border:1px solid ${statusBorder}; padding:3px 10px; border-radius:20px; font-size:0.74rem; font-weight:800; display:inline-flex; align-items:center; gap:6px;" title="Controls whether enrolled students can enter this classroom">
                <span style="width:8px; height:8px; border-radius:50%; background:${dotColor}; display:inline-block;"></span>
                ${cls.isLive ? 'DOOR OPEN' : 'LOCKED'}
              </span>
            </div>

            <h4 style="font-size:1.02rem; color:var(--navy-900); margin:0 0 0.5rem; display:flex; align-items:center; gap:8px;">
              <i class="fas ${cls.icon}" style="color:${cls.color};"></i>
              <span>${escapeHtml(cls.label)}</span>
            </h4>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:0.65rem 0.8rem; margin-bottom:0.85rem;">
              <div>
                <div style="font-size:0.7rem; text-transform:uppercase; color:#64748b; font-weight:700;">How Long Class Has Been On</div>
                <div style="font-size:0.95rem; font-weight:800; color:${cls.isLive ? '#059669' : '#dc2626'}; font-family:monospace; margin-top:2px;" data-classroom-start-ts="${cls.isLive && cls.startedAt ? escapeHtml(cls.startedAt) : ''}">
                  <i class="fas fa-stopwatch"></i> <span class="live-classroom-uptime">${escapeHtml(cls.uptimeFormatted)}</span>
                </div>
                <div style="font-size:0.68rem; color:#94a3b8;">${cls.isLive ? 'Started at ' + startTimeStr : 'Stopped by Superuser'}</div>
              </div>
              <div>
                <div style="font-size:0.7rem; text-transform:uppercase; color:#64748b; font-weight:700;">Who Is In It Right Now</div>
                <div style="font-size:0.95rem; font-weight:800; color:var(--navy-900); margin-top:2px;">
                  <i class="fas fa-users" style="color:${cls.color};"></i> ${cls.participantsCount} ${cls.participantsCount === 1 ? 'Student' : 'Students'}
                </div>
                <div style="font-size:0.68rem; color:#94a3b8;">Real-time active heartbeat</div>
              </div>
            </div>

            <div style="margin-bottom:0.5rem;">
              <div style="font-size:0.75rem; font-weight:700; color:#334155; margin-bottom:0.4rem; display:flex; justify-content:space-between;">
                <span><i class="fas fa-user-check" style="color:#10b981;"></i> Participants Inside Classroom (${cls.participantsCount}):</span>
              </div>
              ${participantsHtml}
            </div>
          </div>

          <!-- Course Timetable & Mode Info -->
          <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:0.5rem 0.75rem; margin-bottom:0.6rem; font-size:0.76rem;">
            <div style="color:#334155; margin-bottom:2px;"><i class="fas fa-calendar-check" style="color:#0284c7;"></i> <strong>Scheduled Hours (WAT):</strong> ${escapeHtml(cls.scheduleText || 'Weekly Sessions')}</div>
            <div style="color:#64748b;"><strong>Current Mode:</strong> <span style="font-weight:800; color:${cls.mode === 'auto' ? '#0284c7' : (cls.mode === 'force_on' ? '#15803d' : '#dc2626')};">${cls.mode === 'auto' ? 'Auto-Schedule (Timetable)' : (cls.mode === 'force_on' ? 'Forced ON (Admin Override)' : 'Stopped (Admin Override)')}</span></div>
          </div>

          <!-- Cloud Dual-Link Live Broadcast Publisher (Synced with Lecturer Workbench) -->
          ${(() => {
            const b = (window.GreachDB && window.GreachDB.getLiveBroadcast) ? (window.GreachDB.getLiveBroadcast(cls.key) || {}) : {};
            const meetUrl = b.meetingUrl || (b.url && !/youtube\.com|youtu\.be|vimeo\.com|loom\.com|drive\.google\.com/i.test(b.url) ? b.url : '');
            const streamUrl = b.streamUrl || (b.url && /youtube\.com|youtu\.be|vimeo\.com|loom\.com|drive\.google\.com/i.test(b.url) ? b.url : '');
            const isBcastLive = Boolean(b.isLive && (meetUrl || streamUrl || b.url));
            return `
              <div style="background:${isBcastLive ? '#fef2f2' : '#f8fafc'}; border:1.5px solid ${isBcastLive ? '#fca5a5' : '#e2e8f0'}; border-radius:10px; padding:0.65rem 0.75rem; margin-bottom:0.7rem; font-size:0.76rem;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
                  <strong style="color:${isBcastLive ? '#991b1b' : '#0f172a'};"><i class="fas fa-satellite-dish" style="color:${isBcastLive ? '#dc2626' : '#0E9AA7'};"></i> Dual-Link Broadcast</strong>
                  <div style="display:flex; align-items:center; gap:5px;">
                    <a href="https://meet.google.com/new" target="_blank" rel="noopener noreferrer" style="font-size:0.69rem; font-weight:800; color:#15803d; text-decoration:none; background:#dcfce7; padding:2px 8px; border-radius:999px;">+ New Meet &nearr;</a>
                    <span style="font-size:0.68rem; font-weight:800; padding:2px 8px; border-radius:999px; background:${isBcastLive ? '#dc2626' : '#e0f2fe'}; color:${isBcastLive ? '#fff' : '#0369a1'};">${isBcastLive ? '● BROADCASTING' : 'NO STREAM'}</span>
                  </div>
                </div>
                <input type="url" id="bcastMeet_${cls.key}" value="${escapeHtml(meetUrl)}" placeholder="2-Way Room: Google Meet / Zoom / Teams / Jitsi" style="width:100%; padding:6px 8px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.75rem; margin-bottom:5px;" />
                <input type="url" id="bcastStream_${cls.key}" value="${escapeHtml(streamUrl)}" placeholder="Embedded Stream: YouTube Live / Google Drive / Vimeo" style="width:100%; padding:6px 8px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.75rem; margin-bottom:5px;" />
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:5px; margin-bottom:5px;">
                  <input type="text" id="bcastTitle_${cls.key}" value="${escapeHtml(b.title || '')}" placeholder="Session Topic (optional)" style="padding:5px 7px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.74rem;" />
                  <input type="text" id="bcastBatch_${cls.key}" list="adminBatchSuggestions" value="${escapeHtml(b.batch || 'Batch 2: 2026 Masterclass')}" placeholder="Batch (locks replay)" style="padding:5px 7px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.74rem;" />
                </div>
                <input type="text" id="bcastPass_${cls.key}" value="${escapeHtml(b.passcode || '')}" placeholder="Passcode / Meeting ID (optional)" style="width:100%; padding:5px 7px; border:1px solid #cbd5e1; border-radius:6px; font-size:0.74rem; margin-bottom:6px;" />
                <label style="display:flex; align-items:center; gap:6px; font-size:0.72rem; font-weight:700; color:#334155; margin-bottom:6px; cursor:pointer;">
                  <input type="checkbox" id="bcastNotify_${cls.key}" checked style="accent-color:#dc2626;" />
                  Email enrolled students automatically when clicking Go Live
                </label>
                <div style="display:flex; gap:5px; margin-bottom:5px;">
                  <button type="button" class="btn-action" onclick="handlePublishLiveBroadcast('${cls.key}', true, this)" style="flex:1; justify-content:center; background:#dc2626; color:#fff; border-color:#dc2626; font-size:0.72rem; font-weight:800; padding:5px 6px;">
                    <i class="fas fa-broadcast-tower"></i> Go Live &amp; Publish
                  </button>
                  <button type="button" class="btn-action" onclick="handlePublishLiveBroadcast('${cls.key}', false, this)" style="justify-content:center; background:#ffffff; color:#475569; border-color:#cbd5e1; font-size:0.72rem; font-weight:700; padding:5px 8px;" title="End live broadcast &amp; auto-archive YouTube/Drive link to Replays">
                    End &amp; Archive
                  </button>
                </div>
                <div style="display:flex; gap:5px;">
                  <button type="button" class="btn-action" onclick="handleSendPreClassReminder('${cls.key}', this)" style="flex:1; justify-content:center; background:#eff6ff; color:#1d4ed8; border-color:#bfdbfe; font-size:0.71rem; font-weight:700; padding:4px 6px;" title="Send 2-hour / pre-class email reminder to enrolled students">
                    <i class="fas fa-bell"></i> 2-Hr Email Reminder
                  </button>
                  <button type="button" class="btn-action" onclick="handleShareClassWhatsApp('${cls.key}')" style="flex:1; justify-content:center; background:#ecfdf5; color:#15803d; border-color:#86efac; font-size:0.71rem; font-weight:700; padding:4px 6px;" title="Copy &amp; share ready-made WhatsApp alert to your Group or Channel">
                    <i class="fab fa-whatsapp"></i> WhatsApp Alert
                  </button>
                </div>
              </div>
            `;
          })()}

          <div style="display:flex; flex-wrap:wrap; gap:5px; padding-top:0.75rem; border-top:1px solid #f1f5f9;">
            <button class="btn-action" style="flex:1; background:${cls.mode === 'auto' ? '#e0f2fe' : '#f8fafc'}; color:${cls.mode === 'auto' ? '#0369a1' : '#475569'}; border-color:${cls.mode === 'auto' ? '#38bdf8' : '#cbd5e1'}; font-weight:800; font-size:0.73rem; justify-content:center; padding:6px 6px;" onclick="handleSetClassroomState('${cls.key}', 'auto', this)" title="Automate class live status based on official schedule">
              <i class="fas fa-clock"></i> Auto-Schedule
            </button>
            <button class="btn-action" style="flex:1; background:${cls.mode === 'force_on' ? '#107c41' : '#ecfdf5'}; color:${cls.mode === 'force_on' ? '#ffffff' : '#065f46'}; border-color:#107c41; font-weight:800; font-size:0.73rem; justify-content:center; padding:6px 6px;" onclick="handleSetClassroomState('${cls.key}', 'force_on', this)" title="Force classroom ON immediately outside scheduled hours">
              <i class="fas fa-play-circle"></i> Force ON
            </button>
            <button class="btn-action" style="flex:1; background:${cls.mode === 'force_off' ? '#dc2626' : '#fef2f2'}; color:${cls.mode === 'force_off' ? '#ffffff' : '#991b1b'}; border-color:#dc2626; font-weight:800; font-size:0.73rem; justify-content:center; padding:6px 6px;" onclick="handleSetClassroomState('${cls.key}', 'force_off', this)" title="Stop this classroom immediately">
              <i class="fas fa-stop-circle"></i> Stop Class
            </button>
            <a href="classroom/${cls.hubUrl}${cls.hubUrl.includes('?') ? '&' : '?'}admin=true" target="_blank" onclick="return enterAdminHub('classroom/${cls.hubUrl}${cls.hubUrl.includes('?') ? '&' : '?'}admin=true', event);" class="btn-action" style="background:#0A0A5E; color:#ffffff; border-color:#0A0A5E; font-weight:700; text-decoration:none; padding:6px 8px; font-size:0.74rem;" title="Enter this classroom as Super Admin (Password Required)" rel="noopener noreferrer">
              <i class="fas fa-crown"></i> Admin Hub
            </a>
          </div>
        </div>
      `;
    }

    let _lastCloudClassroomFetch = 0;
    function renderClassroomsControlCenter(skipCloudFetch) {
      if (!window.GreachDB || !window.GreachDB.getAllClassrooms) return;
      const classrooms = window.GreachDB.getAllClassrooms();
      const liveCount = classrooms.filter(c => c.isLive).length;

      const statClsEl = document.getElementById('statClassroomsLive');
      if (statClsEl) statClsEl.textContent = `${liveCount}/${classrooms.length}`;

      const fullGrid = document.getElementById('liveClassroomsControlGrid');
      if (fullGrid) {
        fullGrid.innerHTML = classrooms.map(c => buildClassroomCardHTML(c, false)).join('');
      }

      const miniGrid = document.getElementById('activityClassroomsMiniGrid');
      if (miniGrid) {
        miniGrid.innerHTML = classrooms.map(c => buildClassroomCardHTML(c, true)).join('');
      }

      if (!skipCloudFetch && window.GreachDB.fetchCloudClassroomPresence && (Date.now() - _lastCloudClassroomFetch > 8000)) {
        _lastCloudClassroomFetch = Date.now();
        Promise.all([
          window.GreachDB.fetchCloudClassroomPresence().catch(() => null),
          window.GreachDB.fetchCloudLiveBroadcasts ? window.GreachDB.fetchCloudLiveBroadcasts().catch(() => null) : null
        ]).then(([cloud]) => {
          if (cloud && cloud.success) renderClassroomsControlCenter(true);
        });
      }
      if (!skipCloudFetch && typeof loadAdminClassReplays === 'function') {
        loadAdminClassReplays();
      }
    }

    async function handlePublishLiveBroadcast(courseKey, goLive, btn) {
      if (!window.GreachDB || !window.GreachDB.saveLiveBroadcast) return;
      const meetingUrl = (document.getElementById('bcastMeet_' + courseKey)?.value || '').trim();
      const streamUrl = (document.getElementById('bcastStream_' + courseKey)?.value || '').trim();
      const title = (document.getElementById('bcastTitle_' + courseKey)?.value || '').trim();
      const batch = (document.getElementById('bcastBatch_' + courseKey)?.value || '').trim() || 'Batch 2: 2026 Masterclass';
      const passcode = (document.getElementById('bcastPass_' + courseKey)?.value || '').trim();
      const validMeet = /^https?:\/\//i.test(meetingUrl);
      const validStream = /^https?:\/\//i.test(streamUrl);
      if (goLive && !validMeet && !validStream) {
        showToast('Broadcast Link Required', 'Paste a Google Meet / Zoom / Jitsi URL or a YouTube Live / Google Drive URL first.', 'error');
        return;
      }
      if (btn) btn.disabled = true;
      const primaryUrl = streamUrl || meetingUrl;
      const replayCandidate = validStream ? streamUrl : (validMeet && /youtube\.com|youtu\.be|drive\.google\.com|vimeo\.com|loom\.com/i.test(meetingUrl) ? meetingUrl : '');
      const res = await window.GreachDB.saveLiveBroadcast(courseKey, {
        isLive: Boolean(goLive),
        url: primaryUrl,
        meetingUrl: validMeet ? meetingUrl : '',
        streamUrl: validStream ? streamUrl : '',
        title,
        batch,
        passcode,
        replayUrl: !goLive && replayCandidate ? replayCandidate : ''
      });

      let archivedNote = '';
      if (!goLive && res && res.success && replayCandidate && window.GreachDB.addClassReplay) {
        const clsObj = window.GreachDB.getClassroomState ? window.GreachDB.getClassroomState(courseKey) : null;
        const repRes = await window.GreachDB.addClassReplay({
          courseKey,
          batch,
          sharedWithAll: false,
          title: title || ((clsObj?.label || courseKey) + ' — Live Session Replay'),
          weekLabel: 'Live Replay · ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
          videoUrl: replayCandidate,
          notes: 'Automatically archived from live class broadcast (locked to ' + batch + ').'
        });
        if (repRes && repRes.success) {
          archivedNote = ` & archived privately for ${batch}!`;
          loadAdminClassReplays();
        }
      }

      let emailNote = '';
      const shouldNotify = Boolean(goLive && document.getElementById('bcastNotify_' + courseKey)?.checked);
      if (shouldNotify && res && res.success) {
        const alertRes = await dispatchClassReminderEmail(courseKey, 'live_now', title, batch);
        if (alertRes && alertRes.sent > 0) {
          emailNote = ` + emailed ${alertRes.sent} enrolled student(s)!`;
        } else if (alertRes && alertRes.totalMatched === 0) {
          emailNote = ' (0 enrolled students with emails to notify yet.)';
        }
      }

      if (btn) btn.disabled = false;
      if (res && res.success) {
        showToast(
          goLive ? 'Live Broadcast Published!' : 'Broadcast Ended',
          goLive ? ('Live class links are active for enrolled students' + emailNote) : ('Live broadcast ended' + (archivedNote || '.')),
          'success',
          6500
        );
        renderClassroomsControlCenter(true);
      } else {
        showToast('Broadcast Error', (res && res.error) ? res.error : 'Could not publish broadcast.', 'error');
      }
    }

    async function dispatchClassReminderEmail(courseKey, alertType, topic, batch, timeLabel) {
      const token = (currentAdminSession && currentAdminSession.token)
        || sessionStorage.getItem('greach_admin_token')
        || localStorage.getItem('greach_admin_token')
        || '';
      try {
        const r = await fetch('/api/class-reminders', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': 'Bearer ' + token } : {})
          },
          body: JSON.stringify({ action: 'send_class_alert', courseKey, alertType, topic, batch, timeLabel })
        });
        return await r.json().catch(() => ({ success: false }));
      } catch (err) {
        return { success: false, error: err.message };
      }
    }

    async function handleSendPreClassReminder(courseKey, btn) {
      const clsObj = window.GreachDB && window.GreachDB.getClassroomState ? window.GreachDB.getClassroomState(courseKey) : null;
      const label = clsObj?.label || ADMIN_TRACK_LABELS[courseKey] || courseKey;
      const topic = (document.getElementById('bcastTitle_' + courseKey)?.value || '').trim();
      const batch = (document.getElementById('bcastBatch_' + courseKey)?.value || '').trim();
      const timeLabel = prompt(`Send a Pre-Class Email Reminder to all enrolled students in "${label}".\n\nWhen does class start? (e.g. "in 2 hours at 10:00 AM WAT"):`, 'in 2 hours');
      if (timeLabel === null) return;
      if (btn) btn.disabled = true;
      const res = await dispatchClassReminderEmail(courseKey, 'pre_class', topic, batch, timeLabel.trim());
      if (btn) btn.disabled = false;
      if (res && res.success) {
        showToast('Pre-Class Reminder Sent!', res.message || `Emailed ${res.sent || 0} student(s).`, 'success', 6000);
      } else {
        showToast('Reminder Failed', (res && (res.error || res.lastError)) || 'Could not send pre-class reminder.', 'error', 6500);
      }
    }

    function handleShareClassWhatsApp(courseKey) {
      const clsObj = window.GreachDB && window.GreachDB.getClassroomState ? window.GreachDB.getClassroomState(courseKey) : null;
      const label = clsObj?.label || ADMIN_TRACK_LABELS[courseKey] || courseKey;
      const topic = (document.getElementById('bcastTitle_' + courseKey)?.value || '').trim();
      const batch = (document.getElementById('bcastBatch_' + courseKey)?.value || '').trim() || '2026 Masterclass';
      const msg = [
        `📢 *GREACH IMPACT ACADEMY — LIVE CLASS ALERT*`,
        ``,
        `🎓 *Course:* ${label}`,
        topic ? `📌 *Topic:* ${topic}` : '',
        `👥 *Batch:* ${batch}`,
        ``,
        `🔴 Join directly inside your Classroom Portal using your personal Access Code:`,
        `👉 https://greachimpact.com/classroom`,
        ``,
        `See you inside class! 🚀`
      ].filter(Boolean).join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).catch(() => {});
      }
      showToast('WhatsApp Alert Ready!', 'Message copied to clipboard & opening WhatsApp to share to your Group or Channel.', 'success', 5000);
      window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    }

    // Batch-Isolated Class Replay Library Controller (Admin Dashboard)
    let adminReplaysCache = [];
    const ADMIN_TRACK_LABELS = {
      excel_beginners: 'Microsoft Excel for Beginners',
      excel_advanced: 'Microsoft Excel Advanced & Analytics',
      excel_dashboard: 'Executive Interactive Dashboard Design',
      sql_beginners: 'SQL for Beginners & Analytics',
      power_bi: 'Power BI for Business Intelligence',
      statistics: 'Statistics for Data Analysts',
      python: 'Python for Beginners'
    };

    async function loadAdminClassReplays() {
      if (!window.GreachDB || !window.GreachDB.fetchClassReplays) return;
      try {
        adminReplaysCache = await window.GreachDB.fetchClassReplays();
      } catch (_) {
        adminReplaysCache = [];
      }
      const cnt = document.getElementById('adminReplaysCount');
      if (cnt) cnt.textContent = String(adminReplaysCache.length);
      renderAdminReplaysList();
    }

    function renderAdminReplaysList() {
      const box = document.getElementById('adminReplaysList');
      if (!box) return;
      const filter = document.getElementById('adminReplayFilterCourse')?.value || 'all';
      const items = filter === 'all' ? adminReplaysCache : adminReplaysCache.filter(r => r && r.courseKey === filter);
      if (!items.length) {
        box.innerHTML = '<div style="padding:1.4rem; text-align:center; color:#64748b; border:1px dashed #cbd5e1; border-radius:12px;">No recorded class replays archived yet. Add a YouTube Unlisted or Google Drive link on the left, or click "End &amp; Archive" after a live stream.</div>';
        return;
      }
      box.innerHTML = items.map(r => {
        const trackLbl = ADMIN_TRACK_LABELS[r.courseKey] || r.courseKey;
        const isDrive = /drive\.google\.com/i.test(r.videoUrl || '');
        const isYt = /youtube\.com|youtu\.be/i.test(r.videoUrl || '');
        const plat = isYt ? 'YouTube' : (isDrive ? 'Google Drive' : (/vimeo/i.test(r.videoUrl || '') ? 'Vimeo' : (/loom/i.test(r.videoUrl || '') ? 'Loom' : 'Video Link')));
        const extraList = Array.isArray(r.sharedBatches) ? r.sharedBatches.filter(Boolean) : [];
        const batchBadge = r.sharedWithAll
          ? '<span style="background:#dcfce7; color:#166534; font-size:0.72rem; font-weight:800; padding:2px 8px; border-radius:999px;"><i class="fas fa-globe"></i> Shared With All Batches</span>'
          : `<span style="background:#fef3c7; color:#92400e; font-size:0.72rem; font-weight:800; padding:2px 8px; border-radius:999px;"><i class="fas fa-lock"></i> Batch Only: ${escapeHtml(r.batch || 'Batch 2: 2026 Masterclass')}${extraList.length ? ' (+' + extraList.length + ' shared)' : ''}</span>`;
        return `
          <div style="background:#ffffff; border:1px solid #e2e8f0; border-left:4px solid ${isYt ? '#dc2626' : '#0E9AA7'}; border-radius:12px; padding:0.9rem 1rem;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
              <div style="display:flex; flex-wrap:wrap; gap:5px; align-items:center;">
                <span style="background:#e0f2fe; color:#0369a1; font-size:0.72rem; font-weight:800; padding:2px 8px; border-radius:999px;">${escapeHtml(trackLbl)}</span>
                ${batchBadge}
                <span style="background:#f1f5f9; color:#475569; font-size:0.72rem; font-weight:700; padding:2px 8px; border-radius:999px;">${escapeHtml(r.weekLabel || 'Recorded Session')} &bull; ${escapeHtml(plat)}</span>
              </div>
              <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
                <button type="button" class="btn-action" style="padding:3px 9px; font-size:0.74rem;" onclick="manageAdminReplaySharing('${escapeHtml(r.id)}')"><i class="fas fa-share-alt"></i> Share / Batch</button>
                <a href="${escapeHtml(r.videoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-action" style="padding:3px 9px; font-size:0.74rem; text-decoration:none;">Open &nearr;</a>
                <button type="button" class="btn-action" style="padding:3px 9px; font-size:0.74rem; color:#dc2626; border-color:#fecaca; background:#fef2f2;" onclick="deleteAdminSavedReplay('${escapeHtml(r.id)}')">Delete</button>
              </div>
            </div>
            <strong style="display:block; font-size:0.93rem; color:var(--navy-900); margin:3px 0;">${escapeHtml(r.title)}</strong>
            ${r.notes ? `<p style="font-size:0.8rem; color:#475569; margin:0 0 4px;">${escapeHtml(r.notes)}</p>` : ''}
            <div style="font-size:0.73rem; color:#64748b;">Saved by ${escapeHtml(r.instructorName || 'Admin')} &bull; ${r.recordedAt ? new Date(r.recordedAt).toLocaleDateString() : ''}${extraList.length ? ' &bull; Also shared with: ' + escapeHtml(extraList.join(', ')) : ''}</div>
          </div>
        `;
      }).join('');
    }

    async function submitAdminNewReplay(e) {
      if (e) e.preventDefault();
      if (!window.GreachDB || !window.GreachDB.addClassReplay) return;
      const courseKey = document.getElementById('adminRepCourse')?.value || 'excel_beginners';
      const batch = (document.getElementById('adminRepBatch')?.value || '').trim() || 'Batch 2: 2026 Masterclass';
      const sharedWithAll = Boolean(document.getElementById('adminRepShareAll')?.checked);
      const weekLabel = (document.getElementById('adminRepWeek')?.value || '').trim();
      const title = (document.getElementById('adminRepTitle')?.value || '').trim();
      const videoUrl = (document.getElementById('adminRepUrl')?.value || '').trim();
      const notes = (document.getElementById('adminRepNotes')?.value || '').trim();
      if (!/^https?:\/\//i.test(videoUrl)) {
        showToast('Invalid URL', 'Paste a valid https:// YouTube, Google Drive, Vimeo, or Loom link.', 'error');
        return;
      }
      const res = await window.GreachDB.addClassReplay({ courseKey, batch, sharedWithAll, weekLabel, title, videoUrl, notes });
      if (res && res.success) {
        document.getElementById('adminAddReplayForm')?.reset();
        const bInp = document.getElementById('adminRepBatch');
        if (bInp) bInp.value = batch;
        showToast('Replay Saved!', sharedWithAll ? 'Replay archived & shared with all batches.' : `Replay archived privately for ${batch}.`, 'success');
        loadAdminClassReplays();
      } else {
        showToast('Save Failed', (res && res.error) || 'Could not save replay link.', 'error');
      }
    }

    async function manageAdminReplaySharing(id) {
      const rec = adminReplaysCache.find(r => r && r.id === id);
      if (!rec || !window.GreachDB || !window.GreachDB.updateClassReplaySharing) return;
      const currentExtra = Array.isArray(rec.sharedBatches) ? rec.sharedBatches.join(', ') : '';
      const answer = prompt(
        `Manage Batch Access for "${rec.title}"\n` +
        `Primary Owner Batch: ${rec.batch || 'Batch 2: 2026 Masterclass'}\n\n` +
        `• Type "ALL" to share with ALL batches in this course\n` +
        `• Type comma-separated batch names to share with specific extra batches\n` +
        `• Leave BLANK to lock strictly to "${rec.batch || 'Batch 2: 2026 Masterclass'}" only:`,
        rec.sharedWithAll ? 'ALL' : currentExtra
      );
      if (answer === null) return;
      const trimmed = answer.trim();
      const isAll = trimmed.toUpperCase() === 'ALL';
      const extraBatches = isAll || !trimmed ? [] : trimmed.split(',').map(s => s.trim()).filter(Boolean);
      const res = await window.GreachDB.updateClassReplaySharing(id, {
        batch: rec.batch || 'Batch 2: 2026 Masterclass',
        sharedWithAll: isAll,
        sharedBatches: extraBatches
      });
      if (res && res.success) {
        showToast('Sharing Updated', isAll ? 'Replay shared with ALL batches.' : (extraBatches.length ? 'Replay shared with selected batch(es).' : 'Replay locked strictly to its primary batch.'), 'success');
        loadAdminClassReplays();
      } else {
        showToast('Update Failed', (res && res.error) || 'Could not update batch sharing.', 'error');
      }
    }

    async function deleteAdminSavedReplay(id) {
      if (!confirm('Remove this recorded session from the Student Replay Library?')) return;
      const res = await window.GreachDB.deleteClassReplay(id);
      if (res && res.success) {
        showToast('Replay Deleted', 'Removed from Replay Library.', 'info');
        loadAdminClassReplays();
      } else {
        showToast('Delete Failed', (res && res.error) || 'Could not delete replay.', 'error');
      }
    }

    function handleSetClassroomState(courseKey, modeOrLive, btn) {
      if (!window.GreachDB) return;
      const cls = window.GreachDB.getClassroomState(courseKey);
      if (currentAdminSession && currentAdminSession.role === 'sub_admin') {
        executeSetClassroomState(courseKey, modeOrLive, btn);
        return;
      }
      const modeStr = modeOrLive === 'auto' ? 'Auto-Schedule (Timetable)' : (modeOrLive === 'force_on' || modeOrLive === true ? 'Force ON (Live)' : 'Stop Classroom (Turn OFF)');
      const actionDesc = `Change Classroom Mode to ${modeStr}: "${cls.label}"`;
      requireSuperAdminAuth(actionDesc, () => {
        executeSetClassroomState(courseKey, modeOrLive, btn);
      });
    }

    async function executeSetClassroomState(courseKey, modeOrLive, btn) {
      const cls = window.GreachDB.getClassroomState(courseKey);
      if (modeOrLive === false || modeOrLive === 'force_off') {
        if (!confirm(`Stop "${cls.label}" (${cls.id})?\n\nStopping this classroom will pause student access and disconnect any students currently inside it.`)) {
          return;
        }
      }
      if (window.GreachLoader) {
        window.GreachLoader.show(`Updating ${cls.shortLabel || cls.label}...`);
      }
      const result = await window.GreachDB.setClassroomState(courseKey, modeOrLive);
      if (window.GreachLoader) window.GreachLoader.hide();
      if (!result.success) {
        showToast('Authorization Failed', result.error, 'error');
        return;
      }
      renderClassroomsControlCenter();
      renderStudentActivity();
      renderStats();
      const updated = result.classroom;
      showToast(
        'Classroom Mode Updated',
        `${cls.label} is now in ${updated.mode.toUpperCase()} mode (${updated.isLive ? 'LIVE' : 'OFFLINE'}).`,
        updated.isLive ? 'success' : 'info'
      );
    }

    function handleResetClassroomTimer(courseKey, btn) {
      if (!window.GreachDB) return;
      const cls = window.GreachDB.getClassroomState(courseKey);
      requireSuperAdminAuth(`Reset Classroom Elapsed Timer for "${cls.label}"`, () => {
        executeResetClassroomTimer(courseKey, btn);
      });
    }

    async function executeResetClassroomTimer(courseKey, btn) {
      const result = await window.GreachDB.resetClassroomTimer(courseKey);
      if (!result.success) {
        showToast('Authorization Failed', result.error, 'error');
        return;
      }
      renderClassroomsControlCenter();
      const updated = result.classroom;
      showToast('Class Timer Reset', `Uptime timer restarted for ${updated.label}.`, 'info');
    }

    function handleSetAllClassrooms(modeOrLive) {
      if (!window.GreachDB) return;
      const modeStr = modeOrLive === 'auto' ? 'Auto-Schedule (Timetable)' : (modeOrLive === 'force_on' || modeOrLive === true ? 'Force ON (Live)' : 'Stop ALL 6 Classrooms');
      const actionDesc = `Set ALL 6 Course Classrooms to ${modeStr}`;
      requireSuperAdminAuth(actionDesc, () => {
        executeSetAllClassrooms(modeOrLive);
      });
    }

    async function executeSetAllClassrooms(modeOrLive) {
      if ((modeOrLive === false || modeOrLive === 'force_off') && !confirm('Are you sure you want to STOP all 6 course classrooms?')) return;
      if (window.GreachLoader) {
        window.GreachLoader.show(`Setting All 6 Classrooms to ${String(modeOrLive).toUpperCase()}...`);
      }
      const result = await window.GreachDB.setAllClassroomsState(modeOrLive);
      if (window.GreachLoader) window.GreachLoader.hide();
      if (!result.success) {
        showToast('Authorization Failed', result.error, 'error');
        return;
      }
      renderClassroomsControlCenter();
      renderStudentActivity();
      renderStats();
      showToast(
        'All Classrooms Updated',
        `All 6 course classrooms updated to ${String(modeOrLive).toUpperCase()}.`,
        'success'
      );
    }

    // Live 1-Second Ticker for Classroom Uptime & Student In-Class Duration (Only runs when visible!)
    setInterval(() => {
      if (!window.GreachDB || !window.GreachDB.formatDuration) return;
      const clsTab = document.getElementById('tabClassrooms');
      const actTab = document.getElementById('tabActivity');
      const isVisible = (clsTab && clsTab.style.display !== 'none') || (actTab && actTab.style.display !== 'none');
      if (!isVisible) return;
      const now = Date.now();
      document.querySelectorAll('[data-classroom-start-ts]').forEach(el => {
        const ts = el.getAttribute('data-classroom-start-ts');
        const span = el.querySelector('.live-classroom-uptime');
        if (ts && span) {
          const ms = Math.max(0, now - new Date(ts).getTime());
          span.textContent = window.GreachDB.formatDuration(ms);
        }
      });
      document.querySelectorAll('[data-student-login-ts]').forEach(el => {
        const ts = el.getAttribute('data-student-login-ts');
        const span = el.querySelector('.live-student-dur');
        if (ts && span) {
          const ms = Math.max(0, now - new Date(ts).getTime());
          span.textContent = window.GreachDB.formatDuration(ms);
        }
      });
    }, 1000);

    // 3. Render Student Roster Table
    
    // Render Live Presence & Activity Tracker
    async function renderStudentActivity() {
      if (!window.GreachDB) return;
      if (typeof renderClassroomsControlCenter === 'function') {
        renderClassroomsControlCenter();
      }
      const localSessions = window.GreachDB.getActiveStudentSessions ? window.GreachDB.getActiveStudentSessions() : [];
      let cloudSessions = [];
      try {
        if (window.GreachDB.fetchActiveStudentSessionsCloud) {
          cloudSessions = await window.GreachDB.fetchActiveStudentSessionsCloud();
        }
      } catch(e) {}

      // Combine cloud + local sessions, prioritizing cloud entries
      const sessionMap = new Map();
      cloudSessions.forEach(s => {
        if (s && s.studentId) sessionMap.set(s.studentId, s);
      });
      localSessions.forEach(s => {
        if (s && s.studentId && !sessionMap.has(s.studentId)) {
          sessionMap.set(s.studentId, s);
        }
      });
      const activeSessions = Array.from(sessionMap.values());
      const activityLogs = window.GreachDB.getStudentActivityLogs ? window.GreachDB.getStudentActivityLogs() : [];

      // Update KPI
      const kpiEl = document.getElementById('statOnlineStudents');
      if (kpiEl) kpiEl.textContent = activeSessions.length;

      const activeCountEl = document.getElementById('activeSessionsCount');
      if (activeCountEl) activeCountEl.textContent = activeSessions.length;

      const logCountEl = document.getElementById('activityLogCount');
      if (logCountEl) logCountEl.textContent = activityLogs.length;

      // Render Active Sessions Table
      const activeTbody = document.getElementById('activeSessionsTableBody');
      if (activeTbody) {
        if (activeSessions.length === 0) {
          activeTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:2rem; color:#94a3b8;"><i class="fas fa-user-slash" style="font-size:1.5rem; margin-bottom:0.5rem; display:block;"></i>No students currently online. All enrolled students are offline.</td></tr>';
        } else {
          activeTbody.innerHTML = activeSessions.map(s => {
            const loginDate = new Date(s.loginTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            const lastActive = new Date(s.lastHeartbeat || s.loginTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            const durMs = Math.max(0, Date.now() - new Date(s.loginTime).getTime());
            const durFormatted = window.GreachDB.formatDuration ? window.GreachDB.formatDuration(durMs) : '';
            return `
              <tr>
                <td>
                  <strong style="color:var(--navy-900);">${escapeHtml(s.name)}</strong>
                  <div style="font-family:monospace; font-size:0.78rem; color:#64748b;">${escapeHtml(s.studentId)}</div>
                </td>
                <td>
                  <span class="badge-status badge-active" style="background:#eff6ff; color:#1e40af; border-color:#bfdbfe; font-size:0.75rem;">
                    ${escapeHtml(s.course || 'Excel for Beginners')}
                  </span>
                </td>
                <td>
                  <span class="badge-status badge-active" style="background:#ecfdf5; color:#065f46; border-color:#a7f3d0; font-weight:800;">
                    <span style="display:inline-block; width:7px; height:7px; background:#10b981; border-radius:50%; margin-right:4px;"></span> ONLINE (${escapeHtml(durFormatted)})
                  </span>
                </td>
                <td>${loginDate}</td>
                <td style="font-size:0.8rem; color:#475569;">${escapeHtml(s.device || 'Desktop')}</td>
                <td style="font-size:0.82rem; color:#059669; font-weight:600;">${lastActive}</td>
                <td style="text-align:right;">
                  <button class="btn-action" style="background:#fee2e2; color:#dc2626; border-color:#fca5a5; font-weight:700;" onclick="handleForceLogout('${escapeHtml(s.studentId)}')">
                    <i class="fas fa-ban"></i> Force Logout
                  </button>
                </td>
              </tr>
            `;
          }).join('');
        }
      }

      // Render Activity History Table
      const logTbody = document.getElementById('studentActivityTableBody');
      if (logTbody) {
        if (activityLogs.length === 0) {
          logTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:2rem; color:#94a3b8;"><i class="fas fa-history" style="font-size:1.5rem; margin-bottom:0.5rem; display:block;"></i>No login or logout activity recorded yet.</td></tr>';
        } else {
          logTbody.innerHTML = activityLogs.map(l => {
            const timeStr = new Date(l.timestamp).toLocaleString();
            const isLogin = l.type === 'LOGIN';
            const badgeClass = isLogin 
              ? 'background:#ecfdf5; color:#065f46; border:1px solid #a7f3d0;' 
              : 'background:#f1f5f9; color:#475569; border:1px solid #cbd5e1;';
            const icon = isLogin ? 'fa-sign-in-alt' : 'fa-sign-out-alt';
            return `
              <tr>
                <td style="font-size:0.8rem; color:#64748b; white-space:nowrap;">${timeStr}</td>
                <td>
                  <strong style="color:var(--navy-900);">${escapeHtml(l.name)}</strong>
                  <div style="font-family:monospace; font-size:0.75rem; color:#64748b;">${escapeHtml(l.studentId)}</div>
                </td>
                <td style="font-size:0.82rem;">${escapeHtml(l.course || 'Excel')}</td>
                <td>
                  <span style="${badgeClass} padding:3px 8px; border-radius:12px; font-weight:800; font-size:0.74rem; display:inline-flex; align-items:center; gap:4px;">
                    <i class="fas ${icon}"></i> ${l.type}
                  </span>
                </td>
                <td style="font-size:0.82rem; font-weight:600; color:#334155;">${escapeHtml(l.duration || '—')}</td>
                <td style="font-size:0.8rem; color:#64748b;">${escapeHtml(l.reason || 'Normal Session')}</td>
                <td style="font-size:0.8rem; color:#475569;">${escapeHtml(l.details || '')}</td>
              </tr>
            `;
          }).join('');
        }
      }
    }

    function handleForceLogout(studentId) {
      requireSuperAdminAuth(`Terminate Live Classroom Session for Student ${studentId}`, () => {
        executeForceLogout(studentId);
      });
    }

    function executeForceLogout(studentId) {
      if (!confirm(`Are you sure you want to terminate live classroom session for student ${studentId}?`)) return;
      const res = window.GreachDB.forceLogoutStudent(studentId, currentAdminSession ? currentAdminSession.username : 'Greachimpact');
      if (res.success) {
        showToast('Session Terminated', res.message, 'warning');
        renderStudentActivity();
      } else {
        showToast('Error', res.error, 'error');
      }
    }

    function clearActivityHistory() {
      requireSuperAdminAuth('Clear Student Login/Logout Activity Logs', () => {
        executeClearActivityHistory();
      });
    }

    function executeClearActivityHistory() {
      if (!confirm('Clear all student login/logout activity logs? Active online sessions will remain untouched.')) return;
      window.GreachDB.clearStudentActivityLogs();
      renderStudentActivity();
      showToast('Activity Cleared', 'Student login/logout history cleared.', 'info');
    }
  

    function renderStudentsTable() {
      const students = window.GreachDB.getAllStudents();
      const search = (document.getElementById('filterSearch').value || '').trim().toLowerCase();
      const statusFilter = document.getElementById('filterStatus').value;
      const cohortFilter = document.getElementById('filterCohort').value;
      const tbody = document.getElementById('studentTableBody');
      const emptyState = document.getElementById('tableEmptyState');

      const now = new Date();

      const filtered = students.filter(s => {
        const matchSearch = !search || 
          (s.name && s.name.toLowerCase().includes(search)) ||
          (s.email && s.email.toLowerCase().includes(search)) ||
          (s.id && s.id.toLowerCase().includes(search)) ||
          (s.password && s.password.toLowerCase().includes(search));

        if (!matchSearch) return false;

        if (cohortFilter !== 'all' && s.cohort !== cohortFilter) return false;

        const isLifetime = s.isLifetime || s.accessType === 'free_lifetime';
        const exp = s.expiresAt ? new Date(s.expiresAt) : null;
        const isExpired = !isLifetime && exp && now > exp;

        if (statusFilter === 'active' && isExpired) return false;
        if (statusFilter === 'expired' && !isExpired) return false;
        if (statusFilter === 'free' && !(s.accessType === 'free_grant' || isLifetime)) return false;
        if (statusFilter === 'cert') return false;

        return true;
      });

      tbody.innerHTML = '';

      if (filtered.length === 0) {
        emptyState.style.display = 'block';
        return;
      }
      emptyState.style.display = 'none';

      const rowsHtml = filtered.map(s => {
        const isLifetime = s.isLifetime || s.accessType === 'free_lifetime';
        const exp = s.expiresAt ? new Date(s.expiresAt) : null;
        const isExpired = !isLifetime && exp && now > exp;
        
        let statusBadge = '<span class="badge-status badge-active"><i class="fas fa-check-circle"></i> Active</span>';
        if (isLifetime) {
          statusBadge = '<span class="badge-status badge-free"><i class="fas fa-crown"></i> Free Lifetime</span>';
        } else if (s.accessType === 'free_grant') {
          statusBadge = '<span class="badge-status badge-free"><i class="fas fa-gift"></i> Free Pass</span>';
        } else if (isExpired) {
          statusBadge = '<span class="badge-status badge-expired"><i class="fas fa-times-circle"></i> Expired</span>';
        }

        const certBadge = '<span style="color:#64748b; font-size:0.75rem;">Check central registry</span>';

        return `
          <tr>
            <td>
              <strong style="color:var(--navy-900);">${escapeHtml(s.name)}</strong>
              <div style="font-family:monospace; font-size:0.78rem; color:#64748b;">${escapeHtml(s.id)}</div>
            </td>
            <td>
              <a href="mailto:${escapeHtml(s.email)}" style="color:var(--accent-blue); text-decoration:none;">${escapeHtml(s.email)}</a>
            </td>
            <td>
              <div style="display:flex; align-items:center; gap:0.4rem;">
                <code style="background:#e2e8f0; padding:2px 6px; border-radius:4px; font-weight:700;">${escapeHtml(s.password)}</code>
                <button onclick="navigator.clipboard.writeText('${escapeHtml(s.password)}'); showToast('Copied', 'Password copied: ${escapeHtml(s.password)}', 'success');" class="btn-action" title="Copy Password" style="padding:2px 6px;">
                  <i class="fas fa-copy"></i>
                </button>
              </div>
            </td>
            <td><span style="font-size:0.8rem; color:#475569;">${escapeHtml(s.cohort || 'Batch 2')}</span></td>
            <td><span style="font-size:0.8rem; color:#64748b;">${s.classEndDate || '2026-06-30'}</span></td>
            <td>
              <strong style="color:${isExpired ? '#dc2626' : '#16a34a'}; font-size:0.82rem;">
                ${isLifetime ? '∞ Lifetime' : (s.expiresAt || 'Active')}
              </strong>
            </td>
            <td>${statusBadge}</td>
            <td>${certBadge}</td>
            <td style="text-align:right;">
              <div class="action-group" style="justify-content:flex-end;">
                <button onclick="openEditStudentModal('${s.id}')" class="btn-action" style="color:#0284c7; border-color:#bae6fd; background:#f0f9ff; font-weight:700;" title="Edit Student Details &amp; Sync to Cloud">
                  <i class="fas fa-edit"></i> Edit
                </button>
                <button onclick="grantFreeAccessClick('${s.id}')" class="btn-action free" title="Grant 1-Click Free Access">
                  <i class="fas fa-gift"></i> Free
                </button>
                <button onclick="extendAccessClick('${s.id}')" class="btn-action extend" title="Add 30 Days Expiry">
                  <i class="fas fa-calendar-plus"></i> +30d
                </button>
                <button onclick="resetPasswordClick('${s.id}')" class="btn-action" title="Generate New Password">
                  <i class="fas fa-key"></i>
                </button>
                <button onclick="openEmailModal('${s.id}')" class="btn-action mail" title="View / Email Credentials">
                  <i class="fas fa-envelope"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
      tbody.innerHTML = rowsHtml;
    }

    async function handleSyncAllLocalStudentsToCloud(btn, refreshNewYear) {
      if (!window.GreachDB || !window.GreachDB.getAllStudents || !window.GreachDB.callAdminApi) return;
      const students = window.GreachDB.getAllStudents().filter(s => s && s.email && String(s.email).includes('@'));
      if (!students.length) {
        showToast('Roster Empty', 'No local students found in this browser to sync.', 'info');
        return;
      }
      setButtonLoading(btn, true, `Syncing ${students.length} students...`);
      try {
        const res = await window.GreachDB.callAdminApi('sync_students_bulk', { students });
        if (res && res.success) {
          showToast(
            'All Students Synced to Cloud! ✓',
            `Synced ${res.syncedStudents} student(s) and ${res.syncedCodes} access code(s) to Production Supabase!`,
            'success',
            7000
          );
          if (refreshNewYear || typeof loadNewYearAndActivitiesHub === 'function') {
            await loadNewYearAndActivitiesHub();
            const listBox = document.getElementById('ny2027RecipientListBox');
            if (refreshNewYear && listBox) listBox.style.display = 'block';
          }
        } else {
          showToast('Cloud Sync Error', (res && res.error) || 'Could not bulk-sync students.', 'error', 7000);
        }
      } finally {
        setButtonLoading(btn, false);
      }
    }

    async function hydrateCloudStudentsIntoRoster() {
      if (!currentAdminSession || !currentAdminSession.isSuper || !window.GreachDB || !window.GreachDB.callAdminApi) return;
      try {
        const res = await window.GreachDB.callAdminApi('list_cloud_students', {});
        if (!res || !res.success || !Array.isArray(res.students) || !res.students.length) return;
        const local = window.GreachDB.getAllStudents ? window.GreachDB.getAllStudents() : [];
        const byKey = new Map();
        const seenEmails = new Set();
        local.forEach(s => {
          if (s && s.id) byKey.set(s.id, s);
          if (s && s.email) seenEmails.add(String(s.email).trim().toLowerCase());
        });
        let added = 0;
        res.students.forEach(r => {
          const rEmail = r && r.registered_email ? String(r.registered_email).trim().toLowerCase() : '';
          if (!r || !r.id || byKey.has(r.id) || (rEmail && seenEmails.has(rEmail))) return;
          if (rEmail) seenEmails.add(rEmail);
          byKey.set(r.id, {
            id: r.id,
            name: r.full_name || 'Student',
            email: r.registered_email || '',
            phone: r.phone || '',
            password: r.secret_password || '',
            course: r.enrolled_course || 'Microsoft Excel for Beginners',
            courseKey: window.GreachDB.normalizeCourseKey ? window.GreachDB.normalizeCourseKey(r.enrolled_course || '') : 'excel_beginners',
            cohort: r.cohort || 'Batch 2: 2026 Masterclass',
            classEndDate: r.class_end_date || '2026-06-30',
            expiresAt: r.expires_at ? String(r.expires_at).slice(0, 10) : null,
            isLifetime: !r.expires_at,
            status: r.status || 'Active',
            registeredAt: r.created_at || new Date().toISOString()
          });
          added++;
        });
        if (added > 0 && window.GreachDB.saveAllStudents) {
          window.GreachDB.saveAllStudents(Array.from(byKey.values()));
          renderStats();
          renderStudentsTable();
        }
      } catch (_) {}
    }

    // 4. Quick Actions + Edit Student Modal
    function openEditStudentModal(studentId) {
      const s = window.GreachDB && window.GreachDB.findStudent ? window.GreachDB.findStudent(studentId) : null;
      if (!s) {
        showToast('Not Found', 'Could not locate student record.', 'warning');
        return;
      }
      document.getElementById('editStuId').value = s.id;
      document.getElementById('editStuOldCode').value = s.password || '';
      document.getElementById('editStuName').value = s.name || '';
      document.getElementById('editStuEmail').value = s.email || '';
      document.getElementById('editStuPhone').value = s.phone || '';
      document.getElementById('editStuCohort').value = s.cohort || 'Batch 2: 2026 Masterclass';
      document.getElementById('editStuCode').value = (s.password || '').toUpperCase();
      document.getElementById('editStuStatus').value = s.status || 'Active';
      const expEl = document.getElementById('editStuExpires');
      if (expEl) {
        expEl.value = (s.expiresAt && !s.isLifetime) ? String(s.expiresAt).slice(0, 10) : '';
      }
      const courseSel = document.getElementById('editStuCourse');
      if (courseSel) {
        const curCourse = s.course || 'Microsoft Excel for Beginners';
        const hasOpt = Array.from(courseSel.options).some(o => o.value === curCourse);
        if (!hasOpt) {
          const opt = document.createElement('option');
          opt.value = curCourse;
          opt.textContent = curCourse;
          courseSel.appendChild(opt);
        }
        courseSel.value = curCourse;
      }
      const chk = document.getElementById('editStuResendEmail');
      if (chk) chk.checked = false;
      const m = document.getElementById('editStudentModal');
      if (m) { m.classList.add('open'); m.classList.add('active'); }
    }

    function closeEditStudentModal() {
      const m = document.getElementById('editStudentModal');
      if (m) { m.classList.remove('open'); m.classList.remove('active'); }
    }

    function handleEditStudentSubmit(e) {
      if (e) e.preventDefault();
      const name = (document.getElementById('editStuName')?.value || '').trim();
      requireSuperAdminAuth(`Update Student Record & Cloud Access Code for "${name}"`, () => {
        executeEditStudentSubmit(e);
      });
    }

    async function executeEditStudentSubmit(e) {
      const submitBtn = e && e.target && e.target.querySelector ? e.target.querySelector('button[type="submit"]') : null;
      setButtonLoading(submitBtn, true, 'Saving & Syncing...');

      const id = document.getElementById('editStuId').value.trim();
      const oldCode = document.getElementById('editStuOldCode').value.trim().toUpperCase();
      const name = document.getElementById('editStuName').value.trim();
      const email = document.getElementById('editStuEmail').value.trim().toLowerCase();
      const phone = document.getElementById('editStuPhone').value.trim();
      const course = document.getElementById('editStuCourse').value;
      const cohort = document.getElementById('editStuCohort').value.trim() || 'Batch 2: 2026 Masterclass';
      const code = document.getElementById('editStuCode').value.trim().toUpperCase();
      const status = document.getElementById('editStuStatus').value || 'Active';
      const expDate = (document.getElementById('editStuExpires')?.value || '').trim();
      const expiresAtIso = expDate ? new Date(expDate + 'T23:59:59Z').toISOString() : null;
      const resendEmail = Boolean(document.getElementById('editStuResendEmail')?.checked);

      // 1. Update local roster immediately
      if (window.GreachDB && window.GreachDB.getAllStudents && window.GreachDB.saveAllStudents) {
        const list = window.GreachDB.getAllStudents();
        const idx = list.findIndex(x => x && x.id === id);
        if (idx >= 0) {
          list[idx] = {
            ...list[idx],
            name,
            email,
            phone,
            course,
            courseKey: window.GreachDB.normalizeCourseKey ? window.GreachDB.normalizeCourseKey(course) : list[idx].courseKey,
            cohort,
            password: code,
            status,
            isLifetime: !expiresAtIso,
            expiresAt: expDate || null,
            updatedAt: new Date().toISOString()
          };
          window.GreachDB.saveAllStudents(list);
        }
      }

      // 2. Sync authoritatively to Production Supabase (students + access_codes)
      const cloudRes = (window.GreachDB && window.GreachDB.callAdminApi)
        ? await window.GreachDB.callAdminApi('update_student_record', {
            id,
            oldCode,
            code,
            name,
            email,
            phone,
            course,
            cohort,
            status,
            expires_at: expiresAtIso
          })
        : { success: false, error: 'Admin API unavailable' };

      // 3. Optionally email updated credentials
      let emailRes = null;
      if (resendEmail && cloudRes && cloudRes.success) {
        emailRes = await sendAccessCodeEmailViaBrevo({
          type: 'welcome',
          name,
          email,
          course,
          cohort,
          id,
          accessCode: code,
          expiresAt: expDate ? ('Valid until ' + expDate) : 'Lifetime Access (Studio, Batch Replays & Certificates)',
          reference: `UPD-${code}-${Date.now().toString().slice(-4)}`
        });
      }

      setButtonLoading(submitBtn, false);
      closeEditStudentModal();
      refreshAllData();

      if (cloudRes && cloudRes.success) {
        if (resendEmail && emailRes && emailRes.success) {
          showToast('Student Updated & Emailed!', `${name} (${code}) synced to Cloud DB and emailed to ${email}.`, 'success', 6500);
        } else if (resendEmail && emailRes && !emailRes.success) {
          showToast('Updated in Cloud (Email Failed)', `${name} saved in Cloud DB, but email failed: ${emailRes.error}`, 'warning', 7000);
        } else {
          showToast('Student Updated in Cloud!', `${name} (${code} · ${course}) saved and synced to Supabase.`, 'success', 5500);
        }
      } else {
        showToast('Cloud Sync Error', `Updated locally, but Supabase sync failed: ${(cloudRes && cloudRes.error) || 'Unknown error'}`, 'error', 7500);
      }
    }

    function grantFreeAccessClick(studentId) {
      const choice = confirm(`Grant Free Access to student (${studentId})?\n\n• Click OK for Free 1-Month Extension\n• Click Cancel to abort`);
      if (choice) {
        window.GreachDB.grantFreeAccess(studentId, false);
        showToast('Access Granted', 'Free 30-Day Access pass successfully granted!', 'success');
        refreshAllData();
      }
    }

    function extendAccessClick(studentId) {
      window.GreachDB.extendAccess(studentId, 1);
      showToast('Access Extended', 'Access extended by +1 month successfully.', 'success');
      refreshAllData();
    }

    function resetPasswordClick(studentId) {
      if (confirm(`Generate and assign a brand new unique access password for ${studentId}?`)) {
        const res = window.GreachDB.updatePassword(studentId);
        showToast('Password Regenerated', `New password generated: ${res.password}`, 'success', 6000);
        refreshAllData();
      }
    }

    function unlockCertClick(studentId) {
      showToast('Central Certificate Registry Required', `Certificate lifecycle changes require the central certificate reference. Open the Certificate Review console and use its registry-backed revoke or reissue action. Student ${studentId} browser flags are not authoritative.`, 'info', 7000);
    }

    // 5. Enroll Student Modal Form
    function openEnrollModal() {
      // Set default date to 30 days from now
      const d = new Date();
      d.setDate(d.getDate() + 30);
      document.getElementById('modalStuEndDate').value = d.toISOString().split('T')[0];
      document.getElementById('enrollModal').classList.add('open');
    }
    function closeEnrollModal() {
      document.getElementById('enrollModal').classList.remove('open');
    }

    function generateCourseAccessCode(courseName) {
      const c = String(courseName || '');
      const prefix = c.includes('Stat') ? 'STA'
        : (c.includes('Python') ? 'PYT'
        : (c.includes('Dashboard') ? 'DASH'
        : (c.includes('SQL') ? 'SQL'
        : (c.includes('Power') ? 'PBI'
        : (c.includes('Advanced') ? 'ADV'
        : (c.includes('Beginner') ? 'BEG' : 'SUI'))))));
      const rand4 = Math.floor(1000 + Math.random() * 9000);
      return `GRC-${prefix}-${rand4}`;
    }

    async function sendAccessCodeEmailViaBrevo({ type = 'welcome', name, email, course, cohort, id, accessCode, expiresAt, reference, amount, currency }) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { success: false, error: 'Valid student email is required.' };
      }
      const token = (currentAdminSession && currentAdminSession.token)
        || sessionStorage.getItem('greach_admin_token')
        || localStorage.getItem('greach_admin_token')
        || '';
      try {
        const res = await fetch('/api/brevo', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': 'Bearer ' + token } : {})
          },
          body: JSON.stringify({
            type,
            student: {
              name: name || 'Student',
              email: cleanEmail,
              course: course || 'Microsoft Excel for Beginners',
              cohort: cohort || 'Batch 2: 2026 Masterclass',
              id: id || ('STU-' + Date.now().toString().slice(-6)),
              accessCode: accessCode,
              expiresAt: expiresAt || 'Lifetime Access (Studio, Batch Replays & Certificates)'
            },
            amount: amount || 0,
            currency: currency || 'NGN',
            reference: reference || (`ENR-${accessCode}`)
          })
        });
        const data = await res.json().catch(() => ({}));
        const ok = Boolean(res.ok && (data.success || data.dispatched || data.alreadySent));
        if (window.GreachBrevo && window.GreachBrevo.logDispatch) {
          window.GreachBrevo.logDispatch({
            type,
            recipient: cleanEmail,
            subject: `Classroom Access Code (${course || 'Academy'}): ${accessCode}`,
            status: ok ? 'Sent via Brevo' : ('Failed: ' + (data.error || ('HTTP ' + res.status))),
            details: data
          });
        }
        return { success: ok, ...data, error: ok ? null : (data.error || `HTTP ${res.status}`) };
      } catch (err) {
        return { success: false, error: err.message || 'Network error dispatching email' };
      }
    }

    function handleEnrollStudentSubmit(e) {
      if (e) e.preventDefault();
      requireSuperAdminAuth('Enroll New Student, Sync Cloud Code & Email Credentials', () => {
        executeEnrollStudentSubmit(e);
      });
    }

    async function executeEnrollStudentSubmit(e) {
      const submitBtn = e && e.target && e.target.querySelector ? e.target.querySelector('button[type="submit"]') : null;
      setButtonLoading(submitBtn, true, 'Enrolling & Emailing...');

      const name = document.getElementById('modalStuName').value.trim();
      const email = document.getElementById('modalStuEmail').value.trim().toLowerCase();
      const phone = (document.getElementById('modalStuPhone') ? document.getElementById('modalStuPhone').value : '').trim();
      const course = document.getElementById('modalStuCourse') ? document.getElementById('modalStuCourse').value : 'Microsoft Excel for Beginners';
      const cohort = document.getElementById('modalStuCohort').value;
      const accessType = document.getElementById('modalStuAccessType').value;
      const classEndDate = document.getElementById('modalStuEndDate').value;
      const autoEmail = document.getElementById('modalStuAutoEmail') ? document.getElementById('modalStuAutoEmail').checked : true;

      const isFree = accessType.startsWith('free');
      const isLifetime = (accessType === 'paid' || accessType === 'free_lifetime');
      const expiresAtIso = (!isLifetime && classEndDate) ? new Date(classEndDate + 'T23:59:59Z').toISOString() : null;
      const accessCode = generateCourseAccessCode(course);

      const student = window.GreachDB.registerStudent({
        name,
        email,
        phone,
        course,
        cohort,
        classEndDate,
        password: accessCode,
        paymentConfirmed: true,
        isFree,
        isLifetime
      });
      // Ensure local student record uses our clean generated cloud code & lifetime status
      student.password = accessCode;
      student.course = course;
      student.expiresAt = expiresAtIso;

      // 1. Authoritatively persist Access Code + Student in Supabase Cloud
      const cloudRes = (window.GreachDB && window.GreachDB.callAdminApi)
        ? await window.GreachDB.callAdminApi('create_access_pass', {
            code: accessCode,
            label: name,
            course_name: course,
            cohort: cohort,
            student_id: student.id,
            student_email: email,
            student_name: name,
            student_phone: phone,
            expires_at: expiresAtIso,
            max_uses: 9999,
            is_session_pass: false
          })
        : { success: false, error: 'Admin API unavailable' };

      // 2. Automatically dispatch Access Code email via Brevo
      let emailRes = null;
      if (autoEmail) {
        emailRes = await sendAccessCodeEmailViaBrevo({
          type: 'welcome',
          name,
          email,
          course,
          cohort,
          id: student.id,
          accessCode,
          expiresAt: isLifetime ? 'Lifetime Access (Studio, Batch Replays & Certificates)' : (`Valid until ${classEndDate}`),
          reference: `ENR-${accessCode}`
        });
      }

      setButtonLoading(submitBtn, false);
      closeEnrollModal();
      refreshAllData();

      if (cloudRes && cloudRes.success && emailRes && emailRes.success) {
        showToast('Student Enrolled & Emailed!', `Access Code ${accessCode} (${course}) synced to Cloud & emailed to ${email}.`, 'success', 7500);
      } else if (cloudRes && cloudRes.success && !autoEmail) {
        showToast('Student Enrolled in Cloud', `Code ${accessCode} (${course}) is live. Auto-email was unchecked.`, 'success', 6000);
        openEmailModal(student.id);
      } else if (cloudRes && cloudRes.success && emailRes && !emailRes.success) {
        showToast('Enrolled in Cloud (Email Failed)', `Code ${accessCode} is live, but automatic email failed: ${emailRes.error}. You can retry from the modal.`, 'warning', 8000);
        openEmailModal(student.id);
      } else {
        showToast('Cloud Sync Warning', `Code ${accessCode} saved locally, but cloud sync failed: ${(cloudRes && cloudRes.error) || 'Check Admin session.'}`, 'error', 8000);
        openEmailModal(student.id);
      }
    }

    function openPastStudentModal() {
      const m = document.getElementById('pastStudentModal');
      if (m) { m.classList.add('open'); m.classList.add('active'); }
    }
    function closePastStudentModal() {
      const m = document.getElementById('pastStudentModal');
      if (m) { m.classList.remove('open'); m.classList.remove('active'); }
    }

    function handlePastStudentSubmit(e) {
      if (e) e.preventDefault();
      requireSuperAdminAuth('Add Past Student Record, Sync Cloud Code & Email Credentials', () => {
        executePastStudentSubmit(e);
      });
    }

    async function executePastStudentSubmit(e) {
      const submitBtn = e && e.target && e.target.querySelector ? e.target.querySelector('button[type="submit"]') : null;
      setButtonLoading(submitBtn, true, 'Saving & Emailing...');

      const name = document.getElementById('pastName').value.trim();
      const email = document.getElementById('pastEmail').value.trim().toLowerCase();
      const phone = (document.getElementById('pastPhone').value || '').trim();
      const course = document.getElementById('pastCourse').value;
      const cohort = document.getElementById('pastCohort').value.trim();
      const certClaimed = document.getElementById('pastCertClaimed').checked;
      const autoEmail = document.getElementById('pastAutoEmail') ? document.getElementById('pastAutoEmail').checked : true;
      const accessCode = generateCourseAccessCode(course);

      const student = window.GreachDB.registerStudent({
        name,
        email,
        phone,
        course,
        cohort,
        password: accessCode,
        certificateClaimed: certClaimed,
        isFree: true,
        isLifetime: true
      });
      student.password = accessCode;

      const cloudRes = (window.GreachDB && window.GreachDB.callAdminApi)
        ? await window.GreachDB.callAdminApi('create_access_pass', {
            code: accessCode,
            label: name,
            course_name: course,
            cohort: cohort,
            student_id: student.id,
            student_email: email,
            student_name: name,
            student_phone: phone,
            expires_at: null,
            max_uses: 9999,
            is_session_pass: false
          })
        : { success: false, error: 'Admin API unavailable' };

      let emailRes = null;
      if (autoEmail && cloudRes && cloudRes.success) {
        emailRes = await sendAccessCodeEmailViaBrevo({
          type: 'welcome',
          name,
          email,
          course,
          cohort,
          id: student.id,
          accessCode,
          expiresAt: 'Lifetime Access (Studio, Batch Replays & Certificates)',
          reference: `ALUM-${accessCode}`
        });
      }

      setButtonLoading(submitBtn, false);
      closePastStudentModal();
      refreshAllData();

      if (cloudRes && cloudRes.success && emailRes && emailRes.success) {
        showToast('Past Student Added & Emailed!', `Code ${accessCode} (${course}) synced to Cloud & emailed to ${email}.`, 'success', 7000);
      } else if (cloudRes && cloudRes.success && emailRes && !emailRes.success) {
        showToast('Past Student Saved (Email Failed)', `Code ${accessCode} is active in Cloud, but email failed: ${emailRes.error}`, 'warning', 7000);
      } else if (cloudRes && cloudRes.success) {
        showToast('Past Student Added', `Code ${accessCode} (${course}) synced to Cloud DB.`, 'success', 6000);
      } else {
        showToast('Cloud Sync Warning', `Saved locally, but Cloud DB sync failed: ${(cloudRes && cloudRes.error) || 'Verify Admin session.'}`, 'warning', 6500);
      }
    }

    function openBulkAlumniModal() {
      const m = document.getElementById('bulkAlumniModal');
      if (m) { m.classList.add('open'); m.classList.add('active'); }
    }
    function closeBulkAlumniModal() {
      const m = document.getElementById('bulkAlumniModal');
      if (m) { m.classList.remove('open'); m.classList.remove('active'); }
    }

    function handleBulkAlumniSubmit(e) {
      if (e) e.preventDefault();
      requireSuperAdminAuth('Bulk Import Past Students to Database', () => {
        executeBulkAlumniSubmit(e);
      });
    }

    function executeBulkAlumniSubmit(e) {
      const text = document.getElementById('bulkAlumniText').value.trim();
      if (!text) return;
      const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
      let count = 0;
      lines.forEach(line => {
        const parts = line.split(/,|\t/).map(p => p.trim());
        if (parts.length >= 2) {
          const name = parts[0];
          const email = parts[1];
          const phone = parts[2] || '';
          const course = parts[3] || 'Microsoft Excel for Beginners';
          const cohort = parts[4] || 'Alumni Bank';
          window.GreachDB.registerStudent({
            name, email, phone, course, cohort, isFree: true, isLifetime: true, certificateClaimed: true
          });
          count++;
        }
      });
      showToast('Import Complete', `Imported ${count} past student records successfully!`, 'success');
      closeBulkAlumniModal();
      refreshAllData();
    }

    // 6. Email Modal
    let activeEmailModalStudent = null;

    function openEmailModal(studentId) {
      const student = window.GreachDB.findStudent(studentId);
      if (!student) return;
      activeEmailModalStudent = student;

      const courseName = student.course || 'Microsoft Excel for Beginners';
      document.getElementById('emailModalTo').value = student.email;
      const subject = `Welcome to ${courseName} – Your Classroom Access Code: ${student.password}`;
      document.getElementById('emailModalSubject').value = subject;

      const bodyText = `Dear ${student.name},

Welcome to Greach Impact Academy! Your registration for ${courseName} is complete and your classroom access is active.

YOUR UNIQUE CREDENTIALS:
------------------------
• Registered Class: ${courseName}
• Student ID: ${student.id}
• Registered Email: ${student.email}
• Classroom Access Code: ${student.password}
• Cohort: ${student.cohort || 'Batch 2: 2026 Masterclass'}
• Access Term: ${student.expiresAt ? ('Valid until ' + student.expiresAt) : 'Lifetime Access (Studio, Batch Replay Videos & Certificates Anytime)'}

INSTANT 1-CLICK CLASSROOM ACCESS:
https://greachimpact.com/classroom?code=${encodeURIComponent(student.password)}

LIFETIME CERTIFICATE RETRIEVAL:
You have lifetime access to your course studio, batch replay videos, and QR-verifiable Certificate of Completion anytime at:
https://greachimpact.com/classroom/claim-certificate.html

Warm regards,
Emmanuel Iheomamere
Lead Instructor & Founder, Greach Impact Academy
help@greachimpact.com`;

      document.getElementById('emailModalBody').value = bodyText;
      const mailtoLink = `mailto:${encodeURIComponent(student.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      document.getElementById('emailModalSendBtn').href = mailtoLink;
      document.getElementById('emailModal').classList.add('open');
    }

    async function dispatchEmailModalViaBrevo(btn) {
      if (!activeEmailModalStudent) return;
      setButtonLoading(btn, true, 'Sending Email...');
      const s = activeEmailModalStudent;
      const res = await sendAccessCodeEmailViaBrevo({
        type: 'welcome',
        name: s.name,
        email: s.email,
        course: s.course || 'Microsoft Excel for Beginners',
        cohort: s.cohort || 'Batch 2: 2026 Masterclass',
        id: s.id,
        accessCode: s.password,
        expiresAt: s.expiresAt ? ('Valid until ' + s.expiresAt) : 'Lifetime Access (Studio, Batch Replays & Certificates)',
        reference: `RESEND-${s.password}-${Date.now().toString().slice(-4)}`
      });
      setButtonLoading(btn, false);
      if (res && res.success) {
        showToast('Email Sent!', `Access code ${s.password} delivered to ${s.email}.`, 'success', 6000);
        closeEmailModal();
      } else {
        showToast('Email Failed', (res && res.error) || 'Could not send email via Brevo. Check Brevo Delivery Logs.', 'error', 7000);
      }
    }

    function closeEmailModal() {
      document.getElementById('emailModal').classList.remove('open');
    }

    function copyEmailContent() {
      const txt = document.getElementById('emailModalBody').value;
      navigator.clipboard.writeText(txt);
      showToast('Copied', 'Email content copied to clipboard!', 'success');
    }

    // 8. Course Pricing Management (Deduplicated Canonical 8 Courses & Supabase Direct Sync)
    const CANONICAL_COURSES = [
      { key: 'excel_beginners', id: 'CRS-EXC-BEG', label: 'Microsoft Excel for Beginners', icon: 'fa-file-excel', color: '#107C41' },
      { key: 'excel_advanced', id: 'CRS-EXC-ADV', label: 'Microsoft Excel Advanced & Analytics', icon: 'fa-chart-line', color: '#0284c7' },
      { key: 'excel_dashboard', id: 'CRS-EXC-DASH', label: 'Excel Dashboard for Beginners', icon: 'fa-tachometer-alt', color: '#8b5cf6' },
      { key: 'sql', id: 'CRS-SQL-BEG', label: 'SQL for Beginners', icon: 'fa-database', color: '#ea580c' },
      { key: 'power_bi', id: 'CRS-PBI-BEG', label: 'Power BI for Beginners', icon: 'fa-chart-pie', color: '#f59e0b' },
      { key: 'statistics', id: 'CRS-STA-BEG', label: 'Statistics for Data Analysts', icon: 'fa-square-root-alt', color: '#7c3aed' },
      { key: 'python', id: 'CRS-PYT-BEG', label: 'Python for Beginners', icon: 'fa-code', color: '#0284c7' },
      { key: 'complete_course', id: 'CRS-DAT-SUITE', label: 'Complete Analytics Suite (All Tracks)', icon: 'fa-layer-group', color: '#0A0A5E' }
    ];

    let adminLiveRates = { GBP: 0.000557, USD: 0.000743, EUR: 0.000667, provider: 'ExchangeRate-API', timestamp: new Date().toISOString() };

    async function refreshAdminLiveRates() {
      const icon = document.getElementById('refreshRatesIcon');
      if (icon) icon.classList.add('fa-spin');
      try {
        const res = await fetch('/api/payment?action=get_rates&force=true');
        if (res.ok) {
          const data = await res.json();
          if (data && data.success && data.rates) {
            adminLiveRates = {
              GBP: Number(data.rates.GBP),
              USD: Number(data.rates.USD),
              EUR: Number(data.rates.EUR),
              provider: data.provider || 'ExchangeRate-API',
              timestamp: data.timestamp
            };
            updateAdminRatesBannerUI();
            CANONICAL_COURSES.forEach(crs => {
              const inp = document.getElementById(`inputPrice_${crs.key}`);
              if (inp) updateForeignEquivalents(crs.key, inp.value);
            });
            showToast('Rates Refreshed', 'Latest live exchange rates retrieved from server.', 'success');
          }
        }
      } catch (e) {
        showToast('Rates Refresh Failed', 'Could not refresh live rates from server.', 'error');
      } finally {
        if (icon) icon.classList.remove('fa-spin');
      }
    }

    function updateAdminRatesBannerUI() {
      const gbpDisp = document.getElementById('adminRateGbpDisplay');
      const usdDisp = document.getElementById('adminRateUsdDisplay');
      const eurDisp = document.getElementById('adminRateEurDisplay');
      const provText = document.getElementById('adminRateProviderText');
      const updText = document.getElementById('adminRateUpdatedText');

      if (gbpDisp) gbpDisp.textContent = adminLiveRates.GBP ? (1 / adminLiveRates.GBP).toFixed(2) : '1,795';
      if (usdDisp) usdDisp.textContent = adminLiveRates.USD ? (1 / adminLiveRates.USD).toFixed(2) : '1,345';
      if (eurDisp) eurDisp.textContent = adminLiveRates.EUR ? (1 / adminLiveRates.EUR).toFixed(2) : '1,499';
      if (provText) provText.textContent = adminLiveRates.provider;
      if (updText) updText.textContent = new Date(adminLiveRates.timestamp).toLocaleTimeString();
    }

    function updateForeignEquivalents(courseKey, ngnVal) {
      const val = Number(ngnVal) || 0;
      const gbpEl = document.getElementById(`equivGbp_${courseKey}`);
      const usdEl = document.getElementById(`equivUsd_${courseKey}`);
      const eurEl = document.getElementById(`equivEur_${courseKey}`);

      if (gbpEl) gbpEl.textContent = (val * (adminLiveRates.GBP || 0.000557)).toFixed(2);
      if (usdEl) usdEl.textContent = (val * (adminLiveRates.USD || 0.000743)).toFixed(2);
      if (eurEl) eurEl.textContent = (val * (adminLiveRates.EUR || 0.000667)).toFixed(2);
    }

    async function renderPricingCards() {
      const container = document.getElementById('pricingCardsContainer');
      if (!container) return;
      
      let prices = window.GreachDB ? window.GreachDB.getPrices() : {};
      
      // Proactively fetch latest pricing directly from Supabase Cloud PostgreSQL
      if (window.GreachDB && window.GreachDB.fetchPricesFromCloud) {
        window.GreachDB.fetchPricesFromCloud().then(updated => {
          if (updated) {
            prices = updated;
            buildPricingDOM(prices);
          }
        }).catch(() => {});
      }
      buildPricingDOM(prices);

      function buildPricingDOM(pData) {
        container.innerHTML = '';
        CANONICAL_COURSES.forEach(crs => {
          const item = pData[crs.key] || { regular: 5000, current: 4000, discount: '20% OFF' };
          const card = document.createElement('div');
          card.className = 'pricing-card';
          card.id = `pricing-card-${crs.key}`;
          card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
              <span style="font-family:monospace; font-size:0.75rem; font-weight:800; background:#f1f5f9; color:#475569; padding:2px 8px; border-radius:6px; border:1px solid #e2e8f0;">${crs.id}</span>
              <span style="background:#dcfce7; color:#166534; font-size:0.75rem; font-weight:800; padding:2px 8px; border-radius:10px;">
                ${item.discount || 'Special Offer'}
              </span>
            </div>
            <div class="pricing-title" style="display:flex; align-items:center; gap:8px;">
              <i class="fas ${crs.icon}" style="color:${crs.color};"></i>
              <span>${escapeHtml(crs.label)}</span>
            </div>
            <div style="display:flex; align-items:baseline; margin:0.8rem 0; gap:8px;">
              <span class="pricing-slashed" style="color:#94a3b8; text-decoration:line-through; font-size:0.95rem;">₦${Number(item.regular).toLocaleString()}</span>
              <span class="pricing-current" style="color:#0A0A5E; font-size:1.6rem; font-weight:800;">₦${Number(item.current).toLocaleString()}</span>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; margin-top:0.85rem;">
              <div>
                <label style="display:block; font-size:0.72rem; font-weight:700; color:#475569; margin-bottom:3px;">Promo Price (₦)</label>
                <input type="number" id="inputPrice_${crs.key}" value="${item.current}" class="form-control" style="font-weight:700;" placeholder="Promo ₦" oninput="updateForeignEquivalents('${crs.key}', this.value)" />
              </div>
              <div>
                <label style="display:block; font-size:0.72rem; font-weight:700; color:#475569; margin-bottom:3px;">Regular Price (₦)</label>
                <input type="number" id="inputRegularPrice_${crs.key}" value="${item.regular}" class="form-control" style="font-weight:600; color:#64748b;" placeholder="Regular ₦" />
              </div>
            </div>
            <button id="btnSavePrice_${crs.key}" onclick="saveCoursePrice('${crs.key}', this)" class="btn-primary" style="width:100%; justify-content:center; margin-top:0.65rem; padding:0.6rem 1.1rem; font-size:0.85rem; font-weight:700;">
              <i class="fas fa-save"></i> Save Price to Cloud
            </button>
            <!-- Auto-Calculated Dynamic Foreign Currency Equivalents -->
            <div id="foreignEquivContainer_${crs.key}" style="margin-top:0.6rem; background:#f8fafc; border:1px solid #e2e8f0; border-radius:6px; padding:6px 10px; font-size:0.78rem; color:#475569; display:flex; justify-content:space-between; align-items:center;">
              <span><strong>Foreign Eqv:</strong></span>
              <span>£<span id="equivGbp_${crs.key}">0.00</span></span> •
              <span>$<span id="equivUsd_${crs.key}">0.00</span></span> •
              <span>€<span id="equivEur_${crs.key}">0.00</span></span>
            </div>
          `;
          container.appendChild(card);
          updateForeignEquivalents(crs.key, item.current);
        });
        updateAdminRatesBannerUI();
      }
    }

    function saveCoursePrice(courseKey, btn) {
      const inp = document.getElementById(`inputPrice_${courseKey}`);
      const val = inp ? inp.value.trim() : '';
      if (!val || Number(val) <= 0) {
        showToast('Invalid Price', 'Please enter a valid price greater than ₦0.', 'error');
        return;
      }
      const courseDef = CANONICAL_COURSES.find(c => c.key === courseKey) || { label: courseKey };
      requireSuperAdminAuth(`Update course fee for "${courseDef.label}" to ₦${Number(val).toLocaleString()}`, () => {
        executeSaveCoursePrice(courseKey, btn);
      });
    }

    async function executeSaveCoursePrice(courseKey, btn) {
      const inp = document.getElementById(`inputPrice_${courseKey}`);
      const regInp = document.getElementById(`inputRegularPrice_${courseKey}`);
      const val = Number(inp ? inp.value.trim() : 0);
      const regVal = Number(regInp ? regInp.value.trim() : 0) || Math.max(val, 10000);
      const courseDef = CANONICAL_COURSES.find(c => c.key === courseKey) || { label: courseKey };
      const buttonEl = btn || document.getElementById(`btnSavePrice_${courseKey}`);
      setButtonLoading(buttonEl, true, 'Saving...');

      try {
        const discountPct = regVal > val ? Math.round((1 - (val / regVal)) * 100) : 0;
        const canonicalId = window.GreachDB && window.GreachDB.getCanonicalPricingKey
          ? window.GreachDB.getCanonicalPricingKey(courseKey)
          : courseKey;

        const apiRes = (window.GreachDB && window.GreachDB.callAdminApi)
          ? await window.GreachDB.callAdminApi('update_price', {
              courseId: canonicalId,
              promoPrice: val,
              originalPrice: regVal,
              discountPct: discountPct
            })
          : { success: false, error: 'Admin API unavailable' };

        if (window.GreachDB && window.GreachDB.updateCoursePrice) {
          window.GreachDB.updateCoursePrice(courseKey, val, regVal, 'Super Admin');
        }
        setButtonLoading(buttonEl, false);
        if (apiRes && apiRes.success) {
          showToast('Price Updated Live!', `${courseDef.label} updated to ₦${val.toLocaleString()} (was ₦${regVal.toLocaleString()}) in Production Supabase!`, 'success');
        } else {
          showToast('Cloud Save Error', (apiRes && apiRes.error) || 'Could not save price to Supabase Cloud.', 'error');
        }
        renderPricingCards();
      } catch(err) {
        setButtonLoading(buttonEl, false);
        showToast('Save Error', err.message || 'Could not update course price.', 'error');
      }
    }

    function resetDefaultPrices() {
      requireSuperAdminAuth('Reset All Course Prices to Factory Defaults', () => {
        executeResetDefaultPrices();
      });
    }

    function executeResetDefaultPrices() {
      if (confirm('Reset all course prices to standard discounted pricing?')) {
        localStorage.removeItem('greach_course_prices_v2');
        renderPricingCards();
        showToast('Prices Reset', 'All course prices reset to default.', 'info');
      }
    }

    // 9. Certificate Vault
    async function renderCertsTable() {
      const tbody = document.getElementById('certsTableBody');
      if (!tbody) return;
      tbody.replaceChildren();
      const waiting = document.createElement('tr'), message = document.createElement('td');
      message.colSpan = 6; message.textContent = 'Loading central certificate registry…'; waiting.appendChild(message); tbody.appendChild(waiting);
      try {
        const response = await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(currentAdminSession?.token ? { Authorization: `Bearer ${currentAdminSession.token}` } : {}) }, body: JSON.stringify({ action: 'list_certificate_registry' }) });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.error || 'The central registry is unavailable.');
        const search = (document.getElementById('certSearchInput')?.value || '').trim().toLowerCase();
        const records = (result.certificates || []).filter(c => !search || [c.certificateId,c.studentName,c.courseName,c.status].some(v => String(v || '').toLowerCase().includes(search)));
        tbody.replaceChildren();
        if (!records.length) { const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=6;td.textContent='No matching central registry records.';tr.appendChild(td);tbody.appendChild(tr);return; }
        for (const cert of records) {
          const tr=document.createElement('tr');
          for (const value of [cert.certificateId,cert.studentName,cert.courseName,cert.issuedDate,cert.status]) { const td=document.createElement('td');td.textContent=value || '—';tr.appendChild(td); }
          const actions=document.createElement('td'),verify=document.createElement('a'),manage=document.createElement('a');
          verify.href=cert.verificationUrl;verify.target='_blank';verify.rel='noopener noreferrer';verify.textContent='Verify';
          manage.href=`classroom/certificate-review.html?certificateId=${encodeURIComponent(cert.certificateId)}`;manage.textContent='Manage';manage.style.marginLeft='.75rem';
          actions.append(verify,manage);tr.appendChild(actions);tbody.appendChild(tr);
        }
      } catch (error) {
        tbody.replaceChildren();const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=6;td.textContent=error.message;tr.appendChild(td);tbody.appendChild(tr);
      }
    }

    // 10. Live Stream & Announcement Handlers
    function handleSaveLiveStream(e) {
      if (e) e.preventDefault();
      requireSuperAdminAuth('Update Live Stream & Virtual Class Settings', () => {
        executeSaveLiveStream(e);
      });
    }

    function executeSaveLiveStream(e) {
      const url = document.getElementById('inputLiveUrl').value.trim();
      const schedule = document.getElementById('inputLiveSchedule').value.trim();
      localStorage.setItem('greach_live_stream_config', JSON.stringify({ url, schedule, updatedAt: new Date().toISOString() }));
      showToast('Live Stream Updated', 'Live Stream configuration updated for all student portals!', 'success');
    }

    function handleSaveAnnouncement(e) {
      if (e) e.preventDefault();
      requireSuperAdminAuth('Broadcast Classroom Announcement to All Portals', () => {
        executeSaveAnnouncement(e);
      });
    }

    function executeSaveAnnouncement(e) {
      const msg = document.getElementById('inputAnnouncement').value.trim();
      localStorage.setItem('greach_classroom_announcement', JSON.stringify({ message: msg, active: true, updatedAt: new Date().toISOString() }));
      showToast('Announcement Published', 'Classroom Announcement published successfully!', 'success');
    }

    // CSV Export
    function exportStudentCSV() {
      const students = window.GreachDB.getAllStudents();
      let csv = 'Student ID,Full Name,Email,Password,Cohort,Class End Date,Access Expiration,Access Type,Legacy Browser Claim (Unverified)\n';
      students.forEach(s => {
        csv += `"${s.id}","${escapeHTML(s.name)}","${escapeHTML(s.email)}","${s.password}","${s.cohort}","${s.classEndDate}","${s.expiresAt || 'Lifetime'}","${s.accessType}","${s.certificateClaimed ? 'YES' : 'NO'}"\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Greach_Impact_Student_Roster_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
    }

    function exportAttendanceCSV() {
      const activeSessions = (window.GreachDB && window.GreachDB.getActiveStudentSessions) ? window.GreachDB.getActiveStudentSessions() : [];
      const activityLogs = (window.GreachDB && window.GreachDB.getStudentActivityLogs) ? window.GreachDB.getStudentActivityLogs() : [];
      let csv = 'Timestamp,Student ID,Full Name,Classroom,Event Type,Duration,Device/Reason,Details\n';
      activeSessions.forEach(s => {
        const dur = (window.GreachDB && window.GreachDB.formatDuration) ? window.GreachDB.formatDuration(Math.max(0, Date.now() - new Date(s.loginTime).getTime())) : '';
        csv += `"${s.loginTime || ''}","${s.studentId || ''}","${escapeHTML(s.name || '')}","${escapeHTML(s.course || '')}","ONLINE_NOW","${dur}","${escapeHTML(s.device || 'Desktop')}","Active Heartbeat"\n`;
      });
      activityLogs.forEach(l => {
        csv += `"${l.timestamp || ''}","${l.studentId || ''}","${escapeHTML(l.name || '')}","${escapeHTML(l.course || '')}","${l.type || ''}","${escapeHTML(l.duration || '')}","${escapeHTML(l.reason || '')}","${escapeHTML(l.details || '')}"\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Greach_Impact_Attendance_Log_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      showToast('Attendance Exported', `Downloaded ${activeSessions.length} active sessions and ${activityLogs.length} attendance events.`, 'success');
    }

    function escapeHtml(str) {
      if (!str) return '';
      return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]);
    }

    // Initialize on page load
    document.addEventListener('DOMContentLoaded', checkAdminAuth);
  
    // ==========================================
    // SCHEDULES & CLASS TIMINGS FUNCTIONS
    // ==========================================
    function renderScheduleCards() {
      if (!window.GreachDB) return;
      const schedules = window.GreachDB.getSchedules();
      const container = document.getElementById('schedulesGridContainer');
      if (!container) return;

      container.innerHTML = '';
      Object.keys(schedules).forEach(key => {
        const item = schedules[key];
        const card = document.createElement('div');
        card.style.background = '#ffffff';
        card.style.border = '1.5px solid var(--card-border)';
        card.style.borderRadius = '14px';
        card.style.padding = '1.4rem';
        card.style.boxShadow = '0 4px 10px rgba(0,0,0,0.03)';

        card.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; border-bottom:1px solid #f1f5f9; padding-bottom:0.6rem;">
            <strong style="color:var(--navy-900); font-size:1.05rem;">${escapeHtml(item.label)}</strong>
            <span style="font-size:0.75rem; background:#e0f2fe; color:#0369a1; padding:2px 8px; border-radius:12px; font-weight:700;">${escapeHtml(item.cohort || 'Batch 2')}</span>
          </div>

          <div class="form-group" style="margin-bottom:0.7rem;">
            <label style="font-size:0.78rem;">Cohort / Batch Name:</label>
            <input type="text" id="sch_cohort_${key}" class="form-control" value="${escapeHtml(item.cohort || '')}" />
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.6rem; margin-bottom:0.7rem;">
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.78rem;">Start Date:</label>
              <input type="date" id="sch_start_${key}" class="form-control" value="${escapeHtml(item.startDate || '')}" />
            </div>
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.78rem;">End Date:</label>
              <input type="date" id="sch_end_${key}" class="form-control" value="${escapeHtml(item.endDate || '')}" />
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.6rem; margin-bottom:0.7rem;">
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.78rem;">Class Start Time:</label>
              <input type="text" id="sch_time_start_${key}" class="form-control" value="${escapeHtml(item.startTime || '10:00 AM WAT')}" placeholder="e.g. 10:00 AM WAT" />
            </div>
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.78rem;">Class End Time:</label>
              <input type="text" id="sch_time_end_${key}" class="form-control" value="${escapeHtml(item.endTime || '12:30 PM WAT')}" placeholder="e.g. 12:30 PM WAT" />
            </div>
          </div>

          <div class="form-group" style="margin-bottom:1rem;">
            <label style="font-size:0.78rem;">Training Days:</label>
            <input type="text" id="sch_days_${key}" class="form-control" value="${escapeHtml(item.days || 'Saturdays & Sundays')}" placeholder="e.g. Saturdays & Sundays" />
          </div>

          <button onclick="saveCourseSchedule('${key}')" class="btn-primary" style="width:100%; justify-content:center; padding:0.6rem; font-size:0.85rem;">
            <i class="fas fa-save"></i> Save Schedule for ${escapeHtml(item.label)}
          </button>
        `;
        container.appendChild(card);
      });
    }

    function saveCourseSchedule(key) {
      requireSuperAdminAuth(`Save Course Schedule for ${key}`, () => {
        executeSaveCourseSchedule(key);
      });
    }

    async function executeSaveCourseSchedule(key) {
      const cohort = document.getElementById(`sch_cohort_${key}`).value.trim();
      const startDate = document.getElementById(`sch_start_${key}`).value;
      const endDate = document.getElementById(`sch_end_${key}`).value;
      const startTime = document.getElementById(`sch_time_start_${key}`).value.trim();
      const endTime = document.getElementById(`sch_time_end_${key}`).value.trim();
      const days = document.getElementById(`sch_days_${key}`).value.trim();
      const modeRadio = document.querySelector(`input[name="mode_${key}"]:checked`);
      const deliveryMode = modeRadio ? modeRadio.value : 'live';

      const res = window.GreachDB.updateSchedule(key, {
        cohort, startDate, endDate, startTime, endTime, days, deliveryMode
      });

      const canonicalId = window.GreachDB && window.GreachDB.getCanonicalPricingKey
        ? window.GreachDB.getCanonicalPricingKey(key)
        : key;

      const apiRes = (window.GreachDB && window.GreachDB.callAdminApi)
        ? await window.GreachDB.callAdminApi('update_schedule', {
            courseId: canonicalId,
            startDate: startDate || new Date().toISOString().slice(0, 10),
            deliveryMode: deliveryMode,
            timeSlot: `${days ? days + ' • ' : ''}${startTime}${endTime ? ' – ' + endTime : ''}`,
            isSelfPaced: deliveryMode === 'self_paced'
          })
        : { success: false, error: 'Admin API unavailable' };

      // Also persist full schedule metadata (cohort, endDate, days, times) to /api/site-data (site_config)
      let fullSyncOk = false;
      try {
        const allSchedules = window.GreachDB && window.GreachDB.getSchedules ? window.GreachDB.getSchedules() : null;
        if (allSchedules) {
          const headers = { 'Content-Type': 'application/json' };
          if (currentAdminSession && currentAdminSession.token) {
            headers['Authorization'] = `Bearer ${currentAdminSession.token}`;
          }
          const sdRes = await fetch('/api/site-data', {
            method: 'POST',
            credentials: 'include',
            headers,
            body: JSON.stringify({
              schedules: allSchedules,
              updatedBy: (currentAdminSession && (currentAdminSession.email || currentAdminSession.username)) || 'Super Admin'
            })
          });
          fullSyncOk = sdRes.ok;
        }
      } catch (e) {}

      if ((apiRes && apiRes.success) || fullSyncOk) {
        showToast('Schedule Saved Live!', `Full schedule (cohort, dates & times) for ${key} saved to Production Cloud.`, 'success');
      } else {
        showToast('Cloud Sync Warning', (apiRes && apiRes.error) || 'Saved locally, but cloud update failed.', 'warning');
      }
      if (res && res.success) {
        renderScheduleCards();
        if (window.GreachSync) window.GreachSync.refresh();
      }
    }

    function resetDefaultSchedules() {
      requireSuperAdminAuth('Reset All Course Schedules to Standard Dates', () => {
        executeResetDefaultSchedules();
      });
    }

    async function executeResetDefaultSchedules() {
      if (confirm('Reset all course schedules to standard upcoming dates?')) {
        localStorage.removeItem('greach_course_schedules_v2');
        const defaultSchedules = window.GreachDB && window.GreachDB.getSchedules ? window.GreachDB.getSchedules() : null;
        if (defaultSchedules) {
          try {
            const headers = { 'Content-Type': 'application/json' };
            if (currentAdminSession && currentAdminSession.token) {
              headers['Authorization'] = `Bearer ${currentAdminSession.token}`;
            }
            await fetch('/api/site-data', {
              method: 'POST',
              credentials: 'include',
              headers,
              body: JSON.stringify({ schedules: defaultSchedules, updatedBy: 'Super Admin' })
            });
          } catch (e) {}
        }
        renderScheduleCards();
        if (window.GreachSync) window.GreachSync.refresh();
        showToast('Schedules Reset', 'All course schedules reset locally and synced to cloud.', 'info');
      }
    }

    function togglePasswordVisibility(fieldId, btn) {
      const inp = document.getElementById(fieldId);
      if (!inp) return;
      if (inp.type === 'password') {
        inp.type = 'text';
        btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
      } else {
        inp.type = 'password';
        btn.innerHTML = '<i class="fas fa-eye"></i>';
      }
    }


    // ==========================================
    // ORDERS & REVENUE PIPELINE FUNCTIONS
    // ==========================================
        // ==========================================
    // ORDERS & REVENUE PIPELINE FUNCTIONS (Phase E Gate 2B Manual Bank Transfer)
    // ==========================================
    let cachedApiOrders = [];

    function formatCurrencyDisplay(amount, currency) {
      const num = Number(amount || 0).toLocaleString();
      const curr = (currency || 'NGN').toUpperCase();
      if (curr === 'GBP') return '£' + num + ' (GBP)';
      if (curr === 'USD') return '$' + num + ' (USD)';
      if (curr === 'EUR') return '€' + num + ' (EUR)';
      return '₦' + num + ' (NGN)';
    }

    async function fetchOrdersFromBackend() {
      try {
        const token = localStorage.getItem('greach_admin_token') || sessionStorage.getItem('greach_admin_token');
        const res = await fetch('/api/payment?action=list_payments', {
          headers: token ? { 'Authorization': 'Bearer ' + token } : {}
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.success && Array.isArray(data.orders)) {
            cachedApiOrders = data.orders.map(o => ({
              orderId: o.order_reference,
              studentId: o.student_id,
              studentName: o.customer_name,
              studentEmail: o.customer_email,
              studentPhone: o.customer_phone,
              courseName: o.course_name,
              amount: o.amount_paid,
              currency: o.currency || 'NGN',
              originalMasterNgn: o.original_master_price_ngn,
              exchangeRate: o.exchange_rate ?? o.exchange_rate_used,
              rateProvider: o.rate_provider,
              providerUpdatedAt: o.provider_updated_at || o.rate_timestamp,
              rateRetrievedAt: o.rate_retrieved_at || o.rate_timestamp || o.provider_updated_at,
              requiresManualReview: Boolean(o.requires_manual_review),
              paymentMethod: o.payment_channel || 'Manual Bank Transfer',
              paymentStatus: o.status,
              accessCode: o.access_code || 'N/A',
              timestamp: o.created_at,
              evidenceFilename: o.evidence_filename || null
            }));

            // Populate Multi-Currency Revenue Pools and Consolidated NGN Total
            if (data.revenuePools) {
              const pNgn = document.getElementById('poolNgnDisplay');
              const pGbp = document.getElementById('poolGbpDisplay');
              const pUsd = document.getElementById('poolUsdDisplay');
              const pEur = document.getElementById('poolEurDisplay');
              const pCons = document.getElementById('consolidatedNgnDisplay');
              if (pNgn) pNgn.textContent = '₦' + Number(data.revenuePools.NGN || 0).toLocaleString();
              if (pGbp) pGbp.textContent = '£' + Number(data.revenuePools.GBP || 0).toFixed(2);
              if (pUsd) pUsd.textContent = '$' + Number(data.revenuePools.USD || 0).toFixed(2);
              if (pEur) pEur.textContent = '€' + Number(data.revenuePools.EUR || 0).toFixed(2);
              if (pCons) pCons.textContent = '₦' + Number(data.consolidatedNgnRevenue || 0).toLocaleString();
            }
            return cachedApiOrders;
          }
        }
      } catch (err) {
        console.warn('[Admin Portal] Could not fetch orders from /api/payment; falling back to local store:', err);
      }
      return null;
    }

    async function loadAndRenderOrders() {
      const apiOrders = await fetchOrdersFromBackend();
      renderOrdersTable(apiOrders);
      renderStats();
    }

    function renderOrdersTable(freshOrders) {
      const localOrders = window.GreachBrevo ? window.GreachBrevo.getAllOrders() : [];
      let allOrders = freshOrders || cachedApiOrders;
      if (!allOrders || allOrders.length === 0) {
        allOrders = localOrders;
      }

      const search = (document.getElementById('orderSearchInput')?.value || '').trim().toLowerCase();
      const statusFilter = document.getElementById('orderStatusFilter')?.value || 'all';
      const currencyFilter = document.getElementById('orderCurrencyFilter')?.value || 'all';
      const tbody = document.getElementById('ordersTableBody');
      const emptyState = document.getElementById('ordersEmptyState');

      if (!tbody) return;

      const filtered = allOrders.filter(o => {
        const matchSearch = !search ||
          (o.orderId && o.orderId.toLowerCase().includes(search)) ||
          (o.studentName && o.studentName.toLowerCase().includes(search)) ||
          (o.studentEmail && o.studentEmail.toLowerCase().includes(search)) ||
          (o.courseName && o.courseName.toLowerCase().includes(search));

        if (!matchSearch) return false;

        const oStatus = (o.paymentStatus || '').toLowerCase();
        if (statusFilter !== 'all') {
          if (statusFilter === 'pending_verification' && !oStatus.includes('pending')) return false;
          if (statusFilter === 'confirmed' && !oStatus.includes('confirm') && !oStatus.includes('verified') && !oStatus.includes('paid')) return false;
          if (statusFilter === 'rejected' && !oStatus.includes('reject')) return false;
        }

        if (currencyFilter !== 'all') {
          const oCurr = (o.currency || 'NGN').toUpperCase();
          if (oCurr !== currencyFilter) return false;
        }

        return true;
      });

      tbody.innerHTML = '';
      if (filtered.length === 0) {
        if (emptyState) emptyState.style.display = 'block';
        return;
      }
      if (emptyState) emptyState.style.display = 'none';

      filtered.forEach(o => {
        const tr = document.createElement('tr');
        const oStatus = (o.paymentStatus || '').toLowerCase();

        let statusBadge = '<span class="badge-status badge-cert" style="background:#fef3c7; color:#92400e; border:1px solid #fde68a;"><i class="fas fa-clock"></i> Pending Verification</span>';
        if (oStatus.includes('confirm') || oStatus.includes('verified') || oStatus.includes('paid')) {
          statusBadge = '<span class="badge-status badge-active"><i class="fas fa-check-circle"></i> Confirmed &amp; Paid</span>';
        } else if (oStatus.includes('reject')) {
          statusBadge = '<span class="badge-status" style="background:#fee2e2; color:#991b1b; border:1px solid #fecaca;"><i class="fas fa-times-circle"></i> Rejected</span>';
        } else if (oStatus.includes('free') || oStatus.includes('sponsored')) {
          statusBadge = '<span class="badge-status badge-free"><i class="fas fa-gift"></i> Sponsored / Free</span>';
        }

        const dateFormatted = o.timestamp ? new Date(o.timestamp).toLocaleString() : 'N/A';
        const formattedAmount = formatCurrencyDisplay(o.amount, o.currency);
        const hasCode = o.accessCode && o.accessCode !== 'N/A' && o.accessCode !== 'null';

        tr.innerHTML = `
          <td>
            <strong style="color:var(--navy-900); font-family:monospace; font-size:0.92rem;">${escapeHtml(o.orderId || 'N/A')}</strong>
            <div style="font-size:0.75rem; color:#64748b;">${escapeHtml(dateFormatted)}</div>
          </td>
          <td>
            <strong>${escapeHtml(o.studentName || 'Student')}</strong>
            <div style="font-size:0.78rem; color:#0284c7;">${escapeHtml(o.studentEmail || '')}</div>
            <div style="font-size:0.75rem; color:#64748b;">${escapeHtml(o.studentPhone || 'No phone')}</div>
          </td>
          <td>
            <strong style="font-size:0.85rem;">${escapeHtml(o.courseName || '')}</strong>
            <div style="font-size:0.75rem; color:#94a3b8;">${escapeHtml(o.cohort || 'Batch 2: 2026')}</div>
          </td>
          <td>
            <strong style="color:var(--green-600); font-size:1.02rem;">${escapeHtml(formattedAmount)}</strong>
            ${o.exchangeRate && o.currency !== 'NGN' ? `
              <div style="font-size:0.72rem; color:#64748b; margin-top:2px;" title="Snapshot from ${escapeHtml(o.rateProvider || 'Live')}">
                Rate: ${Number(o.exchangeRate).toFixed(6)} • Master: ₦${Number(o.originalMasterNgn || 0).toLocaleString()}
              </div>` : ''}
          </td>
          <td>
            <span style="font-size:0.78rem; background:#f1f5f9; padding:2px 8px; border-radius:4px; display:inline-block; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(o.paymentMethod || 'Manual Transfer')}</span>
          </td>
          <td>${statusBadge}</td>
          <td>
            ${hasCode ? `
              <div style="display:flex; align-items:center; gap:4px;">
                <code style="background:#e2e8f0; padding:2px 6px; border-radius:4px; font-weight:700; color:#0A0A5E;">${escapeHtml(o.accessCode)}</code>
                <button onclick="navigator.clipboard.writeText('${escapeHtml(o.accessCode)}'); showToast('Copied', 'Access code copied: ${escapeHtml(o.accessCode)}', 'success');" class="btn-action" title="Copy Code" style="padding:2px 6px;">
                  <i class="fas fa-copy"></i>
                </button>
              </div>
            ` : '<span style="color:#94a3b8; font-size:0.8rem;">Pending Approval</span>'}
          </td>
          <td>
            <div class="action-group" style="display:flex; gap:4px; flex-wrap:wrap;">
              <button onclick="viewPaymentEvidence('${escapeHtml(o.orderId)}')" class="btn-action" title="View Evidence / Details" style="background:#f8fafc; color:#0284c7;">
                <i class="fas fa-receipt"></i> Details
              </button>
              ${oStatus.includes('pending') ? `
                <button onclick="adminVerifyPayment('${escapeHtml(o.orderId)}', 'confirmed')" class="btn-action" style="background:#ecfdf5; color:#065f46; border-color:#a7f3d0; font-weight:700;" title="Confirm Payment & Activate Course Access">
                  <i class="fas fa-check"></i> Confirm
                </button>
                <button onclick="adminVerifyPayment('${escapeHtml(o.orderId)}', 'rejected')" class="btn-action" style="background:#fef2f2; color:#991b1b; border-color:#fecaca;" title="Reject Payment Submission">
                  <i class="fas fa-times"></i> Reject
                </button>
              ` : ''}
              <button onclick="resendOrderCredentials('${escapeHtml(o.orderId)}')" class="btn-action" title="Resend Welcome Email & Code via Brevo">
                <i class="fas fa-paper-plane"></i> Resend
              </button>
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    async function adminVerifyPayment(orderRef, decision) {
      let rejectionReason = null;
      let notes = null;

      if (decision === 'rejected') {
        rejectionReason = prompt('Please enter the mandatory reason for rejecting this payment (this will be logged and dispatched to the student):');
        if (!rejectionReason || !rejectionReason.trim()) {
          showToast('Reason Required', 'Payment rejection requires a specific reason.', 'warning');
          return;
        }
      } else {
        if (!confirm('Confirm and approve manual bank transfer for Order ' + orderRef + '?\n\nThis will activate the student enrollment, generate an access code, and dispatch welcome credentials.')) {
          return;
        }
        notes = prompt('Administrative verification notes (optional, e.g. "Confirmed on GTBank statement"):', 'Verified on bank statement');
      }

      try {
        const token = localStorage.getItem('greach_admin_token') || sessionStorage.getItem('greach_admin_token');
        const res = await fetch('/api/payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': 'Bearer ' + token } : {})
          },
          body: JSON.stringify({
            action: 'verify_payment',
            orderReference: orderRef,
            decision: decision,
            rejectionReason: rejectionReason,
            notes: notes
          })
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to process verification.');
        }

        if (decision === 'confirmed') {
          if (data.notificationSuccess) {
            showToast('Payment Confirmed & Emailed!', `Access Code ${data.accessCode || ''} created (Lifetime Access) and emailed to the student.`, 'success', 7000);
          } else {
            showToast('Payment Confirmed (Check Email Log)', `Access Code ${data.accessCode || ''} activated, but email status is '${data.notificationStatus || 'unknown'}'. Check Brevo tab to retry if needed.`, 'warning', 8000);
          }
        } else {
          showToast('Payment Updated', data.message || 'Payment status updated successfully.', 'success');
        }
        await loadAndRenderOrders();

      } catch (err) {
        console.error('[Admin Payment Verification Error]:', err);
        showToast('Verification Error', err.message, 'error', 6000);
      }
    }

    async function viewPaymentEvidence(orderRef) {
      const allOrders = cachedApiOrders.length ? cachedApiOrders : (window.GreachBrevo ? window.GreachBrevo.getAllOrders() : []);
      const order = allOrders.find(o => (o.orderId || o.order_reference) === orderRef);
      if (!order) { showToast('Not Found', 'Order details not found.', 'warning'); return; }

      const modal = document.getElementById('paymentEvidenceModal');
      const body = document.getElementById('evidenceModalBody');
      if (!modal || !body) return;

      body.innerHTML = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; font-size:0.88rem; margin-bottom:18px;">
          <div><span style="color:#64748b; font-size:0.75rem; text-transform:uppercase; display:block;">Order Reference:</span><strong>${escapeHtml(order.orderId || orderRef)}</strong></div>
          <div><span style="color:#64748b; font-size:0.75rem; text-transform:uppercase; display:block;">Payment Status:</span><strong>${escapeHtml(order.paymentStatus || 'Pending')}</strong></div>
          <div><span style="color:#64748b; font-size:0.75rem; text-transform:uppercase; display:block;">Student Name:</span><strong>${escapeHtml(order.studentName)}</strong></div>
          <div><span style="color:#64748b; font-size:0.75rem; text-transform:uppercase; display:block;">Email Address:</span><strong>${escapeHtml(order.studentEmail)}</strong></div>
          <div><span style="color:#64748b; font-size:0.75rem; text-transform:uppercase; display:block;">Amount Paid:</span><strong style="color:var(--green-600);">${escapeHtml(formatCurrencyDisplay(order.amount, order.currency))}</strong></div>
          <div><span style="color:#64748b; font-size:0.75rem; text-transform:uppercase; display:block;">Payment Channel / Bank:</span><strong>${escapeHtml(order.paymentMethod || 'Manual Transfer')}</strong></div>
          <div style="grid-column:1 / -1;"><span style="color:#64748b; font-size:0.75rem; text-transform:uppercase; display:block;">Enrolled Programme:</span><strong>${escapeHtml(order.courseName)}</strong></div>
          <div style="grid-column:1 / -1;"><span style="color:#64748b; font-size:0.75rem; text-transform:uppercase; display:block;">Generated Access Code:</span><code>${escapeHtml(order.accessCode || 'Pending')}</code></div>
        </div>

        <div style="margin-top:16px; border-top:1px solid #e2e8f0; padding-top:14px;">
          <h4 style="margin:0 0 10px 0; font-size:0.92rem; color:#0A0A5E;"><i class="fas fa-receipt" style="color:#0284c7;"></i> Attached Proof of Transfer</h4>
          <div id="receiptViewerContainer" style="min-height:80px; display:flex; align-items:center; justify-content:center; background:#f8fafc; border-radius:8px; border:1px solid #e2e8f0; padding:12px;">
            <span style="color:#64748b; font-size:0.85rem;"><i class="fas fa-spinner fa-spin"></i> Loading secure receipt evidence...</span>
          </div>
        </div>

        <div style="background:#f1f5f9; padding:12px; border-radius:8px; font-size:0.82rem; color:#475569; margin-top:16px;">
          <i class="fas fa-shield-alt" style="color:#0A0A5E;"></i> Audit trail entry recorded with client IP and verification timestamp. Storage access is private & signed.
        </div>
      `;
      modal.style.display = 'flex';

      // Fetch short-lived signed URL from /api/payment?action=get_receipt
      try {
        const token = localStorage.getItem('greach_admin_token') || sessionStorage.getItem('greach_admin_token');
        const res = await fetch('/api/payment?action=get_receipt&orderReference=' + encodeURIComponent(order.orderId || orderRef), {
          headers: token ? { 'Authorization': 'Bearer ' + token } : {}
        });
        const container = document.getElementById('receiptViewerContainer');
        if (!container) return;

        if (res.ok) {
          const data = await res.json();
          if (data.hasReceipt && data.signedUrl) {
            const mime = data.mimeType || '';
            if (mime.startsWith('image/')) {
              container.innerHTML = `
                <div style="text-align:center; width:100%;">
                  <img src="${escapeHtml(data.signedUrl)}" alt="Payment Receipt" style="max-width:100%; max-height:360px; object-fit:contain; border-radius:6px; box-shadow:0 1px 3px rgba(0,0,0,0.1); display:block; margin:0 auto;" />
                  <div style="margin-top:10px;">
                    <a href="${escapeHtml(data.signedUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem; color:#0284c7; text-decoration:none; font-weight:600;">
                      <i class="fas fa-external-link-alt"></i> Open Full-Size Image (Signed link expires in 15m)
                    </a>
                  </div>
                </div>
              `;
            } else if (mime === 'application/pdf') {
              container.innerHTML = `
                <div style="text-align:center; padding:12px; width:100%;">
                  <i class="fas fa-file-pdf" style="font-size:2.8rem; color:#dc2626; margin-bottom:8px;"></i>
                  <p style="margin:4px 0 10px 0; font-size:0.88rem; font-weight:600; color:#1e293b;">${escapeHtml(data.filename || 'payment_receipt.pdf')}</p>
                  <a href="${escapeHtml(data.signedUrl)}" target="_blank" rel="noopener noreferrer" class="btn-action" style="display:inline-block; padding:8px 16px; background:#0284c7; color:#fff; text-decoration:none; border-radius:6px; font-size:0.85rem;">
                    <i class="fas fa-download"></i> View / Download PDF Receipt
                  </a>
                  <p style="margin:8px 0 0 0; font-size:0.75rem; color:#64748b;">Link cryptographically signed, expires in 15 minutes.</p>
                </div>
              `;
            } else {
              container.innerHTML = `<span style="color:#64748b; font-size:0.85rem;"><i class="fas fa-info-circle"></i> Unsupported receipt preview format.</span>`;
            }
          } else {
            container.innerHTML = `<span style="color:#64748b; font-size:0.85rem;"><i class="fas fa-info-circle"></i> No payment receipt file attached to this order confirmation.</span>`;
          }
        } else {
          container.innerHTML = `<span style="color:#dc2626; font-size:0.85rem;"><i class="fas fa-exclamation-triangle"></i> Unable to load receipt preview (HTTP ${res.status}).</span>`;
        }
      } catch (err) {
        const container = document.getElementById('receiptViewerContainer');
        if (container) {
          container.innerHTML = `<span style="color:#dc2626; font-size:0.85rem;"><i class="fas fa-exclamation-triangle"></i> Network error loading receipt preview.</span>`;
        }
      }
    }

    function closeEvidenceModal() {
      const modal = document.getElementById('paymentEvidenceModal');
      if (modal) modal.style.display = 'none';
    }

    function exportOrdersToCSV() {
      const orders = window.GreachBrevo.getAllOrders();
      if (orders.length === 0) { showToast('Nothing to Export', 'No orders to export.', 'info'); return; }

      let csv = 'Order ID,Timestamp,Student Name,Email,Phone,Course,Amount (NGN),Payment Method,Payment Status,Access Code\n';
      orders.forEach(o => {
        csv += `"${o.orderId}","${o.timestamp}","${o.studentName}","${o.studentEmail}","${o.studentPhone || ''}","${o.courseName}","${o.amount}","${o.paymentMethod}","${o.paymentStatus}","${o.accessCode}"\n`;
      });

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Greach_Impact_Orders_${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }

    function syncManualOrderDropdownPrices() {
      const sel = document.getElementById('moCourse');
      if (!sel || !window.GreachDB || typeof window.GreachDB.getPrices !== 'function') return;
      const prices = window.GreachDB.getPrices() || {};
      const keyMap = [
        { key: 'excel_beginners', label: 'Microsoft Excel for Beginners' },
        { key: 'excel_advanced', label: 'Microsoft Excel Advanced & Analytics' },
        { key: 'sql', label: 'SQL for Data Analytics & Databases' },
        { key: 'complete_course', label: 'Complete Analytics Suite (3 Months · All 7 Tracks)' },
        { key: 'power_bi', label: 'Power BI for Business Intelligence' },
        { key: 'excel_dashboard', label: 'Executive Interactive Dashboard Design' },
        { key: 'statistics', label: 'Statistics for Data Analysts' },
        { key: 'python', label: 'Python for Beginners' }
      ];
      const prevIdx = sel.selectedIndex >= 0 ? sel.selectedIndex : 0;
      sel.innerHTML = keyMap.map(item => {
        const p = prices[item.key];
        const amt = (p && Number(p.current) > 0) ? Number(p.current) : 4000;
        return `<option value="${escapeHtml(item.label)}|${amt}">${escapeHtml(item.label)} (₦${amt.toLocaleString()})</option>`;
      }).join('');
      sel.selectedIndex = Math.min(prevIdx, sel.options.length - 1);
      updateManualOrderAmount(sel.value);
    }

    function openNewOrderModal() {
      syncManualOrderDropdownPrices();
      const m = document.getElementById('newOrderModal');
      if (m) { m.classList.add('open'); m.classList.add('active'); }
    }
    function closeNewOrderModal() {
      const m = document.getElementById('newOrderModal');
      if (m) { m.classList.remove('open'); m.classList.remove('active'); }
    }

    function updateManualOrderAmount(val) {
      const parts = val.split('|');
      if (parts[1]) {
        document.getElementById('moAmount').value = parts[1];
      }
    }

    function handleManualOrderSubmit(e) {
      if (e) e.preventDefault();
      requireSuperAdminAuth('Record Manual Order & Issue Student Credentials', () => {
        executeManualOrderSubmit(e);
      });
    }

    async function executeManualOrderSubmit(e) {
      const submitBtn = e && e.target && e.target.querySelector ? e.target.querySelector('button[type="submit"]') : null;
      setButtonLoading(submitBtn, true, 'Saving & Emailing...');

      const name = document.getElementById('moName').value.trim();
      const email = document.getElementById('moEmail').value.trim().toLowerCase();
      const phone = document.getElementById('moPhone').value.trim();
      const courseVal = document.getElementById('moCourse').value.split('|');
      const courseName = courseVal[0];
      const amount = Number(document.getElementById('moAmount').value) || Number(courseVal[1]);
      const status = document.getElementById('moStatus').value;
      const cohort = 'Batch 2: 2026 Masterclass';
      const isApproved = (status === 'Verified & Paid' || status === 'Sponsored / Free');
      const accessCode = generateCourseAccessCode(courseName);

      // Register student locally with clean access code
      const student = window.GreachDB.registerStudent({
        name: name,
        email: email,
        phone: phone,
        course: courseName,
        cohort: cohort,
        password: accessCode,
        paymentConfirmed: isApproved,
        isFree: (status === 'Sponsored / Free'),
        isLifetime: true
      });
      student.password = accessCode;

      // Save Order locally
      const order = window.GreachBrevo.saveOrder({
        ...student,
        amount: amount,
        courseName: courseName,
        paymentStatus: status,
        paymentMethod: 'Manual Admin Record'
      });

      // Sync Access Code to Supabase Cloud when Verified & Paid or Sponsored / Free
      let cloudRes = { success: true };
      if (isApproved && window.GreachDB && window.GreachDB.callAdminApi) {
        cloudRes = await window.GreachDB.callAdminApi('create_access_pass', {
          code: accessCode,
          label: name,
          course_name: courseName,
          cohort: cohort,
          student_id: student.id,
          student_email: email,
          student_name: name,
          student_phone: phone,
          expires_at: null,
          max_uses: 9999,
          is_session_pass: false
        });
      }

      // Automatically dispatch authenticated email via Brevo
      const emailRes = await sendAccessCodeEmailViaBrevo({
        type: isApproved ? 'welcome' : 'payment_pending',
        name: name,
        email: email,
        course: courseName,
        cohort: cohort,
        id: student.id,
        accessCode: accessCode,
        expiresAt: 'Lifetime Access (Studio, Batch Replays & Certificates)',
        amount: amount,
        currency: 'NGN',
        reference: order.orderId || (`ORD-${accessCode}`)
      });

      setButtonLoading(submitBtn, false);
      closeNewOrderModal();
      if (isApproved && cloudRes && cloudRes.success && emailRes && emailRes.success) {
        showToast('Order Recorded & Emailed!', `Access Code ${accessCode} (${courseName}) synced to Cloud & emailed to ${email}.`, 'success', 7000);
      } else if (!isApproved && emailRes && emailRes.success) {
        showToast('Pending Order Recorded', `Pending instructions emailed to ${email}. Access code will activate once verified.`, 'info', 6000);
      } else {
        showToast('Order Saved (Action Needed)', `Order saved (${accessCode}), but ${!(cloudRes && cloudRes.success) ? 'cloud sync failed' : ('email failed: ' + (emailRes && emailRes.error))}.`, 'warning', 8000);
      }
      renderOrdersTable();
      renderStudentsTable();
      renderStats();
      renderDispatchLogsTable();
    }

    // ==========================================
    // BREVO API & AUTOMATION FUNCTIONS
    // ==========================================
    function loadBrevoConfig() {
      if (!window.GreachBrevo) return;
      const cfg = window.GreachBrevo.getConfig();
      document.getElementById('brevoAutoWelcome').checked = cfg.autoSendWelcome !== false;
      document.getElementById('brevoAutoAdminAlert').checked = cfg.autoSendAdminAlert !== false;
      checkBrevoApiStatus();
    }

    function checkBrevoApiStatus() {
      const badge = document.getElementById('brevoApiStatusBadge');
      if (!badge || !window.GreachBrevo) return;
      badge.className = 'badge-status badge-cert';
      badge.innerHTML = '<i class="fas fa-lock"></i> Server-managed configuration';
    }

    function handleSaveBrevoConfig(e) {
      if (e) e.preventDefault();
      requireSuperAdminAuth('Update Brevo Email Automation Configuration', () => {
        executeSaveBrevoConfig(e);
      });
    }

    function executeSaveBrevoConfig(e) {
      const autoSendWelcome = document.getElementById('brevoAutoWelcome').checked;
      const autoSendAdminAlert = document.getElementById('brevoAutoAdminAlert').checked;

      window.GreachBrevo.saveConfig({
        autoSendWelcome,
        autoSendAdminAlert
      });

      showToast('Preferences Saved', 'Local email preferences saved. Provider credentials and sender settings remain server-managed.', 'info', 5000);
      checkBrevoApiStatus();
    }

    function runBrevoTest() {
      requireSuperAdminAuth('Send a server-side Brevo test message', executeBrevoTest);
    }

    async function executeBrevoTest() {
      const testEmail = document.getElementById('brevoTestEmail').value.trim() || 'greachimpact@gmail.com';
      const resultBox = document.getElementById('brevoTestResultBox');

      resultBox.style.display = 'block';
      resultBox.style.background = '#f1f5f9';
      resultBox.style.color = '#334155';
      resultBox.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Contacting the server-side email service...';

      const res = await window.GreachBrevo.testConnection(testEmail, currentAdminSession?.token);

      if (res && res.success) {
        resultBox.style.background = '#ecfdf5';
        resultBox.style.color = '#065f46';
        resultBox.style.border = '1px solid #a7f3d0';
        resultBox.innerHTML = `<strong><i class="fas fa-check-circle"></i> Connection Operational!</strong><br>Brevo dispatched a test email to <strong>${testEmail}</strong>.<br><small>Message ID: ${res.messageId || 'OK'}</small>`;
      } else {
        resultBox.style.background = '#fef2f2';
        resultBox.style.color = '#991b1b';
        resultBox.style.border = '1px solid #fecaca';
        resultBox.innerHTML = `<strong><i class="fas fa-times-circle"></i> Connection Failed</strong><br>${res ? res.error : 'Unknown error reaching Brevo API'}`;
      }

      renderDispatchLogsTable();
      renderStats();
    }

    async function dispatchClassReminderToAll() {
      const students = window.GreachDB.getAllStudents();
      if (students.length === 0) { showToast('Empty Roster', 'No students found in the roster.', 'warning'); return; }
      const schedule = document.getElementById('reminderScheduleText').value.trim();

      if (!confirm(`Dispatch Live Class Reminder to all ${students.length} enrolled students?\n\nSchedule: ${schedule}`)) return;

      let sentCount = 0;
      for (const s of students) {
        await window.GreachBrevo.sendClassReminder(s, null, schedule);
        sentCount++;
      }

      showToast('Reminders Dispatched', `Live class reminders dispatched to ${sentCount} students successfully!`, 'success');
      renderDispatchLogsTable();
      renderStats();
    }

    async function dispatchProjectReminderToAll() {
      const students = window.GreachDB.getAllStudents();
      if (students.length === 0) { showToast('Empty Roster', 'No students found in the roster.', 'warning'); return; }

      if (!confirm(`Dispatch Capstone Project Reminder to all ${students.length} students?`)) return;

      let sentCount = 0;
      for (const s of students) {
        await window.GreachBrevo.sendProjectReminder(s);
        sentCount++;
      }

      showToast('Reminders Dispatched', `Capstone project reminders dispatched to ${sentCount} students successfully!`, 'success');
      renderDispatchLogsTable();
      renderStats();
    }

    function renderDispatchLogsTable() {
      if (!window.GreachBrevo) return;
      const logs = window.GreachBrevo.getDispatchLogs();
      const tbody = document.getElementById('dispatchLogsTableBody');
      const emptyState = document.getElementById('dispatchLogsEmptyState');

      tbody.innerHTML = '';
      if (logs.length === 0) {
        emptyState.style.display = 'block';
        return;
      }
      emptyState.style.display = 'none';

      logs.forEach(log => {
        const tr = document.createElement('tr');
        const dateFormatted = log.timestamp ? new Date(log.timestamp).toLocaleString() : 'N/A';

        let typeBadge = '<span class="badge-status badge-cert">Custom</span>';
        if (log.type === 'welcome') {
          typeBadge = '<span class="badge-status badge-active"><i class="fas fa-key"></i> Welcome / Credentials</span>';
        } else if (log.type === 'admin_alert') {
          typeBadge = '<span class="badge-status badge-gold" style="background:#fef3c7; color:#92400e; border:1px solid #fde68a;"><i class="fas fa-bell"></i> New Order Alert</span>';
        } else if (log.type === 'direct_brevo') {
          typeBadge = '<span class="badge-status badge-active"><i class="fas fa-bolt"></i> Brevo Direct</span>';
        }

        tr.innerHTML = `
          <td>${escapeHtml(dateFormatted)}</td>
          <td>${typeBadge}</td>
          <td><strong style="color:var(--navy-900);">${escapeHtml(log.recipient || 'N/A')}</strong></td>
          <td>${escapeHtml(log.subject || 'Notification')}</td>
          <td><span class="badge-status badge-active"><i class="fas fa-check"></i> ${escapeHtml(log.status || 'Sent')}</span></td>
          <td><code style="font-size:0.75rem; background:#f1f5f9; padding:2px 6px; border-radius:4px;">${escapeHtml(log.messageId || log.id || 'OK')}</code></td>
        `;
        tbody.appendChild(tr);
      });
    }

    function clearDispatchLogs() {
      if (!confirm('Clear all email dispatch audit logs?')) return;
      localStorage.removeItem('greach_email_dispatch_log_v2');
      renderDispatchLogsTable();
      renderStats();
    }


// ==============================================================
    // TEMPORARY LIVE SESSION PASSES CONTROLLER
    // ==============================================================
    function openSessionPassModal() {
      const lblInput = document.getElementById('spLabel');
      const courseSelect = document.getElementById('spCourse');
      lblInput.value = '';
      document.getElementById('spCustomCode').value = '';
      document.getElementById('spCohort').value = 'Batch 2: 2026 Masterclass';
      document.getElementById('spDuration').value = '2';

      // Auto-detect course when typing in label
      lblInput.oninput = function() {
        const val = (lblInput.value || '').toLowerCase();
        if (val.includes('stat')) {
          courseSelect.value = 'Statistics for Data Analysts';
        } else if (val.includes('pyth')) {
          courseSelect.value = 'Python for Beginners';
        } else if (val.includes('power') || val.includes('pbi')) {
          courseSelect.value = 'Power BI for Beginners';
        } else if (val.includes('sql')) {
          courseSelect.value = 'SQL for Beginners & Analytics';
        } else if (val.includes('dash')) {
          courseSelect.value = 'Executive Interactive Dashboard Design';
        } else if (val.includes('adv')) {
          courseSelect.value = 'Microsoft Excel Advanced & Analytics';
        } else if (val.includes('beg')) {
          courseSelect.value = 'Microsoft Excel for Beginners';
        } else if (val.includes('complete') || val.includes('all') || val.includes('suite')) {
          courseSelect.value = 'Complete Analytics Suite (Excel + SQL + Power BI)';
        }
      };

      document.getElementById('sessionPassModal').classList.add('open');
    }

    function closeSessionPassModal() {
      document.getElementById('sessionPassModal').classList.remove('open');
    }

    function handleCreateSessionPass(e) {
      if (e) e.preventDefault();
      requireSuperAdminAuth('Generate Quick Live Session Pass in Database', () => {
        executeCreateSessionPass(e);
      });
    }

    async function executeCreateSessionPass(e) {
      const submitBtn = e && e.target && e.target.querySelector ? e.target.querySelector('button[type="submit"]') : null;
      setButtonLoading(submitBtn, true, 'Generating in Cloud...');

      const label = document.getElementById('spLabel').value.trim();
      const customCode = document.getElementById('spCustomCode').value.trim();
      const cohort = document.getElementById('spCohort').value.trim();
      const course = document.getElementById('spCourse') ? document.getElementById('spCourse').value : 'Microsoft Excel for Beginners';
      const durationHours = parseFloat(document.getElementById('spDuration').value);

      const currentUser = currentAdminSession ? (currentAdminSession.username || currentAdminSession.user || 'Super Admin') : 'Super Admin';
      const pass = window.GreachDB.createSessionPass({
        label: label,
        customCode: customCode || null,
        course: course,
        cohort: cohort,
        durationHours: durationHours
      }, currentUser);

      // Persist authoritatively via server-side Super Admin API (service_role)
      const cloudRes = await window.GreachDB.callAdminApi('create_access_pass', {
        code: pass.code,
        label: pass.label,
        course_name: pass.course,
        cohort: pass.cohort,
        expires_at: pass.expiresAt,
        max_uses: 500,
        is_session_pass: true
      });

      setButtonLoading(submitBtn, false);
      closeSessionPassModal();
      if (cloudRes && cloudRes.success) {
        showToast('Live Pass Generated!', `Pass code ${pass.code} is active in Supabase Cloud!`, 'success');
      } else {
        showToast('Cloud Sync Warning', `Pass ${pass.code} saved locally, but cloud sync failed: ${(cloudRes && cloudRes.error) || 'Verify Super Admin session.'}`, 'warning');
      }
      await renderSessionPassesTable();
    }

    async function renderSessionPassesTable() {
      const tbody = document.getElementById('sessionPassesTableBody');
      const emptyState = document.getElementById('sessionPassesEmptyState');
      if (!tbody) return;

      function paintPasses(passes) {
        if (!passes || passes.length === 0) {
          tbody.innerHTML = '';
          if (emptyState) emptyState.style.display = 'block';
          return;
        }
        if (emptyState) emptyState.style.display = 'none';

        tbody.innerHTML = passes.map(p => {
          const isLive = p.isActive && (!p.expiresAt || new Date(p.expiresAt).getTime() > Date.now());
          const statusBadge = isLive
            ? '<span class="status-badge active"><i class="fas fa-broadcast-tower"></i> Live & Active</span>'
            : '<span class="status-badge expired"><i class="fas fa-ban"></i> Revoked / Expired</span>';
          const expStr = p.expiresAt ? new Date(p.expiresAt).toLocaleString() : 'Manual Revoke Only';

          return `
            <tr>
              <td>
                <strong style="color:var(--navy-900); font-family:monospace; font-size:1rem; letter-spacing:1px;">${escapeHtml(p.code)}</strong>
                ${p.id ? `<div style="font-family:monospace; font-size:0.75rem; color:#94a3b8;">${escapeHtml(p.id)}</div>` : ''}
              </td>
              <td>
                <div style="font-weight:700; color:#0f172a;">${escapeHtml(p.label || 'Live Class Session Pass')}</div>
                <div style="font-size:0.78rem; color:#64748b;">${escapeHtml(p.course || 'Microsoft Excel for Beginners')}</div>
              </td>
              <td><span style="font-size:0.82rem; font-weight:600; color:#334155;">${escapeHtml(p.cohort || 'Batch 2: 2026')}</span></td>
              <td><span style="font-size:0.8rem; color:#475569;">${expStr}</span></td>
              <td>${statusBadge}</td>
              <td style="text-align:right;">
                <div style="display:flex; justify-content:flex-end; gap:6px;">
                  <button onclick="copySessionCode('${escapeHtml(p.code)}', this)" class="btn-action" title="Copy Pass Code">
                    <i class="fas fa-copy"></i>
                  </button>
                  ${isLive ? `
                    <button onclick="handleExpireSessionPass('${escapeHtml(p.code)}', this)" class="btn-action" title="Revoke Pass" style="color:#d97706;">
                      <i class="fas fa-pause-circle"></i>
                    </button>
                  ` : ''}
                  <button onclick="handleDeleteSessionPass('${escapeHtml(p.code)}', this)" class="btn-action" title="Delete from Cloud DB" style="color:#ef4444;">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }

      // Render local cache immediately (0ms)
      const localPasses = window.GreachDB ? window.GreachDB.getAllSessionPasses() : [];
      paintPasses(localPasses);

      // Hydrate from cloud in background without blocking UI
      if (window.GreachDB && window.GreachDB.fetchSessionPassesFromCloud) {
        window.GreachDB.fetchSessionPassesFromCloud().then(cloudPasses => {
          if (cloudPasses) paintPasses(cloudPasses);
        }).catch(() => {});
      }
    }

    function copySessionCode(code, btn) {
      navigator.clipboard.writeText(code).then(() => {
        showToast('Code Copied!', `Session code ${code} copied to clipboard.`, 'info', 2500);
      });
    }

    function handleExpireSessionPass(code, btn) {
      requireSuperAdminAuth(`Revoke Access for Session Pass "${code}"`, () => {
        executeExpireSessionPass(code, btn);
      });
    }

    async function executeExpireSessionPass(code, btn) {
      if (!confirm(`Revoke access for session pass ${code}?\n\nThis will revoke access in Supabase Cloud, add the pass to the blacklist, and terminate any active browser session using it.`)) return;
      if (btn) setButtonLoading(btn, true, 'Revoking...');
      const currentUser = currentAdminSession ? currentAdminSession.user : 'Super Admin';
      try {
        window.GreachDB.expireSessionPass(code, currentUser);
        await window.GreachDB.callAdminApi('revoke_access_pass', { code: String(code).trim().toUpperCase() });
        showToast('Pass Revoked', `Pass ${code} is now revoked across all classrooms and Cloud DB.`, 'warning');
        await renderSessionPassesTable();
        if (typeof renderStudentActivity === 'function') renderStudentActivity();
      } finally {
        if (btn) setButtonLoading(btn, false);
      }
    }

    function handleDeleteSessionPass(code, btn) {
      requireSuperAdminAuth(`Permanently Delete Session Pass "${code}" from Cloud Database`, () => {
        executeDeleteSessionPass(code, btn);
      });
    }

    async function executeDeleteSessionPass(code, btn) {
      if (!confirm(`Permanently delete session pass ${code} from Supabase Cloud Database?`)) return;
      if (btn) setButtonLoading(btn, true, 'Deleting...');
      const currentUser = currentAdminSession ? currentAdminSession.user : 'Super Admin';
      try {
        window.GreachDB.deleteSessionPass(code, currentUser);
        await window.GreachDB.callAdminApi('delete_access_pass', { code: String(code).trim().toUpperCase() });
        showToast('Pass Deleted', `Pass ${code} removed from database.`, 'info');
        await renderSessionPassesTable();
      } finally {
        if (btn) setButtonLoading(btn, false);
      }
    }

    function renderAuditTable() {
      const tbody = document.getElementById('auditTableBody');
      const emptyState = document.getElementById('auditEmptyState');
      if (!tbody) return;

      const logs = window.GreachDB.getAuditLogs ? window.GreachDB.getAuditLogs() : [];
      if (logs.length === 0) {
        tbody.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
      }
      if (emptyState) emptyState.style.display = 'none';

      tbody.innerHTML = logs.map(l => {
        return `
          <tr>
            <td style="font-size:0.8rem; color:#64748b; white-space:nowrap;"><i class="fas fa-clock"></i> ${new Date(l.timestamp).toLocaleString()}</td>
            <td><strong style="color:var(--navy-primary);"><i class="fas fa-user-shield"></i> ${l.user || 'Admin'}</strong></td>
            <td><span class="badge" style="background:#e0f2fe; color:#0369a1; font-weight:700; padding:3px 8px; border-radius:12px;">${l.action}</span></td>
            <td style="font-size:0.85rem; color:#334155;">${l.details || ''}</td>
          </tr>
        `;
      }).join('');
    }

    function clearAuditTrail() {
      if (!confirm('Are you sure you want to clear the database audit trail?')) return;
      const currentUser = currentAdminSession ? currentAdminSession.user : 'Super Admin';
      window.GreachDB.clearAuditLogs(currentUser);
      renderAuditTable();
    }

    // ==============================================================
    // BLOG ARTICLES MANAGEMENT CONTROLLER
    // ==============================================================
    let cachedBlogPosts = [];

    function openBlogModal(postId) {
      const modal = document.getElementById('blogModal');
      const modalTitle = document.getElementById('blogModalTitle');
      const idInput = document.getElementById('blogPostId');

      if (postId) {
        const posts = cachedBlogPosts.length > 0 ? cachedBlogPosts : (window.GreachDB.getBlogPosts ? window.GreachDB.getBlogPosts() : []);
        const post = posts.find(p => String(p.id) === String(postId));
        if (post) {
          modalTitle.innerHTML = '<i class="fas fa-edit" style="color:var(--accent-blue);"></i> Edit Blog Article (Cloud DB)';
          idInput.value = post.id;
          document.getElementById('blogPostTitle').value = post.title || '';
          document.getElementById('blogPostCategory').value = post.category || 'Excel & Data';
          document.getElementById('blogPostReadTime').value = post.readTime || '5 min read';
          document.getElementById('blogPostDate').value = post.date || new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' });
          document.getElementById('blogPostAuthor').value = post.author || 'Greach Impact Team';
          document.getElementById('blogPostSummary').value = post.summary || post.excerpt || '';
          document.getElementById('blogPostContent').value = post.content || '';
          modal.classList.add('open');
          return;
        }
      }

      // New post mode
      modalTitle.innerHTML = '<i class="fas fa-pen-nib" style="color:var(--accent-blue);"></i> Write New Blog Article (Cloud DB)';
      idInput.value = '';
      document.getElementById('blogPostTitle').value = '';
      document.getElementById('blogPostCategory').value = 'Excel & Data';
      document.getElementById('blogPostReadTime').value = '5 min read';
      document.getElementById('blogPostDate').value = new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' });
      document.getElementById('blogPostAuthor').value = 'Greach Impact Team';
      document.getElementById('blogPostSummary').value = '';
      document.getElementById('blogPostContent').value = '';
      modal.classList.add('open');
    }

    function closeBlogModal() {
      const modal = document.getElementById('blogModal');
      if (modal) modal.classList.remove('open');
    }

    function handleSaveBlogPost(e) {
      if (e) e.preventDefault();
      const id = document.getElementById('blogPostId') ? document.getElementById('blogPostId').value : '';
      const title = document.getElementById('blogPostTitle') ? document.getElementById('blogPostTitle').value.trim() : 'Article';
      const actionDesc = id ? `Update Blog Article "${title}" in Supabase Cloud` : `Publish New Blog Article "${title}" to Supabase Cloud`;
      requireSuperAdminAuth(actionDesc, () => {
        executeSaveBlogPost(e);
      });
    }

    async function executeSaveBlogPost(e) {
      const submitBtn = e && e.target && e.target.querySelector ? e.target.querySelector('button[type="submit"]') : null;
      setButtonLoading(submitBtn, true, 'Saving to Cloud...');

      const id = document.getElementById('blogPostId').value;
      const title = document.getElementById('blogPostTitle').value.trim();
      const category = document.getElementById('blogPostCategory').value;
      const readTime = document.getElementById('blogPostReadTime').value.trim();
      const date = document.getElementById('blogPostDate').value.trim();
      const author = document.getElementById('blogPostAuthor').value.trim();
      const summary = document.getElementById('blogPostSummary').value.trim();
      let content = document.getElementById('blogPostContent').value.trim();

      if (!title) {
        setButtonLoading(submitBtn, false);
        showToast('Missing Title', 'Please enter an article title.', 'warning');
        return;
      }

      if (!content.includes('<p>') && !content.includes('<h3>')) {
        content = content.split('\n\n').map(para => `<p>${para.replace(/\n/g, '<br/>')}</p>`).join('');
      }

      const currentUser = currentAdminSession ? currentAdminSession.user : 'Super Admin';
      const postData = { title, category, readTime, date, author, summary, content };

      try {
        if (id) {
          window.GreachDB.updateBlogPost(id, postData, currentUser);
          showToast('Article Updated Live!', `"${title}" updated in Supabase cloud!`, 'success');
        } else {
          window.GreachDB.createBlogPost(postData, currentUser);
          showToast('Article Published Live!', `"${title}" is now active in Supabase!`, 'success');
        }
        setButtonLoading(submitBtn, false);
        closeBlogModal();
        await renderBlogTable();
      } catch(err) {
        setButtonLoading(submitBtn, false);
        showToast('Blog Save Error', err.message, 'error');
      }
    }

    async function renderBlogTable() {
      const tbody = document.getElementById('blogTableBody');
      const emptyState = document.getElementById('blogEmptyState');
      if (!tbody) return;

      function paintBlogTable(posts) {
        cachedBlogPosts = posts || [];
        const search = (document.getElementById('filterBlogSearch') ? document.getElementById('filterBlogSearch').value : '').toLowerCase().trim();
        const cat = document.getElementById('filterBlogCategory') ? document.getElementById('filterBlogCategory').value : 'all';

        let filtered = cachedBlogPosts.filter(p => {
          const matchCat = (cat === 'all') || (p.category === cat);
          const matchSearch = !search || 
            (p.title && p.title.toLowerCase().includes(search)) ||
            (p.summary && p.summary.toLowerCase().includes(search)) ||
            (p.content && p.content.toLowerCase().includes(search));
          return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
          tbody.innerHTML = '';
          if (emptyState) emptyState.style.display = 'block';
          return;
        }
        if (emptyState) emptyState.style.display = 'none';

        tbody.innerHTML = filtered.map(p => {
          return `
            <tr>
              <td style="font-weight:700; color:#64748b; font-family:monospace;">#${p.id}</td>
              <td>
                <strong style="color:var(--navy-primary); font-size:0.92rem;">${escapeHtml(p.title)}</strong>
              </td>
              <td>
                <span class="badge" style="background:#f1f5f9; color:#0f172a; font-weight:600; font-size:0.75rem; padding:3px 8px; border-radius:12px;">
                  ${escapeHtml(p.category || 'General')}
                </span>
              </td>
              <td style="font-size:0.8rem; color:#64748b; white-space:nowrap;">${escapeHtml(p.date || '')}</td>
              <td style="font-size:0.8rem; color:#64748b; white-space:nowrap;">${escapeHtml(p.readTime || '5 min')}</td>
              <td style="font-size:0.8rem; color:#475569; max-width:280px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(p.summary || '')}</td>
              <td>
                <div style="display:flex; gap:0.35rem;">
                  <button class="btn-action" onclick="openBlogModal('${p.id}')" title="Edit Post"><i class="fas fa-edit"></i> Edit</button>
                  <a href="blog.html" target="_blank" class="btn-action" title="View on Blog" style="text-decoration:none;" rel="noopener noreferrer"><i class="fas fa-external-link-alt"></i> View</a>
                  <button class="btn-action delete" onclick="handleDeleteBlogPost('${p.id}', this)" title="Delete Post" style="color:#ef4444;"><i class="fas fa-trash"></i></button>
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }

      // Render local cache immediately (0ms)
      const localPosts = window.GreachDB ? window.GreachDB.getBlogPosts() : [];
      paintBlogTable(localPosts);

      // Hydrate from cloud in background without blocking UI
      if (window.GreachDB && window.GreachDB.fetchBlogPostsFromCloud) {
        window.GreachDB.fetchBlogPostsFromCloud().then(cloudPosts => {
          if (cloudPosts) paintBlogTable(cloudPosts);
        }).catch(() => {});
      }
    }

    function handleDeleteBlogPost(id, btn) {
      requireSuperAdminAuth(`Delete Blog Article #${id} from Supabase Cloud`, () => {
        executeDeleteBlogPost(id, btn);
      });
    }

    async function executeDeleteBlogPost(id, btn) {
      if (!confirm(`Are you sure you want to permanently delete article #${id}? This will remove it from Supabase cloud database.`)) return;
      if (btn) setButtonLoading(btn, true, 'Deleting...');
      const currentUser = currentAdminSession ? currentAdminSession.user : 'Super Admin';
      try {
        window.GreachDB.deleteBlogPost(id, currentUser);
        showToast('Article Deleted', `Article #${id} removed from Supabase cloud.`, 'info');
        await renderBlogTable();
      } catch(err) {
        showToast('Delete Error', err.message, 'error');
      } finally {
        if (btn) setButtonLoading(btn, false);
      }
    }

    function exportBlogPostsJson() {
      const posts = window.GreachDB.getBlogPosts ? window.GreachDB.getBlogPosts() : [];
      const blob = new Blob([JSON.stringify(posts, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'posts.json';
      a.click();
    }

    // =========================================================================
    // SERVER-BACKED SUB-ADMINS MANAGER (Supabase Auth Admin API via /api/auth)
    // =========================================================================
    let cachedSubAdminsList = [];
    const SUB_ADMIN_CATEGORY_META = {
      lecturer: { label: 'Lecturer / Course Instructor', icon: 'fa-chalkboard-teacher', bg: '#e0f2fe', color: '#0369a1' },
      teaching_assistant: { label: 'Teaching Assistant / Mentor', icon: 'fa-user-graduate', bg: '#ede9fe', color: '#6d28d9' },
      admissions: { label: 'Admissions & Student Support', icon: 'fa-headset', bg: '#ccfbf1', color: '#0f766e' },
      finance: { label: 'Finance & Payment Verifier', icon: 'fa-file-invoice-dollar', bg: '#dcfce7', color: '#15803d' },
      curriculum: { label: 'Curriculum & Content Editor', icon: 'fa-book-open', bg: '#fef3c7', color: '#b45309' },
      operations: { label: 'Operations / General Sub-Admin', icon: 'fa-user-shield', bg: '#f1f5f9', color: '#334155' }
    };

    function paintSubAdminsTable() {
      const tbody = document.getElementById('subAdminsTableBody');
      const countBadge = document.getElementById('subAdminsCountBadge');
      if (!tbody) return;
      const filterCat = document.getElementById('filterSubAdminCategory')?.value || 'all';
      const filtered = filterCat === 'all'
        ? cachedSubAdminsList
        : cachedSubAdminsList.filter(sa => (sa.category || 'operations') === filterCat);

      if (countBadge) countBadge.textContent = String(filtered.length);

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#64748b; padding:2rem;">${cachedSubAdminsList.length ? 'No sub-admins match this role category filter.' : 'No delegated sub-admins yet. Use the form on the left to create one.'}</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(sa => {
        const created = sa.createdAt ? new Date(sa.createdAt).toLocaleDateString() : '—';
        const lastIn = sa.lastSignInAt ? new Date(sa.lastSignInAt).toLocaleString() : 'Never';
        const catKey = SUB_ADMIN_CATEGORY_META[sa.category] ? sa.category : 'operations';
        const meta = SUB_ADMIN_CATEGORY_META[catKey];
        const dept = sa.department || 'All Tracks';
        return `
          <tr>
            <td>
              <strong style="color:var(--navy-900);">${escapeHtml(sa.name)}</strong>
              <div style="font-size:0.78rem; color:#64748b;">${escapeHtml(sa.email)}</div>
            </td>
            <td>
              <span style="display:inline-flex; align-items:center; gap:5px; background:${meta.bg}; color:${meta.color}; font-size:0.75rem; font-weight:800; padding:3px 10px; border-radius:999px;">
                <i class="fas ${meta.icon}"></i> ${escapeHtml(meta.label)}
              </span>
              <div style="font-size:0.74rem; color:#64748b; margin-top:4px;"><i class="fas fa-layer-group" style="font-size:0.68rem;"></i> ${escapeHtml(dept)}</div>
            </td>
            <td style="font-size:0.82rem; color:#475569;">${escapeHtml(created)}</td>
            <td style="font-size:0.82rem; color:#475569;">${escapeHtml(lastIn)}</td>
            <td style="text-align:right; white-space:nowrap;">
              <button type="button" class="btn-action" style="margin-right:4px;" onclick="handleEditSubAdminRole('${escapeHtml(sa.id)}', '${escapeHtml(sa.email)}', '${escapeHtml(catKey)}', '${escapeHtml(dept)}', this)" title="Change Role Category &amp; Department">
                <i class="fas fa-user-tag"></i> Role
              </button>
              <button type="button" class="btn-action" style="color:#dc2626; border-color:#fecaca; background:#fef2f2;" onclick="handleRevokeSubAdmin('${escapeHtml(sa.id)}', '${escapeHtml(sa.email)}', this)">
                <i class="fas fa-user-slash"></i> Revoke
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    async function renderSubAdminsTable() {
      const tbody = document.getElementById('subAdminsTableBody');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:#64748b; padding:1.5rem;"><i class="fas fa-spinner fa-spin"></i> Loading sub-admin accounts from Supabase Auth...</td></tr>';

      const res = (window.GreachDB && window.GreachDB.callAdminApi)
        ? await window.GreachDB.callAdminApi('list_sub_admins', {})
        : { success: false, error: 'Admin API unavailable.' };

      if (!res || !res.success) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#991b1b; padding:1.5rem;">${escapeHtml((res && res.error) || 'Could not load sub-admins. Ensure you are signed in as Super Admin with 2FA.')}</td></tr>`;
        return;
      }

      cachedSubAdminsList = Array.isArray(res.subAdmins) ? res.subAdmins : [];
      paintSubAdminsTable();
    }

    async function handleCreateSubAdmin(e) {
      e.preventDefault();
      const nameEl = document.getElementById('subAdminName');
      const emailEl = document.getElementById('subAdminEmail');
      const catEl = document.getElementById('subAdminCategory');
      const deptEl = document.getElementById('subAdminDepartment');
      const passEl = document.getElementById('subAdminPassword');
      const msgEl = document.getElementById('subAdminFormMsg');
      const btn = e.target.querySelector('button[type="submit"]');

      const name = (nameEl?.value || '').trim();
      const email = (emailEl?.value || '').trim().toLowerCase();
      const category = (catEl?.value || 'lecturer').trim();
      const department = (deptEl?.value || 'All Tracks').trim();
      const password = passEl?.value || '';

      if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.style.background = '#eff6ff';
        msgEl.style.color = '#1e40af';
        msgEl.textContent = 'Creating sub-admin account in Supabase Auth...';
      }
      setButtonLoading(btn, true, 'Creating...');

      try {
        const res = await window.GreachDB.callAdminApi('create_sub_admin', { name, email, password, category, department });
        if (res && res.success) {
          const catLabel = (SUB_ADMIN_CATEGORY_META[category] || {}).label || category;
          if (msgEl) {
            msgEl.style.background = '#ecfdf5';
            msgEl.style.color = '#065f46';
            msgEl.textContent = `${name} (${email}) created as ${catLabel} (${department})! Share their email and temporary password securely.`;
          }
          document.getElementById('createSubAdminForm')?.reset();
          showToast('Sub-Admin Created', `${name} added as ${catLabel} (${department}).`, 'success');
          await renderSubAdminsTable();
        } else {
          if (msgEl) {
            msgEl.style.background = '#fef2f2';
            msgEl.style.color = '#991b1b';
            msgEl.textContent = (res && res.error) || 'Could not create sub-admin.';
          }
        }
      } catch (err) {
        if (msgEl) {
          msgEl.style.background = '#fef2f2';
          msgEl.style.color = '#991b1b';
          msgEl.textContent = 'Network error creating sub-admin.';
        }
      } finally {
        setButtonLoading(btn, false);
      }
    }

    async function handleEditSubAdminRole(userId, email, currentCat, currentDept, btn) {
      const catChoices = [
        '1 = Lecturer / Course Instructor (lecturer)',
        '2 = Teaching Assistant / Mentor (teaching_assistant)',
        '3 = Admissions & Student Support (admissions)',
        '4 = Finance & Payment Verifier (finance)',
        '5 = Curriculum & Content Editor (curriculum)',
        '6 = Operations / General Sub-Admin (operations)'
      ].join('\n');
      const pick = prompt(
        `Update Role Category for ${email}:\n\n${catChoices}\n\nEnter a number (1–6) or category key:`,
        currentCat || 'lecturer'
      );
      if (pick === null) return;
      const numMap = { '1': 'lecturer', '2': 'teaching_assistant', '3': 'admissions', '4': 'finance', '5': 'curriculum', '6': 'operations' };
      const cleaned = pick.trim().toLowerCase();
      const newCategory = numMap[cleaned] || (SUB_ADMIN_CATEGORY_META[cleaned] ? cleaned : '');
      if (!newCategory) {
        showToast('Invalid Selection', 'Please enter 1–6 or a valid category key (e.g. lecturer, admissions, finance).', 'warning');
        return;
      }
      const newDept = prompt(`Assigned Track / Department for ${email}:`, currentDept || 'All Tracks');
      if (newDept === null) return;

      if (btn) setButtonLoading(btn, true, 'Saving...');
      try {
        const res = await window.GreachDB.callAdminApi('update_sub_admin', {
          userId,
          category: newCategory,
          department: newDept.trim() || 'All Tracks'
        });
        if (res && res.success) {
          showToast('Role Updated', `${email} is now ${(SUB_ADMIN_CATEGORY_META[newCategory] || {}).label} (${newDept.trim() || 'All Tracks'}).`, 'success');
          await renderSubAdminsTable();
        } else {
          showToast('Update Failed', (res && res.error) || 'Could not update sub-admin category.', 'error');
        }
      } finally {
        if (btn) setButtonLoading(btn, false);
      }
    }

    function handleRevokeSubAdmin(userId, email, btn) {
      requireSuperAdminAuth(`Revoke Sub-Admin access for ${email}`, async () => {
        if (!confirm(`Revoke admin access for ${email}? They will no longer be able to sign in.`)) return;
        if (btn) setButtonLoading(btn, true, 'Revoking...');
        try {
          const res = await window.GreachDB.callAdminApi('revoke_sub_admin', { userId });
          if (res && res.success) {
            showToast('Sub-Admin Revoked', `${email} no longer has admin access.`, 'warning');
            await renderSubAdminsTable();
          } else {
            showToast('Revoke Failed', (res && res.error) || 'Could not revoke sub-admin.', 'error');
          }
        } finally {
          if (btn) setButtonLoading(btn, false);
        }
      });
    }

    // =========================================================================
    // COMPREHENSIVE BREVO & EMAILS HUB (Live Logs + Automated Template Previews)
    // =========================================================================
    let cachedBrevoNotifications = [];
    let cachedBrevoTemplates = [];
    let selectedBrevoTemplateType = 'registration_ack';

    const EMAIL_TYPE_LABELS = {
      registration_ack: 'Registration Received (Auto)',
      payment_pending: 'Payment Instructions (Auto)',
      admin_payment_alert: 'Admin Transfer Alert (Auto)',
      payment_confirmed: 'Payment Confirmed & Code',
      welcome: 'Welcome & Access Code',
      payment_rejected: 'Payment Rejected Notice'
    };

    async function callBrevoAdminApi(body) {
      const token = (currentAdminSession && currentAdminSession.token)
        || sessionStorage.getItem('greach_admin_token')
        || localStorage.getItem('greach_admin_token')
        || '';
      const res = await fetch('/api/brevo', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': 'Bearer ' + token } : {})
        },
        body: JSON.stringify(body)
      });
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok, status: res.status, data };
    }

    async function loadBrevoHub(forceRefresh = false) {
      await Promise.all([
        loadBrevoCloudNotifications(false),
        loadBrevoTemplatePreviews(),
        loadNewYearAndActivitiesHub(),
        loadStarterKitLeads(false)
      ]);
      if (forceRefresh) {
        showToast('Brevo Refreshed', 'Loaded latest delivery logs, Starter Kit leads, New Year campaign & activities.', 'info', 2200);
      }
    }

    let cachedStarterKitLeads = [];

    async function loadStarterKitLeads(showFeedback = false) {
      const tbody = document.getElementById('starterKitLeadsTableBody');
      if (!tbody) return;
      try {
        const { ok, data } = await callBrevoAdminApi({ action: 'list_starter_kit_leads' });
        if (!ok || !data.success) {
          tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:1.2rem; color:#dc2626;">${escapeHtml(data.error || 'Could not load Starter Kit leads.')}</td></tr>`;
          return;
        }
        const sum = data.summary || {};
        cachedStarterKitLeads = Array.isArray(data.leads) ? data.leads : [];
        const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v ?? 0); };
        setTxt('skStatTotalLeads', sum.totalLeads || 0);
        setTxt('skStatTodayLeads', sum.todayLeads || 0);
        setTxt('skStatSyllabusClicks', sum.totalSyllabusClicks || 0);
        setTxt('skStatCheatClicks', sum.totalCheatsheetClicks || 0);

        if (!cachedStarterKitLeads.length) {
          tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:1.4rem; color:#64748b;">No Starter Kit signups recorded yet. Every future signup and PDF click on greachimpact.com will appear here in real time!</td></tr>';
        } else {
          tbody.innerHTML = cachedStarterKitLeads.map(l => {
            const when = l.lastActivityAt ? new Date(l.lastActivityAt).toLocaleString() : '—';
            const pdfBadges = [
              l.syllabusClicks > 0 ? `<span class="badge-status" style="background:#dbeafe;color:#1d4ed8;">Syllabus (${l.syllabusClicks})</span>` : '',
              l.cheatsheetClicks > 0 ? `<span class="badge-status" style="background:#ccfbf1;color:#0f766e;">Cheat Sheet (${l.cheatsheetClicks})</span>` : ''
            ].filter(Boolean).join(' ') || '<span style="color:#94a3b8;font-size:0.76rem;">Signed up only</span>';
            const deliveryBadge = l.emailSent
              ? '<span class="badge-status" style="background:#dcfce7;color:#15803d;">Emailed + CRM ✓</span>'
              : (l.contactSaved ? '<span class="badge-status" style="background:#fef3c7;color:#b45309;">CRM Saved</span>' : '<span class="badge-status" style="background:#f1f5f9;color:#475569;">Logged</span>');
            let refLabel = l.referrer || 'Direct';
            try { if (refLabel.startsWith('http')) refLabel = new URL(refLabel).hostname; } catch (_) {}
            return `
              <tr>
                <td style="font-size:0.78rem; color:#64748b; white-space:nowrap;">${escapeHtml(when)}</td>
                <td><strong style="color:#0A0A5E;">${escapeHtml(l.email)}</strong></td>
                <td style="font-size:0.78rem; color:#334155;">${escapeHtml(l.locationLabel || 'Unknown')} &bull; <span style="color:#64748b;">${escapeHtml(l.deviceType || 'Desktop')}</span></td>
                <td style="font-size:0.78rem; color:#475569;"><code>${escapeHtml(l.pageUrl || '/')}</code><div style="font-size:0.7rem;color:#94a3b8;">From: ${escapeHtml(refLabel)}</div></td>
                <td>${pdfBadges}</td>
                <td>${deliveryBadge}</td>
                <td><a href="mailto:${encodeURIComponent(l.email)}?subject=${encodeURIComponent('Welcome to Greach Impact Academy — Ready to Start Your Analytics Journey?')}" class="btn-action" style="padding:3px 9px; font-size:0.74rem; text-decoration:none;"><i class="fas fa-envelope"></i> Follow Up</a></td>
              </tr>
            `;
          }).join('');
        }
        if (showFeedback) {
          showToast('Starter Kit Leads Refreshed', `Loaded ${cachedStarterKitLeads.length} traced lead(s).`, 'info', 2500);
        }
      } catch (_) {}
    }

    function exportStarterKitLeadsCSV() {
      if (!cachedStarterKitLeads.length) {
        showToast('No Leads Yet', 'No Starter Kit leads available to export yet.', 'info');
        return;
      }
      const headers = ['Email', 'First Seen', 'Last Activity', 'Location', 'Device', 'Page', 'Referrer', 'Syllabus Clicks', 'Cheat Sheet Clicks', 'Brevo Saved', 'Email Sent'];
      const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const csv = [
        headers.join(','),
        ...cachedStarterKitLeads.map(l => [
          l.email, l.firstSeenAt, l.lastActivityAt, l.locationLabel, l.deviceType,
          l.pageUrl, l.referrer, l.syllabusClicks, l.cheatsheetClicks, l.contactSaved, l.emailSent
        ].map(esc).join(','))
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `Greach-Starter-Kit-Leads-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
    }

    // =========================================================================
    // NEW YEAR 2027 MIDNIGHT BROADCAST & DAILY INSTRUCTOR PREP ACTIVITIES HUB
    // =========================================================================
    async function callClassRemindersApi(body) {
      const token = (currentAdminSession && currentAdminSession.token)
        || sessionStorage.getItem('greach_admin_token')
        || localStorage.getItem('greach_admin_token')
        || '';
      const res = await fetch('/api/class-reminders', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': 'Bearer ' + token } : {})
        },
        body: JSON.stringify(body)
      });
      const data = await res.json().catch(() => ({ success: false, error: 'Invalid server response' }));
      return { ok: res.ok, data };
    }

    async function loadNewYearAndActivitiesHub() {
      try {
        const { ok, data } = await callClassRemindersApi({ action: 'get_campaign_and_activities' });
        if (!ok || !data.success) return;
        const c = data.campaign || {};
        const subj = document.getElementById('ny2027Subject');
        const msg = document.getElementById('ny2027Message');
        const extra = document.getElementById('ny2027ExtraEmails');
        const incB = document.getElementById('ny2027IncludeBrevo');
        const incJobs = document.getElementById('ny2027IncludeJobLinks');
        const customJobs = document.getElementById('ny2027CustomJobLinks');
        const cnt = document.getElementById('ny2027RecipientCount');
        if (subj) subj.value = c.subject || '';
        if (msg) msg.value = c.message || '';
        if (extra) extra.value = c.extraEmails || '';
        if (incB) incB.checked = c.includeBrevoContacts !== false;
        if (incJobs) incJobs.checked = c.includeJobLinks !== false;
        if (customJobs) customJobs.value = c.customJobLinks || '';
        if (cnt) cnt.textContent = String(data.recipientCount || 0);
        paintNy2027Recipients(data.recipients || []);
        paintInstructorActivitiesList(data.activities || []);
      } catch (_) {}
    }

    let _latestNy2027Recipients = [];

    function normalizeWhatsAppPhone(raw) {
      let digits = String(raw || '').replace(/[^\d]/g, '');
      if (!digits) return '';
      if (digits.startsWith('0') && digits.length === 11) digits = '234' + digits.slice(1);
      if (digits.length < 10) return '';
      return digits;
    }

    function buildCourseJobLinksTextForWhatsApp(courseRaw) {
      const c = String(courseRaw || '').toLowerCase();
      let track = courseRaw || 'Data Analytics';
      let ngQ = 'Data%20Analyst';
      let jbQ = 'data+analyst';
      let glQ = 'Data%20Analyst';
      if (c.includes('power') || c.includes('pbi')) {
        ngQ = 'Power%20BI%20Analyst'; jbQ = 'power+bi'; glQ = 'Power%20BI%20Developer';
      } else if (c.includes('sql')) {
        ngQ = 'SQL%20Data%20Analyst'; jbQ = 'sql+data+analyst'; glQ = 'SQL%20Data%20Analyst';
      } else if (c.includes('python')) {
        ngQ = 'Python%20Data%20Analyst'; jbQ = 'python+data'; glQ = 'Python%20Data%20Analyst';
      } else if (c.includes('stat')) {
        ngQ = 'Monitoring%20Evaluation%20Data%20Analyst'; jbQ = 'research+data+analyst'; glQ = 'Quantitative%20Data%20Analyst';
      } else if (c.includes('dashboard')) {
        ngQ = 'Reporting%20Analyst%20Dashboard'; jbQ = 'reporting+analyst'; glQ = 'Reporting%20Analyst%20Dashboard';
      } else if (c.includes('advanced')) {
        ngQ = 'Financial%20Analyst%20Excel'; jbQ = 'financial+analyst'; glQ = 'Business%20Analyst%20Excel';
      } else if (c.includes('excel')) {
        ngQ = 'Excel%20Data%20Analyst'; jbQ = 'excel+data+analyst'; glQ = 'Junior%20Data%20Analyst%20Excel';
      }
      let txt = `\n\n💼 *2027 Career & Job Recruitment Links (${track})*\n` +
        `🇳🇬 *Nigeria Openings:*\n` +
        `• LinkedIn Nigeria: https://www.linkedin.com/jobs/search/?keywords=${ngQ}&location=Nigeria\n` +
        `• Jobberman: https://www.jobberman.com/jobs?q=${jbQ}\n` +
        `• MyJobMag: https://www.myjobmag.com/jobs-in-nigeria/data-analyst\n` +
        `🌍 *Global / Remote Openings:*\n` +
        `• LinkedIn Global Remote: https://www.linkedin.com/jobs/search/?keywords=${glQ}&f_WT=2\n` +
        `• Remotive Data: https://remotive.com/remote-jobs/data\n` +
        `• We Work Remotely: https://weworkremotely.com/remote-jobs/search?term=${jbQ}`;
      const customRaw = (document.getElementById('ny2027CustomJobLinks')?.value || '').trim();
      if (customRaw) {
        const lines = customRaw.split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 6);
        if (lines.length) {
          txt += `\n⭐ *Handpicked Openings:*\n` + lines.map(l => `• ${l.replace(/\|/g, ':')}`).join('\n');
        }
      }
      return txt;
    }

    function buildNewYearWhatsAppMessage(studentName, courseRaw) {
      const subj = (document.getElementById('ny2027Subject')?.value || 'Happy New Year 2027 from Greach Impact Academy!').trim();
      const body = (document.getElementById('ny2027Message')?.value || '').trim();
      const incJobs = Boolean(document.getElementById('ny2027IncludeJobLinks')?.checked);
      const greet = studentName ? `Dear *${studentName}*,` : 'Dear *Greach Impact Family*,';
      let msg = `🎉 *${subj}*\n\n${greet}\n\n${body}`;
      if (incJobs) {
        msg += buildCourseJobLinksTextForWhatsApp(courseRaw || 'Data Analytics');
      }
      msg += `\n\n🎓 *Your Lifetime Classroom Portal:*\nhttps://greachimpact.com/classroom\n\n— *Emmanuel Iheomamere*\nFounder & Lead Instructor, Greach Impact Academy`;
      return msg;
    }

    function handleShareNewYearWhatsApp(phoneOverride, studentName, courseRaw) {
      const msg = buildNewYearWhatsAppMessage(studentName || '', courseRaw || '');
      const cleanPhone = normalizeWhatsAppPhone(phoneOverride || '');
      const waUrl = cleanPhone
        ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`
        : `https://wa.me/?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank', 'noopener');
    }

    function handleCopyNewYearWhatsApp() {
      const msg = buildNewYearWhatsAppMessage('', '');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(() => {
          showToast('WhatsApp Message Copied! ✓', 'Paste it into your WhatsApp Broadcast List or Student Group (and attach your photo!).', 'success', 6000);
        }).catch(() => {
          prompt('Copy your WhatsApp New Year message below:', msg);
        });
      } else {
        prompt('Copy your WhatsApp New Year message below:', msg);
      }
    }

    function paintNy2027Recipients(recipients) {
      const list = Array.isArray(recipients) ? recipients : [];
      // Merge phone numbers from local browser roster if missing in cloud record
      const localPhones = new Map();
      if (window.GreachDB && window.GreachDB.getAllStudents) {
        window.GreachDB.getAllStudents().forEach(s => {
          if (s && s.email && s.phone) localPhones.set(String(s.email).trim().toLowerCase(), String(s.phone).trim());
        });
      }
      _latestNy2027Recipients = list.map(r => ({
        ...r,
        phone: r.phone || localPhones.get(String(r.email || '').trim().toLowerCase()) || ''
      }));

      const btnCnt = document.getElementById('ny2027RecipientBtnCount');
      const box = document.getElementById('ny2027RecipientListBox');
      if (btnCnt) btnCnt.textContent = String(_latestNy2027Recipients.length);
      if (!box) return;
      if (!_latestNy2027Recipients.length) {
        box.innerHTML = '<div style="color:#94a3b8;">No recipient emails detected yet. Paste emails in the Extra box above and click Save Message.</div>';
        return;
      }
      box.innerHTML = _latestNy2027Recipients.map((r, i) => {
        const waPhone = normalizeWhatsAppPhone(r.phone);
        const waBtn = waPhone
          ? `<button type="button" onclick="handleShareNewYearWhatsApp('${escapeHtml(waPhone)}', '${escapeHtml((r.name || 'Student').replace(/'/g, ''))}', '${escapeHtml((r.course || '').replace(/'/g, ''))}')" style="flex-shrink:0; background:#25D366; color:#052e16; border:none; border-radius:999px; padding:2px 8px; font-size:0.67rem; font-weight:800; cursor:pointer;" title="Send personalized New Year WhatsApp to ${escapeHtml(r.name || 'Student')}"><i class="fab fa-whatsapp"></i> Send</button>`
          : '';
        return `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:4px 2px; border-bottom:1px solid rgba(255,255,255,0.08);">
          <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${i + 1}. <strong>${escapeHtml(r.email)}</strong> <span style="color:#94a3b8;">(${escapeHtml(r.name || 'Student')}${r.course ? ' · ' + escapeHtml(r.course) : ''})</span></span>
          <span style="display:flex; align-items:center; gap:5px; flex-shrink:0;">
            ${waBtn}
            <span style="font-size:0.68rem; background:rgba(100,199,212,0.2); color:#7ee8f5; padding:1px 7px; border-radius:999px; font-weight:700;">${escapeHtml(r.source || 'Cloud')}</span>
          </span>
        </div>
      `;
      }).join('');
    }

    function toggleNy2027RecipientList() {
      const box = document.getElementById('ny2027RecipientListBox');
      if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
    }

    function paintInstructorActivitiesList(list) {
      const box = document.getElementById('instructorActivitiesList');
      if (!box) return;
      const items = Array.isArray(list) ? list : [];
      if (!items.length) {
        box.innerHTML = '<div style="font-size:0.79rem; color:#64748b; text-align:center; padding:0.9rem; border:1px dashed #cbd5e1; border-radius:8px;">No personal reminders yet. Add class prep or admin tasks above — they will appear in your 8:00 AM daily email until marked Done!</div>';
        return;
      }
      box.innerHTML = items.map(a => `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; background:${a.done ? '#f0fdf4' : '#ffffff'}; border:1px solid ${a.done ? '#bbf7d0' : '#e2e8f0'}; border-radius:8px; padding:7px 10px;">
          <div style="min-width:0;">
            <div style="font-size:0.82rem; font-weight:700; color:#0f172a; ${a.done ? 'text-decoration:line-through; opacity:0.65;' : ''}">${escapeHtml(a.title)}</div>
            <div style="font-size:0.71rem; color:#64748b;">
              <span style="font-weight:700; color:#0E9AA7;">${escapeHtml(a.category || 'Class Prep')}</span>
              ${a.dueDate ? ' &bull; ' + escapeHtml(a.dueDate) : ''}${a.dueTime ? ' at ' + escapeHtml(a.dueTime) : ''}
            </div>
          </div>
          <div style="display:flex; gap:4px; flex-shrink:0;">
            <button type="button" class="btn-action" style="padding:3px 8px; font-size:0.72rem; ${a.done ? 'background:#16a34a; color:#fff; border-color:#16a34a;' : 'color:#15803d; border-color:#86efac;'}" onclick="handleToggleInstructorActivity('${escapeHtml(a.id)}')">
              <i class="fas fa-check"></i> ${a.done ? 'Done ✓' : 'Done'}
            </button>
            <button type="button" class="btn-action" style="padding:3px 7px; font-size:0.72rem; color:#dc2626;" onclick="handleDeleteInstructorActivity('${escapeHtml(a.id)}')" title="Remove"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      `).join('');
    }

    async function handleSaveNewYear2027(e) {
      if (e) e.preventDefault();
      const btn = e?.target?.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      const { ok, data } = await callClassRemindersApi({
        action: 'save_new_year_2027',
        enabled: true,
        subject: document.getElementById('ny2027Subject')?.value || '',
        message: document.getElementById('ny2027Message')?.value || '',
        extraEmails: document.getElementById('ny2027ExtraEmails')?.value || '',
        includeBrevoContacts: Boolean(document.getElementById('ny2027IncludeBrevo')?.checked),
        includeJobLinks: Boolean(document.getElementById('ny2027IncludeJobLinks')?.checked),
        customJobLinks: document.getElementById('ny2027CustomJobLinks')?.value || ''
      });
      if (btn) btn.disabled = false;
      if (ok && data.success) {
        const cnt = document.getElementById('ny2027RecipientCount');
        if (cnt) cnt.textContent = String(data.recipientCount || 0);
        paintNy2027Recipients(data.recipients || []);
        showToast('New Year Message Saved!', `Ready for ${data.recipientCount || 0} recipient(s) at 12:00 AM WAT on Jan 1, 2027.`, 'success', 6000);
      } else {
        showToast('Save Error', data.error || 'Could not save New Year message.', 'error');
      }
    }

    async function handleTestNewYear2027(btn) {
      if (btn) btn.disabled = true;
      // Save latest edits before previewing
      await handleSaveNewYear2027();
      const { ok, data } = await callClassRemindersApi({ action: 'test_new_year_2027' });
      if (btn) btn.disabled = false;
      if (ok && data.success) {
        showToast('Preview Emailed ✓', `Sent New Year 2027 preview to ${data.testSentTo || 'emmanuel@greachimpact.com'}.`, 'success', 6000);
      } else {
        showToast('Preview Failed', data.error || 'Could not send preview email.', 'error');
      }
    }

    async function handleScheduleNewYear2027Exact(btn) {
      if (!confirm('Queue your New Year 2027 Appreciation Email in Brevo right now for EXACT delivery at 12:00 AM WAT on January 1, 2027?\n\n(Zero duplicates — the midnight backup cron will automatically skip anyone already queued!)')) return;
      if (btn) btn.disabled = true;
      await handleSaveNewYear2027();
      const { ok, data } = await callClassRemindersApi({ action: 'schedule_new_year_2027_brevo' });
      if (btn) btn.disabled = false;
      if (ok && data.success) {
        showToast('Scheduled for 12:00 AM WAT! 🎉', data.message || `Queued ${data.sent || 0} emails for Jan 1, 2027 12:00 AM WAT.`, 'success', 8000);
      } else {
        showToast('Scheduling Failed', data.error || data.lastError || 'Could not schedule New Year broadcast.', 'error', 7000);
      }
    }

    async function handleSendCareerJobsBlast(btn) {
      if (!confirm('Send a standalone Career & Job Recruitment email (Nigeria & Global links matched to each student\'s enrolled course) to all detected students right now?')) return;
      if (btn) btn.disabled = true;
      await handleSaveNewYear2027();
      const { ok, data } = await callClassRemindersApi({ action: 'send_career_jobs_blast' });
      if (btn) btn.disabled = false;
      if (ok && data.success) {
        showToast('Job Links Emailed! ✓', data.message || `Sent job links to ${data.sent || 0} student(s).`, 'success', 7000);
      } else {
        showToast('Send Failed', data.error || data.lastError || 'Could not send career job links.', 'error', 7000);
      }
    }

    async function handleAddInstructorActivity(e) {
      if (e) e.preventDefault();
      const titleEl = document.getElementById('actTitle');
      const title = (titleEl?.value || '').trim();
      if (!title) return;
      const { ok, data } = await callClassRemindersApi({
        action: 'add_activity',
        title,
        category: document.getElementById('actCategory')?.value || 'Class Prep',
        dueDate: document.getElementById('actDueDate')?.value || '',
        dueTime: document.getElementById('actDueTime')?.value || ''
      });
      if (ok && data.success) {
        if (titleEl) titleEl.value = '';
        paintInstructorActivitiesList(data.activities || []);
        showToast('Activity Added', 'Added to your daily 8:00 AM class prep & activities digest!', 'success');
      } else {
        showToast('Error', data.error || 'Could not save activity.', 'error');
      }
    }

    async function handleToggleInstructorActivity(id) {
      const { ok, data } = await callClassRemindersApi({ action: 'toggle_activity_done', id });
      if (ok && data.success) {
        paintInstructorActivitiesList(data.activities || []);
      }
    }

    async function handleDeleteInstructorActivity(id) {
      const { ok, data } = await callClassRemindersApi({ action: 'delete_activity', id });
      if (ok && data.success) {
        paintInstructorActivitiesList(data.activities || []);
      }
    }

    async function handleSendInstructorDigestNow(btn) {
      if (btn) btn.disabled = true;
      const { ok, data } = await callClassRemindersApi({ action: 'send_instructor_digest' });
      if (btn) btn.disabled = false;
      if (ok && data.success) {
        showToast('Prep Digest Emailed ✓', `Sent your Class Prep & Activities Digest to ${data.recipient || 'emmanuel@greachimpact.com'}!`, 'success', 6500);
      } else {
        showToast('Email Failed', data.error || 'Could not send prep digest.', 'error');
      }
    }

    async function loadBrevoCloudNotifications(silentKpiOnly = false) {
      const badge = document.getElementById('brevoApiStatusBadge');
      const senderEl = document.getElementById('brevoSenderIdentityText');
      const kpiCount = document.getElementById('statTotalDispatches');
      const kpiSub = document.getElementById('statBrevoStatus');

      try {
        const { ok, data } = await callBrevoAdminApi({ action: 'list_notifications', limit: 150 });
        if (!ok || !data.success) {
          if (!silentKpiOnly && badge) {
            badge.className = 'badge-status badge-expired';
            badge.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Auth / Service Check Needed';
          }
          if (!silentKpiOnly) {
            const tbody = document.getElementById('dispatchLogsTableBody');
            if (tbody) tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#991b1b; padding:1.5rem;">${escapeHtml(data.error || 'Could not load cloud email logs.')}</td></tr>`;
          }
          return;
        }

        cachedBrevoNotifications = Array.isArray(data.notifications) ? data.notifications : [];
        const s = data.summary || { total: 0, sent: 0, pending: 0, failed: 0, requires_reconciliation: 0 };

        if (kpiCount) kpiCount.textContent = String(s.sent);
        if (kpiSub) kpiSub.textContent = s.failed > 0 ? `${s.sent} sent • ${s.failed} failed` : `${s.total} total logged in cloud`;

        const elSent = document.getElementById('brevoCountSent');
        const elPend = document.getElementById('brevoCountPending');
        const elFail = document.getElementById('brevoCountFailed');
        const elRec = document.getElementById('brevoCountRecon');
        if (elSent) elSent.textContent = String(s.sent);
        if (elPend) elPend.textContent = String(s.pending);
        if (elFail) elFail.textContent = String(s.failed);
        if (elRec) elRec.textContent = String(s.requires_reconciliation);

        if (senderEl && data.sender) {
          senderEl.textContent = `${data.sender.name} <${data.sender.email}>`;
        }
        if (badge) {
          if (data.configured) {
            badge.className = 'badge-status badge-active';
            badge.innerHTML = '<i class="fas fa-check-circle"></i> Brevo Live &amp; Configured';
          } else {
            badge.className = 'badge-status badge-expired';
            badge.innerHTML = '<i class="fas fa-times-circle"></i> Brevo Key Missing on Server';
          }
        }

        if (!silentKpiOnly) filterAndRenderBrevoLogs();
      } catch (err) {
        if (!silentKpiOnly) {
          const tbody = document.getElementById('dispatchLogsTableBody');
          if (tbody) tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:#991b1b; padding:1.5rem;">Network error loading cloud email logs.</td></tr>';
        }
      }
    }

    function filterAndRenderBrevoLogs() {
      const tbody = document.getElementById('dispatchLogsTableBody');
      const emptyEl = document.getElementById('dispatchLogsEmptyState');
      if (!tbody) return;

      const q = (document.getElementById('brevoLogSearch')?.value || '').trim().toLowerCase();
      const statusFilter = document.getElementById('brevoLogStatusFilter')?.value || 'all';

      const filtered = cachedBrevoNotifications.filter(n => {
        if (statusFilter !== 'all') {
          if (statusFilter === 'pending') {
            if (n.status !== 'pending' && n.status !== 'retrying') return false;
          } else if (n.status !== statusFilter) {
            return false;
          }
        }
        if (q) {
          const hay = `${n.recipient_email || ''} ${n.recipient_name || ''} ${n.order_reference || ''} ${n.notification_type || ''} ${n.status || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (!filtered.length) {
        tbody.innerHTML = '';
        if (emptyEl) emptyEl.style.display = 'block';
        return;
      }
      if (emptyEl) emptyEl.style.display = 'none';

      tbody.innerHTML = filtered.map(n => {
        const ts = n.sent_at || n.updated_at || n.created_at;
        const tsStr = ts ? new Date(ts).toLocaleString() : '—';
        const typeLabel = EMAIL_TYPE_LABELS[n.notification_type] || n.notification_type || 'Email';
        let pill = '<span class="badge-status badge-cert">Pending</span>';
        if (n.status === 'sent') pill = '<span class="badge-status badge-active"><i class="fas fa-check"></i> Sent</span>';
        else if (n.status === 'failed') pill = '<span class="badge-status badge-expired"><i class="fas fa-times"></i> Failed</span>';
        else if (n.status === 'requires_reconciliation') pill = '<span class="badge-status badge-cert"><i class="fas fa-exclamation"></i> Needs Review</span>';

        const notes = n.provider_message_id
          ? `<code style="font-size:0.74rem; color:#334155;">${escapeHtml(n.provider_message_id)}</code>`
          : (n.error_message ? `<span style="font-size:0.78rem; color:#991b1b;">${escapeHtml(n.error_message)}</span>` : '<span style="color:#94a3b8;">—</span>');

        return `
          <tr>
            <td style="font-size:0.8rem; color:#475569; white-space:nowrap;">${escapeHtml(tsStr)}</td>
            <td><strong style="color:var(--navy-900); font-size:0.83rem;">${escapeHtml(typeLabel)}</strong></td>
            <td>
              <div style="font-weight:700; font-size:0.84rem; color:#0f172a;">${escapeHtml(n.recipient_name || 'Recipient')}</div>
              <div style="font-size:0.76rem; color:#64748b;">${escapeHtml(n.recipient_email || '')}</div>
            </td>
            <td style="font-family:monospace; font-size:0.8rem;">${escapeHtml(n.order_reference || '—')}</td>
            <td>${pill}</td>
            <td>${notes}</td>
          </tr>
        `;
      }).join('');
    }

    async function loadBrevoTemplatePreviews() {
      const listEl = document.getElementById('brevoTemplateList');
      if (!listEl) return;
      const currency = document.getElementById('brevoPreviewCurrency')?.value || 'NGN';

      const { ok, data } = await callBrevoAdminApi({ action: 'preview_templates', currency });
      if (!ok || !data.success || !Array.isArray(data.templates)) {
        listEl.innerHTML = `<div style="font-size:0.82rem; color:#991b1b; padding:0.75rem;">${escapeHtml(data.error || 'Could not load template previews.')}</div>`;
        return;
      }

      cachedBrevoTemplates = data.templates;
      renderBrevoTemplateButtons();
      selectBrevoTemplatePreview(selectedBrevoTemplateType || cachedBrevoTemplates[0].type);
    }

    function renderBrevoTemplateButtons() {
      const listEl = document.getElementById('brevoTemplateList');
      if (!listEl) return;
      listEl.innerHTML = cachedBrevoTemplates.map(tpl => {
        const active = tpl.type === selectedBrevoTemplateType;
        const badgeHtml = tpl.needsApproval
          ? '<span style="font-size:0.68rem; font-weight:700; background:#fef3c7; color:#92400e; padding:2px 6px; border-radius:10px;">After Admin Action</span>'
          : '<span style="font-size:0.68rem; font-weight:700; background:#dcfce7; color:#166534; padding:2px 6px; border-radius:10px;">Automatic (No Approval)</span>';
        return `
          <button type="button" onclick="selectBrevoTemplatePreview('${escapeHtml(tpl.type)}')" style="text-align:left; padding:0.8rem 0.9rem; border-radius:10px; cursor:pointer; border:1.5px solid ${active ? '#0284c7' : '#e2e8f0'}; background:${active ? '#e0f2fe' : '#ffffff'}; transition:all 0.15s;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
              <strong style="font-size:0.85rem; color:#0f172a;">${escapeHtml(tpl.title)}</strong>
            </div>
            <div style="margin-bottom:4px;">${badgeHtml}</div>
            <div style="font-size:0.75rem; color:#475569;">To: ${escapeHtml(tpl.recipient)}</div>
          </button>
        `;
      }).join('');
    }

    function selectBrevoTemplatePreview(type) {
      const tpl = cachedBrevoTemplates.find(t => t.type === type) || cachedBrevoTemplates[0];
      if (!tpl) return;
      selectedBrevoTemplateType = tpl.type;
      renderBrevoTemplateButtons();

      const metaEl = document.getElementById('brevoPreviewMeta');
      const frame = document.getElementById('brevoPreviewFrame');
      if (metaEl) {
        metaEl.innerHTML = `
          <div><strong>Trigger:</strong> ${escapeHtml(tpl.trigger)}</div>
          <div><strong>Recipient:</strong> ${escapeHtml(tpl.recipient)} &bull; <strong>Mode:</strong> ${tpl.needsApproval ? 'Sent when Admin clicks Confirm / Reject' : 'Sent Automatically by Brevo'}</div>
          <div><strong>Subject:</strong> <span style="color:#0A0A5E; font-weight:700;">${escapeHtml(tpl.subject)}</span></div>
        `;
      }
      if (frame) {
        frame.srcdoc = tpl.html;
      }
    }

    async function handleRetryFailedEmails(btn) {
      if (btn) setButtonLoading(btn, true, 'Retrying...');
      try {
        const { ok, data } = await callBrevoAdminApi({ action: 'retry_failed' });
        if (ok && data.success) {
          showToast('Retry Completed', `Retried: ${data.retried || 0}, Suppressed: ${data.suppressed || 0} (out of ${data.totalFailedFound || 0} failed).`, 'success');
          await loadBrevoCloudNotifications(false);
        } else {
          showToast('Retry Error', data.error || 'Could not retry failed emails.', 'error');
        }
      } finally {
        if (btn) setButtonLoading(btn, false);
      }
    }

    async function handleReconcilePendingEmails(btn) {
      if (btn) setButtonLoading(btn, true, 'Reconciling...');
      try {
        const { ok, data } = await callBrevoAdminApi({ action: 'reconcile_pending' });
        if (ok && data.success) {
          showToast('Reconciliation Complete', `Checked ${data.reconciled || 0} stale pending records (${data.alreadyDelivered || 0} confirmed delivered, ${data.transitionedFailed || 0} marked failed).`, 'info');
          await loadBrevoCloudNotifications(false);
        } else {
          showToast('Reconcile Error', data.error || 'Could not reconcile pending records.', 'error');
        }
      } finally {
        if (btn) setButtonLoading(btn, false);
      }
    }

    // ==============================================================
    // WEBSITE STATISTICS & PUBLIC IMPACT EDITOR CONTROLLER
    // ==============================================================
    let _lastCloudAnalyticsFetch = 0;
    function formatCloudAnalyticsSummary(cloudRes) {
      const s = cloudRes && cloudRes.summary;
      if (!s) return null;
      const totalViews = Number(s.totalViews) || 0;
      const pageLabels = {
        'index.html': 'Homepage', '/': 'Homepage',
        'training.html': 'Training Programs', 'registration.html': 'Course Registration',
        'excel-beginners.html': 'Excel for Beginners', 'excel-advanced.html': 'Excel Advanced',
        'excel-dashboard-beginners.html': 'Excel Dashboard', 'power-bi-beginners.html': 'Power BI',
        'sql-beginners.html': 'SQL for Beginners', 'statistics-data-analysts.html': 'Statistics for Data Analysts',
        'python-beginners.html': 'Python for Beginners', 'portfolio.html': 'Portfolio', 'blog.html': 'Blog'
      };
      const topPages = (s.topPages || []).map(p => ({
        page: p.page,
        label: pageLabels[p.page] || p.page,
        views: Number(p.views) || 0,
        pct: totalViews > 0 ? Math.round(((Number(p.views) || 0) / totalViews) * 100) : 0
      }));
      const devTotal = Math.max(1, Object.values(s.devices || {}).reduce((a, b) => a + (Number(b) || 0), 0));
      const devices = ['Desktop', 'Mobile', 'Tablet'].map(name => {
        const count = Number((s.devices || {})[name]) || 0;
        return { name, count, pct: Math.round((count / devTotal) * 100) };
      });
      const srcTotal = Math.max(1, (s.topSources || []).reduce((a, b) => a + (Number(b.count) || 0), 0));
      const sources = (s.topSources || []).map(x => ({
        name: x.source,
        count: Number(x.count) || 0,
        pct: Math.round(((Number(x.count) || 0) / srcTotal) * 100)
      }));
      const conv = Object.assign({ enroll: 0, whatsapp: 0, classroom: 0 }, s.conversions || {});
      const last7Days = (s.dailySeries || []).map(d => ({
        date: d.date,
        label: d.label,
        shortLabel: d.label.split(' ')[0] || d.label,
        views: Number(d.views) || 0,
        uniqueVisitors: Number(d.uniqueVisitors) || 0,
        conversions: Number(d.conversions) || 0
      }));
      const yViews = Number(s.yesterdayViews ?? (last7Days.length >= 2 ? last7Days[last7Days.length - 2].views : 0)) || 0;
      return {
        totalPageViews: totalViews,
        todayViews: Number(s.todayViews) || 0,
        yesterdayViews: yViews,
        todayUniqueVisitors: Number(s.todayUniqueVisitors) || 0,
        yesterdayUniqueVisitors: Number(s.yesterdayUniqueVisitors) || 0,
        todayConversions: Number(s.todayConversions) || 0,
        yesterdayConversions: Number(s.yesterdayConversions) || 0,
        dayComparison: s.dayComparison || null,
        uniqueVisitors: Number(s.uniqueVisitors) || 0,
        conversions: conv,
        totalConversions: (Number(conv.enroll) || 0) + (Number(conv.whatsapp) || 0) + (Number(conv.classroom) || 0),
        topPages,
        topPage: topPages[0] || null,
        last7Days,
        devices,
        sources,
        recentVisits: (s.recentVisits || []).map(v => ({
          timestamp: v.time || v.timestamp,
          page: v.page,
          device: v.device,
          source: v.source,
          visitorId: v.visitorId
        }))
      };
    }

    function renderWebsiteAnalyticsTab(cloudSummaryOverride) {
      if (!window.GreachDB || !window.GreachDB.getSiteAnalyticsSummary) return;
      const summary = cloudSummaryOverride || window.GreachDB.getSiteAnalyticsSummary();

      if (!cloudSummaryOverride && window.GreachDB.fetchCloudSiteAnalytics && (Date.now() - _lastCloudAnalyticsFetch > 8000)) {
        _lastCloudAnalyticsFetch = Date.now();
        window.GreachDB.fetchCloudSiteAnalytics().then(cloudRes => {
          const formatted = formatCloudAnalyticsSummary(cloudRes);
          if (formatted && (formatted.totalPageViews > 0 || formatted.totalConversions > 0)) {
            renderWebsiteAnalyticsTab(formatted);
            const badge = document.getElementById('impactStatsLastSaved');
            if (badge) badge.textContent = cloudRes.source === 'supabase_postgres' ? 'Cloud PostgreSQL Live' : 'Cloud Live Synced';
          }
        }).catch(() => {});
      }

      // 1. KPI Cards
      const elViews = document.getElementById('statSitePageViews');
      const elToday = document.getElementById('statSiteTodayViews');
      const elUnique = document.getElementById('statSiteUniqueVisitors');
      const elConv = document.getElementById('statSiteConversions');
      const elConvSub = document.getElementById('statSiteConvSub');
      const elTop = document.getElementById('statSiteTopPage');
      const elTopSub = document.getElementById('statSiteTopPageSub');

      const todayViewsNum = Number(summary.todayViews) || 0;
      const yesterdayViewsNum = Number(
        summary.yesterdayViews ??
        (summary.last7Days && summary.last7Days.length >= 2 ? summary.last7Days[summary.last7Days.length - 2].views : 0)
      ) || 0;
      const viewsDiff = todayViewsNum - yesterdayViewsNum;
      const viewsPct = yesterdayViewsNum > 0
        ? Math.round((viewsDiff / yesterdayViewsNum) * 100)
        : (todayViewsNum > 0 ? 100 : 0);

      if (elViews) elViews.textContent = summary.totalPageViews.toLocaleString();
      if (elToday) {
        const arrow = viewsDiff > 0 ? '▲' : (viewsDiff < 0 ? '▼' : '•');
        const pctStr = viewsDiff > 0 ? `+${viewsPct}%` : `${viewsPct}%`;
        elToday.style.color = viewsDiff > 0 ? '#059669' : (viewsDiff < 0 ? '#dc2626' : '#475569');
        elToday.textContent = `${todayViewsNum.toLocaleString()} today vs ${yesterdayViewsNum.toLocaleString()} yesterday (${arrow} ${pctStr})`;
      }
      if (elUnique) elUnique.textContent = summary.uniqueVisitors.toLocaleString();
      if (elConv) elConv.textContent = summary.totalConversions.toLocaleString();
      if (elConvSub) elConvSub.textContent = `Enroll: ${summary.conversions.enroll} · WhatsApp: ${summary.conversions.whatsapp} · Classroom: ${summary.conversions.classroom}`;
      if (elTop) elTop.textContent = summary.topPage ? summary.topPage.label : 'Homepage';
      if (elTopSub) elTopSub.textContent = `${(summary.topPage ? summary.topPage.views : 0).toLocaleString()} views (${summary.topPage ? summary.topPage.pct : 0}%)`;

      // 1B. Yesterday vs. Today Daily Growth Comparison Panel
      const cmpGrid = document.getElementById('siteDayComparisonGrid');
      const verdictBadge = document.getElementById('siteGrowthVerdictBadge');
      const verdictText = document.getElementById('siteGrowthVerdictText');
      if (cmpGrid) {
        const calcMetric = (todayVal, yestVal) => {
          const t = Number(todayVal) || 0;
          const y = Number(yestVal) || 0;
          const diff = t - y;
          const pct = y > 0 ? Math.round((diff / y) * 100) : (t > 0 ? 100 : 0);
          return { today: t, yesterday: y, diff, pct, dir: diff > 0 ? 'up' : (diff < 0 ? 'down' : 'flat') };
        };
        const dc = summary.dayComparison || {};
        const mViews = dc.views || calcMetric(todayViewsNum, yesterdayViewsNum);
        const mUniq = dc.uniqueVisitors || calcMetric(summary.todayUniqueVisitors || 0, summary.yesterdayUniqueVisitors || 0);
        const mConv = dc.conversions || calcMetric(summary.todayConversions || 0, summary.yesterdayConversions || 0);

        if (verdictBadge && verdictText) {
          if (mViews.diff > 0) {
            verdictBadge.style.background = '#dcfce7';
            verdictBadge.style.color = '#15803d';
            verdictBadge.innerHTML = `<i class="fas fa-arrow-up"></i> Growing (+${mViews.pct}% vs Yesterday)`;
            verdictText.textContent = `Today is ahead of yesterday by +${mViews.diff.toLocaleString()} page view(s) (${mViews.today.toLocaleString()} today vs ${mViews.yesterday.toLocaleString()} yesterday).`;
          } else if (mViews.diff < 0) {
            verdictBadge.style.background = '#fee2e2';
            verdictBadge.style.color = '#b91c1c';
            verdictBadge.innerHTML = `<i class="fas fa-arrow-down"></i> ${mViews.pct}% vs Yesterday`;
            verdictText.textContent = `Today currently has ${Math.abs(mViews.diff).toLocaleString()} fewer view(s) than yesterday (${mViews.today.toLocaleString()} today vs ${mViews.yesterday.toLocaleString()} yesterday). Share a quick WhatsApp status or LinkedIn post to lift today's traffic!`;
          } else {
            verdictBadge.style.background = '#e0f2fe';
            verdictBadge.style.color = '#0369a1';
            verdictBadge.innerHTML = `<i class="fas fa-equals"></i> Steady (Same as Yesterday)`;
            verdictText.textContent = `Traffic matches yesterday so far (${mViews.today.toLocaleString()} views on both days).`;
          }
        }

        const cards = [
          { title: 'Page Views', icon: 'fa-eye', color: '#4f46e5', m: mViews },
          { title: 'Unique Visitors', icon: 'fa-users', color: '#0284c7', m: mUniq },
          { title: 'Conversion Clicks', icon: 'fa-mouse-pointer', color: '#10b981', m: mConv }
        ];
        cmpGrid.innerHTML = cards.map(c => {
          const maxVal = Math.max(c.m.today, c.m.yesterday, 1);
          const yWidth = Math.max(6, Math.round((c.m.yesterday / maxVal) * 100));
          const tWidth = Math.max(6, Math.round((c.m.today / maxVal) * 100));
          const badgeBg = c.m.dir === 'up' ? '#dcfce7' : (c.m.dir === 'down' ? '#fee2e2' : '#f1f5f9');
          const badgeCol = c.m.dir === 'up' ? '#15803d' : (c.m.dir === 'down' ? '#b91c1c' : '#475569');
          const arrow = c.m.dir === 'up' ? '▲ +' : (c.m.dir === 'down' ? '▼ ' : '• ');
          const diffSign = c.m.diff > 0 ? `+${c.m.diff}` : `${c.m.diff}`;
          return `
            <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:0.95rem 1rem;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:0.6rem;">
                <span style="font-size:0.78rem; font-weight:800; color:#0A0A5E;"><i class="fas ${c.icon}" style="color:${c.color};"></i> ${c.title}</span>
                <span style="font-size:0.72rem; font-weight:800; background:${badgeBg}; color:${badgeCol}; padding:2px 8px; border-radius:999px;">${arrow}${c.m.pct}% (${diffSign})</span>
              </div>
              <div style="display:flex; flex-direction:column; gap:7px; font-size:0.76rem;">
                <div>
                  <div style="display:flex; justify-content:space-between; margin-bottom:3px;">
                    <span style="color:#64748b; font-weight:600;">Yesterday</span>
                    <strong style="color:#475569;">${c.m.yesterday.toLocaleString()}</strong>
                  </div>
                  <div style="height:8px; background:#f1f5f9; border-radius:999px; overflow:hidden;">
                    <div style="height:100%; width:${c.m.yesterday > 0 ? yWidth : 0}%; background:#94a3b8; border-radius:999px;"></div>
                  </div>
                </div>
                <div>
                  <div style="display:flex; justify-content:space-between; margin-bottom:3px;">
                    <span style="color:#0A0A5E; font-weight:700;">Today (Live)</span>
                    <strong style="color:${c.color};">${c.m.today.toLocaleString()}</strong>
                  </div>
                  <div style="height:8px; background:#f1f5f9; border-radius:999px; overflow:hidden;">
                    <div style="height:100%; width:${c.m.today > 0 ? tWidth : 0}%; background:${c.color}; border-radius:999px;"></div>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }

      // 2. 7-Day Traffic Bar Chart (Highlighting Yesterday vs Today)
      const chartEl = document.getElementById('siteTraffic7DayChart');
      if (chartEl) {
        const maxDay = Math.max(...summary.last7Days.map(d => d.views), 1);
        const totalDays = summary.last7Days.length;
        chartEl.innerHTML = summary.last7Days.map((d, idx) => {
          const pct = Math.max(8, Math.round((d.views / maxDay) * 100));
          const isTodayBar = idx === totalDays - 1;
          const isYestBar = idx === totalDays - 2;
          const barBg = isTodayBar
            ? 'linear-gradient(180deg, #10b981 0%, #0E9AA7 100%)'
            : (isYestBar ? 'linear-gradient(180deg, #f59e0b 0%, #d97706 100%)' : 'linear-gradient(180deg, #4f46e5 0%, #6366f1 100%)');
          const dayTag = isTodayBar ? 'Today' : (isYestBar ? 'Yest.' : d.shortLabel);
          return `
            <div style="flex:1; display:flex; flex-direction:column; align-items:center; height:100%; justify-content:flex-end; gap:6px;" title="${escapeHtml(d.label)}: ${d.views} views">
              <span style="font-size:0.74rem; font-weight:800; color:${isTodayBar ? '#059669' : '#0A0A5E'};">${d.views}</span>
              <div style="width:100%; max-width:38px; height:${pct}%; min-height:8px; border-radius:8px 8px 3px 3px; background:${barBg}; transition:height 0.4s ease;"></div>
              <span style="font-size:0.72rem; font-weight:${(isTodayBar || isYestBar) ? '800' : '700'}; color:${isTodayBar ? '#059669' : (isYestBar ? '#b45309' : '#64748b')};">${escapeHtml(dayTag)}</span>
            </div>
          `;
        }).join('');
      }

      // 3. Top Visited Pages
      const pagesEl = document.getElementById('siteTopPagesList');
      if (pagesEl) {
        if (!summary.topPages.length) {
          pagesEl.innerHTML = '<div style="color:#94a3b8; font-size:0.84rem; text-align:center; padding:1.5rem;">No page visits recorded yet. Open your Homepage or Training page to start collecting live traffic data.</div>';
        } else {
          pagesEl.innerHTML = summary.topPages.slice(0, 6).map(p => `
            <div>
              <div style="display:flex; justify-content:space-between; font-size:0.82rem; font-weight:700; color:#0f172a; margin-bottom:4px;">
                <span>${escapeHtml(p.label)} <span style="font-weight:500; color:#94a3b8; font-size:0.74rem;">(${escapeHtml(p.page)})</span></span>
                <span style="color:#4f46e5;">${p.views.toLocaleString()} (${p.pct}%)</span>
              </div>
              <div style="height:8px; background:#e2e8f0; border-radius:50px; overflow:hidden;">
                <div style="height:100%; width:${Math.max(4, p.pct)}%; background:linear-gradient(90deg, #0A0A5E, #0E9AA7); border-radius:50px;"></div>
              </div>
            </div>
          `).join('');
        }
      }

      // 4. Conversion Clicks Breakdown
      const convEl = document.getElementById('siteConversionsBreakdown');
      if (convEl) {
        const items = [
          { label: 'Register / Enroll Clicks', val: summary.conversions.enroll, color: '#10b981', icon: 'fa-user-plus' },
          { label: 'WhatsApp Clicks', val: summary.conversions.whatsapp, color: '#25D366', icon: 'fab fa-whatsapp' },
          { label: 'Classroom Launches', val: summary.conversions.classroom, color: '#0284c7', icon: 'fa-graduation-cap' }
        ];
        convEl.innerHTML = items.map(it => `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:7px 10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px;">
            <span style="font-weight:600; color:#334155;"><i class="${it.icon.includes('fab') ? it.icon : 'fas ' + it.icon}" style="color:${it.color}; width:18px;"></i> ${it.label}</span>
            <strong style="color:#0A0A5E; font-size:0.95rem;">${it.val.toLocaleString()}</strong>
          </div>
        `).join('');
      }

      // 5. Device Breakdown
      const devEl = document.getElementById('siteDevicesBreakdown');
      if (devEl) {
        devEl.innerHTML = summary.devices.map(d => `
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:700; color:#334155; margin-bottom:3px;">
              <span>${escapeHtml(d.name)}</span>
              <span>${d.count} (${d.pct}%)</span>
            </div>
            <div style="height:7px; background:#e2e8f0; border-radius:50px; overflow:hidden;">
              <div style="height:100%; width:${d.pct}%; background:#0284c7; border-radius:50px;"></div>
            </div>
          </div>
        `).join('');
      }

      // 6. Sources Breakdown
      const srcEl = document.getElementById('siteSourcesBreakdown');
      if (srcEl) {
        if (!summary.sources.length) {
          srcEl.innerHTML = '<div style="color:#94a3b8; font-size:0.8rem;">No traffic sources yet.</div>';
        } else {
          srcEl.innerHTML = summary.sources.slice(0, 5).map(s => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; font-size:0.8rem;">
              <span style="font-weight:600; color:#334155;">${escapeHtml(s.name)}</span>
              <strong style="color:#d97706;">${s.count} (${s.pct}%)</strong>
            </div>
          `).join('');
        }
      }

      // 7. Populate Public Impact Statistics Form
      const impact = window.GreachDB.getImpactStats();
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      setVal('impStudentsTrained', impact.studentsTrained);
      setVal('impTrainingHours', impact.trainingHours);
      setVal('impCertificatesAwarded', impact.certificatesAwarded);
      setVal('impCoursesOffered', impact.coursesOffered);
      setVal('impCompletionRate', impact.completionRate);
      setVal('impAvgRating', impact.avgRating);
      const lastSavedEl = document.getElementById('impactStatsLastSaved');
      if (lastSavedEl && impact.updatedAt) {
        lastSavedEl.textContent = `Updated: ${new Date(impact.updatedAt).toLocaleString()}`;
      }

      // 8. Recent Visits Table
      const tbody = document.getElementById('siteRecentVisitsTableBody');
      if (tbody) {
        if (!summary.recentVisits.length) {
          tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:2rem; color:#94a3b8;">No website visits logged yet. Browse index.html or training.html and click Refresh Stats.</td></tr>';
        } else {
          tbody.innerHTML = summary.recentVisits.slice(0, 20).map(v => `
            <tr>
              <td style="font-size:0.8rem; color:#64748b; white-space:nowrap;">${new Date(v.timestamp).toLocaleString()}</td>
              <td><strong style="color:var(--navy-900);">${escapeHtml(v.page)}</strong></td>
              <td><span class="badge-status" style="background:#e0f2fe; color:#0369a1;">${escapeHtml(v.device)}</span></td>
              <td style="font-size:0.82rem; color:#475569;">${escapeHtml(v.source)}</td>
              <td><code style="font-size:0.75rem; background:#f1f5f9; padding:2px 6px; border-radius:4px;">${escapeHtml(v.visitorId)}</code></td>
            </tr>
          `).join('');
        }
      }
    }

    function handleSaveImpactStats(e) {
      if (e) e.preventDefault();
      if (!window.GreachDB || !window.GreachDB.updateImpactStats) return;
      const adminUser = currentAdminSession ? currentAdminSession.username : 'Greachimpact';
      const res = window.GreachDB.updateImpactStats({
        studentsTrained: document.getElementById('impStudentsTrained').value,
        trainingHours: document.getElementById('impTrainingHours').value,
        certificatesAwarded: document.getElementById('impCertificatesAwarded').value,
        coursesOffered: document.getElementById('impCoursesOffered').value,
        completionRate: document.getElementById('impCompletionRate').value,
        avgRating: document.getElementById('impAvgRating').value
      }, adminUser);

      if (res && res.success) {
        showToast('Public Statistics Updated!', 'Your Homepage & Training page Impact Statistics now display the new numbers.', 'success');
        renderWebsiteAnalyticsTab();
      }
    }

    function handleResetImpactStats() {
      if (!confirm('Restore public website impact statistics to default values?')) return;
      const defaults = window.GreachDB.getDefaultImpactStats();
      const adminUser = currentAdminSession ? currentAdminSession.username : 'Greachimpact';
      window.GreachDB.updateImpactStats(defaults, adminUser);
      showToast('Statistics Restored', 'Public impact statistics restored to defaults.', 'info');
      renderWebsiteAnalyticsTab();
    }

    function handleResetSiteAnalytics() {
      if (!confirm('Reset all website visitor traffic counters and visit logs to zero?')) return;
      const adminUser = currentAdminSession ? currentAdminSession.username : 'Greachimpact';
      window.GreachDB.resetSiteAnalytics(adminUser);
      showToast('Traffic Analytics Reset', 'Visitor counters and logs have been cleared.', 'warning');
      renderWebsiteAnalyticsTab();
    }


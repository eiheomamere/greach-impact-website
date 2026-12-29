/**
 * Greach Impact Academy — Lecturer Teaching Workbench Engine
 * Powers classroom/lecturer.html:
 *   1. Lecturer / Super Admin Authentication & Role Verification
 *   2. Live Classrooms & Broadcast Switchboard (8 classrooms, presence & attendance CSV)
 *   3. Cloud Student Progress Gradebook & At-Risk Tracker + CSV Export
 *   4. Canvas-Style Capstone SpeedGrader with 100-Point Interactive Rubric & Feedback Macros
 *   5. Cloud Class Announcements Publisher
 *   6. Student Lesson Q&A Inbox & Inline Lecturer Replies
 */
(function () {
  'use strict';

  const TRACK_META = {
    excel_beginners: { label: 'Excel for Beginners', total: 27, color: '#107c41', url: 'Excel_Master_Course_Hub.html?track=beginners&teach=1' },
    excel_advanced:  { label: 'Excel Advanced & Analytics', total: 27, color: '#0284c7', url: 'Excel_Master_Course_Hub.html?track=advanced&teach=1' },
    excel_dashboard: { label: 'Executive Dashboard Studio', total: 20, color: '#4f46e5', url: 'Excel_Dashboard_Hub.html?teach=1' },
    sql_beginners:   { label: 'SQL Analytics Studio', total: 28, color: '#ea580c', url: 'SQL_Master_Course_Hub.html?teach=1' },
    sql:             { label: 'SQL Analytics Studio', total: 28, color: '#ea580c', url: 'SQL_Master_Course_Hub.html?teach=1' },
    power_bi:        { label: 'Power BI Studio', total: 28, color: '#d97706', url: 'PowerBI_Master_Course_Hub.html?teach=1' },
    statistics:      { label: 'Statistics for Data Analysts', total: 28, color: '#7c3aed', url: 'Statistics_Master_Course_Hub.html?teach=1' },
    python:          { label: 'Python for Beginners', total: 28, color: '#0d9488', url: 'Python_Master_Course_Hub.html?teach=1' }
  };

  let lecturerSession = null;
  let gradebookRows = [];
  let onlineSessionsCache = [];
  let capstoneQueue = [];
  let selectedSubmissionId = null;
  let announcementsCache = [];
  let qaCache = [];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function showToast(msg, isError) {
    const el = document.getElementById('lwToast');
    if (!el) return;
    el.textContent = msg;
    el.style.borderLeftColor = isError ? '#f87171' : '#34d399';
    el.style.background = isError ? '#7f1d1d' : '#0A0A5E';
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 4200);
  }

  function authHeaders() {
    const h = { 'Content-Type': 'application/json' };
    if (lecturerSession && lecturerSession.token) {
      h['Authorization'] = 'Bearer ' + lecturerSession.token;
    }
    return h;
  }

  window.toggleStudioLauncher = function (e) {
    if (e) e.stopPropagation();
    const m = document.getElementById('lwStudioLauncher');
    if (m) m.classList.toggle('open');
  };
  document.addEventListener('click', () => {
    const m = document.getElementById('lwStudioLauncher');
    if (m) m.classList.remove('open');
  });

  window.toggleLecturerTheme = function () {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('greach_theme', next);
    const ic = document.getElementById('lwThemeIcon');
    if (ic) ic.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  };

  (function initTheme() {
    const saved = localStorage.getItem('greach_theme') || localStorage.getItem('theme');
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      const ic = document.getElementById('lwThemeIcon');
      if (ic) ic.className = 'fas fa-sun';
    }
  })();

  window.switchLecturerTab = function (tabKey) {
    document.querySelectorAll('.lw-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tabKey));
    document.querySelectorAll('.lw-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tabKey));
  };

  // =========================================================================
  // 1. AUTHENTICATION
  // =========================================================================
  async function checkLecturerAuth() {
    if (window.GreachDB && typeof window.GreachDB.isSessionIdleExpired === 'function' && window.GreachDB.isSessionIdleExpired()) {
      await window.GreachDB.logoutEverywhere({ reason: 'Automatic logout after 30 minutes of inactivity' });
      const gateEl = document.getElementById('lecturerAuthGate');
      if (gateEl) gateEl.classList.remove('unlocked');
      return false;
    }
    const verified = (window.GreachDB && window.GreachDB.getVerifiedAdminClassroomSession)
      ? await window.GreachDB.getVerifiedAdminClassroomSession()
      : null;
    const gate = document.getElementById('lecturerAuthGate');
    if (!verified) {
      if (gate) gate.classList.remove('unlocked');
      return false;
    }
    lecturerSession = verified;
    if (window.GreachDB && window.GreachDB.touchSessionActivity) window.GreachDB.touchSessionActivity(true);
    if (gate) gate.classList.add('unlocked');
    const roleBadge = document.getElementById('lwRoleBadge');
    const idLine = document.getElementById('lwIdentityLine');
    const isLect = verified.role === 'sub_admin' || verified.isLecturer;
    if (roleBadge) {
      roleBadge.innerHTML = isLect
        ? '<i class="fas fa-chalkboard-teacher"></i> Lecturer'
        : '<i class="fas fa-crown"></i> Lead Instructor (Super Admin)';
    }
    if (idLine) {
      idLine.textContent = `${verified.name || verified.email || 'Instructor'} • ${verified.email || ''} • Full 6-Studio Teaching Clearance`;
    }
    await window.refreshAllLecturerData();
    return true;
  }

  window.toggleLecturerPassword = function (inputId, btn) {
    const inp = document.getElementById(inputId);
    if (!inp) return;
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    if (btn) {
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-eye', !show);
        icon.classList.toggle('fa-eye-slash', show);
      }
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      btn.title = show ? 'Hide Password' : 'Show Password';
    }
  };

  window.handleLecturerGateLogin = async function (e) {
    if (e) e.preventDefault();
    const email = (document.getElementById('lwEmail')?.value || '').trim();
    const pass = (document.getElementById('lwPassword')?.value || '').trim();
    const errEl = document.getElementById('lwAuthError');
    const btn = document.getElementById('lwLoginSubmitBtn');
    if (errEl) errEl.style.display = 'none';
    if (!email || !pass) return;
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...'; }
    try {
      const res = await window.GreachDB.authenticateAdmin(email, pass);
      if (res && res.success && res.token && (res.admin?.role === 'sub_admin' || res.admin?.role === 'super_admin')) {
        sessionStorage.setItem('greach_admin_auth_v2', JSON.stringify({
          username: res.admin.username,
          name: res.admin.name,
          email: res.admin.email,
          role: res.admin.role,
          isSuper: !!res.isSuperAdmin,
          token: res.token,
          csrfToken: res.csrfToken || '',
          expiresAt: res.expiresAt
        }));
        if (window.GreachDB && window.GreachDB.touchSessionActivity) window.GreachDB.touchSessionActivity(true);
        await checkLecturerAuth();
        showToast(`Welcome back, ${res.admin.name || 'Lecturer'}!`);
      } else {
        if (errEl) {
          errEl.textContent = (res && res.error) ? res.error : 'Invalid Lecturer credentials.';
          errEl.style.display = 'block';
        }
      }
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Enter Teaching Workbench'; }
    }
  };

  window.handleLecturerLogout = async function () {
    if (!confirm('Sign out completely from Greach Impact?')) return;
    lecturerSession = null;
    if (window.GreachDB && typeof window.GreachDB.logoutEverywhere === 'function') {
      await window.GreachDB.logoutEverywhere({ redirectTo: '../index.html' });
      return;
    }
    sessionStorage.removeItem('greach_admin_auth_v2');
    localStorage.removeItem('greach_admin_auth_v2');
    window.location.replace('../index.html');
  };

  window.refreshAllLecturerData = async function () {
    await Promise.all([
      window.loadLiveClassrooms(),
      window.loadClassReplays(),
      window.loadGradebook(),
      window.loadCapstoneQueue(),
      window.loadAnnouncements(),
      window.loadQaInbox()
    ]);
  };

  // =========================================================================
  // 2. LIVE CLASSROOMS & BROADCAST SWITCHBOARD
  // =========================================================================
  window.loadLiveClassrooms = async function () {
    if (!window.GreachDB) return;
    try {
      await Promise.all([
        window.GreachDB.fetchCloudClassroomPresence ? window.GreachDB.fetchCloudClassroomPresence().catch(() => null) : null,
        window.GreachDB.fetchCloudLiveBroadcasts ? window.GreachDB.fetchCloudLiveBroadcasts().catch(() => null) : null
      ]);
      const pRes = await fetch('/api/site-data?action=classroom_presence', { credentials: 'include', headers: authHeaders() });
      if (pRes.ok) {
        const pj = await pRes.json();
        onlineSessionsCache = Array.isArray(pj.onlineSessions) ? pj.onlineSessions : [];
      }
    } catch (_) {}

    const classrooms = window.GreachDB.getAllClassrooms ? window.GreachDB.getAllClassrooms() : [];
    const liveCount = classrooms.filter(c => c.isLive).length;
    const kpiOn = document.getElementById('kpiOnlineNow');
    const kpiSub = document.getElementById('kpiLiveClassesSub');
    if (kpiOn) kpiOn.textContent = String(onlineSessionsCache.length);
    if (kpiSub) kpiSub.textContent = `${liveCount}/${classrooms.length} classrooms ON`;

    const grid = document.getElementById('lwClassroomsGrid');
    if (grid) {
      grid.innerHTML = classrooms.map(cls => {
        const b = (window.GreachDB.getLiveBroadcast && window.GreachDB.getLiveBroadcast(cls.key)) || {};
        const meetUrl = b.meetingUrl || (b.url && !/youtube\.com|youtu\.be|vimeo\.com|loom\.com|drive\.google\.com/i.test(b.url) ? b.url : '');
        const streamUrl = b.streamUrl || (b.url && /youtube\.com|youtu\.be|vimeo\.com|loom\.com|drive\.google\.com/i.test(b.url) ? b.url : '');
        const bLive = Boolean(b.isLive && (meetUrl || streamUrl || b.url));
        const teachUrl = cls.hubUrl + (cls.hubUrl.includes('?') ? '&' : '?') + 'teach=1';
        return `
          <div class="lw-cls-card" style="border-top:4px solid ${cls.color || '#0E9AA7'};">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                <strong style="font-size:0.96rem;"><i class="fas ${cls.icon || 'fa-laptop'}" style="color:${cls.color || '#0E9AA7'}; margin-right:6px;"></i>${esc(cls.label)}</strong>
                <span class="lw-pill ${cls.isLive ? 'green' : 'red'}" title="Controls whether enrolled students can enter this classroom">${cls.isLive ? 'DOOR OPEN' : 'LOCKED'}</span>
              </div>
              <div style="font-size:0.76rem; color:var(--muted); margin-bottom:8px;">
                ${esc(cls.scheduleText || 'Scheduled Sessions')} &bull; <strong>${cls.participantsCount || 0} in room</strong>
              </div>
              <div style="background:var(--card); border:1px solid var(--border); border-radius:10px; padding:0.65rem; margin-bottom:8px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:4px; flex-wrap:wrap; margin-bottom:6px; font-size:0.73rem; font-weight:800;">
                  <span><i class="fas fa-satellite-dish" style="color:${bLive ? '#dc2626' : '#0E9AA7'};"></i> Dual-Link Broadcast</span>
                  <div style="display:flex; align-items:center; gap:5px;">
                    <a href="https://meet.google.com/new" target="_blank" rel="noopener noreferrer" style="font-size:0.69rem; font-weight:800; color:#15803d; text-decoration:none; background:rgba(22,163,74,0.12); padding:2px 7px; border-radius:999px;">+ New Meet &nearr;</a>
                    <span class="lw-pill ${bLive ? 'red' : 'blue'}">${bLive ? '● BROADCASTING' : 'NO STREAM'}</span>
                  </div>
                </div>
                <input type="url" id="lwBcastMeet_${cls.key}" class="lw-input" value="${esc(meetUrl)}" placeholder="2-Way Room: Google Meet / Zoom / Teams / Jitsi" style="padding:5px 8px; font-size:0.76rem; margin-bottom:5px;" />
                <input type="url" id="lwBcastStream_${cls.key}" class="lw-input" value="${esc(streamUrl)}" placeholder="Embedded Stream: YouTube Live / Google Drive / Vimeo" style="padding:5px 8px; font-size:0.76rem; margin-bottom:5px;" />
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:5px; margin-bottom:5px;">
                  <input type="text" id="lwBcastTitle_${cls.key}" class="lw-input" value="${esc(b.title || '')}" placeholder="Session Topic (optional)" style="padding:5px 8px; font-size:0.75rem;" />
                  <input type="text" id="lwBcastBatch_${cls.key}" list="lwBatchSuggestions" class="lw-input" value="${esc(b.batch || 'Batch 2: 2026 Masterclass')}" placeholder="Batch (locks replay)" style="padding:5px 8px; font-size:0.75rem;" />
                </div>
                <input type="text" id="lwBcastPass_${cls.key}" class="lw-input" value="${esc(b.passcode || '')}" placeholder="Passcode / Meeting ID (optional)" style="padding:5px 8px; font-size:0.75rem; margin-bottom:6px;" />
                <label style="display:flex; align-items:center; gap:6px; font-size:0.72rem; font-weight:700; color:var(--text); margin-bottom:6px; cursor:pointer;">
                  <input type="checkbox" id="lwBcastNotify_${cls.key}" checked style="accent-color:#dc2626;" />
                  Email enrolled students on Go Live
                </label>
                <div style="display:flex; gap:6px; margin-bottom:5px;">
                  <button type="button" class="lw-btn danger" style="flex:1; justify-content:center; padding:5px 8px; font-size:0.74rem;" onclick="lecturerPublishBroadcast('${cls.key}', true, this)"><i class="fas fa-broadcast-tower"></i> Go Live</button>
                  <button type="button" class="lw-btn soft" style="padding:5px 9px; font-size:0.74rem;" onclick="lecturerPublishBroadcast('${cls.key}', false, this)" title="End live class &amp; auto-archive YouTube/Drive link to Replays">End &amp; Archive</button>
                </div>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="lw-btn soft" style="flex:1; justify-content:center; padding:4px 7px; font-size:0.71rem; color:#1d4ed8;" onclick="lecturerSendPreClassReminder('${cls.key}', this)"><i class="fas fa-bell"></i> 2-Hr Email</button>
                  <button type="button" class="lw-btn soft" style="flex:1; justify-content:center; padding:4px 7px; font-size:0.71rem; color:#15803d;" onclick="lecturerShareWhatsAppAlert('${cls.key}')"><i class="fab fa-whatsapp"></i> WhatsApp</button>
                </div>
              </div>
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <button type="button" class="lw-btn soft" style="flex:1; justify-content:center; font-size:0.72rem; padding:5px 6px; ${cls.mode === 'auto' ? 'border-color:#0284c7; color:#0284c7;' : ''}" onclick="lecturerSetClassMode('${cls.key}', 'auto')" title="Open classroom automatically only during scheduled hours">Schedule</button>
              <button type="button" class="lw-btn soft" style="flex:1; justify-content:center; font-size:0.72rem; padding:5px 6px; ${cls.mode === 'force_on' ? 'background:#107c41; color:#fff; border-color:#107c41;' : ''}" onclick="lecturerSetClassMode('${cls.key}', 'force_on')" title="Keep self-paced studio unlocked 24/7">Keep Open</button>
              <button type="button" class="lw-btn soft" style="flex:1; justify-content:center; font-size:0.72rem; padding:5px 6px; ${cls.mode === 'force_off' ? 'background:#dc2626; color:#fff; border-color:#dc2626;' : ''}" onclick="lecturerSetClassMode('${cls.key}', 'force_off')" title="Lock classroom access immediately">Lock Room</button>
              <a href="${teachUrl}" target="_blank" rel="noopener noreferrer" class="lw-btn primary" style="font-size:0.73rem; padding:5px 9px;"><i class="fas fa-tv"></i> Teach &rarr;</a>
            </div>
          </div>
        `;
      }).join('');
    }

    const tbody = document.getElementById('lwOnlineTableBody');
    if (tbody) {
      if (!onlineSessionsCache.length) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--muted); padding:1.4rem;">No students currently online inside a studio. Active students appear here automatically via 10-second heartbeats.</td></tr>';
      } else {
        tbody.innerHTML = onlineSessionsCache.map(s => `
          <tr>
            <td><strong>${esc(s.studentName || 'Student')}</strong><div style="font-size:0.74rem; color:var(--muted); font-family:monospace;">${esc(s.studentId)}</div></td>
            <td><span class="lw-pill blue">${esc(s.course || 'Academy Studio')}</span></td>
            <td><span class="lw-pill green">● ONLINE</span></td>
            <td style="font-size:0.8rem;">${s.lastHeartbeat ? new Date(s.lastHeartbeat).toLocaleTimeString() : 'Now'}</td>
            <td style="font-size:0.78rem; color:var(--muted);">${esc((s.deviceInfo || 'Web Studio').slice(0, 48))}</td>
          </tr>
        `).join('');
      }
    }
  };

  window.lecturerSetClassMode = async function (courseKey, mode) {
    if (!window.GreachDB || !window.GreachDB.setClassroomState) return;
    const res = await window.GreachDB.setClassroomState(courseKey, mode);
    if (res && res.success) {
      showToast(`Classroom updated to ${mode.toUpperCase()}.`);
      window.loadLiveClassrooms();
    } else {
      showToast((res && res.error) ? res.error : 'Could not update classroom state.', true);
    }
  };

  window.lecturerPublishBroadcast = async function (courseKey, goLive, btn) {
    const meetingUrl = (document.getElementById('lwBcastMeet_' + courseKey)?.value || '').trim();
    const streamUrl = (document.getElementById('lwBcastStream_' + courseKey)?.value || '').trim();
    const title = (document.getElementById('lwBcastTitle_' + courseKey)?.value || '').trim();
    const batch = (document.getElementById('lwBcastBatch_' + courseKey)?.value || '').trim() || 'Batch 2: 2026 Masterclass';
    const passcode = (document.getElementById('lwBcastPass_' + courseKey)?.value || '').trim();
    const validMeet = /^https?:\/\//i.test(meetingUrl);
    const validStream = /^https?:\/\//i.test(streamUrl);
    if (goLive && !validMeet && !validStream) {
      showToast('Paste a Google Meet / Zoom / Jitsi URL or a YouTube Live / Google Drive URL first.', true);
      return;
    }
    if (btn) btn.disabled = true;
    const primaryUrl = streamUrl || meetingUrl;
    const replayCandidate = validStream ? streamUrl : (validMeet && /youtube\.com|youtu\.be|drive\.google\.com|vimeo\.com|loom\.com/i.test(meetingUrl) ? meetingUrl : '');
    const res = await window.GreachDB.saveLiveBroadcast(courseKey, {
      isLive: !!goLive,
      url: primaryUrl,
      meetingUrl: validMeet ? meetingUrl : '',
      streamUrl: validStream ? streamUrl : '',
      title,
      batch,
      passcode,
      replayUrl: !goLive && replayCandidate ? replayCandidate : ''
    });

    let archivedMsg = '';
    if (!goLive && res && res.success && replayCandidate && window.GreachDB.addClassReplay) {
      const repRes = await window.GreachDB.addClassReplay({
        courseKey,
        batch,
        sharedWithAll: false,
        title: title || ((TRACK_META[courseKey]?.label || courseKey) + ' — Live Session Replay'),
        weekLabel: 'Live Replay · ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
        videoUrl: replayCandidate,
        notes: 'Automatically archived from live class broadcast (locked to ' + batch + ').'
      });
      if (repRes && repRes.success) {
        archivedMsg = ' & archived privately for ' + batch + '!';
        window.loadClassReplays();
      }
    }

    let notifiedNote = '';
    const shouldNotify = Boolean(goLive && document.getElementById('lwBcastNotify_' + courseKey)?.checked);
    if (shouldNotify && res && res.success) {
      try {
        const aRes = await fetch('/api/class-reminders', {
          method: 'POST',
          credentials: 'include',
          headers: authHeaders(),
          body: JSON.stringify({ action: 'send_class_alert', courseKey, alertType: 'live_now', topic: title, batch })
        });
        const aData = await aRes.json().catch(() => ({}));
        if (aData && aData.sent > 0) notifiedNote = ` & emailed ${aData.sent} enrolled student(s)!`;
      } catch (_) {}
    }

    if (btn) btn.disabled = false;
    if (res && res.success) {
      showToast(goLive ? ('Live broadcast published to enrolled students' + (notifiedNote || '!')) : ('Live broadcast ended' + (archivedMsg || '.')));
      window.loadLiveClassrooms();
    } else {
      showToast((res && res.error) ? res.error : 'Could not save broadcast link.', true);
    }
  };

  window.lecturerSendPreClassReminder = async function (courseKey, btn) {
    const label = TRACK_META[courseKey]?.label || courseKey;
    const topic = (document.getElementById('lwBcastTitle_' + courseKey)?.value || '').trim();
    const batch = (document.getElementById('lwBcastBatch_' + courseKey)?.value || '').trim();
    const timeLabel = prompt(`Email a Pre-Class Reminder to all enrolled students in "${label}".\n\nWhen does class start? (e.g. "in 2 hours at 10:00 AM WAT"):`, 'in 2 hours');
    if (timeLabel === null) return;
    if (btn) btn.disabled = true;
    try {
      const r = await fetch('/api/class-reminders', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(),
        body: JSON.stringify({ action: 'send_class_alert', courseKey, alertType: 'pre_class', topic, batch, timeLabel: timeLabel.trim() })
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.success) showToast(d.message || `Emailed ${d.sent || 0} student(s).`);
      else showToast(d.error || d.lastError || 'Could not send pre-class reminder.', true);
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  window.lecturerShareWhatsAppAlert = function (courseKey) {
    const label = TRACK_META[courseKey]?.label || courseKey;
    const topic = (document.getElementById('lwBcastTitle_' + courseKey)?.value || '').trim();
    const batch = (document.getElementById('lwBcastBatch_' + courseKey)?.value || '').trim() || '2026 Masterclass';
    const msg = [
      `📢 *GREACH IMPACT ACADEMY — LIVE CLASS ALERT*`,
      ``,
      `🎓 *Course:* ${label}`,
      topic ? `📌 *Topic:* ${topic}` : '',
      `👥 *Batch:* ${batch}`,
      ``,
      `🔴 Enter your Classroom Portal using your personal Access Code:`,
      `👉 https://greachimpact.com/classroom`,
      ``,
      `See you inside class! 🚀`
    ].filter(Boolean).join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).catch(() => {});
    }
    showToast('WhatsApp alert copied & opening WhatsApp to share!');
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  };

  // =========================================================================
  // 2B. BATCH-ISOLATED MULTI-SESSION CLASS REPLAYS LIBRARY
  // =========================================================================
  let replaysCache = [];

  window.loadClassReplays = async function () {
    if (!window.GreachDB || !window.GreachDB.fetchClassReplays) return;
    replaysCache = await window.GreachDB.fetchClassReplays();
    const kpi = document.getElementById('kpiReplaysCount');
    if (kpi) kpi.textContent = String(replaysCache.length);
    window.renderReplaysList();
  };

  window.renderReplaysList = function () {
    const box = document.getElementById('lwReplaysList');
    if (!box) return;
    const filter = document.getElementById('replayFilterCourse')?.value || 'all';
    const items = filter === 'all' ? replaysCache : replaysCache.filter(r => r.courseKey === filter);
    if (!items.length) {
      box.innerHTML = '<div style="padding:1.4rem; text-align:center; color:var(--muted); border:1px dashed var(--border); border-radius:12px;">No recorded class replays archived yet. Paste a YouTube Unlisted or Google Drive video link on the left, or click "End &amp; Archive" after a live stream!</div>';
      return;
    }
    box.innerHTML = items.map(r => {
      const trackLbl = TRACK_META[r.courseKey]?.label || r.courseKey;
      const isDrive = /drive\.google\.com/i.test(r.videoUrl || '');
      const isYt = /youtube\.com|youtu\.be/i.test(r.videoUrl || '');
      const plat = isYt ? 'YouTube' : (isDrive ? 'Google Drive' : (/vimeo/i.test(r.videoUrl || '') ? 'Vimeo' : (/loom/i.test(r.videoUrl || '') ? 'Loom' : 'Video Link')));
      const extraList = Array.isArray(r.sharedBatches) ? r.sharedBatches.filter(Boolean) : [];
      const batchBadge = r.sharedWithAll
        ? '<span class="lw-pill green" title="Visible to all batches enrolled in this course"><i class="fas fa-globe"></i> Shared With All Batches</span>'
        : `<span class="lw-pill amber" title="Strictly locked to this batch only"><i class="fas fa-lock"></i> Batch Only: ${esc(r.batch || 'Batch 2: 2026 Masterclass')}${extraList.length ? ' (+' + extraList.length + ' shared)' : ''}</span>`;
      return `
        <div style="background:var(--bg); border:1px solid var(--border); border-left:4px solid ${isYt ? '#dc2626' : '#0E9AA7'}; border-radius:12px; padding:0.9rem 1rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap; margin-bottom:5px;">
            <div style="display:flex; flex-wrap:wrap; gap:4px;">
              <span class="lw-pill blue">${esc(trackLbl)}</span>
              ${batchBadge}
              <span class="lw-pill" style="background:rgba(148,163,184,0.18);">${esc(r.weekLabel || 'Recorded Session')} &bull; ${esc(plat)}</span>
            </div>
            <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
              <button type="button" class="lw-btn soft" style="padding:3px 9px; font-size:0.72rem;" onclick="manageReplaySharing('${esc(r.id)}')"><i class="fas fa-share-alt"></i> Share / Batch</button>
              <a href="${esc(r.videoUrl)}" target="_blank" rel="noopener noreferrer" class="lw-btn soft" style="padding:3px 9px; font-size:0.72rem;">Open &nearr;</a>
              <button type="button" class="lw-btn danger" style="padding:3px 9px; font-size:0.72rem;" onclick="deleteSavedReplay('${esc(r.id)}')">Delete</button>
            </div>
          </div>
          <strong style="display:block; font-size:0.93rem; margin:4px 0;">${esc(r.title)}</strong>
          ${r.notes ? `<p style="font-size:0.8rem; color:var(--muted); margin:0 0 4px;">${esc(r.notes)}</p>` : ''}
          <div style="font-size:0.72rem; color:var(--muted);">Saved by ${esc(r.instructorName || 'Lecturer')} &bull; ${r.recordedAt ? new Date(r.recordedAt).toLocaleDateString() : ''}${extraList.length ? ' &bull; Also shared with: ' + esc(extraList.join(', ')) : ''}</div>
        </div>
      `;
    }).join('');
  };

  window.manageReplaySharing = async function (id) {
    const rec = replaysCache.find(r => r && r.id === id);
    if (!rec) return;
    const currentExtra = Array.isArray(rec.sharedBatches) ? rec.sharedBatches.join(', ') : '';
    const answer = prompt(
      `Manage Batch Access for "${rec.title}"\n` +
      `Primary Owner Batch: ${rec.batch || 'Batch 2: 2026 Masterclass'}\n\n` +
      `• Type "ALL" to share with ALL batches in this course\n` +
      `• Type comma-separated batch names to share with specific extra batches (e.g. Cohort 1, Batch 3)\n` +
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
      showToast(isAll ? 'Replay shared with ALL batches in this course.' : (extraBatches.length ? 'Replay shared with selected batch(es).' : 'Replay locked strictly to its primary batch only.'));
      window.loadClassReplays();
    } else {
      showToast((res && res.error) ? res.error : 'Could not update batch sharing.', true);
    }
  };

  window.submitNewReplay = async function (e) {
    if (e) e.preventDefault();
    const courseKey = document.getElementById('repCourse')?.value || 'excel_beginners';
    const batch = (document.getElementById('repBatch')?.value || '').trim() || 'Batch 2: 2026 Masterclass';
    const sharedWithAll = Boolean(document.getElementById('repShareAll')?.checked);
    const weekLabel = (document.getElementById('repWeek')?.value || '').trim();
    const title = (document.getElementById('repTitle')?.value || '').trim();
    const videoUrl = (document.getElementById('repUrl')?.value || '').trim();
    const notes = (document.getElementById('repNotes')?.value || '').trim();
    if (!/^https?:\/\//i.test(videoUrl)) {
      showToast('Paste a valid https:// YouTube, Google Drive, Vimeo, or Loom link.', true);
      return;
    }
    const res = await window.GreachDB.addClassReplay({ courseKey, batch, sharedWithAll, weekLabel, title, videoUrl, notes });
    if (res && res.success) {
      document.getElementById('repWeek').value = '';
      document.getElementById('repTitle').value = '';
      document.getElementById('repUrl').value = '';
      document.getElementById('repNotes').value = '';
      const chk = document.getElementById('repShareAll');
      if (chk) chk.checked = false;
      showToast(sharedWithAll ? 'Replay saved & shared with all batches!' : `Replay saved privately for ${batch}!`);
      window.loadClassReplays();
    } else {
      showToast((res && res.error) ? res.error : 'Could not save replay link.', true);
    }
  };

  window.deleteSavedReplay = async function (id) {
    if (!confirm('Remove this recorded session from the Student Replay Library?')) return;
    const res = await window.GreachDB.deleteClassReplay(id);
    if (res && res.success) {
      showToast('Replay removed.');
      window.loadClassReplays();
    } else {
      showToast((res && res.error) ? res.error : 'Could not delete replay.', true);
    }
  };

  window.exportLecturerAttendanceCSV = function () {
    let csv = 'Timestamp,Student ID,Student Name,Email,Classroom,Status,Device\n';
    onlineSessionsCache.forEach(s => {
      csv += `"${s.lastHeartbeat || ''}","${s.studentId || ''}","${(s.studentName || '').replace(/"/g, '""')}","${s.studentEmail || ''}","${(s.course || '').replace(/"/g, '""')}","ONLINE","${(s.deviceInfo || '').replace(/"/g, '""')}"\n`;
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = `Greach_Live_Attendance_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast(`Exported ${onlineSessionsCache.length} live attendance record(s).`);
  };

  // =========================================================================
  // 3. CLOUD STUDENT PROGRESS GRADEBOOK
  // =========================================================================
  window.loadGradebook = async function () {
    try {
      const res = await fetch('/api/site-data?action=lecturer_gradebook', { credentials: 'include', headers: authHeaders() });
      if (res.ok) {
        const data = await res.json();
        const prog = Array.isArray(data.progressRows) ? data.progressRows : [];
        const rosterMap = {};
        (Array.isArray(data.rosterRows) ? data.rosterRows : []).forEach(r => {
          if (r && r.student_id) rosterMap[r.student_id] = r;
        });
        gradebookRows = prog.map(p => {
          const meta = TRACK_META[String(p.course_key || '').toLowerCase()] || { label: p.course_key || 'Track', total: 28, color: '#0E9AA7' };
          const done = Array.isArray(p.completed_lessons) ? p.completed_lessons.length : 0;
          const pct = Math.min(100, Math.round((done / Math.max(1, meta.total)) * 100));
          const roster = rosterMap[p.student_id] || {};
          return {
            studentId: p.student_id,
            studentName: roster.student_name || p.student_email || p.student_id,
            studentEmail: p.student_email || roster.student_email || '',
            courseKey: String(p.course_key || '').toLowerCase(),
            courseLabel: meta.label,
            color: meta.color,
            done,
            total: meta.total,
            pct,
            lastLesson: String(p.last_lesson || `${done} of ${meta.total} lessons`).replace(/\bof\s+(64|48|24|16)\b/gi, 'of ' + meta.total),
            updatedAt: p.updated_at || ''
          };
        });
      }
    } catch (_) {}

    const atRisk = gradebookRows.filter(r => r.pct < 25).length;
    const kTot = document.getElementById('kpiGradebookTotal');
    const kRisk = document.getElementById('kpiAtRiskSub');
    if (kTot) kTot.textContent = String(gradebookRows.length);
    if (kRisk) kRisk.textContent = `${atRisk} record${atRisk === 1 ? '' : 's'} flagged at-risk (<25%)`;
    window.renderGradebookTable();
  };

  window.renderGradebookTable = function () {
    const tbody = document.getElementById('lwGradebookBody');
    if (!tbody) return;
    const q = (document.getElementById('gbSearch')?.value || '').trim().toLowerCase();
    const trk = document.getElementById('gbTrackFilter')?.value || 'all';
    const risk = document.getElementById('gbRiskFilter')?.value || 'all';

    const rows = gradebookRows.filter(r => {
      if (trk !== 'all' && r.courseKey !== trk) return false;
      if (risk === 'at_risk' && r.pct >= 25) return false;
      if (risk === 'on_track' && (r.pct < 25 || r.pct >= 80)) return false;
      if (risk === 'ready' && r.pct < 80) return false;
      if (q && !(r.studentName.toLowerCase().includes(q) || r.studentEmail.toLowerCase().includes(q) || r.studentId.toLowerCase().includes(q) || r.lastLesson.toLowerCase().includes(q))) return false;
      return true;
    });

    if (!rows.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--muted); padding:1.6rem;">No student progress records match your filters yet.</td></tr>';
      return;
    }

    tbody.innerHTML = rows.map(r => {
      const badge = r.pct >= 80
        ? '<span class="lw-pill green">Cert Ready</span>'
        : (r.pct < 25 ? '<span class="lw-pill red">At-Risk (&lt;25%)</span>' : '<span class="lw-pill amber">In Progress</span>');
      return `
        <tr>
          <td><strong>${esc(r.studentName)}</strong><div style="font-size:0.74rem; color:var(--muted);">${esc(r.studentEmail || r.studentId)}</div></td>
          <td><span class="lw-pill blue">${esc(r.courseLabel)}</span></td>
          <td>
            <div class="lw-prog-track"><div class="lw-prog-fill" style="width:${r.pct}%; background:${r.pct < 25 ? '#dc2626' : r.color};"></div></div>
            <strong>${r.pct}%</strong> <span style="font-size:0.75rem; color:var(--muted);">(${r.done}/${r.total})</span>
          </td>
          <td style="font-size:0.8rem; max-width:240px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(r.lastLesson)}</td>
          <td>${badge}</td>
          <td style="font-size:0.78rem; color:var(--muted);">${r.updatedAt ? new Date(r.updatedAt).toLocaleDateString() : '—'}</td>
        </tr>
      `;
    }).join('');
  };

  window.exportGradebookCSV = function () {
    let csv = 'Student ID,Student Name,Email,Course Track,Lessons Completed,Total Lessons,Completion %,Status,Last Active Lesson,Last Updated\n';
    gradebookRows.forEach(r => {
      const st = r.pct >= 80 ? 'Cert Ready' : (r.pct < 25 ? 'At-Risk' : 'In Progress');
      csv += `"${r.studentId}","${r.studentName.replace(/"/g, '""')}","${r.studentEmail}","${r.courseLabel}",${r.done},${r.total},${r.pct}%,"${st}","${r.lastLesson.replace(/"/g, '""')}","${r.updatedAt}"\n`;
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = `Greach_Cohort_Gradebook_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast(`Exported ${gradebookRows.length} student gradebook record(s).`);
  };

  // =========================================================================
  // 4. CAPSTONE SPEEDGRADER (100-POINT RUBRIC)
  // =========================================================================
  window.loadCapstoneQueue = async function () {
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        credentials: 'include',
        headers: authHeaders(),
        body: JSON.stringify({ action: 'list_course_submissions' })
      });
      if (res.ok) {
        const data = await res.json();
        capstoneQueue = Array.isArray(data.submissions) ? data.submissions : [];
      }
    } catch (_) {}

    const kCap = document.getElementById('kpiPendingCapstones');
    if (kCap) kCap.textContent = String(capstoneQueue.length);

    const listEl = document.getElementById('lwSubQueueList');
    if (!listEl) return;
    if (!capstoneQueue.length) {
      listEl.innerHTML = '<div style="padding:1.4rem; text-align:center; color:var(--muted); border:1px dashed var(--border); border-radius:12px;">All caught up! Zero pending student capstones awaiting review.</div>';
      return;
    }
    listEl.innerHTML = capstoneQueue.map(s => `
      <div class="lw-sub-item ${selectedSubmissionId === s.id ? 'active' : ''}" onclick="selectCapstoneSubmission('${esc(s.id)}')">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
          <strong style="font-size:0.88rem;">${esc(s.student_name)}</strong>
          <span class="lw-pill amber">Pending</span>
        </div>
        <div style="font-size:0.78rem; color:var(--teal); font-weight:700; margin-top:2px;">${esc(s.course_name)}</div>
        <div style="font-size:0.76rem; color:var(--muted); margin-top:3px;">${esc(s.project_title || 'Capstone Submission')}</div>
      </div>
    `).join('');
  };

  window.selectCapstoneSubmission = function (id) {
    selectedSubmissionId = id;
    const sub = capstoneQueue.find(s => s.id === id);
    if (!sub) return;
    document.querySelectorAll('.lw-sub-item').forEach(el => el.classList.toggle('active', el.getAttribute('onclick')?.includes(id)));
    const ws = document.getElementById('lwGraderWorkspace');
    if (!ws) return;
    const today = new Date().toISOString().slice(0, 10);
    ws.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px; padding-bottom:0.9rem; border-bottom:1px solid var(--border); margin-bottom:1rem;">
        <div>
          <span class="lw-pill blue">${esc(sub.course_name)}</span>
          <h3 style="margin-top:6px; font-size:1.15rem;">${esc(sub.project_title || 'Student Capstone Deliverable')}</h3>
          <div style="font-size:0.82rem; color:var(--muted);">Submitted by <strong>${esc(sub.student_name)}</strong> (${esc(sub.student_email)}) &bull; ${sub.submitted_at ? new Date(sub.submitted_at).toLocaleString() : ''}</div>
        </div>
        <a href="${esc(sub.project_url)}" target="_blank" rel="noopener noreferrer" class="lw-btn primary"><i class="fas fa-external-link-alt"></i> Open Student Deliverable</a>
      </div>

      ${sub.submission_notes ? `<div style="background:var(--bg); border-left:4px solid var(--teal); padding:0.75rem 0.9rem; border-radius:8px; font-size:0.84rem; margin-bottom:1rem;"><strong>Student Notes:</strong> ${esc(sub.submission_notes)}</div>` : ''}

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <strong style="font-size:0.88rem;">Interactive 100-Point Grading Rubric (Pass >= 70)</strong>
        <span id="lwRubricTotalPill" class="lw-pill green" style="font-size:0.85rem;">Total: 85 / 100 (PASS)</span>
      </div>

      <div class="lw-rubric-row">
        <div><strong>1. Data Cleaning &amp; Integrity</strong><div style="font-size:0.75rem; color:var(--muted);">No duplicates, broken nulls, or raw dirty text</div></div>
        <input type="number" id="rubC1" class="lw-input" min="0" max="25" value="22" style="width:74px; padding:5px 8px; font-weight:800;" oninput="recalcRubricTotal()" />
      </div>
      <div class="lw-rubric-row">
        <div><strong>2. Formula / SQL / Python / DAX Craft</strong><div style="font-size:0.75rem; color:var(--muted);">Dynamic, error-free logic &amp; best practices</div></div>
        <input type="number" id="rubC2" class="lw-input" min="0" max="30" value="25" style="width:74px; padding:5px 8px; font-weight:800;" oninput="recalcRubricTotal()" />
      </div>
      <div class="lw-rubric-row">
        <div><strong>3. Executive Visual Clarity &amp; Layout</strong><div style="font-size:0.75rem; color:var(--muted);">5-Second glance readability, labels &amp; hierarchy</div></div>
        <input type="number" id="rubC3" class="lw-input" min="0" max="25" value="21" style="width:74px; padding:5px 8px; font-weight:800;" oninput="recalcRubricTotal()" />
      </div>
      <div class="lw-rubric-row">
        <div><strong>4. Business Insights &amp; Recommendations</strong><div style="font-size:0.75rem; color:var(--muted);">Actionable takeaways backed by numbers</div></div>
        <input type="number" id="rubC4" class="lw-input" min="0" max="20" value="17" style="width:74px; padding:5px 8px; font-weight:800;" oninput="recalcRubricTotal()" />
      </div>

      <div style="margin:0.9rem 0 0.5rem;">
        <div style="font-size:0.76rem; font-weight:800; color:var(--muted); margin-bottom:6px;">1-Click Smart Feedback Macros:</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          <button type="button" class="lw-macro-chip" onclick="appendFeedbackMacro('Excellent data cleaning, error-free formulas/queries, and executive-ready insights. Approved for QR Certificate!')">+ Excellent &amp; Approved</button>
          <button type="button" class="lw-macro-chip" onclick="appendFeedbackMacro('Strong foundation, but please fix missing NULL/IFERROR handling and verify your KPI totals before resubmitting.')">+ Fix NULL / Formula Errors</button>
          <button type="button" class="lw-macro-chip" onclick="appendFeedbackMacro('Please add clear chart titles, currency formatting, and 3 written executive recommendations so stakeholders can act on your dashboard.')">+ Improve Visual Storytelling</button>
        </div>
      </div>

      <div class="lw-field">
        <label for="lwReviewNotes">Lecturer Feedback to Student (min 10 characters)</label>
        <textarea id="lwReviewNotes" class="lw-input" rows="3" placeholder="Write constructive feedback and rubric highlights..."></textarea>
      </div>

      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:1rem;">
        <label style="display:inline-flex; align-items:center; gap:8px; font-size:0.83rem; font-weight:700; cursor:pointer;">
          <input type="checkbox" id="lwCompletionCheck" checked /> Verified student completed curriculum &amp; original capstone work
        </label>
        <div style="display:inline-flex; align-items:center; gap:6px; font-size:0.8rem;">
          <span>Completion Date:</span>
          <input type="date" id="lwCompletionDate" class="lw-input" value="${today}" max="${today}" style="width:155px; padding:5px 8px;" />
        </div>
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="lw-btn primary" style="background:#107c41; border-color:#107c41; padding:0.7rem 1.2rem;" onclick="submitCapstoneDecision('${esc(sub.id)}', 'approved')"><i class="fas fa-check-circle"></i> Approve &amp; Unlock QR Certificate</button>
        <button type="button" class="lw-btn danger" style="padding:0.7rem 1.1rem;" onclick="submitCapstoneDecision('${esc(sub.id)}', 'rejected')"><i class="fas fa-undo"></i> Request Revision</button>
      </div>
    `;
  };

  window.recalcRubricTotal = function () {
    const c1 = Math.min(25, Math.max(0, Number(document.getElementById('rubC1')?.value) || 0));
    const c2 = Math.min(30, Math.max(0, Number(document.getElementById('rubC2')?.value) || 0));
    const c3 = Math.min(25, Math.max(0, Number(document.getElementById('rubC3')?.value) || 0));
    const c4 = Math.min(20, Math.max(0, Number(document.getElementById('rubC4')?.value) || 0));
    const total = c1 + c2 + c3 + c4;
    const pill = document.getElementById('lwRubricTotalPill');
    if (pill) {
      pill.textContent = `Total: ${total} / 100 (${total >= 70 ? 'PASS' : 'NEEDS REVISION'})`;
      pill.className = 'lw-pill ' + (total >= 70 ? 'green' : 'red');
    }
    return total;
  };

  window.appendFeedbackMacro = function (text) {
    const ta = document.getElementById('lwReviewNotes');
    if (!ta) return;
    ta.value = ta.value.trim() ? (ta.value.trim() + ' ' + text) : text;
    ta.focus();
  };

  window.submitCapstoneDecision = async function (submissionId, decision) {
    const score = window.recalcRubricTotal();
    const rawNotes = (document.getElementById('lwReviewNotes')?.value || '').trim();
    const notes = `[Rubric Score: ${score}/100] ${rawNotes}`;
    const confirmed = Boolean(document.getElementById('lwCompletionCheck')?.checked);
    const completionDate = document.getElementById('lwCompletionDate')?.value || new Date().toISOString().slice(0, 10);
    if (rawNotes.length < 10) {
      showToast('Please write at least 10 characters of lecturer feedback first.', true);
      return;
    }
    const res = await fetch('/api/auth', {
      method: 'POST',
      credentials: 'include',
      headers: authHeaders(),
      body: JSON.stringify({
        action: 'review_course_submission',
        submissionId,
        decision,
        reviewNotes: notes,
        completionConfirmed: confirmed,
        completionDate
      })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      showToast(decision === 'approved' ? 'Capstone Approved! Student can now download their QR Certificate.' : 'Revision feedback saved.');
      selectedSubmissionId = null;
      document.getElementById('lwGraderWorkspace').innerHTML = '<div style="text-align:center; padding:3rem 1rem; color:var(--muted);">Review saved. Select the next submission on the left.</div>';
      window.loadCapstoneQueue();
    } else {
      showToast(data.error || 'Could not submit capstone decision.', true);
    }
  };

  // =========================================================================
  // 5. COHORT ANNOUNCEMENTS
  // =========================================================================
  window.loadAnnouncements = async function () {
    try {
      const res = await fetch('/api/site-data?action=announcements');
      if (res.ok) {
        const d = await res.json();
        announcementsCache = Array.isArray(d.announcements) ? d.announcements : [];
      }
    } catch (_) {}
    const kEl = document.getElementById('kpiAnnouncementsCount');
    if (kEl) kEl.textContent = String(announcementsCache.length);
    const box = document.getElementById('lwAnnouncementsList');
    if (!box) return;
    if (!announcementsCache.length) {
      box.innerHTML = '<div style="padding:1.2rem; text-align:center; color:var(--muted); border:1px dashed var(--border); border-radius:12px;">No announcements published yet. Post one on the left to notify students inside their studios!</div>';
      return;
    }
    box.innerHTML = announcementsCache.map(a => {
      const pClass = a.priority === 'urgent' ? 'amber' : (a.priority === 'live' ? 'green' : 'blue');
      const trackLbl = a.courseKey === 'all' ? 'All Classrooms' : (TRACK_META[a.courseKey]?.label || a.courseKey);
      return `
        <div style="background:var(--bg); border:1.5px solid var(--border); border-radius:12px; padding:0.9rem 1rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:5px;">
            <div>
              <span class="lw-pill ${pClass}">${esc(trackLbl)}</span>
              <strong style="display:block; margin-top:5px; font-size:0.92rem;">${esc(a.title)}</strong>
            </div>
            <button type="button" class="lw-btn soft" style="padding:4px 8px; font-size:0.72rem; color:#dc2626;" onclick="deleteAnnouncement('${esc(a.id)}')"><i class="fas fa-trash"></i></button>
          </div>
          <p style="font-size:0.84rem; color:var(--ink); opacity:0.88; line-height:1.55; margin-bottom:6px;">${esc(a.message)}</p>
          <div style="font-size:0.73rem; color:var(--muted);">Posted by ${esc(a.authorName)} &bull; ${a.createdAt ? new Date(a.createdAt).toLocaleString() : ''}</div>
        </div>
      `;
    }).join('');
  };

  window.handlePublishAnnouncement = async function (e) {
    if (e) e.preventDefault();
    const courseKey = document.getElementById('annCourse')?.value || 'all';
    const priority = document.getElementById('annPriority')?.value || 'normal';
    const title = (document.getElementById('annTitle')?.value || '').trim();
    const message = (document.getElementById('annMessage')?.value || '').trim();
    const res = await fetch('/api/site-data', {
      method: 'POST',
      credentials: 'include',
      headers: authHeaders(),
      body: JSON.stringify({ action: 'publish_announcement', courseKey, priority, title, message })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      document.getElementById('lwAnnouncementForm').reset();
      showToast('Announcement published live to student studios!');
      window.loadAnnouncements();
    } else {
      showToast(data.error || 'Could not publish announcement.', true);
    }
  };

  window.deleteAnnouncement = async function (id) {
    const res = await fetch('/api/site-data', {
      method: 'POST',
      credentials: 'include',
      headers: authHeaders(),
      body: JSON.stringify({ action: 'delete_announcement', id })
    });
    if (res.ok) {
      showToast('Announcement removed.');
      window.loadAnnouncements();
    }
  };

  // =========================================================================
  // 6. STUDENT LESSON Q&A INBOX
  // =========================================================================
  window.loadQaInbox = async function () {
    try {
      const res = await fetch('/api/site-data?action=lesson_qa');
      if (res.ok) {
        const d = await res.json();
        qaCache = Array.isArray(d.questions) ? d.questions : [];
      }
    } catch (_) {}
    const openCount = qaCache.filter(q => q.status !== 'answered').length;
    const kOpen = document.getElementById('kpiOpenQa');
    const kSub = document.getElementById('kpiQaTotalSub');
    if (kOpen) kOpen.textContent = String(openCount);
    if (kSub) kSub.textContent = `${qaCache.length} total lesson question${qaCache.length === 1 ? '' : 's'}`;
    window.renderQaInbox();
  };

  window.renderQaInbox = function () {
    const box = document.getElementById('lwQaList');
    if (!box) return;
    const mode = document.getElementById('qaStatusFilter')?.value || 'open';
    let items = qaCache.slice();
    if (mode === 'open') items.sort((a, b) => (a.status === 'answered' ? 1 : 0) - (b.status === 'answered' ? 1 : 0));
    if (mode === 'answered') items = items.filter(q => q.status === 'answered');

    if (!items.length) {
      box.innerHTML = '<div style="padding:1.5rem; text-align:center; color:var(--muted); border:1px dashed var(--border); border-radius:12px;">No student lesson questions yet. When students click "Ask Lecturer" inside any studio lesson, their question appears here!</div>';
      return;
    }

    box.innerHTML = items.map(q => {
      const trackLbl = TRACK_META[q.courseKey]?.label || q.courseKey;
      const repliesHtml = (Array.isArray(q.replies) ? q.replies : []).map(r => `
        <div style="margin-top:8px; padding:0.65rem 0.85rem; border-radius:9px; background:rgba(16,185,129,0.1); border-left:3px solid #10b981; font-size:0.83rem;">
          <strong>${esc(r.authorName)} (${esc(r.authorRole || 'Lecturer')})</strong>
          <span style="font-size:0.72rem; color:var(--muted); margin-left:6px;">${r.createdAt ? new Date(r.createdAt).toLocaleString() : ''}</span>
          <div style="margin-top:3px;">${esc(r.text)}</div>
        </div>
      `).join('');
      return `
        <div style="background:var(--bg); border:1.5px solid var(--border); border-radius:14px; padding:1rem 1.1rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
            <div>
              <span class="lw-pill blue">${esc(trackLbl)}</span>
              <span class="lw-pill ${q.status === 'answered' ? 'green' : 'amber'}" style="margin-left:4px;">${q.status === 'answered' ? 'Answered' : 'Needs Reply'}</span>
            </div>
            <span style="font-size:0.74rem; color:var(--muted);">${esc(q.studentName)} &bull; ${q.createdAt ? new Date(q.createdAt).toLocaleString() : ''}</span>
          </div>
          <div style="font-size:0.77rem; font-weight:800; color:var(--teal); margin-bottom:4px;">Lesson: ${esc(q.lessonTitle)}</div>
          <p style="font-size:0.9rem; font-weight:600; margin-bottom:8px;">${esc(q.question)}</p>
          ${repliesHtml}
          <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
            <input type="text" id="qaReply_${esc(q.id)}" class="lw-input" placeholder="Write your lecturer explanation or formula hint..." style="flex:1; min-width:220px; padding:6px 10px; font-size:0.83rem;" />
            <button type="button" class="lw-btn primary" onclick="submitQaReply('${esc(q.id)}')"><i class="fas fa-reply"></i> Reply</button>
          </div>
        </div>
      `;
    }).join('');
  };

  window.submitQaReply = async function (qId) {
    const inp = document.getElementById('qaReply_' + qId);
    const reply = (inp?.value || '').trim();
    if (reply.length < 2) {
      showToast('Write a reply before submitting.', true);
      return;
    }
    const res = await fetch('/api/site-data', {
      method: 'POST',
      credentials: 'include',
      headers: authHeaders(),
      body: JSON.stringify({ action: 'reply_lesson_question', id: qId, reply })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      showToast('Reply sent to student!');
      window.loadQaInbox();
    } else {
      showToast(data.error || 'Could not post reply.', true);
    }
  };

  document.addEventListener('DOMContentLoaded', checkLecturerAuth);
})();

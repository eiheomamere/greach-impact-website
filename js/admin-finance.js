/* Greach Impact Academy — Executive Financial & Stewardship Command Center (js/admin-finance.js) */
(function () {
  'use strict';

  let financeState = null;
  let currentPeriod = 'month';
  let customFrom = '';
  let customTo = '';
  let cashFlowChart = null;
  let breakdownChart = null;
  let trackerFilterMode = 'active'; // 'active' | 'done' | 'all'

  const CATEGORY_META = {
    course_orders_auto: { label: 'Course Registrations (Auto)', color: '#10b981', icon: 'fa-graduation-cap' },
    course_sales: { label: 'Course Registrations (Manual)', color: '#059669', icon: 'fa-book-open' },
    consulting: { label: 'Consulting & Dashboards', color: '#0284c7', icon: 'fa-briefcase' },
    grants: { label: 'Grants & Partnerships', color: '#0d9488', icon: 'fa-handshake' },
    sponsorship: { label: 'Sponsorships & Support', color: '#6366f1', icon: 'fa-heart' },
    other_income: { label: 'Other Income', color: '#22c55e', icon: 'fa-coins' },

    tithe: { label: 'Tithe (10%)', color: '#16a34a', icon: 'fa-hand-holding-heart' },
    kingdom_investment: { label: 'Kingdom Investment (20%)', color: '#2563eb', icon: 'fa-crown' },
    tax: { label: 'Tax Reserve / Remittance', color: '#d97706', icon: 'fa-landmark' },
    savings: { label: 'Business Savings Reserve', color: '#0e9aa7', icon: 'fa-piggy-bank' },

    salaries: { label: 'Salaries & Staff Stipends', color: '#ef4444', icon: 'fa-users' },
    maintenance: { label: 'Maintenance & Repairs', color: '#f97316', icon: 'fa-tools' },
    house_bill: { label: 'House Bill / Rent', color: '#8b5cf6', icon: 'fa-home' },
    internet: { label: 'Internet & Data', color: '#06b6d4', icon: 'fa-wifi' },
    light: { label: 'Light / Electricity / Fuel', color: '#eab308', icon: 'fa-bolt' },
    call_credit: { label: 'Call / Airtime / Credit', color: '#ec4899', icon: 'fa-phone-alt' },
    software_hosting: { label: 'Software, Domain & Hosting', color: '#3b82f6', icon: 'fa-server' },
    marketing: { label: 'Marketing & Advertising', color: '#a855f7', icon: 'fa-bullhorn' },
    transport: { label: 'Transport & Logistics', color: '#14b8a6', icon: 'fa-car' },
    equipment: { label: 'Equipment & Hardware', color: '#64748b', icon: 'fa-laptop' },
    miscellaneous: { label: 'Miscellaneous', color: '#94a3b8', icon: 'fa-ellipsis-h' },
    other_expense: { label: 'Other Expense', color: '#475569', icon: 'fa-receipt' }
  };

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  function fmtNgn(n) {
    const val = Number(n) || 0;
    const neg = val < 0;
    return (neg ? '-₦' : '₦') + Math.round(Math.abs(val)).toLocaleString('en-NG');
  }

  function getAdminToken() {
    try {
      if (typeof currentAdminSession !== 'undefined' && currentAdminSession && currentAdminSession.token) {
        return currentAdminSession.token;
      }
      const raw = sessionStorage.getItem('greach_admin_auth_v2') || localStorage.getItem('greach_admin_auth_v2');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.token) return parsed.token;
      }
      return sessionStorage.getItem('greach_admin_token') || localStorage.getItem('greach_admin_token') || '';
    } catch (_) {
      return '';
    }
  }

  function toast(title, msg, type = 'success', duration = 5000) {
    if (typeof window.showToast === 'function') {
      window.showToast(title, msg, type, duration);
    } else {
      alert(title + ': ' + msg);
    }
  }

  async function callFinanceApi(method, path, body) {
    const token = getAdminToken();
    const res = await fetch('/api/finance' + path, {
      method,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': 'Bearer ' + token } : {})
      },
      ...(body ? { body: JSON.stringify(body) } : {})
    });
    const data = await res.json().catch(() => ({ success: false, error: 'Invalid server response' }));
    return { ok: res.ok, status: res.status, data };
  }

  window.loadFinanceDashboard = async function (periodOverride) {
    if (periodOverride) currentPeriod = periodOverride;
    document.querySelectorAll('.fin-period-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.period === currentPeriod);
    });

    const statusBadge = document.getElementById('finSyncStatusBadge');
    if (statusBadge) statusBadge.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Syncing Cloud Ledger...';

    let qs = `?action=dashboard&period=${encodeURIComponent(currentPeriod)}`;
    if (currentPeriod === 'custom' && customFrom && customTo) {
      qs += `&from=${encodeURIComponent(customFrom)}&to=${encodeURIComponent(customTo)}`;
    }

    const { ok, data } = await callFinanceApi('GET', qs);
    if (!ok || !data.success) {
      if (statusBadge) statusBadge.innerHTML = `<i class="fas fa-exclamation-triangle" style="color:#dc2626;"></i> ${esc(data.error || 'Could not load finance data')}`;
      return;
    }

    financeState = data;
    if (statusBadge) {
      statusBadge.innerHTML = `<i class="fas fa-check-circle" style="color:#10b981;"></i> Live Cloud Sync · ${esc(data.summary.periodLabel)}`;
    }

    renderFinanceKpis();
    renderStewardshipCards();
    renderFundTrackers();
    renderFinanceCharts();
    renderBudgetVariance();
    renderCategoryStatementTable();
    renderFinanceLedgerTable();
    populateFinanceSettingsForm();
  };

  window.applyCustomFinanceRange = function () {
    const f = document.getElementById('finFromDate')?.value || '';
    const t = document.getElementById('finToDate')?.value || '';
    if (!f || !t) {
      toast('Select Dates', 'Choose both Start Date and End Date first.', 'warning');
      return;
    }
    customFrom = f;
    customTo = t;
    window.loadFinanceDashboard('custom');
  };

  function renderFinanceKpis() {
    if (!financeState) return;
    const s = financeState.summary;
    const st = s.stewardship;

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setTxt('finKpiIncome', fmtNgn(s.totalIncome));
    setTxt('finKpiIncomeSub', `Course Orders: ${fmtNgn(s.courseOrdersIncome)} · Manual: ${fmtNgn(s.manualIncome)}`);
    setTxt('finKpiExpenses', fmtNgn(s.totalExpenses));
    setTxt('finKpiExpensesSub', s.pendingExpenses > 0 ? `${fmtNgn(s.pendingExpenses)} pending bills` : `${s.totalIncome > 0 ? ((s.totalExpenses / s.totalIncome) * 100).toFixed(1) : '0'}% of income`);
    setTxt('finKpiNet', fmtNgn(s.netCashFlow));
    setTxt('finKpiNetSub', `Margin: ${s.netMarginPct}% · After obligations: ${fmtNgn(s.netAfterObligations)}`);

    setTxt('finKpiTitheDue', st.tithe.due === 0 && st.tithe.target > 0 ? 'DONE ✓' : fmtNgn(st.tithe.due));
    setTxt('finKpiTitheSub', `${st.tithe.pct}% Target: ${fmtNgn(st.tithe.target)} · Paid: ${fmtNgn(st.tithe.paid)}`);

    setTxt('finKpiKingdomDue', st.kingdom_investment.due === 0 && st.kingdom_investment.target > 0 ? 'DONE ✓' : fmtNgn(st.kingdom_investment.due));
    setTxt('finKpiKingdomSub', `${st.kingdom_investment.pct}% Target: ${fmtNgn(st.kingdom_investment.target)} · Paid: ${fmtNgn(st.kingdom_investment.paid)}`);

    setTxt('finKpiTaxDue', st.tax.due === 0 && st.tax.target > 0 ? 'DONE ✓' : fmtNgn(st.tax.due));
    setTxt('finKpiTaxSub', `${st.tax.pct}% Reserve: ${fmtNgn(st.tax.target)} · Remitted: ${fmtNgn(st.tax.paid)}`);

    // Update Admin Header KPI card if present
    const hdrFin = document.getElementById('statFinanceNetCash');
    if (hdrFin) hdrFin.textContent = fmtNgn(s.netCashFlow);
    const hdrSub = document.getElementById('statFinanceSub');
    if (hdrSub) {
      const givingDue = st.tithe.due + st.kingdom_investment.due;
      hdrSub.textContent = givingDue > 0 ? `Tithe+Kingdom due: ${fmtNgn(givingDue)}` : 'All stewardship settled ✓';
    }
  }

  function renderStewardshipCards() {
    const container = document.getElementById('finStewardshipCards');
    if (!container || !financeState) return;
    const st = financeState.summary.stewardship;

    const cards = [
      { key: 'tithe', title: `Tithe (${st.tithe.pct}%)`, color: '#16a34a', bg: '#f0fdf4', border: '#86efac', icon: 'fa-hand-holding-heart', data: st.tithe, desc: 'First-fruits 10% stewardship off total income' },
      { key: 'kingdom_investment', title: `Kingdom Investment (${st.kingdom_investment.pct}%)`, color: '#2563eb', bg: '#eff6ff', border: '#93c5fd', icon: 'fa-crown', data: st.kingdom_investment, desc: '20% dedicated Kingdom impact & mission seed' },
      { key: 'tax', title: `Tax Reserve (${st.tax.pct}%)`, color: '#d97706', bg: '#fffbeb', border: '#fcd34d', icon: 'fa-landmark', data: st.tax, desc: 'Statutory tax set-aside (VAT / CIT / WHT)' },
      { key: 'savings', title: `Business Savings (${st.savings.pct}%)`, color: '#0e9aa7', bg: '#f0fdfa', border: '#5eead4', icon: 'fa-piggy-bank', data: st.savings, desc: 'Emergency runway & Academy growth reserve' }
    ];

    container.innerHTML = cards.map(c => {
      const pctDone = c.data.target > 0 ? Math.min(100, Math.round((c.data.paid / c.data.target) * 100)) : 0;
      const isDone = c.data.target > 0 && c.data.due === 0;
      return `
        <div style="background:${c.bg}; border:1.5px solid ${c.border}; border-radius:14px; padding:1rem 1.1rem; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <strong style="color:#0f172a; font-size:0.95rem;"><i class="fas ${c.icon}" style="color:${c.color}; margin-right:6px;"></i>${esc(c.title)}</strong>
              <span style="font-size:0.72rem; font-weight:800; padding:3px 9px; border-radius:999px; background:${isDone ? '#16a34a' : '#ffffff'}; color:${isDone ? '#ffffff' : c.color}; border:1px solid ${isDone ? '#16a34a' : c.border};">
                ${isDone ? '✓ DONE' : (c.data.target === 0 ? 'NO INCOME YET' : 'BALANCE DUE')}
              </span>
            </div>
            <div style="font-size:0.76rem; color:#475569; margin-top:3px;">${esc(c.desc)}</div>

            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:10px; background:#ffffff; border-radius:10px; padding:8px 10px; border:1px solid rgba(15,23,42,0.08);">
              <div><div style="font-size:0.68rem; color:#64748b; text-transform:uppercase; font-weight:700;">Target</div><strong style="font-size:0.88rem; color:#0f172a;">${fmtNgn(c.data.target)}</strong></div>
              <div><div style="font-size:0.68rem; color:#64748b; text-transform:uppercase; font-weight:700;">Paid</div><strong style="font-size:0.88rem; color:#15803d;">${fmtNgn(c.data.paid)}</strong></div>
              <div><div style="font-size:0.68rem; color:#64748b; text-transform:uppercase; font-weight:700;">Due</div><strong style="font-size:0.88rem; color:${c.data.due > 0 ? '#dc2626' : '#15803d'};">${fmtNgn(c.data.due)}</strong></div>
            </div>

            <div style="margin-top:8px;">
              <div style="display:flex; justify-content:space-between; font-size:0.72rem; font-weight:700; color:#475569; margin-bottom:3px;">
                <span>Completion</span><span>${pctDone}%</span>
              </div>
              <div style="height:7px; background:rgba(15,23,42,0.1); border-radius:999px; overflow:hidden;">
                <div style="height:100%; width:${pctDone}%; background:${c.color}; border-radius:999px; transition:width 0.35s ease;"></div>
              </div>
            </div>
          </div>

          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${c.data.due > 0 ? `
              <button type="button" class="btn-primary" style="flex:1; justify-content:center; padding:7px 10px; font-size:0.78rem; background:${c.color}; border-color:${c.color};" onclick="handleMarkStewardshipDone('${c.key}', ${c.data.due}, false, this)">
                <i class="fas fa-check-circle"></i> Mark Done (${fmtNgn(c.data.due)})
              </button>
              <button type="button" class="btn-action" style="padding:7px 10px; font-size:0.76rem; background:#ffffff;" onclick="handleMarkStewardshipDone('${c.key}', ${c.data.due}, true, this)">
                Partial
              </button>
            ` : `
              <button type="button" class="btn-action" style="flex:1; justify-content:center; padding:7px 10px; font-size:0.78rem; background:#ffffff; color:#15803d; border-color:#86efac;" onclick="handleMarkStewardshipDone('${c.key}', 0, true, this)">
                <i class="fas fa-plus"></i> ${isDone ? 'Completed ✓ (Log Extra)' : 'Log Payment Manually'}
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');
  }

  window.handleMarkStewardshipDone = async function (bucket, suggestedAmount, askCustom, btn) {
    const label = (CATEGORY_META[bucket] || {}).label || bucket;
    let amount = Number(suggestedAmount) || 0;
    let note = '';

    if (askCustom || amount <= 0) {
      const inp = prompt(`Enter amount paid in ₦ for ${label}:`, amount > 0 ? String(amount) : '');
      if (inp === null) return;
      amount = Number(String(inp).replace(/[^0-9.]/g, ''));
      if (!Number.isFinite(amount) || amount <= 0) {
        toast('Invalid Amount', 'Please enter a positive Naira amount.', 'warning');
        return;
      }
      note = prompt(`Optional reference / receipt note for this ${label} payment:`, '') || '';
    } else {
      if (!confirm(`Mark ${label} as DONE?\n\nThis will record ${fmtNgn(amount)} as Paid & Completed in your cloud financial ledger.`)) {
        return;
      }
      note = `Full ${label} settled via 1-Click Mark Done`;
    }

    if (btn) btn.disabled = true;
    const { ok, data } = await callFinanceApi('POST', '', {
      action: 'mark_stewardship_done',
      bucket,
      amount_ngn: amount,
      periodLabel: financeState?.summary?.periodLabel || 'Current Period',
      notes: note
    });
    if (btn) btn.disabled = false;

    if (ok && data.success) {
      toast('Marked Done ✓', `${label} (${fmtNgn(amount)}) recorded as Completed!`, 'success');
      await window.loadFinanceDashboard();
    } else {
      toast('Save Failed', data.error || 'Could not mark stewardship done.', 'error');
    }
  };

  window.setFundTrackerFilter = function (mode) {
    trackerFilterMode = mode;
    document.querySelectorAll('.fin-trk-filter-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    renderFundTrackers();
  };

  function renderFundTrackers() {
    const box = document.getElementById('finFundTrackersList');
    if (!box || !financeState) return;
    const all = Array.isArray(financeState.fundTrackers) ? financeState.fundTrackers : [];
    const list = trackerFilterMode === 'active'
      ? all.filter(f => f.status !== 'done')
      : (trackerFilterMode === 'done' ? all.filter(f => f.status === 'done') : all);

    const activeBadge = document.getElementById('finActiveTrackersBadge');
    if (activeBadge) activeBadge.textContent = String(all.filter(f => f.status !== 'done').length);

    if (!list.length) {
      box.innerHTML = `<div style="padding:1.6rem; text-align:center; color:#64748b; border:1.5px dashed #cbd5e1; border-radius:12px;">
        ${trackerFilterMode === 'done' ? 'No completed funds or bills yet.' : 'No active fund or bill trackers yet. Click <strong>"+ Add Fund / Bill Tracker"</strong> to track salaries, rent, internet, light, maintenance, or savings targets and mark them Done!'}
      </div>`;
      return;
    }

    box.innerHTML = list.map(f => {
      const target = Number(f.target_amount) || 0;
      const funded = Number(f.funded_amount) || 0;
      const rem = Math.max(0, target - funded);
      const pct = target > 0 ? Math.min(100, Math.round((funded / target) * 100)) : 0;
      const isDone = f.status === 'done';
      const catMeta = CATEGORY_META[f.category] || { label: f.category, color: '#0e9aa7' };
      const overdue = !isDone && f.due_date && (new Date(f.due_date + 'T23:59:59Z').getTime() < Date.now());

      return `
        <div style="background:${isDone ? '#f8fafc' : '#ffffff'}; border:1.5px solid ${isDone ? '#bbf7d0' : (overdue ? '#fca5a5' : '#e2e8f0')}; border-left:4px solid ${isDone ? '#16a34a' : (overdue ? '#dc2626' : catMeta.color)}; border-radius:12px; padding:0.9rem 1rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap;">
            <div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <strong style="color:#0A0A5E; font-size:0.94rem; ${isDone ? 'text-decoration:line-through; opacity:0.75;' : ''}">${esc(f.title)}</strong>
                <span style="font-size:0.7rem; font-weight:800; padding:2px 8px; border-radius:999px; background:#f1f5f9; color:#334155;">${esc(catMeta.label)}</span>
                ${overdue ? '<span style="font-size:0.7rem; font-weight:800; padding:2px 8px; border-radius:999px; background:#fee2e2; color:#dc2626;">OVERDUE</span>' : ''}
                ${isDone ? '<span style="font-size:0.7rem; font-weight:800; padding:2px 8px; border-radius:999px; background:#dcfce7; color:#15803d;">✓ DONE</span>' : ''}
              </div>
              <div style="font-size:0.77rem; color:#475569; margin-top:4px;">
                Funded: <strong style="color:#15803d;">${fmtNgn(funded)}</strong> / <strong>${fmtNgn(target)}</strong>
                ${!isDone ? ` &bull; Remaining: <strong style="color:#b45309;">${fmtNgn(rem)}</strong>` : ''}
                ${f.due_date ? ` &bull; Due: <strong>${esc(f.due_date)}</strong>` : ''}
                ${isDone && f.completed_at ? ` &bull; Completed: ${new Date(f.completed_at).toLocaleDateString()}` : ''}
              </div>
              ${f.notes ? `<div style="font-size:0.74rem; color:#64748b; margin-top:3px;">${esc(f.notes)}</div>` : ''}
            </div>

            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              ${!isDone ? `
                <button type="button" class="btn-action" style="padding:5px 9px; font-size:0.75rem;" onclick="handleTopUpFundTracker('${esc(f.id)}', '${esc(f.title)}', ${rem})">
                  <i class="fas fa-plus"></i> Add ₦
                </button>
                <button type="button" class="btn-primary" style="padding:5px 11px; font-size:0.76rem; background:#107C41; border-color:#107C41;" onclick="handleToggleFundTrackerDone('${esc(f.id)}', 'done', '${esc(f.title)}', this)">
                  <i class="fas fa-check"></i> Mark Done
                </button>
              ` : `
                <button type="button" class="btn-action" style="padding:5px 9px; font-size:0.74rem;" onclick="handleToggleFundTrackerDone('${esc(f.id)}', 'in_progress', '${esc(f.title)}', this)">
                  <i class="fas fa-undo"></i> Reopen
                </button>
              `}
              <button type="button" class="btn-action" style="padding:5px 8px; font-size:0.74rem; color:#dc2626;" onclick="handleDeleteFundTracker('${esc(f.id)}', this)" title="Delete tracker">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <div style="margin-top:8px; height:6px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
            <div style="height:100%; width:${pct}%; background:${isDone ? '#16a34a' : catMeta.color}; border-radius:999px;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  window.handleTopUpFundTracker = async function (id, title, rem) {
    const raw = prompt(`Add funded amount (₦) toward "${title}" (Remaining: ${fmtNgn(rem)}):`, rem > 0 ? String(rem) : '');
    if (raw === null) return;
    const addAmt = Number(String(raw).replace(/[^0-9.]/g, ''));
    if (!Number.isFinite(addAmt) || addAmt <= 0) return;
    const { ok, data } = await callFinanceApi('POST', '', {
      action: 'update_fund_tracker',
      id,
      add_amount: addAmt
    });
    if (ok && data.success) {
      toast('Fund Updated', `Added ${fmtNgn(addAmt)} to "${title}".`, 'success');
      await window.loadFinanceDashboard();
    } else {
      toast('Update Failed', data.error || 'Could not update fund.', 'error');
    }
  };

  window.handleToggleFundTrackerDone = async function (id, nextStatus, title, btn) {
    let recordInLedger = false;
    if (nextStatus === 'done') {
      recordInLedger = confirm(`Mark "${title}" as DONE?\n\nClick OK to ALSO record this completed payment automatically in your Expense/Stewardship Ledger (recommended), or Cancel to skip?`);
      // If user clicked Cancel on ledger prompt, ask whether they still want to mark Done without ledger entry
      if (!recordInLedger) {
        if (!confirm(`Mark "${title}" as DONE without adding a new ledger transaction?`)) return;
      }
    }
    if (btn) btn.disabled = true;
    const { ok, data } = await callFinanceApi('POST', '', {
      action: 'update_fund_tracker',
      id,
      status: nextStatus,
      record_in_ledger: recordInLedger
    });
    if (btn) btn.disabled = false;
    if (ok && data.success) {
      toast(nextStatus === 'done' ? 'Completed ✓' : 'Tracker Reopened', `"${title}" updated.`, 'success');
      await window.loadFinanceDashboard();
    } else {
      toast('Error', data.error || 'Could not update tracker.', 'error');
    }
  };

  window.handleDeleteFundTracker = async function (id, btn) {
    if (!confirm('Delete this fund/bill tracker permanently?')) return;
    if (btn) btn.disabled = true;
    const { ok, data } = await callFinanceApi('POST', '', { action: 'delete_fund_tracker', id });
    if (btn) btn.disabled = false;
    if (ok && data.success) {
      toast('Deleted', 'Fund tracker removed.', 'info');
      await window.loadFinanceDashboard();
    } else {
      toast('Error', data.error || 'Could not delete tracker.', 'error');
    }
  };

  function renderFinanceCharts() {
    if (!financeState || typeof window.Chart === 'undefined') return;
    const s = financeState.summary;

    // 1. 6-Month Cash Flow Combo Chart
    const cfCanvas = document.getElementById('finCashFlowChart');
    if (cfCanvas) {
      if (cashFlowChart) cashFlowChart.destroy();
      const trend = s.monthlyTrend || [];
      cashFlowChart = new window.Chart(cfCanvas.getContext('2d'), {
        type: 'bar',
        data: {
          labels: trend.map(t => t.label),
          datasets: [
            { label: 'Total Income (₦)', data: trend.map(t => t.income), backgroundColor: 'rgba(16, 185, 129, 0.85)', borderRadius: 6 },
            { label: 'Operating & Bills (₦)', data: trend.map(t => t.expenses), backgroundColor: 'rgba(239, 68, 68, 0.82)', borderRadius: 6 },
            { label: 'Tithe, Kingdom & Tax (₦)', data: trend.map(t => t.allocations), backgroundColor: 'rgba(37, 99, 235, 0.82)', borderRadius: 6 },
            { label: 'Net Cash Flow (₦)', data: trend.map(t => t.net), type: 'line', borderColor: '#0A0A5E', backgroundColor: '#0A0A5E', borderWidth: 3, tension: 0.3, fill: false, pointRadius: 4 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } },
          scales: {
            y: { beginAtZero: true, ticks: { callback: v => '₦' + Number(v).toLocaleString() } }
          }
        }
      });
    }

    // 2. Outflow & Stewardship Breakdown Doughnut
    const brCanvas = document.getElementById('finBreakdownChart');
    if (brCanvas) {
      if (breakdownChart) breakdownChart.destroy();
      const slices = [];
      const st = s.stewardship;
      if (st.tithe.paid > 0) slices.push({ label: `Tithe (${st.tithe.pct}%)`, val: st.tithe.paid, color: '#16a34a' });
      if (st.kingdom_investment.paid > 0) slices.push({ label: `Kingdom Inv. (${st.kingdom_investment.pct}%)`, val: st.kingdom_investment.paid, color: '#2563eb' });
      if (st.tax.paid > 0) slices.push({ label: 'Tax Remitted', val: st.tax.paid, color: '#d97706' });
      Object.entries(s.expenseByCategory || {}).forEach(([k, v]) => {
        if (Number(v) > 0) {
          const meta = CATEGORY_META[k] || { label: k, color: '#64748b' };
          slices.push({ label: meta.label, val: Number(v), color: meta.color });
        }
      });

      const hasData = slices.length > 0;
      breakdownChart = new window.Chart(brCanvas.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: hasData ? slices.map(x => x.label) : ['No Outflows Logged Yet'],
          datasets: [{
            data: hasData ? slices.map(x => x.val) : [1],
            backgroundColor: hasData ? slices.map(x => x.color) : ['#e2e8f0'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '58%',
          plugins: {
            legend: { position: 'right', labels: { boxWidth: 11, font: { size: 11 } } },
            tooltip: {
              callbacks: {
                label: (ctx) => hasData ? ` ${ctx.label}: ${fmtNgn(ctx.raw)}` : ' Record expenses or allocations to see breakdown'
              }
            }
          }
        }
      });
    }
  }

  function renderBudgetVariance() {
    const box = document.getElementById('finBudgetVarianceBox');
    if (!box || !financeState) return;
    const budgets = financeState.settings?.monthly_budgets || {};
    const actuals = financeState.monthSummary?.expenseByCategory || {};
    const keys = ['salaries', 'house_bill', 'light', 'internet', 'maintenance', 'call_credit', 'software_hosting', 'marketing', 'transport', 'equipment', 'miscellaneous'];

    box.innerHTML = keys.map(k => {
      const meta = CATEGORY_META[k] || { label: k };
      const budget = Number(budgets[k]) || 0;
      const spent = Number(actuals[k]) || 0;
      const pct = budget > 0 ? Math.round((spent / budget) * 100) : (spent > 0 ? 100 : 0);
      const barColor = pct > 100 ? '#dc2626' : (pct >= 80 ? '#f59e0b' : '#10b981');
      return `
        <div style="margin-bottom:10px;">
          <div style="display:flex; justify-content:space-between; font-size:0.78rem; margin-bottom:3px;">
            <span style="font-weight:700; color:#1e293b;">${esc(meta.label)}</span>
            <span style="color:#475569;"><strong>${fmtNgn(spent)}</strong> / ${fmtNgn(budget)} <strong style="color:${barColor};">(${pct}%)</strong></span>
          </div>
          <div style="height:7px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
            <div style="height:100%; width:${Math.min(100, pct)}%; background:${barColor}; border-radius:999px;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderCategoryStatementTable() {
    const tbody = document.getElementById('finCategorySummaryBody');
    if (!tbody || !financeState) return;
    const wk = financeState.weekSummary;
    const mo = financeState.monthSummary;
    const cur = financeState.summary;

    const pctOfInc = (val) => cur.totalIncome > 0 ? ((val / cur.totalIncome) * 100).toFixed(1) + '%' : '—';

    const rows = [
      { label: 'TOTAL INCOME (Orders + Manual)', wk: wk.totalIncome, mo: mo.totalIncome, cur: cur.totalIncome, bold: true, color: '#15803d', bg: '#f0fdf4' },
      { label: `Tithe (${cur.stewardship.tithe.pct}% Target / Paid)`, wk: `${fmtNgn(wk.stewardship.tithe.target)} / ${fmtNgn(wk.stewardship.tithe.paid)}`, mo: `${fmtNgn(mo.stewardship.tithe.target)} / ${fmtNgn(mo.stewardship.tithe.paid)}`, cur: `${fmtNgn(cur.stewardship.tithe.target)} / ${fmtNgn(cur.stewardship.tithe.paid)}`, rawPct: cur.stewardship.tithe.pct + '%', color: '#16a34a' },
      { label: `Kingdom Investment (${cur.stewardship.kingdom_investment.pct}% Target / Paid)`, wk: `${fmtNgn(wk.stewardship.kingdom_investment.target)} / ${fmtNgn(wk.stewardship.kingdom_investment.paid)}`, mo: `${fmtNgn(mo.stewardship.kingdom_investment.target)} / ${fmtNgn(mo.stewardship.kingdom_investment.paid)}`, cur: `${fmtNgn(cur.stewardship.kingdom_investment.target)} / ${fmtNgn(cur.stewardship.kingdom_investment.paid)}`, rawPct: cur.stewardship.kingdom_investment.pct + '%', color: '#2563eb' },
      { label: `Tax Reserve (${cur.stewardship.tax.pct}% Target / Remitted)`, wk: `${fmtNgn(wk.stewardship.tax.target)} / ${fmtNgn(wk.stewardship.tax.paid)}`, mo: `${fmtNgn(mo.stewardship.tax.target)} / ${fmtNgn(mo.stewardship.tax.paid)}`, cur: `${fmtNgn(cur.stewardship.tax.target)} / ${fmtNgn(cur.stewardship.tax.paid)}`, rawPct: cur.stewardship.tax.pct + '%', color: '#d97706' }
    ];

    (financeState.categories?.expense || []).forEach(c => {
      rows.push({
        label: c.label,
        wk: wk.expenseByCategory[c.key] || 0,
        mo: mo.expenseByCategory[c.key] || 0,
        cur: cur.expenseByCategory[c.key] || 0,
        color: '#334155'
      });
    });

    rows.push(
      { label: 'TOTAL OPERATING & HOUSEHOLD EXPENSES', wk: wk.totalExpenses, mo: mo.totalExpenses, cur: cur.totalExpenses, bold: true, color: '#dc2626', bg: '#fef2f2' },
      { label: 'NET CASH FLOW (Income − Outflows)', wk: wk.netCashFlow, mo: mo.netCashFlow, cur: cur.netCashFlow, bold: true, color: cur.netCashFlow >= 0 ? '#0A0A5E' : '#dc2626', bg: '#eff6ff' }
    );

    tbody.innerHTML = rows.map(r => {
      const wkTxt = typeof r.wk === 'string' ? r.wk : fmtNgn(r.wk);
      const moTxt = typeof r.mo === 'string' ? r.mo : fmtNgn(r.mo);
      const curTxt = typeof r.cur === 'string' ? r.cur : fmtNgn(r.cur);
      const pctTxt = r.rawPct || (typeof r.cur === 'number' ? pctOfInc(r.cur) : '—');
      return `
        <tr style="${r.bg ? 'background:' + r.bg + ';' : ''}">
          <td style="${r.bold ? 'font-weight:800;' : 'font-weight:600;'} color:${r.color};">${esc(r.label)}</td>
          <td style="text-align:right; ${r.bold ? 'font-weight:800;' : ''}">${wkTxt}</td>
          <td style="text-align:right; ${r.bold ? 'font-weight:800;' : ''}">${moTxt}</td>
          <td style="text-align:right; font-weight:800; color:${r.color};">${curTxt}</td>
          <td style="text-align:right; color:#64748b; font-weight:700;">${esc(pctTxt)}</td>
        </tr>
      `;
    }).join('');
  }

  window.renderFinanceLedgerTable = function () {
    const tbody = document.getElementById('finLedgerTableBody');
    if (!tbody || !financeState) return;

    const search = (document.getElementById('finLedgerSearch')?.value || '').toLowerCase().trim();
    const typeF = document.getElementById('finLedgerTypeFilter')?.value || 'all';
    const catF = document.getElementById('finLedgerCatFilter')?.value || 'all';
    const statusF = document.getElementById('finLedgerStatusFilter')?.value || 'all';

    const merged = [
      ...(financeState.transactions || []).map(t => ({ ...t, isAutoOrder: false })),
      ...(financeState.confirmedOrders || []).map(o => ({ ...o, isAutoOrder: true }))
    ].sort((a, b) => String(b.tx_date || '').localeCompare(String(a.tx_date || '')));

    const filtered = merged.filter(t => {
      if (typeF !== 'all' && t.type !== typeF) return false;
      if (catF !== 'all' && t.category !== catF) return false;
      if (statusF !== 'all' && t.status !== statusF) return false;
      if (search) {
        const hay = `${t.title || ''} ${t.category || ''} ${t.notes || ''} ${t.payment_method || ''}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:1.8rem; color:#64748b;">No financial records match the current filters. Record your first Income or Expense above!</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.slice(0, 150).map(t => {
      const meta = CATEGORY_META[t.category] || { label: t.category, color: '#475569' };
      const isInc = t.type === 'income';
      const isAlloc = t.type === 'allocation_payment';
      const amtColor = isInc ? '#15803d' : (isAlloc ? '#2563eb' : '#dc2626');
      const sign = isInc ? '+' : '-';
      const statusHtml = t.status === 'completed'
        ? '<span class="badge-status badge-active"><i class="fas fa-check"></i> Done</span>'
        : '<span class="badge-status" style="background:#fef3c7; color:#b45309;"><i class="fas fa-clock"></i> Pending</span>';

      return `
        <tr>
          <td style="white-space:nowrap; font-size:0.82rem; color:#475569;">${esc(t.tx_date || '')}</td>
          <td>
            <strong style="color:#0f172a; font-size:0.86rem;">${esc(t.title)}</strong>
            ${t.notes ? `<div style="font-size:0.74rem; color:#64748b;">${esc(t.notes)}</div>` : ''}
          </td>
          <td><span style="font-size:0.74rem; font-weight:800; padding:3px 9px; border-radius:999px; background:#f1f5f9; color:${meta.color};">${esc(meta.label)}</span></td>
          <td style="font-size:0.8rem; color:#475569;">${esc(t.payment_method || 'Bank Transfer')}</td>
          <td style="text-align:right; font-weight:800; color:${amtColor}; white-space:nowrap;">${sign}${fmtNgn(t.amount_ngn)}</td>
          <td>${statusHtml}</td>
          <td style="text-align:right; white-space:nowrap;">
            ${t.isAutoOrder ? '<span style="font-size:0.72rem; color:#64748b;">Auto Order</span>' : `
              ${t.status !== 'completed' ? `<button type="button" class="btn-action" style="color:#15803d; border-color:#86efac; background:#f0fdf4; margin-right:4px;" onclick="handleMarkTxDone('${esc(t.id)}', 'completed')"><i class="fas fa-check"></i> Done</button>` : ''}
              <button type="button" class="btn-action" style="color:#dc2626;" onclick="handleDeleteFinanceTx('${esc(t.id)}')" title="Delete entry"><i class="fas fa-trash"></i></button>
            `}
          </td>
        </tr>
      `;
    }).join('');
  };

  window.openFinanceTxModal = function (presetType) {
    const m = document.getElementById('financeTxModal');
    const typeEl = document.getElementById('finTxType');
    const dateEl = document.getElementById('finTxDate');
    if (dateEl && !dateEl.value) dateEl.value = new Date().toISOString().slice(0, 10);
    if (typeEl && presetType) typeEl.value = presetType;
    window.syncFinanceTxCategories();
    if (m) { m.classList.add('open'); m.classList.add('active'); }
  };

  window.closeFinanceTxModal = function () {
    const m = document.getElementById('financeTxModal');
    if (m) { m.classList.remove('open'); m.classList.remove('active'); }
  };

  window.syncFinanceTxCategories = function () {
    const type = document.getElementById('finTxType')?.value || 'expense';
    const catSel = document.getElementById('finTxCategory');
    if (!catSel) return;
    let opts = [];
    if (type === 'income') {
      opts = [
        ['course_sales', 'Course Registrations (Manual)'],
        ['consulting', 'Consulting & Custom Dashboards'],
        ['grants', 'Grants & Partnerships'],
        ['sponsorship', 'Sponsorships & Support'],
        ['other_income', 'Other Income']
      ];
    } else if (type === 'allocation_payment') {
      opts = [
        ['tithe', 'Tithe (10%)'],
        ['kingdom_investment', 'Kingdom Investment (20%)'],
        ['tax', 'Tax Remittance'],
        ['savings', 'Business Savings Reserve']
      ];
    } else {
      opts = [
        ['salaries', 'Salaries & Staff Stipends'],
        ['maintenance', 'Maintenance & Repairs'],
        ['house_bill', 'House Bill / Rent'],
        ['internet', 'Internet & Data'],
        ['light', 'Light / Electricity / Fuel'],
        ['call_credit', 'Call / Airtime / Credit'],
        ['software_hosting', 'Software, Domain & Hosting'],
        ['marketing', 'Marketing & Advertising'],
        ['transport', 'Transport & Logistics'],
        ['equipment', 'Equipment & Hardware'],
        ['miscellaneous', 'Miscellaneous'],
        ['other_expense', 'Other / Custom Expense']
      ];
    }
    catSel.innerHTML = opts.map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
  };

  window.handleSaveFinanceTx = async function (e) {
    if (e) e.preventDefault();
    const btn = e?.target?.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    const payload = {
      action: 'add_transaction',
      type: document.getElementById('finTxType').value,
      category: document.getElementById('finTxCategory').value,
      title: document.getElementById('finTxTitle').value.trim(),
      amount_ngn: Number(document.getElementById('finTxAmount').value),
      tx_date: document.getElementById('finTxDate').value,
      payment_method: document.getElementById('finTxMethod').value,
      status: document.getElementById('finTxStatus').value,
      notes: document.getElementById('finTxNotes').value.trim()
    };
    const { ok, data } = await callFinanceApi('POST', '', payload);
    if (btn) btn.disabled = false;
    if (ok && data.success) {
      document.getElementById('financeTxForm')?.reset();
      window.closeFinanceTxModal();
      toast('Entry Recorded', `${payload.title} (${fmtNgn(payload.amount_ngn)}) saved to Cloud Ledger.`, 'success');
      await window.loadFinanceDashboard();
    } else {
      toast('Save Error', data.error || 'Could not save financial entry.', 'error');
    }
  };

  window.handleMarkTxDone = async function (id, nextStatus) {
    const { ok, data } = await callFinanceApi('POST', '', { action: 'mark_transaction_done', id, status: nextStatus });
    if (ok && data.success) {
      toast('Marked Done ✓', 'Transaction status updated to Completed.', 'success');
      await window.loadFinanceDashboard();
    } else {
      toast('Error', data.error || 'Could not update transaction.', 'error');
    }
  };

  window.handleDeleteFinanceTx = async function (id) {
    if (!confirm('Delete this transaction from the financial ledger?')) return;
    const { ok, data } = await callFinanceApi('POST', '', { action: 'delete_transaction', id });
    if (ok && data.success) {
      toast('Deleted', 'Transaction removed.', 'info');
      await window.loadFinanceDashboard();
    } else {
      toast('Error', data.error || 'Could not delete transaction.', 'error');
    }
  };

  window.openFundTrackerModal = function () {
    const m = document.getElementById('financeFundModal');
    if (m) { m.classList.add('open'); m.classList.add('active'); }
  };

  window.closeFundTrackerModal = function () {
    const m = document.getElementById('financeFundModal');
    if (m) { m.classList.remove('open'); m.classList.remove('active'); }
  };

  window.handleSaveFundTracker = async function (e) {
    if (e) e.preventDefault();
    const btn = e?.target?.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    const payload = {
      action: 'add_fund_tracker',
      tracker_type: document.getElementById('finFundType').value,
      category: document.getElementById('finFundCategory').value,
      title: document.getElementById('finFundTitle').value.trim(),
      target_amount: Number(document.getElementById('finFundTarget').value),
      funded_amount: Number(document.getElementById('finFundFunded').value) || 0,
      due_date: document.getElementById('finFundDue').value || null,
      notes: document.getElementById('finFundNotes').value.trim()
    };
    const { ok, data } = await callFinanceApi('POST', '', payload);
    if (btn) btn.disabled = false;
    if (ok && data.success) {
      document.getElementById('financeFundForm')?.reset();
      window.closeFundTrackerModal();
      toast('Fund Tracker Created', `"${payload.title}" (${fmtNgn(payload.target_amount)}) is now being tracked.`, 'success');
      await window.loadFinanceDashboard();
    } else {
      toast('Save Error', data.error || 'Could not create fund tracker.', 'error');
    }
  };

  function populateFinanceSettingsForm() {
    if (!financeState?.settings) return;
    const st = financeState.settings;
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = Boolean(v); };

    setVal('finSetTithePct', st.tithe_pct ?? 10);
    setVal('finSetKingdomPct', st.kingdom_pct ?? 20);
    setVal('finSetTaxPct', st.tax_pct ?? 7.5);
    setVal('finSetSavingsPct', st.savings_pct ?? 10);
    setVal('finSetReportEmail', st.report_email || 'emmanuel@greachimpact.com');
    setChk('finSetWeeklyOn', st.weekly_report_enabled !== false);
    setChk('finSetMonthlyOn', st.monthly_report_enabled !== false);
    setChk('finSetReminderOn', st.stewardship_reminder_enabled !== false);

    const b = st.monthly_budgets || {};
    ['salaries', 'house_bill', 'light', 'internet', 'maintenance', 'call_credit', 'miscellaneous'].forEach(k => {
      setVal('finBudget_' + k, b[k] ?? 0);
    });
  }

  window.toggleFinanceSettingsPanel = function () {
    const p = document.getElementById('finSettingsPanel');
    if (p) p.style.display = p.style.display === 'none' ? 'block' : 'none';
  };

  window.handleSaveFinanceSettings = async function (e) {
    if (e) e.preventDefault();
    const btn = e?.target?.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    const existingBudgets = { ...(financeState?.settings?.monthly_budgets || {}) };
    ['salaries', 'house_bill', 'light', 'internet', 'maintenance', 'call_credit', 'miscellaneous'].forEach(k => {
      const el = document.getElementById('finBudget_' + k);
      if (el) existingBudgets[k] = Number(el.value) || 0;
    });
    const { ok, data } = await callFinanceApi('POST', '', {
      action: 'update_settings',
      tithe_pct: Number(document.getElementById('finSetTithePct').value),
      kingdom_pct: Number(document.getElementById('finSetKingdomPct').value),
      tax_pct: Number(document.getElementById('finSetTaxPct').value),
      savings_pct: Number(document.getElementById('finSetSavingsPct').value),
      report_email: document.getElementById('finSetReportEmail').value.trim(),
      weekly_report_enabled: document.getElementById('finSetWeeklyOn').checked,
      monthly_report_enabled: document.getElementById('finSetMonthlyOn').checked,
      stewardship_reminder_enabled: document.getElementById('finSetReminderOn').checked,
      monthly_budgets: existingBudgets
    });
    if (btn) btn.disabled = false;
    if (ok && data.success) {
      toast('Settings Saved', 'Allocation percentages, budgets & automated email settings updated in Cloud DB!', 'success');
      await window.loadFinanceDashboard();
    } else {
      toast('Save Failed', data.error || 'Could not update finance settings.', 'error');
    }
  };

  window.sendFinanceReportNow = async function (reportType, btn) {
    if (btn) btn.disabled = true;
    const labelMap = { weekly: 'Weekly Report', monthly: 'Monthly Statement', stewardship_reminder: 'Tithe & Kingdom Reminder' };
    const { ok, data } = await callFinanceApi('POST', '', { action: 'send_report_now', reportType });
    if (btn) btn.disabled = false;
    if (ok && data.success) {
      toast('Report Emailed ✓', `${labelMap[reportType] || reportType} sent to ${data.recipient}!`, 'success', 6500);
    } else {
      toast('Email Failed', data.error || 'Could not send email report via Brevo.', 'error', 7000);
    }
  };

  window.exportFinanceCSV = function () {
    if (!financeState) return;
    const merged = [
      ...(financeState.transactions || []),
      ...(financeState.confirmedOrders || [])
    ].sort((a, b) => String(b.tx_date || '').localeCompare(String(a.tx_date || '')));
    let csv = 'Date,Type,Category,Description,Amount (NGN),Payment Method,Status,Notes\n';
    merged.forEach(t => {
      const catLabel = (CATEGORY_META[t.category] || {}).label || t.category;
      const escCsv = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
      csv += [t.tx_date, t.type, catLabel, t.title, t.amount_ngn, t.payment_method, t.status, t.notes || ''].map(escCsv).join(',') + '\n';
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    a.download = `Greach_Impact_Financial_Ledger_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    toast('CSV Exported', `Exported ${merged.length} financial records.`, 'success');
  };

  window.printFinanceStatement = function () {
    window.print();
  };
})();

/**
 * Greach Impact Academy — Shared Self-Paced Studio UI Engine
 * Powers the unified 2-Button Switcher (Explanation vs View How It Looks),
 * Term Glossaries, Worked Real-World Examples, Checkable Step-by-Step Guides,
 * Local PC Practice Tools, Module-Specific Downloads, and Guided Tours across
 * Statistics, SQL, and Python Studios (matching Excel Dashboard Studio).
 */
(function () {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Render fenced code blocks, inline `code`, and **bold** spans cleanly inside prose without raw markdown backticks
  function fmtText(str) {
    const escaped = esc(str);
    return escaped
      .replace(/```[a-zA-Z0-9_-]*\n([\s\S]*?)```/g, function (_, codeBody) {
        return '<pre style="background:#0f172a;color:#93c5fd;padding:0.75rem 0.95rem;border-radius:8px;font-family:JetBrains Mono,monospace;font-size:0.82rem;line-height:1.55;overflow-x:auto;margin:0.55rem 0;"><code>' + codeBody.trim() + '</code></pre>';
      })
      .replace(/`([^`]+)`/g, '<code class="gi-sp-inline-code">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  const FALLBACK_TOOLS_BY_SLUG = {
    excel_master_course_hub: 'Microsoft Excel Desktop (365 / 2021 / 2019) • Excel for the Web (Free) • LibreOffice Calc (Free Offline)',
    statistics_master_course_hub: 'Microsoft Excel + Analysis ToolPak • Jamovi / JASP (Free Desktop) • Google Sheets / Google Colab',
    sql_master_course_hub: 'DB Browser for SQLite (Free & Zero-Server) • PostgreSQL + pgAdmin 4 • DBeaver Community',
    python_master_course_hub: 'Google Colab (Free Zero-Install) • Python 3.12 + VS Code • Anaconda (Jupyter Notebook)',
    powerbi_master_course_hub: 'Microsoft Power BI Desktop (Free Windows) • Power BI Service (Web) • Excel Power Query / DAX',
    excel_dashboard_hub: 'Microsoft Excel Desktop (365 / 2021 / 2019) • Excel for the Web (Free) • LibreOffice Calc (Free Offline)'
  };

  function openLocalToolsSafe() {
    if (window.GreachStudioCore && typeof window.GreachStudioCore.openPracticeTools === 'function') {
      window.GreachStudioCore.openPracticeTools();
      return;
    }
    const slug = (window.location.pathname.replace(/\/+$/, '').split('/').pop() || '').toLowerCase().replace(/\.html$/i, '');
    const names = FALLBACK_TOOLS_BY_SLUG[slug] || 'Microsoft Excel / Google Colab / DB Browser for SQLite / Power BI Desktop';
    alert('Practice Tools for Your Computer:\n\n' + names + '\n\nClick the "Practice Tools (My PC)" button in the top navigation bar for direct official download links and 3-step setup instructions.');
  }

  function renderConceptDiagram(key) {
    if (!key) return '';
    const wrapStart = '<div class="gi-sp-diagram-box">';
    const wrapEnd = '</div>';
    if (key === 'excel_grid_basics') {
      return wrapStart +
        '<div class="gi-sp-diagram-cap">Visual Guide: How an Excel Worksheet Identifies Every Cell (Column Letter + Row Number)</div>' +
        '<svg viewBox="0 0 640 155" style="width:100%; max-width:640px; height:auto; display:block; margin:0 auto;" role="img" aria-label="Excel Grid Coordinates Diagram">' +
          '<rect x="10" y="10" width="620" height="28" rx="6" fill="#0A0A5E"/>' +
          '<text x="26" y="29" font-size="11.5" font-weight="800" fill="#64c7d4">Formula Bar (fx):</text>' +
          '<text x="148" y="29" font-size="12" font-family="monospace" font-weight="700" fill="#ffffff">=B2 * C2   (Multiplies Units in B2 by Price in C2 -> puts answer in D2)</text>' +
          '<g font-family="system-ui,sans-serif" font-size="11" text-anchor="middle">' +
            '<rect x="10" y="46" width="52" height="26" fill="#e2e8f0" stroke="#94a3b8"/><text x="36" y="63" font-weight="800" fill="#334155">Row\\Col</text>' +
            '<rect x="62" y="46" width="142" height="26" fill="#e2e8f0" stroke="#94a3b8"/><text x="133" y="63" font-weight="800" fill="#0A0A5E">Column A</text>' +
            '<rect x="204" y="46" width="142" height="26" fill="#e2e8f0" stroke="#94a3b8"/><text x="275" y="63" font-weight="800" fill="#0A0A5E">Column B</text>' +
            '<rect x="346" y="46" width="142" height="26" fill="#e2e8f0" stroke="#94a3b8"/><text x="417" y="63" font-weight="800" fill="#0A0A5E">Column C</text>' +
            '<rect x="488" y="46" width="142" height="26" fill="#d1fae5" stroke="#10b981"/><text x="559" y="63" font-weight="800" fill="#065f46">Column D (Formula)</text>' +
            '<rect x="10" y="72" width="52" height="30" fill="#f1f5f9" stroke="#cbd5e1"/><text x="36" y="91" font-weight="800" fill="#334155">1</text>' +
            '<rect x="62" y="72" width="142" height="30" fill="#f8fafc" stroke="#cbd5e1"/><text x="133" y="91" font-weight="700" fill="#0f172a">Item</text>' +
            '<rect x="204" y="72" width="142" height="30" fill="#f8fafc" stroke="#cbd5e1"/><text x="275" y="91" font-weight="700" fill="#0f172a">Units Sold</text>' +
            '<rect x="346" y="72" width="142" height="30" fill="#f8fafc" stroke="#cbd5e1"/><text x="417" y="91" font-weight="700" fill="#0f172a">Price (NGN)</text>' +
            '<rect x="488" y="72" width="142" height="30" fill="#f8fafc" stroke="#cbd5e1"/><text x="559" y="91" font-weight="700" fill="#0f172a">Total Revenue</text>' +
            '<rect x="10" y="102" width="52" height="36" fill="#f1f5f9" stroke="#cbd5e1"/><text x="36" y="124" font-weight="800" fill="#334155">2</text>' +
            '<rect x="62" y="102" width="142" height="36" fill="#ffffff" stroke="#cbd5e1"/><text x="133" y="124" fill="#334155">A2: Laptop Bag</text>' +
            '<rect x="204" y="102" width="142" height="36" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/><text x="275" y="124" font-weight="800" fill="#312e81">B2: 14</text>' +
            '<rect x="346" y="102" width="142" height="36" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/><text x="417" y="124" font-weight="800" fill="#312e81">C2: 12,500</text>' +
            '<rect x="488" y="102" width="142" height="36" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/><text x="559" y="124" font-weight="800" fill="#065f46">D2: 175,000 (=B2*C2)</text>' +
          '</g>' +
        '</svg>' + wrapEnd;
    }
    if (key === 'sql_joins') {
      return wrapStart +
        '<div class="gi-sp-diagram-cap">Visual Concept: INNER JOIN vs. LEFT JOIN Row Matching</div>' +
        '<svg viewBox="0 0 640 165" style="width:100%; max-width:640px; height:auto; display:block; margin:0 auto;" role="img" aria-label="INNER JOIN vs LEFT JOIN diagram">' +
          '<rect x="8" y="8" width="300" height="148" rx="12" fill="rgba(234,88,12,0.07)" stroke="#ea580c" stroke-width="1.5"/>' +
          '<text x="158" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">INNER JOIN (Matches Only)</text>' +
          '<circle cx="122" cy="92" r="42" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="1.8"/>' +
          '<circle cx="194" cy="92" r="42" fill="rgba(148,163,184,0.18)" stroke="#94a3b8" stroke-width="1.8"/>' +
          '<path d="M 158 58 A 42 42 0 0 1 158 126 A 42 42 0 0 1 158 58 Z" fill="#ea580c" fill-opacity="0.72"/>' +
          '<text x="104" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">courses</text>' +
          '<text x="212" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">orders</text>' +
          '<text x="158" y="148" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.82">Drops courses with 0 orders</text>' +
          '<rect x="332" y="8" width="300" height="148" rx="12" fill="rgba(14,154,167,0.08)" stroke="#0e9aa7" stroke-width="1.5"/>' +
          '<text x="482" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">LEFT JOIN (Keep All Left Rows)</text>' +
          '<circle cx="446" cy="92" r="42" fill="#0e9aa7" fill-opacity="0.62" stroke="#0e9aa7" stroke-width="1.8"/>' +
          '<circle cx="518" cy="92" r="42" fill="rgba(148,163,184,0.16)" stroke="#94a3b8" stroke-width="1.8"/>' +
          '<text x="432" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">courses</text>' +
          '<text x="534" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">orders</text>' +
          '<text x="482" y="148" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.82">Keeps ALL courses (0 orders -> NULL / COALESCE 0)</text>' +
        '</svg>' + wrapEnd;
    }
    if (key === 'sql_execution') {
      return wrapStart +
        '<div class="gi-sp-diagram-cap">Visual Concept: Exact SQL Engine Execution Order (Why WHERE Runs Before HAVING)</div>' +
        '<svg viewBox="0 0 680 96" style="width:100%; max-width:680px; height:auto; display:block; margin:0 auto;" role="img" aria-label="SQL Execution Order">' +
          '<g font-family="system-ui,sans-serif" font-size="11" font-weight="800" text-anchor="middle">' +
            '<rect x="6" y="18" width="88" height="44" rx="8" fill="#0A0A5E"/><text x="50" y="37" fill="#fff">1. FROM</text><text x="50" y="52" fill="#93c5fd" font-size="9">+ JOIN</text>' +
            '<text x="105" y="45" fill="#ea580c" font-size="16">&rarr;</text>' +
            '<rect x="116" y="18" width="90" height="44" rx="8" fill="#ea580c"/><text x="161" y="37" fill="#fff">2. WHERE</text><text x="161" y="52" fill="#ffedd5" font-size="9">Filter rows</text>' +
            '<text x="217" y="45" fill="#ea580c" font-size="16">&rarr;</text>' +
            '<rect x="228" y="18" width="98" height="44" rx="8" fill="#0d9488"/><text x="277" y="37" fill="#fff">3. GROUP BY</text><text x="277" y="52" fill="#ccfbf1" font-size="9">Make buckets</text>' +
            '<text x="337" y="45" fill="#ea580c" font-size="16">&rarr;</text>' +
            '<rect x="348" y="18" width="94" height="44" rx="8" fill="#7c3aed"/><text x="395" y="37" fill="#fff">4. HAVING</text><text x="395" y="52" fill="#ede9fe" font-size="9">Filter groups</text>' +
            '<text x="453" y="45" fill="#ea580c" font-size="16">&rarr;</text>' +
            '<rect x="464" y="18" width="92" height="44" rx="8" fill="#0284c7"/><text x="510" y="37" fill="#fff">5. SELECT</text><text x="510" y="52" fill="#e0f2fe" font-size="9">Pick cols</text>' +
            '<text x="567" y="45" fill="#ea580c" font-size="16">&rarr;</text>' +
            '<rect x="578" y="18" width="96" height="44" rx="8" fill="#0f172a"/><text x="626" y="37" fill="#fff">6. ORDER</text><text x="626" y="52" fill="#cbd5e1" font-size="9">+ LIMIT</text>' +
          '</g>' +
        '</svg>' + wrapEnd;
    }
    if (key === 'stats_bell_iqr') {
      return wrapStart +
        '<div class="gi-sp-diagram-cap">Visual Concept: Normal Bell Curve (68-95-99.7 Rule) &amp; 1.5x IQR Outlier Fences</div>' +
        '<svg viewBox="0 0 640 155" style="width:100%; max-width:640px; height:auto; display:block; margin:0 auto;" role="img" aria-label="Normal Bell Curve and IQR Fences">' +
          '<path d="M 40 122 C 120 122, 165 112, 225 65 C 265 32, 292 18, 320 18 C 348 18, 375 32, 415 65 C 475 112, 520 122, 600 122 Z" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="2.2"/>' +
          '<line x1="320" y1="18" x2="320" y2="128" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4,3"/>' +
          '<line x1="230" y1="58" x2="230" y2="128" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="3,3"/>' +
          '<line x1="410" y1="58" x2="410" y2="128" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="3,3"/>' +
          '<line x1="140" y1="108" x2="140" y2="128" stroke="#f59e0b" stroke-width="1.5"/>' +
          '<line x1="500" y1="108" x2="500" y2="128" stroke="#ef4444" stroke-width="2"/>' +
          '<line x1="30" y1="122" x2="610" y2="122" stroke="currentColor" stroke-width="1.2" opacity="0.5"/>' +
          '<text x="320" y="92" text-anchor="middle" font-size="11.5" font-weight="800" fill="currentColor">68% within +-1 SD</text>' +
          '<text x="320" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Mean (0 SD)</text>' +
          '<text x="230" y="143" text-anchor="middle" font-size="10" fill="currentColor">-1 SD (Q1)</text>' +
          '<text x="410" y="143" text-anchor="middle" font-size="10" fill="currentColor">+1 SD (Q3)</text>' +
          '<text x="140" y="143" text-anchor="middle" font-size="10" fill="#d97706">-2 SD</text>' +
          '<text x="530" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#ef4444">Outliers &gt; Q3+1.5*IQR</text>' +
        '</svg>' + wrapEnd;
    }
    if (key === 'pbi_star_schema') {
      return wrapStart +
        '<div class="gi-sp-diagram-cap">Visual Concept: Power BI Star Schema (1-to-Many Single-Direction Filter Flow)</div>' +
        '<svg viewBox="0 0 640 175" style="width:100%; max-width:640px; height:auto; display:block; margin:0 auto;" role="img" aria-label="Power BI Star Schema">' +
          '<rect x="18" y="16" width="145" height="58" rx="9" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>' +
          '<text x="90" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">Dim_Date (1)</text>' +
          '<text x="90" y="56" text-anchor="middle" font-size="9.5" fill="#e2e8f0">DateKey, Year, Month, Qtr</text>' +
          '<rect x="18" y="102" width="145" height="58" rx="9" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>' +
          '<text x="90" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">Dim_Region (1)</text>' +
          '<text x="90" y="142" text-anchor="middle" font-size="9.5" fill="#e2e8f0">RegionID, City, Manager</text>' +
          '<rect x="235" y="48" width="170" height="82" rx="11" fill="#f59e0b" fill-opacity="0.18" stroke="#f59e0b" stroke-width="2.2"/>' +
          '<text x="320" y="72" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">Fact_Sales (*)</text>' +
          '<text x="320" y="92" text-anchor="middle" font-size="10" fill="currentColor">OrderID, DateKey, RegionID</text>' +
          '<text x="320" y="109" text-anchor="middle" font-size="10" fill="currentColor">ProductID, Revenue, Cost</text>' +
          '<rect x="476" y="56" width="146" height="64" rx="9" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>' +
          '<text x="549" y="80" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38bdf8">Dim_Product (1)</text>' +
          '<text x="549" y="98" text-anchor="middle" font-size="9.5" fill="#e2e8f0">ProductID, Track, Category</text>' +
          '<line x1="163" y1="45" x2="235" y2="75" stroke="#f59e0b" stroke-width="2"/>' +
          '<line x1="163" y1="131" x2="235" y2="105" stroke="#f59e0b" stroke-width="2"/>' +
          '<line x1="476" y1="88" x2="405" y2="88" stroke="#f59e0b" stroke-width="2"/>' +
          '<text x="198" y="54" font-size="10" font-weight="800" fill="#f59e0b">1 &rarr; *</text>' +
          '<text x="198" y="132" font-size="10" font-weight="800" fill="#f59e0b">1 &rarr; *</text>' +
          '<text x="440" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#f59e0b">* &larr; 1</text>' +
        '</svg>' + wrapEnd;
    }
    if (key === 'python_pipeline') {
      return wrapStart +
        '<div class="gi-sp-diagram-cap">Visual Concept: Automated Python Analytics Pipeline (Raw CSV -> Clean DataFrame -> Executive Output)</div>' +
        '<svg viewBox="0 0 660 92" style="width:100%; max-width:660px; height:auto; display:block; margin:0 auto;" role="img" aria-label="Python Data Pipeline">' +
          '<g font-family="system-ui,sans-serif" font-size="11" font-weight="800" text-anchor="middle">' +
            '<rect x="8" y="16" width="136" height="52" rx="9" fill="#0A0A5E"/><text x="76" y="38" fill="#fff">1. Ingest CSV</text><text x="76" y="55" fill="#93c5fd" font-size="9.5">pd.read_csv()</text>' +
            '<text x="157" y="47" fill="#0d9488" font-size="18">&rarr;</text>' +
            '<rect x="170" y="16" width="144" height="52" rx="9" fill="#0d9488"/><text x="242" y="38" fill="#fff">2. Clean &amp; Dedupe</text><text x="242" y="55" fill="#ccfbf1" font-size="9.5">fillna / try-except</text>' +
            '<text x="327" y="47" fill="#0d9488" font-size="18">&rarr;</text>' +
            '<rect x="340" y="16" width="142" height="52" rx="9" fill="#0284c7"/><text x="411" y="38" fill="#fff">3. GroupBy KPIs</text><text x="411" y="55" fill="#e0f2fe" font-size="9.5">groupby().agg()</text>' +
            '<text x="495" y="47" fill="#0d9488" font-size="18">&rarr;</text>' +
            '<rect x="508" y="16" width="144" height="52" rx="9" fill="#059669"/><text x="580" y="38" fill="#fff">4. Export Report</text><text x="580" y="55" fill="#d1fae5" font-size="9.5">.to_excel() / .png</text>' +
          '</g>' +
        '</svg>' + wrapEnd;
    }
    return '';
  }

  function injectStyles() {
    if (document.getElementById('giSelfPacedStyles')) return;
    const style = document.createElement('style');
    style.id = 'giSelfPacedStyles';
    style.textContent = `
      .gi-sp-mode-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        background: #ffffff;
        border: 1.5px solid #cbd5e1;
        border-radius: 12px;
        padding: 0.65rem 0.85rem;
        margin-bottom: 1.15rem;
        box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
      }
      .gi-sp-mode-tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; flex: 1; }
      .gi-sp-mode-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.66rem 1.1rem;
        border-radius: 9px;
        font-size: 0.85rem;
        font-weight: 800;
        cursor: pointer;
        border: 1.5px solid #cbd5e1 !important;
        background: #f8fafc !important;
        color: #1e293b !important;
        transition: all 0.16s ease;
        white-space: nowrap;
      }
      .gi-sp-mode-btn:hover { background: #eef2ff !important; border-color: var(--sp-accent, #6366f1) !important; color: #0f172a !important; }
      .gi-sp-mode-btn.active {
        background: linear-gradient(135deg, #0a0a5e 0%, var(--sp-accent, #4f46e5) 100%) !important;
        border-color: var(--sp-accent, #4f46e5) !important;
        color: #ffffff !important;
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.22);
      }
      .gi-sp-inline-code {
        font-family: 'JetBrains Mono', ui-monospace, monospace;
        font-size: 0.84em;
        background: rgba(15, 23, 42, 0.08);
        color: #0f172a;
        padding: 1px 6px;
        border-radius: 5px;
        border: 1px solid rgba(148, 163, 184, 0.35);
      }
      html[data-theme="dark"] .gi-sp-inline-code {
        background: rgba(148, 163, 184, 0.16) !important;
        color: #7dd3fc !important;
        border-color: rgba(148, 163, 184, 0.32) !important;
      }
      .gi-sp-why-box {
        background: #f8fafc;
        border-left: 4px solid #10b981;
        padding: 0.85rem 1rem;
        border-radius: 8px;
        margin-top: 0.5rem;
        font-size: 0.88rem;
        line-height: 1.68;
        color: #334155;
      }
      .gi-sp-why-box strong { color: #065f46; }
      .gi-sp-diagram-box {
        margin: 1.05rem 0 1.2rem;
        padding: 0.95rem 1.05rem;
        border-radius: 12px;
        background: #f8fafc;
        border: 1.5px solid #e2e8f0;
        color: #0f172a;
      }
      .gi-sp-diagram-cap {
        font-size: 0.78rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: #475569;
        margin-bottom: 0.65rem;
      }
      .gi-sp-challenge-card {
        margin-top: 1rem;
        padding: 1rem 1.15rem;
        border-radius: 12px;
        background: rgba(16, 185, 129, 0.1);
        border: 1.5px solid rgba(52, 211, 153, 0.42);
        color: #ecfdf5;
      }
      .gi-sp-challenge-card.light {
        background: #ecfdf5;
        border-color: #6ee7b7;
        color: #064e3b;
      }
      .gi-sp-challenge-fb {
        margin-top: 0.65rem;
        padding: 0.6rem 0.8rem;
        border-radius: 8px;
        font-size: 0.82rem;
        font-weight: 700;
        display: none;
      }
      .gi-sp-challenge-fb.pass { display: block; background: rgba(16, 185, 129, 0.22); border: 1px solid #34d399; color: #a7f3d0; }
      .gi-sp-challenge-fb.fail { display: block; background: rgba(239, 68, 68, 0.2); border: 1px solid #f87171; color: #fecaca; }
      .gi-sp-challenge-card.light .gi-sp-challenge-fb.pass { background: #d1fae5; color: #065f46; }
      .gi-sp-challenge-card.light .gi-sp-challenge-fb.fail { background: #fee2e2; color: #991b1b; }
      .gi-sp-mode-hint { font-size: 0.76rem; color: #64748b; font-weight: 600; }

      .gi-sp-glossary-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 0.7rem;
        margin: 0.85rem 0 1.2rem;
      }
      .gi-sp-glossary-card {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-left: 4px solid var(--sp-accent, #4f46e5);
        border-radius: 8px;
        padding: 0.75rem 0.9rem;
        font-size: 0.82rem;
        line-height: 1.55;
        color: #334155;
      }
      .gi-sp-glossary-card strong { display: block; color: #0a0a5e; font-size: 0.84rem; margin-bottom: 3px; }

      .gi-sp-step-list { list-style: none; display: flex; flex-direction: column; gap: 0.65rem; margin: 0.85rem 0 1.25rem; padding: 0; }
      .gi-sp-step-item {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.82rem 0.95rem;
        border-radius: 10px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .gi-sp-step-item.checked { background: #ecfdf5; border-color: #6ee7b7; }
      .gi-sp-step-num {
        flex-shrink: 0;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: var(--sp-accent, #4f46e5);
        color: #ffffff;
        font-size: 0.74rem;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-top: 2px;
      }
      .gi-sp-step-item.checked .gi-sp-step-num { background: #10b981; }
      .gi-sp-step-title { font-weight: 800; color: #0f172a; font-size: 0.89rem; margin-bottom: 3px; }
      .gi-sp-step-detail { color: #334155; font-size: 0.85rem; line-height: 1.6; }
      .gi-sp-step-result {
        margin-top: 6px;
        padding: 0.4rem 0.65rem;
        border-radius: 6px;
        background: #ecfdf5;
        border: 1px solid #a7f3d0;
        color: #065f46;
        font-size: 0.78rem;
        font-weight: 600;
      }

      .gi-sp-dataset-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.8rem;
        padding: 0.95rem 1.1rem;
        border-radius: 10px;
        background: #f1f5f9;
        border: 1.5px solid #cbd5e1;
        margin: 1.1rem 0;
      }
      .gi-sp-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.46rem 0.82rem;
        border-radius: 7px;
        font-size: 0.77rem;
        font-weight: 700;
        cursor: pointer;
        border: 1px solid #cbd5e1;
        background: #ffffff;
        color: #1e293b;
        text-decoration: none;
        transition: all 0.15s ease;
      }
      .gi-sp-btn:hover { background: #eef2ff; border-color: var(--sp-accent, #4f46e5); color: #0f172a; }
      .gi-sp-btn.primary { background: var(--sp-accent, #4f46e5); border-color: var(--sp-accent, #4f46e5); color: #ffffff; }
      .gi-sp-btn.primary:hover { filter: brightness(0.92); color: #ffffff; }
      .gi-sp-btn.green { background: #107c41; border-color: #107c41; color: #ffffff; }
      .gi-sp-btn.green:hover { background: #0b5e31; color: #ffffff; }

      .gi-sp-callout-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.85rem; margin: 1.05rem 0; }
      .gi-sp-callout { padding: 0.9rem 1rem; border-radius: 10px; font-size: 0.84rem; line-height: 1.55; }
      .gi-sp-callout.tip { background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; }
      .gi-sp-callout.mistake { background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; }
      .gi-sp-callout.task { background: #eff6ff; border: 1px solid #bfdbfe; color: #1e3a8a; }

      .gi-sp-example-card {
        margin: 1.15rem 0;
        border-radius: 12px;
        border: 1.5px solid #cbd5e1;
        border-left: 5px solid var(--sp-accent, #4f46e5);
        background: #f8fafc;
        padding: 1.05rem 1.2rem;
      }
      .gi-sp-example-title {
        font-size: 0.92rem;
        font-weight: 800;
        color: #0a0a5e;
        margin-bottom: 0.55rem;
      }
      .gi-sp-example-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 0.75rem;
        margin-top: 0.65rem;
      }
      .gi-sp-example-box {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        padding: 0.75rem 0.9rem;
        font-size: 0.84rem;
        line-height: 1.58;
        color: #334155;
      }
      .gi-sp-example-box strong {
        display: block;
        font-size: 0.72rem;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--sp-accent, #4f46e5);
        margin-bottom: 4px;
      }
      .gi-sp-tools-strip {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.85rem 1.05rem;
        border-radius: 10px;
        background: #f0f9ff;
        border: 1.5px solid #bae6fd;
        margin: 0.9rem 0 1.1rem;
        font-size: 0.82rem;
        color: #0c4a6e;
      }
      html[data-theme="dark"] .gi-sp-example-card,
      html[data-theme="dark"] .gi-sp-example-box,
      html[data-theme="dark"] .gi-sp-tools-strip,
      html[data-theme="dark"] .gi-sp-why-box,
      html[data-theme="dark"] .gi-sp-diagram-box {
        background: #1e293b !important;
        border-color: #334155 !important;
        color: #e2e8f0 !important;
      }
      html[data-theme="dark"] .gi-sp-example-title,
      html[data-theme="dark"] .gi-sp-why-box strong,
      html[data-theme="dark"] .gi-sp-dataset-bar strong,
      html[data-theme="dark"] .gi-sp-dataset-bar div,
      html[data-theme="dark"] .gi-sp-tools-strip strong,
      html[data-theme="dark"] .gi-sp-diagram-cap { color: #f8fafc !important; }
      html[data-theme="dark"] .gi-sp-example-card div,
      html[data-theme="dark"] .gi-sp-example-box,
      html[data-theme="dark"] .gi-sp-tools-strip span { color: #cbd5e1 !important; }
      html[data-theme="dark"] .gi-sp-step-item {
        background: #131c2e !important;
        border-color: #26334d !important;
        color: #e2e8f0 !important;
      }
      html[data-theme="dark"] .gi-sp-step-item.checked {
        background: rgba(16, 185, 129, 0.14) !important;
        border-color: rgba(52, 211, 153, 0.45) !important;
      }

      .gi-sp-switch-banner {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.8rem;
        padding: 0.95rem 1.1rem;
        border-radius: 10px;
        background: linear-gradient(135deg, #eef2ff 0%, #e0f2fe 100%);
        border: 1.5px solid #a5b4fc;
        margin: 1.15rem 0;
      }

      .gi-sp-tour-box {
        margin-bottom: 0.95rem;
        padding: 0.95rem 1.1rem;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(148, 163, 184, 0.35);
        color: #f8fafc;
      }
      .gi-sp-tour-box.light {
        background: linear-gradient(135deg, #eef2ff 0%, #f0f9ff 100%);
        border-color: #c7d2fe;
        color: #1e293b;
      }
      .gi-sp-tour-pills { display: flex; flex-wrap: wrap; gap: 0.4rem; margin: 0.6rem 0 0.75rem; }
      .gi-sp-tour-pill {
        padding: 0.32rem 0.68rem;
        border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.5);
        background: rgba(15, 23, 42, 0.55);
        color: #e2e8f0;
        font-size: 0.73rem;
        font-weight: 700;
        cursor: pointer;
      }
      .gi-sp-tour-box.light .gi-sp-tour-pill { background: #ffffff; color: #312e81; border-color: #c7d2fe; }
      .gi-sp-tour-pill.active, .gi-sp-tour-pill:hover {
        background: var(--sp-accent, #4f46e5) !important;
        color: #ffffff !important;
        border-color: var(--sp-accent, #4f46e5) !important;
      }
      .gi-sp-tour-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 0.75rem;
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 8px;
        padding: 0.8rem;
        font-size: 0.79rem;
        line-height: 1.5;
        color: #e2e8f0;
      }
      .gi-sp-tour-box.light .gi-sp-tour-grid { background: #ffffff; color: #334155; border-color: #e2e8f0; }
      .gi-sp-tour-grid strong { display: block; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.04em; color: #64c7d4; margin-bottom: 3px; }
      .gi-sp-tour-box.light .gi-sp-tour-grid strong { color: var(--sp-accent, #4f46e5); }

      html[data-theme="dark"] .gi-sp-mode-bar,
      html[data-theme="dark"] .gi-sp-glossary-card,
      html[data-theme="dark"] .gi-sp-step-item,
      html[data-theme="dark"] .gi-sp-dataset-bar {
        background: #1e293b !important;
        border-color: #334155 !important;
        color: #e2e8f0 !important;
      }
      html[data-theme="dark"] .gi-sp-glossary-card strong,
      html[data-theme="dark"] .gi-sp-step-title { color: #f8fafc !important; }
      html[data-theme="dark"] .gi-sp-step-detail { color: #cbd5e1 !important; }
      html[data-theme="dark"] .gi-sp-mode-btn:not(.active),
      html[data-theme="dark"] .gi-sp-btn:not(.primary):not(.green) {
        background: #0f172a !important;
        border-color: #334155 !important;
        color: #f1f5f9 !important;
      }
      html[data-theme="dark"] .gi-sp-mode-btn.active {
        background: linear-gradient(135deg, #0f766e 0%, var(--sp-accent, #16a34a) 100%) !important;
        border-color: #64c7d4 !important;
        color: #ffffff !important;
      }
      html[data-theme="dark"] .gi-sp-dur-pill,
      html[data-theme="dark"] .lesson-card span[style*="border-radius:999px"],
      html[data-theme="dark"] .lesson-card span[style*="border-radius: 999px"] {
        background: #1e293b !important;
        color: #bae6fd !important;
        border: 1px solid #334155 !important;
      }
      html[data-theme="dark"] .gi-sp-step-result,
      html[data-theme="dark"] .gi-sp-callout.tip {
        background: rgba(16, 185, 129, 0.16) !important;
        border-color: rgba(52, 211, 153, 0.35) !important;
        color: #a7f3d0 !important;
      }
      html[data-theme="dark"] .gi-sp-callout.mistake {
        background: rgba(239, 68, 68, 0.15) !important;
        border-color: rgba(248, 113, 113, 0.35) !important;
        color: #fecaca !important;
      }
      html[data-theme="dark"] .gi-sp-callout.task {
        background: rgba(59, 130, 246, 0.16) !important;
        border-color: rgba(96, 165, 250, 0.35) !important;
        color: #bfdbfe !important;
      }
      html[data-theme="dark"] .gi-sp-switch-banner {
        background: linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%) !important;
        border-color: #4338ca !important;
        color: #e2e8f0 !important;
      }
      .gi-sp-zero-box {
        background: #fffbeb;
        border: 1.5px solid #fcd34d;
        border-left: 5px solid #d97706;
        border-radius: 10px;
        padding: 0.9rem 1.05rem;
        margin: 0.65rem 0 1.05rem;
        font-size: 0.87rem;
        line-height: 1.68;
        color: #451a03;
      }
      .gi-sp-zero-box strong { display: block; color: #92400e; font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.03em; margin-bottom: 4px; }
      html[data-theme="dark"] .gi-sp-zero-box { background: rgba(217,119,6,0.14) !important; border-color: rgba(251,191,36,0.4) !important; color: #fef3c7 !important; }
      html[data-theme="dark"] .gi-sp-zero-box strong { color: #fde68a !important; }
      .gi-sp-quiz-item {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 1rem 1.05rem;
        margin-bottom: 0.85rem;
      }
      .gi-sp-quiz-qnum {
        display: inline-block;
        font-size: 0.72rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--sp-accent, #4f46e5);
        background: rgba(99,102,241,0.1);
        padding: 2px 8px;
        border-radius: 999px;
        margin-bottom: 6px;
      }
      .gi-sp-quiz-scorebar {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        padding: 0.7rem 0.95rem;
        border-radius: 9px;
        background: #f1f5f9;
        border: 1px solid #cbd5e1;
        font-size: 0.82rem;
        font-weight: 700;
        margin-bottom: 0.9rem;
        color: #0f172a;
      }
      .gi-sp-quiz-scorebar.passed { background: #ecfdf5; border-color: #34d399; color: #065f46; }
      html[data-theme="dark"] .gi-sp-quiz-item,
      html[data-theme="dark"] .gi-sp-quiz-scorebar {
        background: #0f172a !important;
        border-color: #334155 !important;
        color: #f1f5f9 !important;
      }
      html[data-theme="dark"] .gi-sp-quiz-scorebar.passed {
        background: rgba(16,185,129,0.18) !important;
        border-color: #34d399 !important;
        color: #a7f3d0 !important;
      }

      /* End-of-Module Resource Library & Practice Exam Hub */
      .gi-mod-hub {
        margin-top: 1.6rem;
        border: 2px solid var(--sp-accent, #4f46e5);
        border-radius: 14px;
        background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
        padding: 1.35rem 1.4rem;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
      }
      .gi-mod-hub-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 0.85rem;
        flex-wrap: wrap;
        padding-bottom: 0.9rem;
        border-bottom: 1px solid #e2e8f0;
        margin-bottom: 1rem;
      }
      .gi-mod-hub-badge {
        display: inline-block;
        background: var(--sp-accent, #4f46e5);
        color: #ffffff;
        font-size: 0.7rem;
        font-weight: 800;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        padding: 3px 10px;
        border-radius: 999px;
        margin-bottom: 5px;
      }
      .gi-mod-res-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
        gap: 0.75rem;
        margin: 0.8rem 0 1.25rem;
      }
      .gi-mod-res-card {
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        padding: 0.85rem 0.95rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 0.45rem;
        transition: border-color 0.16s, transform 0.16s;
      }
      .gi-mod-res-card:hover {
        border-color: var(--sp-accent, #4f46e5);
        transform: translateY(-1px);
      }
      .gi-res-type-pill {
        display: inline-block;
        font-size: 0.67rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding: 2px 8px;
        border-radius: 6px;
        background: #eef2ff;
        color: #3730a3;
        width: fit-content;
      }
      .gi-res-type-pill.video { background: #fef2f2; color: #b91c1c; }
      .gi-res-type-pill.pdf { background: #ecfdf5; color: #065f46; }
      .gi-res-type-pill.script { background: #fffbeb; color: #92400e; }
      .gi-res-type-pill.practice { background: #f0f9ff; color: #075985; }
      .gi-mod-res-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        margin-top: 4px;
        font-size: 0.79rem;
        font-weight: 800;
        color: var(--sp-accent, #4f46e5);
        text-decoration: none;
        cursor: pointer;
        background: none;
        border: none;
        padding: 0;
        text-align: left;
      }
      .gi-mod-res-link:hover { text-decoration: underline; }
      .gi-mod-exam-box {
        background: #f1f5f9;
        border: 1.5px solid #cbd5e1;
        border-radius: 12px;
        padding: 1.05rem 1.15rem;
        margin-top: 1rem;
      }
      .gi-mod-peek-strip {
        margin-top: 1.35rem;
        padding: 0.85rem 1rem;
        border-radius: 10px;
        border: 1.5px dashed var(--sp-accent, #4f46e5);
        background: #f8fafc;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.7rem;
        font-size: 0.82rem;
      }
      html[data-theme="dark"] .gi-mod-hub,
      html[data-theme="dark"] .gi-mod-res-card,
      html[data-theme="dark"] .gi-mod-exam-box,
      html[data-theme="dark"] .gi-mod-peek-strip {
        background: #1e293b !important;
        border-color: #334155 !important;
        color: #f1f5f9 !important;
      }
      html[data-theme="dark"] .gi-mod-res-card div,
      html[data-theme="dark"] .gi-mod-res-card p { color: #cbd5e1 !important; }
      html[data-theme="dark"] .gi-mod-res-link { color: #93c5fd !important; }
    `;
    document.head.appendChild(style);
  }

  function downloadFileUrl(filePath, downloadName, label) {
    const a = document.createElement('a');
    a.href = filePath;
    a.download = downloadName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (window.GreachToast) window.GreachToast('Downloading ' + (label || downloadName), 'success');
  }

  const __lessonQuizScores = {};

  function handleMultiQuizOption(lessonId, qIdx, totalQ, selectedIdx, correctIdx, el) {
    const item = el.closest('.gi-sp-quiz-item');
    if (!item) return;
    item.querySelectorAll('.quiz-option').forEach(function (o) { o.classList.remove('correct', 'wrong'); });
    const fb = item.querySelector('.gi-sp-q-fb');
    const explain = el.getAttribute('data-quiz-explain') || '';
    if (!__lessonQuizScores[lessonId]) __lessonQuizScores[lessonId] = {};
    const isCorrect = Number(selectedIdx) === Number(correctIdx);
    __lessonQuizScores[lessonId][qIdx] = isCorrect;

    if (isCorrect) {
      el.classList.add('correct');
      if (fb) {
        fb.style.display = 'block';
        fb.style.color = '#065f46';
        fb.innerHTML = '<strong>Correct:</strong> ' + fmtText(explain);
      }
    } else {
      el.classList.add('wrong');
      if (fb) {
        fb.style.display = 'block';
        fb.style.color = '#991b1b';
        fb.innerHTML = '<strong>Not quite — here is why:</strong> ' + fmtText(explain);
      }
    }

    const scoreMap = __lessonQuizScores[lessonId];
    const correctCount = Object.values(scoreMap).filter(Boolean).length;
    const answeredCount = Object.keys(scoreMap).length;
    const required = Math.max(1, Math.ceil(totalQ * 0.75));
    const bar = document.getElementById('giQuizScoreBar_' + lessonId);
    if (bar) {
      const passed = correctCount >= required;
      bar.classList.toggle('passed', passed);
      bar.innerHTML = passed
        ? '<span>Knowledge Check Score: <strong>' + correctCount + ' / ' + totalQ + '</strong> — Passed! Mastery recorded for this lesson.</span><span>Target Met (' + required + '+)</span>'
        : '<span>Knowledge Check Progress: <strong>' + correctCount + ' / ' + totalQ + '</strong> correct (' + answeredCount + ' answered)</span><span>Get at least ' + required + ' of ' + totalQ + ' right to pass</span>';
      if (passed && window.GreachStudioCore && window.GreachStudioCore.recordQuizPass) {
        window.GreachStudioCore.recordQuizPass(lessonId);
      }
    }
  }

  function renderMultiQuizHtml(lesson, accent) {
    const rawList = (Array.isArray(lesson.quizzes) && lesson.quizzes.length)
      ? lesson.quizzes
      : (lesson.quiz ? [lesson.quiz] : []);
    if (!rawList.length) return '';
    const totalQ = rawList.length;
    const required = Math.max(1, Math.ceil(totalQ * 0.75));
    const lid = esc(lesson.id);

    const itemsHtml = rawList.map(function (qObj, qIdx) {
      const shuffled = (window.GreachStudioCore && window.GreachStudioCore.shuffleQuizOptions)
        ? window.GreachStudioCore.shuffleQuizOptions(lesson.id + '_q' + qIdx, qObj)
        : { options: qObj.options, correctIndex: qObj.correctIndex };
      return `
        <div class="gi-sp-quiz-item" style="--sp-accent:${accent};">
          <span class="gi-sp-quiz-qnum">Question ${qIdx + 1} of ${totalQ}</span>
          <p style="font-weight:700; margin-bottom:0.7rem; font-size:0.91rem;">${fmtText(qObj.q)}</p>
          <div>
            ${shuffled.options.map(function (opt, i) {
              return `<div class="quiz-option" data-quiz-explain="${esc(qObj.explanation || '')}" onclick="window.GreachSelfPacedUI.answerQuiz('${lid}', ${qIdx}, ${totalQ}, ${i}, ${shuffled.correctIndex}, this)"><span style="font-weight:800; color:#64748b;">${String.fromCharCode(65 + i)}.</span><span>${fmtText(opt)}</span></div>`;
            }).join('')}
          </div>
          <div class="gi-sp-q-fb" style="margin-top:0.55rem; font-size:0.84rem; font-weight:600; display:none; line-height:1.55;"></div>
        </div>
      `;
    }).join('');

    return `
      <div class="quiz-box" style="--sp-accent:${accent};">
        <div style="font-weight:800; color:${accent}; margin-bottom:0.55rem; font-size:1.02rem;">Quick Knowledge Check (${totalQ} Questions)</div>
        <div class="gi-sp-quiz-scorebar" id="giQuizScoreBar_${lid}">
          <span>Test your understanding before moving on: <strong>0 / ${totalQ}</strong> correct</span>
          <span>Pass threshold: ${required} of ${totalQ}</span>
        </div>
        ${itemsHtml}
      </div>
    `;
  }

  const __modExamScores = {};
  const __modPdfStore = {};

  function handleModuleExamOption(examId, qIdx, totalQ, selectedIdx, correctIdx, el) {
    const item = el.closest('.gi-sp-quiz-item');
    if (!item) return;
    item.querySelectorAll('.quiz-option').forEach(function (o) { o.classList.remove('correct', 'wrong'); });
    const fb = item.querySelector('.gi-sp-q-fb');
    const explain = el.getAttribute('data-quiz-explain') || '';
    if (!__modExamScores[examId]) __modExamScores[examId] = {};
    const isCorrect = Number(selectedIdx) === Number(correctIdx);
    __modExamScores[examId][qIdx] = isCorrect;

    if (isCorrect) {
      el.classList.add('correct');
      if (fb) {
        fb.style.display = 'block';
        fb.style.color = '#065f46';
        fb.innerHTML = '<strong>Correct:</strong> ' + fmtText(explain);
      }
    } else {
      el.classList.add('wrong');
      if (fb) {
        fb.style.display = 'block';
        fb.style.color = '#991b1b';
        fb.innerHTML = '<strong>Review explanation:</strong> ' + fmtText(explain);
      }
    }

    const scoreMap = __modExamScores[examId];
    const correctCount = Object.values(scoreMap).filter(Boolean).length;
    const answeredCount = Object.keys(scoreMap).length;
    const required = Math.max(1, Math.ceil(totalQ * 0.8));
    const bar = document.getElementById('giModExamBar_' + examId);
    if (bar) {
      const passed = correctCount >= required;
      bar.classList.toggle('passed', passed);
      bar.innerHTML = passed
        ? '<span>Module Mastery Exam Score: <strong>' + correctCount + ' / ' + totalQ + ' (' + Math.round((correctCount / totalQ) * 100) + '%)</strong> — MODULE EXAM PASSED!</span><span>Mastery Verified</span>'
        : '<span>Module Exam Progress: <strong>' + correctCount + ' / ' + totalQ + '</strong> correct (' + answeredCount + ' of ' + totalQ + ' answered)</span><span>Score ' + required + '/' + totalQ + ' (80%) to pass</span>';
      if (passed) {
        try {
          const prev = JSON.parse(localStorage.getItem('greach_passed_module_exams_v1') || '[]');
          if (Array.isArray(prev) && prev.indexOf(examId) === -1) {
            prev.push(examId);
            localStorage.setItem('greach_passed_module_exams_v1', JSON.stringify(prev));
          }
        } catch (_) {}
      }
    }
  }

  function printModuleCheatSheetPdf(storeKey) {
    const info = __modPdfStore[storeKey];
    if (!info) return;
    const w = window.open('', '_blank', 'width=900,height=760');
    if (!w) {
      if (window.GreachToast) window.GreachToast('Please allow pop-ups to open your printable PDF Cheat Sheet.', 'warning');
      return;
    }
    const lessonsHtml = (info.lessons || []).map(function (l, idx) {
      const code = l.formula || l.syntax || l.code || '';
      return '<div style="border:1px solid #cbd5e1;border-radius:8px;padding:12px 14px;margin-bottom:12px;page-break-inside:avoid;">' +
        '<h3 style="margin:0 0 6px;color:#0A0A5E;font-size:15px;">' + (idx + 1) + '. ' + esc(l.title) + '</h3>' +
        (l.zeroAssumption ? '<p style="margin:0 0 6px;font-size:12.5px;color:#0f766e;"><strong>Core Takeaway:</strong> ' + esc(l.zeroAssumption) + '</p>' : '') +
        (code ? '<pre style="background:#0f172a;color:#e2e8f0;padding:8px 10px;border-radius:6px;font-size:11.5px;overflow-x:auto;margin:6px 0;">' + esc(code) + '</pre>' : '') +
        (l.proTip ? '<p style="margin:4px 0 0;font-size:12px;color:#334155;"><strong>Analyst Tip:</strong> ' + esc(l.proTip) + '</p>' : '') +
      '</div>';
    }).join('');

    const resHtml = (info.resources || []).map(function (r) {
      return '<li style="margin-bottom:5px;font-size:12.5px;"><strong>[' + esc(r.type) + '] ' + esc(r.title) + '</strong> — ' + esc(r.description) + (r.url ? ' (' + esc(r.url) + ')' : '') + '</li>';
    }).join('');

    w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>' + esc(info.moduleTitle) + ' — Study Sheet PDF</title>' +
      '<style>body{font-family:Segoe UI,Arial,sans-serif;max-width:820px;margin:24px auto;padding:0 18px;color:#0f172a;line-height:1.5;} @media print{.no-print{display:none!important;}}</style></head><body>' +
      '<div class="no-print" style="background:#eef2ff;border:1px solid #a5b4fc;padding:10px 14px;border-radius:8px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;">' +
        '<span style="font-size:13px;font-weight:700;color:#312e81;">Ready to save as PDF: click Print and choose "Save as PDF".</span>' +
        '<button onclick="window.print()" style="background:#0A0A5E;color:#fff;border:none;padding:7px 14px;border-radius:6px;font-weight:700;cursor:pointer;">Print / Save PDF</button>' +
      '</div>' +
      '<div style="border-bottom:3px solid #0A0A5E;padding-bottom:10px;margin-bottom:16px;">' +
        '<div style="font-size:11px;font-weight:800;text-transform:uppercase;color:#0e9aa7;">Greach Impact Academy &bull; Module Study Guide &amp; Formula Cheat Sheet</div>' +
        '<h1 style="margin:4px 0 2px;font-size:22px;color:#0A0A5E;">' + esc(info.moduleTitle) + '</h1>' +
      '</div>' +
      lessonsHtml +
      (resHtml ? '<h2 style="font-size:16px;color:#0A0A5E;margin-top:18px;">Curated Further Study Resources</h2><ul>' + resHtml + '</ul>' : '') +
      '<p style="margin-top:24px;font-size:11px;color:#64748b;text-align:center;">Greach Impact Academy &bull; Self-Paced Mastery Series</p>' +
      '</body></html>');
    w.document.close();
  }

  function renderModuleResourcesHub(opts) {
    injectStyles();
    const modMeta = opts.modMeta || {};
    const accent = opts.accent || '#4f46e5';
    const moduleTitle = opts.moduleTitle || modMeta.badge || 'Module Mastery Resources';
    const resources = Array.isArray(opts.resources) ? opts.resources : (Array.isArray(modMeta.resources) ? modMeta.resources : []);
    const exam = Array.isArray(opts.moduleExam) ? opts.moduleExam : (Array.isArray(modMeta.moduleExam) ? modMeta.moduleExam : []);
    const lessonsInMod = Array.isArray(opts.moduleLessons) ? opts.moduleLessons : [];
    const examId = esc(opts.examId || ('mod_exam_' + (modMeta.moduleNum || 1) + '_' + moduleTitle.replace(/[^a-z0-9]/gi, '').slice(0, 12)));
    const isLastInModule = opts.isLastInModule !== false;
    const jumpToLastOnclick = opts.jumpToLastOnclick || '';

    if (!resources.length && !exam.length) return '';

    const storeKey = examId + '_pdf';
    __modPdfStore[storeKey] = { moduleTitle: moduleTitle, lessons: lessonsInMod, resources: resources };

    // On earlier lessons in a module, show a clean peek banner so the page stays focused (with an option to expand right away)
    const expandedId = 'giModHubFull_' + examId;
    const peekHtml = (!isLastInModule) ? `
      <div class="gi-mod-peek-strip" style="--sp-accent:${accent};">
        <div>
          <strong style="color:#0a0a5e;">End-of-Module Resource Library, Cheat Sheet PDF &amp; Practice Exam (${exam.length} Questions)</strong>
          <div style="font-size:0.78rem; color:#475569; margin-top:2px;">Complete all lessons in this module or open the curated videos, official guides, downloadable study sheets, and timed exam right now.</div>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="gi-sp-btn primary" style="--sp-accent:${accent};" onclick="var el=document.getElementById('${expandedId}'); if(el){el.style.display=el.style.display==='none'?'block':'none';}">Open Module Resources &amp; Exam</button>
          <button type="button" class="gi-sp-btn green" onclick="window.GreachSelfPacedUI.printModulePdf('${storeKey}')">Save Cheat Sheet (PDF)</button>
        </div>
      </div>
    ` : '';

    let passedAlready = false;
    try {
      const arr = JSON.parse(localStorage.getItem('greach_passed_module_exams_v1') || '[]');
      passedAlready = Array.isArray(arr) && arr.indexOf(examId) !== -1;
    } catch (_) {}

    const cardsHtml = resources.map(function (r) {
      const t = String(r.type || 'Guide').toLowerCase();
      const cls = t.indexOf('video') > -1 ? 'video' : (t.indexOf('pdf') > -1 || t.indexOf('book') > -1 || t.indexOf('cheat') > -1 ? 'pdf' : (t.indexOf('script') > -1 || t.indexOf('workbook') > -1 || t.indexOf('file') > -1 ? 'script' : 'practice'));
      const actionHtml = r.downloadPath
        ? `<button type="button" class="gi-mod-res-link" onclick="window.GreachSelfPacedUI.downloadFile('${esc(r.downloadPath)}','${esc(r.downloadName || r.downloadPath.split('/').pop())}','${esc(r.title)}')">Download ${esc(r.actionLabel || 'Resource')} &rarr;</button>`
        : (r.url
          ? `<a class="gi-mod-res-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open ${esc(r.actionLabel || 'Official Resource')} &nearr;</a>`
          : '');
      return `
        <div class="gi-mod-res-card" style="--sp-accent:${accent};">
          <div>
            <span class="gi-res-type-pill ${cls}">${esc(r.type || 'Resource')}</span>
            <div style="font-weight:800; font-size:0.86rem; color:#0f172a; margin-top:5px;">${fmtText(r.title)}</div>
            <div style="font-size:0.79rem; color:#475569; line-height:1.5; margin-top:3px;">${fmtText(r.description || '')}</div>
          </div>
          ${actionHtml}
        </div>
      `;
    }).join('');

    const totalQ = exam.length;
    const reqPass = Math.max(1, Math.ceil(totalQ * 0.8));
    const examItemsHtml = exam.map(function (qObj, qIdx) {
      const shuffled = (window.GreachStudioCore && window.GreachStudioCore.shuffleQuizOptions)
        ? window.GreachStudioCore.shuffleQuizOptions(examId + '_eq' + qIdx, qObj)
        : { options: qObj.options, correctIndex: qObj.correctIndex };
      return `
        <div class="gi-sp-quiz-item" style="--sp-accent:${accent};">
          <span class="gi-sp-quiz-qnum">Exam Question ${qIdx + 1} of ${totalQ}</span>
          <p style="font-weight:700; margin-bottom:0.65rem; font-size:0.89rem;">${fmtText(qObj.q)}</p>
          <div>
            ${shuffled.options.map(function (opt, i) {
              return `<div class="quiz-option" data-quiz-explain="${esc(qObj.explanation || '')}" onclick="window.GreachSelfPacedUI.answerModuleExam('${examId}', ${qIdx}, ${totalQ}, ${i}, ${shuffled.correctIndex}, this)"><span style="font-weight:800; color:#64748b;">${String.fromCharCode(65 + i)}.</span><span>${fmtText(opt)}</span></div>`;
            }).join('')}
          </div>
          <div class="gi-sp-q-fb" style="margin-top:0.5rem; font-size:0.83rem; font-weight:600; display:none; line-height:1.55;"></div>
        </div>
      `;
    }).join('');

    const fullHubHtml = `
      <section class="gi-mod-hub" id="${expandedId}" style="--sp-accent:${accent}; display:${isLastInModule ? 'block' : 'none'};">
        <div class="gi-mod-hub-head">
          <div>
            <span class="gi-mod-hub-badge">End-of-Module Mastery Hub</span>
            <h3 style="margin:0; font-size:1.12rem; color:#0a0a5e;">Further Study Resources &amp; Practice Exam</h3>
            <p style="font-size:0.82rem; color:#475569; margin-top:3px;">Go beyond this module with verified global videos, official reference guides, downloadable scripts/PDFs, and a graded Module Mastery Exam.</p>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="gi-sp-btn green" onclick="window.GreachSelfPacedUI.printModulePdf('${storeKey}')">Print / Save Module Cheat Sheet (PDF)</button>
            ${modMeta.filePath ? `<button type="button" class="gi-sp-btn primary" style="--sp-accent:${accent};" onclick="window.GreachSelfPacedUI.downloadFile('${esc(modMeta.filePath)}','${esc(modMeta.fileName)}','${esc(modMeta.fileName)}')">Download Practice File</button>` : ''}
          </div>
        </div>

        ${cardsHtml ? `<div style="font-size:0.82rem; font-weight:800; color:#334155; text-transform:uppercase; letter-spacing:0.04em;">Curated Videos, Official Docs, PDFs &amp; Practice Scripts</div><div class="gi-mod-res-grid">${cardsHtml}</div>` : ''}

        ${totalQ ? `
          <div class="gi-mod-exam-box">
            <div style="font-weight:800; color:#0a0a5e; font-size:0.98rem; margin-bottom:0.5rem;">End-of-Module Mastery Exam (${totalQ} Scenario Questions)</div>
            <div class="gi-sp-quiz-scorebar ${passedAlready ? 'passed' : ''}" id="giModExamBar_${examId}">
              <span>${passedAlready ? 'Module Exam Previously Passed! Retake anytime to stay sharp.' : 'Complete all ' + totalQ + ' exam questions to test true real-world mastery of this module.'}</span>
              <span>Pass Target: ${reqPass}/${totalQ} (80%)</span>
            </div>
            ${examItemsHtml}
          </div>
        ` : ''}
      </section>
    `;

    return peekHtml + fullHubHtml;
  }

  function renderLessonHtml(opts) {
    injectStyles();
    const lesson = opts.lesson;
    const modMeta = opts.modMeta || {};
    try {
      window.__giLastLessonContext = {
        lesson: lesson,
        modMeta: modMeta,
        moduleTitle: opts.moduleTitle || modMeta.badge || '',
        moduleExam: Array.isArray(opts.moduleExam) ? opts.moduleExam : (Array.isArray(modMeta.moduleExam) ? modMeta.moduleExam : [])
      };
      window.dispatchEvent(new CustomEvent('gi:lessonRendered'));
    } catch (_) {}
    const accent = opts.accent || '#4f46e5';
    const codeText = lesson.formula || lesson.syntax || lesson.code || '';
    const codeTitle = opts.codeTitle || 'Exact Formula / Code & How Every Part Works';
    const stepsTitle = opts.stepsTitle || 'Follow Along Step by Step';
    const labBtnLabel = opts.labBtnLabel || ('View How It Looks (Module ' + (modMeta.moduleNum || 1) + ' Lab)');
    const tryInLabBtn = opts.tryInLabOnclick
      ? `<button type="button" class="gi-sp-btn primary" onclick="${opts.tryInLabOnclick}" style="position:absolute; top:0.6rem; right:5.1rem;">Try in Lab</button>`
      : '';

    const paragraphs = String(lesson.concept || '')
      .split(/\n\n+/)
      .map(function (p) {
        return '<p style="margin-bottom:0.9rem; line-height:1.78; font-size:0.95rem;">' + fmtText(p) + '</p>';
      }).join('');

    const zeroBoxHtml = lesson.zeroAssumption
      ? '<div class="gi-sp-zero-box"><strong>Starting From Zero (No Prior Experience Needed)</strong>' + fmtText(lesson.zeroAssumption) + '</div>'
      : '';

    const diagramHtml = renderConceptDiagram(lesson.diagramKey || modMeta.diagramKey || '');

    const ex = lesson.workedExample || null;
    const workedExampleHtml = ex ? (
      '<div class="gi-sp-example-card" style="--sp-accent:' + accent + ';">' +
        '<div class="gi-sp-example-title">Real-World Story You Can Picture: ' + fmtText(ex.title || '') + '</div>' +
        '<div style="font-size:0.89rem; line-height:1.7;">' + fmtText(ex.scenario || '') + '</div>' +
        '<div class="gi-sp-example-grid">' +
          '<div class="gi-sp-example-box"><strong>Walking Through It Step by Step</strong>' + fmtText(ex.walkthrough || '') + '</div>' +
          '<div class="gi-sp-example-box"><strong>What Changed in Real Life</strong>' + fmtText(ex.result || '') + '</div>' +
        '</div>' +
      '</div>'
    ) : '';

    const glossaryHtml = (lesson.glossary && lesson.glossary.length) ? (
      '<h3 style="margin-top:1.35rem;">Key Terms Explained Clearly</h3>' +
      '<div class="gi-sp-glossary-grid" style="--sp-accent:' + accent + ';">' +
        lesson.glossary.map(function (g) {
          return '<div class="gi-sp-glossary-card"><strong>' + fmtText(g.term) + '</strong><div>' + fmtText(g.meaning) + '</div></div>';
        }).join('') +
      '</div>'
    ) : '';

    const stepsHtml = (lesson.steps || []).map(function (st, i) {
      return '<li class="gi-sp-step-item" style="--sp-accent:' + accent + ';" onclick="this.classList.toggle(\'checked\')">' +
        '<span class="gi-sp-step-num">' + (i + 1) + '</span>' +
        '<div style="flex:1;">' +
          '<div class="gi-sp-step-title">' + fmtText(st.title) + '</div>' +
          '<div class="gi-sp-step-detail">' + fmtText(st.detail) + '</div>' +
          (st.result ? '<div class="gi-sp-step-result">What you should see: ' + fmtText(st.result) + '</div>' : '') +
        '</div>' +
      '</li>';
    }).join('');

    const breakdownHtml = (lesson.breakdown && lesson.breakdown.length) ? (
      '<div style="margin:-0.35rem 0 1.15rem;"><strong style="font-size:0.84rem; color:' + accent + ';">Line-by-Line Breakdown (So Nothing Feels Like Magic):</strong>' +
      '<ul style="margin:0.45rem 0 0 1.25rem; font-size:0.86rem; line-height:1.68;">' +
        lesson.breakdown.map(function (b) { return '<li style="margin-bottom:5px;">' + fmtText(b) + '</li>'; }).join('') +
      '</ul></div>'
    ) : '';

    const primaryDlBtn = modMeta.filePath
      ? `<button type="button" class="gi-sp-btn green" onclick="window.GreachSelfPacedUI.downloadFile('${esc(modMeta.filePath)}', '${esc(modMeta.fileName)}', '${esc(modMeta.shortName || modMeta.fileName)}')">Download Module ${modMeta.moduleNum} ${esc(modMeta.extLabel || 'File')}</button>`
      : '';
    const secondaryDlBtn = modMeta.extraPath
      ? `<button type="button" class="gi-sp-btn" onclick="window.GreachSelfPacedUI.downloadFile('${esc(modMeta.extraPath)}', '${esc(modMeta.extraName)}', '${esc(modMeta.extraName)}')">Download ${esc(modMeta.extraLabel || 'Dataset')}</button>`
      : '';

    const localToolsInfo = (window.GreachStudioCore && window.GreachStudioCore.getLocalTools) ? window.GreachStudioCore.getLocalTools() : null;
    const slug = (window.location && window.location.pathname ? window.location.pathname.replace(/\/+$/, '').split('/').pop() : '').toLowerCase().replace(/\.html$/i, '');
    const toolNamesText = localToolsInfo && localToolsInfo.tools
      ? localToolsInfo.tools.slice(0, 3).map(function (t) { return t.name; }).join(' • ')
      : (FALLBACK_TOOLS_BY_SLUG[slug] || 'Microsoft Excel • Google Colab • DB Browser for SQLite');

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.1rem; padding-bottom:0.8rem; border-bottom:1px solid #e2e8f0; --sp-accent:${accent};">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <span style="background:rgba(99,102,241,0.1); color:${accent}; padding:0.26rem 0.72rem; border-radius:999px; font-size:0.74rem; font-weight:800;">${esc(lesson.duration || '15 min self-paced')}</span>
          <span style="background:#ecfdf5; color:#047857; padding:0.26rem 0.72rem; border-radius:999px; font-size:0.74rem; font-weight:800;">Self-Paced Guided Lesson</span>
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <button type="button" class="gi-sp-btn primary" onclick="switchStudioMode('lab')">${esc(labBtnLabel)}</button>
          ${primaryDlBtn}
        </div>
      </div>

      <h3>Understanding This Concept Step by Step</h3>
      ${zeroBoxHtml}
      ${paragraphs}
      ${lesson.whyItMatters ? `<div class="gi-sp-why-box"><strong>Why This Matters on the Job:</strong> ${fmtText(lesson.whyItMatters)}</div>` : ''}

      ${diagramHtml}

      ${workedExampleHtml}

      ${glossaryHtml}

      ${modMeta.name ? `
        <div class="gi-sp-dataset-bar" style="--sp-accent:${accent};">
          <div style="flex:1; min-width:210px;">
            <div style="font-size:0.85rem; font-weight:800;">${esc(modMeta.name)}</div>
            <div style="font-size:0.78rem; opacity:0.82; margin-top:3px;">${esc(modMeta.description || '')}</div>
          </div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            ${primaryDlBtn}
            ${secondaryDlBtn}
            <button type="button" class="gi-sp-btn primary" onclick="switchStudioMode('lab')">Open Module ${modMeta.moduleNum} Lab</button>
          </div>
        </div>
      ` : ''}

      <div class="gi-sp-tools-strip">
        <div style="flex:1; min-width:220px;">
          <strong style="display:block; font-size:0.82rem; margin-bottom:2px;">Want to Practice Directly on Your Own Computer?</strong>
          <span style="font-size:0.78rem;">Software you can use: ${esc(toolNamesText)}</span>
        </div>
        <button type="button" class="gi-sp-btn primary" style="--sp-accent:${accent};" onclick="window.GreachSelfPacedUI.openLocalTools()">View Install &amp; Setup Guide</button>
      </div>

      <h3 style="margin-top:1.35rem;">${esc(stepsTitle)}</h3>
      <p style="font-size:0.83rem; color:#64748b; margin-top:0.2rem;">Take your time and click each step box to tick it off green as you finish it.</p>
      <ol class="gi-sp-step-list">${stepsHtml}</ol>

      <h3 style="margin-top:1.35rem;">${esc(codeTitle)}</h3>
      <div style="background:#0f172a; border-radius:8px; padding:1.2rem 5.4rem 1.2rem 1.2rem; position:relative; margin:0.85rem 0 1rem; --sp-accent:${accent};">
        ${tryInLabBtn}
        <button type="button" data-copy-formula="${esc(codeText)}" onclick="window.GreachStudioCore && window.GreachStudioCore.copyFromAttr(this)" style="position:absolute; top:0.6rem; right:0.6rem; background:#334155; color:#cbd5e1; border:none; padding:0.36rem 0.72rem; border-radius:6px; font-size:0.75rem; cursor:pointer;">Copy</button>
        <pre style="color:#93c5fd; font-family:'JetBrains Mono',monospace; font-size:0.86rem; line-height:1.6; overflow-x:auto; margin:0;"><code>${esc(codeText)}</code></pre>
      </div>
      ${breakdownHtml}

      <div class="gi-sp-callout-grid">
        <div class="gi-sp-callout tip"><strong>What Experienced Analysts Know</strong><div style="margin-top:4px;">${fmtText(lesson.proTip || '')}</div></div>
        <div class="gi-sp-callout mistake"><strong>Common Slip-Ups to Watch Out For</strong><div style="margin-top:4px;">${fmtText(lesson.commonMistake || '')}</div></div>
      </div>

      <div class="gi-sp-callout task" style="margin-bottom:1.15rem;">
        <strong>Quick Practice Before Moving On</strong>
        <div style="margin-top:4px;">${fmtText(lesson.practiceTask || '')}</div>
      </div>

      <div class="gi-sp-switch-banner" style="--sp-accent:${accent};">
        <div>
          <strong style="font-size:0.89rem; color:#0a0a5e;">Ready to try this hands-on in Module ${modMeta.moduleNum || 1}'s Live Lab?</strong>
          <div style="font-size:0.79rem; color:#475569; margin-top:2px;">Switch to <strong>View How It Looks</strong> to experiment live, run the graded practice challenge, and inspect the Guided Walkthrough.</div>
        </div>
        <button type="button" class="gi-sp-btn primary" style="padding:0.58rem 1rem; font-size:0.81rem;" onclick="switchStudioMode('lab'); window.scrollTo({top:0, behavior:'smooth'});">
          ${esc(labBtnLabel)} &rarr;
        </button>
      </div>

      ${renderMultiQuizHtml(lesson, accent)}

      ${renderModuleResourcesHub({
        modMeta: modMeta,
        accent: accent,
        moduleTitle: opts.moduleTitle || modMeta.badge || '',
        resources: opts.moduleResources || modMeta.resources || [],
        moduleExam: opts.moduleExam || modMeta.moduleExam || [],
        moduleLessons: opts.moduleLessons || [],
        examId: opts.examId || '',
        isLastInModule: opts.isLastInModule !== undefined ? opts.isLastInModule : true
      })}
    `;
  }

  function renderTourHtml(steps, activeId, accent, onSelectFnName) {
    injectStyles();
    if (!steps || !steps.length) return '';
    const active = steps.find(function (s) { return s.id === activeId; }) || steps[0];
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
        <strong style="font-size:0.83rem;">Module Guided Walkthrough — Click any step to understand what each part stands for &amp; what to try:</strong>
      </div>
      <div class="gi-sp-tour-pills" style="--sp-accent:${accent};">
        ${steps.map(function (s) {
          return `<button type="button" class="gi-sp-tour-pill ${s.id === active.id ? 'active' : ''}" onclick="${onSelectFnName}('${esc(s.id)}')">${esc(s.badge)}. ${esc(s.title)}</button>`;
        }).join('')}
      </div>
      <div class="gi-sp-tour-grid" style="--sp-accent:${accent};">
        <div><strong>What This Stands For</strong>${esc(active.whatItIs)}</div>
        <div><strong>Try Clicking Right Now</strong>${esc(active.whatToTry)}</div>
        <div><strong>How You Do It Yourself</strong>${esc(active.howYourself)}</div>
      </div>
    `;
  }

  const __tourCache = {};
  function renderTourInto(containerId, steps, accent, activeId) {
    const el = document.getElementById(containerId);
    if (!el || !steps || !steps.length) return;
    __tourCache[containerId] = { steps: steps, accent: accent || '#107c41' };
    const chosen = activeId || steps[0].id;
    el.innerHTML = renderTourHtml(steps, chosen, accent || '#107c41', "window.GreachSelfPacedUI._selectTour('" + esc(containerId) + "',");
    // Patch onclick closing paren cleanly
    el.innerHTML = el.innerHTML.replace(/_selectTour\('([^']+)',\('([^']+)'\)\)/g, "_selectTour('$1','$2')");
  }
  function selectTourInto(containerId, stepId) {
    const c = __tourCache[containerId];
    if (!c) return;
    renderTourInto(containerId, c.steps, c.accent, stepId);
  }

  if (document.head) injectStyles();

  window.GreachSelfPacedUI = {
    injectStyles: injectStyles,
    escapeHtml: esc,
    fmtText: fmtText,
    openLocalTools: openLocalToolsSafe,
    renderConceptDiagram: renderConceptDiagram,
    renderMultiQuizHtml: renderMultiQuizHtml,
    answerQuiz: handleMultiQuizOption,
    renderModuleResourcesHub: renderModuleResourcesHub,
    answerModuleExam: handleModuleExamOption,
    printModulePdf: printModuleCheatSheetPdf,
    downloadFile: downloadFileUrl,
    renderLessonHtml: renderLessonHtml,
    renderTourHtml: renderTourHtml,
    renderTour: renderTourInto,
    _selectTour: selectTourInto
  };
})();

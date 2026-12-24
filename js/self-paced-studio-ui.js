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
        border: 1.5px solid #cbd5e1;
        background: #f8fafc;
        color: #334155;
        transition: all 0.16s ease;
      }
      .gi-sp-mode-btn:hover { background: #eef2ff; border-color: #6366f1; color: #312e81; }
      .gi-sp-mode-btn.active {
        background: linear-gradient(135deg, #0a0a5e 0%, var(--sp-accent, #4f46e5) 100%);
        border-color: var(--sp-accent, #4f46e5);
        color: #ffffff;
        box-shadow: 0 6px 16px rgba(15, 23, 42, 0.22);
      }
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
      html[data-theme="dark"] .gi-sp-tools-strip {
        background: #1e293b !important;
        border-color: #334155 !important;
        color: #e2e8f0 !important;
      }
      html[data-theme="dark"] .gi-sp-example-title { color: #f8fafc !important; }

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
        color: #e2e8f0 !important;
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

  function renderLessonHtml(opts) {
    injectStyles();
    const lesson = opts.lesson;
    const modMeta = opts.modMeta || {};
    const accent = opts.accent || '#4f46e5';
    const qData = opts.qData || { options: lesson.quiz.options, correctIndex: lesson.quiz.correctIndex };
    const codeText = lesson.formula || lesson.syntax || lesson.code || '';
    const codeTitle = opts.codeTitle || '3. Exact Formula / Code Reference';
    const stepsTitle = opts.stepsTitle || '2. Step-by-Step Guide: How To Do This Yourself';
    const labBtnLabel = opts.labBtnLabel || ('View How It Looks (Module ' + (modMeta.moduleNum || 1) + ' Lab)');
    const quizHandlerName = opts.quizHandlerName || 'checkQuiz';
    const tryInLabBtn = opts.tryInLabOnclick
      ? `<button type="button" class="gi-sp-btn primary" onclick="${opts.tryInLabOnclick}" style="position:absolute; top:0.6rem; right:5.1rem;">Try in Lab</button>`
      : '';

    const paragraphs = String(lesson.concept || '')
      .split(/\n\n+/)
      .map(function (p) {
        return '<p style="margin-bottom:0.85rem; line-height:1.76; font-size:0.94rem;">' + esc(p).replace(/\n/g, '<br>') + '</p>';
      }).join('');

    const ex = lesson.workedExample || null;
    const workedExampleHtml = ex ? (
      '<div class="gi-sp-example-card" style="--sp-accent:' + accent + ';">' +
        '<div class="gi-sp-example-title">Worked Real-World Example: ' + esc(ex.title || '') + '</div>' +
        '<div style="font-size:0.86rem; line-height:1.65; color:#334155;">' + esc(ex.scenario || '') + '</div>' +
        '<div class="gi-sp-example-grid">' +
          '<div class="gi-sp-example-box"><strong>Step-by-Step Calculation / Logic</strong>' + esc(ex.walkthrough || '').replace(/\n/g, '<br>') + '</div>' +
          '<div class="gi-sp-example-box"><strong>Exact Result &amp; Business Meaning</strong>' + esc(ex.result || '').replace(/\n/g, '<br>') + '</div>' +
        '</div>' +
      '</div>'
    ) : '';

    const glossaryHtml = (lesson.glossary && lesson.glossary.length) ? (
      '<h3 style="margin-top:1.3rem;">Key Terms &amp; What They Mean</h3>' +
      '<div class="gi-sp-glossary-grid" style="--sp-accent:' + accent + ';">' +
        lesson.glossary.map(function (g) {
          return '<div class="gi-sp-glossary-card"><strong>' + esc(g.term) + '</strong><div>' + esc(g.meaning) + '</div></div>';
        }).join('') +
      '</div>'
    ) : '';

    const stepsHtml = (lesson.steps || []).map(function (st, i) {
      return '<li class="gi-sp-step-item" style="--sp-accent:' + accent + ';" onclick="this.classList.toggle(\'checked\')">' +
        '<span class="gi-sp-step-num">' + (i + 1) + '</span>' +
        '<div style="flex:1;">' +
          '<div class="gi-sp-step-title">' + esc(st.title) + '</div>' +
          '<div class="gi-sp-step-detail">' + esc(st.detail) + '</div>' +
          (st.result ? '<div class="gi-sp-step-result">What you should see: ' + esc(st.result) + '</div>' : '') +
        '</div>' +
      '</li>';
    }).join('');

    const breakdownHtml = (lesson.breakdown && lesson.breakdown.length) ? (
      '<div style="margin:-0.35rem 0 1.15rem;"><strong style="font-size:0.83rem; color:' + accent + ';">How Every Piece Works:</strong>' +
      '<ul style="margin:0.45rem 0 0 1.25rem; font-size:0.85rem; line-height:1.65;">' +
        lesson.breakdown.map(function (b) { return '<li style="margin-bottom:5px;">' + esc(b) + '</li>'; }).join('') +
      '</ul></div>'
    ) : '';

    const primaryDlBtn = modMeta.filePath
      ? `<button type="button" class="gi-sp-btn green" onclick="window.GreachSelfPacedUI.downloadFile('${esc(modMeta.filePath)}', '${esc(modMeta.fileName)}', '${esc(modMeta.shortName || modMeta.fileName)}')">Download Module ${modMeta.moduleNum} ${esc(modMeta.extLabel || 'File')}</button>`
      : '';
    const secondaryDlBtn = modMeta.extraPath
      ? `<button type="button" class="gi-sp-btn" onclick="window.GreachSelfPacedUI.downloadFile('${esc(modMeta.extraPath)}', '${esc(modMeta.extraName)}', '${esc(modMeta.extraName)}')">Download ${esc(modMeta.extraLabel || 'Dataset')}</button>`
      : '';

    const localToolsInfo = (window.GreachStudioCore && window.GreachStudioCore.getLocalTools) ? window.GreachStudioCore.getLocalTools() : null;
    const toolNamesText = localToolsInfo && localToolsInfo.tools
      ? localToolsInfo.tools.slice(0, 3).map(function (t) { return t.name; }).join(' • ')
      : 'Recommended desktop software for local practice';

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.05rem; padding-bottom:0.8rem; border-bottom:1px solid #e2e8f0; --sp-accent:${accent};">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <span style="background:rgba(99,102,241,0.1); color:${accent}; padding:0.26rem 0.72rem; border-radius:999px; font-size:0.74rem; font-weight:800;">${esc(lesson.duration || '15 min self-paced')}</span>
          <span style="background:#ecfdf5; color:#047857; padding:0.26rem 0.72rem; border-radius:999px; font-size:0.74rem; font-weight:800;">Self-Paced Study Guide</span>
        </div>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
          <button type="button" class="gi-sp-btn primary" onclick="switchStudioMode('lab')">${esc(labBtnLabel)}</button>
          ${primaryDlBtn}
        </div>
      </div>

      <h3>1. Detailed Concept Explanation</h3>
      ${paragraphs}
      ${lesson.whyItMatters ? `<div style="background:#f8fafc; border-left:4px solid #10b981; padding:0.85rem 1rem; border-radius:8px; margin-top:0.5rem; font-size:0.88rem; line-height:1.68;"><strong>Why This Matters in Real Workplaces:</strong> ${esc(lesson.whyItMatters)}</div>` : ''}

      ${workedExampleHtml}

      ${glossaryHtml}

      ${modMeta.name ? `
        <div class="gi-sp-dataset-bar" style="--sp-accent:${accent};">
          <div style="flex:1; min-width:210px;">
            <div style="font-size:0.85rem; font-weight:800; color:#0f172a;">${esc(modMeta.name)}</div>
            <div style="font-size:0.78rem; color:#64748b; margin-top:3px;">${esc(modMeta.description || '')}</div>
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
          <strong style="display:block; font-size:0.82rem; margin-bottom:2px;">Practicing on Your Own Computer (Outside the Browser Lab)?</strong>
          <span style="font-size:0.78rem;">Tools you can use: ${esc(toolNamesText)}</span>
        </div>
        <button type="button" class="gi-sp-btn primary" style="--sp-accent:${accent};" onclick="window.GreachStudioCore && window.GreachStudioCore.openPracticeTools()">View Install &amp; Setup Guide</button>
      </div>

      <h3 style="margin-top:1.35rem;">${esc(stepsTitle)}</h3>
      <p style="font-size:0.82rem; color:#64748b; margin-top:0.2rem;">Follow each numbered step below — click any box to mark it done as you complete it.</p>
      <ol class="gi-sp-step-list">${stepsHtml}</ol>

      <h3 style="margin-top:1.35rem;">${esc(codeTitle)}</h3>
      <div style="background:#0f172a; border-radius:8px; padding:1.2rem 5.4rem 1.2rem 1.2rem; position:relative; margin:0.85rem 0 1rem; --sp-accent:${accent};">
        ${tryInLabBtn}
        <button type="button" data-copy-formula="${esc(codeText)}" onclick="window.GreachStudioCore && window.GreachStudioCore.copyFromAttr(this)" style="position:absolute; top:0.6rem; right:0.6rem; background:#334155; color:#cbd5e1; border:none; padding:0.36rem 0.72rem; border-radius:6px; font-size:0.75rem; cursor:pointer;">Copy</button>
        <pre style="color:#93c5fd; font-family:'JetBrains Mono',monospace; font-size:0.86rem; line-height:1.6; overflow-x:auto; margin:0;"><code>${esc(codeText)}</code></pre>
      </div>
      ${breakdownHtml}

      <div class="gi-sp-callout-grid">
        <div class="gi-sp-callout tip"><strong>Instructor Pro Tip</strong><div style="margin-top:4px;">${esc(lesson.proTip || '')}</div></div>
        <div class="gi-sp-callout mistake"><strong>Common Beginner Mistake</strong><div style="margin-top:4px;">${esc(lesson.commonMistake || '')}</div></div>
      </div>

      <div class="gi-sp-callout task" style="margin-bottom:1.15rem;">
        <strong>4. Try It Yourself (Hands-On Practice Task)</strong>
        <div style="margin-top:4px;">${esc(lesson.practiceTask || '')}</div>
      </div>

      <div class="gi-sp-switch-banner" style="--sp-accent:${accent};">
        <div>
          <strong style="font-size:0.89rem; color:#0a0a5e;">Ready to test this live in Module ${modMeta.moduleNum || 1}'s Interactive Lab?</strong>
          <div style="font-size:0.79rem; color:#475569; margin-top:2px;">Switch to <strong>View How It Looks</strong> to run live calculations, explore the Guided Walkthrough, and download Module ${modMeta.moduleNum || 1}'s practice file.</div>
        </div>
        <button type="button" class="gi-sp-btn primary" style="padding:0.58rem 1rem; font-size:0.81rem;" onclick="switchStudioMode('lab'); window.scrollTo({top:0, behavior:'smooth'});">
          ${esc(labBtnLabel)} &rarr;
        </button>
      </div>

      <div class="quiz-box">
        <div style="font-weight:800; color:${accent}; margin-bottom:0.6rem;">5. Quick Knowledge Check</div>
        <p style="font-weight:700; margin-bottom:0.75rem;">${esc(lesson.quiz.q)}</p>
        <div>
          ${qData.options.map(function (opt, i) {
            return `<div class="quiz-option" data-lesson-id="${esc(lesson.id)}" data-quiz-explain="${esc(lesson.quiz.explanation)}" onclick="${quizHandlerName}(${i}, ${qData.correctIndex}, this.getAttribute('data-quiz-explain'), this)"><span style="font-weight:800; color:#64748b;">${String.fromCharCode(65 + i)}.</span><span>${esc(opt)}</span></div>`;
          }).join('')}
        </div>
        <div id="quizFeedbackBox" class="quiz-feedback" style="margin-top:0.65rem; font-size:0.86rem; font-weight:600; display:none;"></div>
      </div>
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

  window.GreachSelfPacedUI = {
    injectStyles: injectStyles,
    escapeHtml: esc,
    downloadFile: downloadFileUrl,
    renderLessonHtml: renderLessonHtml,
    renderTourHtml: renderTourHtml
  };
})();

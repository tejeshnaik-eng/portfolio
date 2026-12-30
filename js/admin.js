/* ─────────────────────────────────────────────────────────
   Owner Admin Dashboard Controller
   - Real-time Side-by-Side Live Preview (postMessage sync + viewport toggle)
   - Live Changes Diff Inspector vs. hosted defaults
   - Custom Widget Studio (HTML / CSS / JS code builder + starter templates)
   - Full CRUD + Export + Direct GitHub Publish
   ───────────────────────────────────────────────────────── */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t = '') => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const Store = window.PortfolioStore;

  const TAB_TITLES = {
    overview: 'Overview',
    profile: 'Profile & Hero',
    skills: 'Engineering Focus',
    builds: 'Builds & On the Bench',
    certificates: 'Certificates',
    academics: 'Academics & Honors',
    roadmap: 'Learning Roadmap',
    widgets: 'Widget Studio (Code)',
    contact: 'Contact & Footer',
    publish: 'Publish & Security'
  };

  const TAB_SCROLL_TARGET = {
    profile: 'top',
    skills: 'skills',
    builds: 'projects',
    certificates: 'certificates',
    academics: 'academics',
    roadmap: 'learning',
    contact: 'contact'
  };

  const WIDGET_TEMPLATES = {
    blank: {
      title: 'Custom Widget',
      badge: 'Custom code',
      description: 'Built with HTML, CSS, and JavaScript.',
      placement: 'skills',
      span: 'b-6',
      height: 210,
      html: `<div class="card">
  <h4>Hello from custom code</h4>
  <p>Edit the HTML, CSS, and JS tabs to build anything you want.</p>
  <button id="ping">Click me (0)</button>
</div>`,
      css: `.card { display:flex; flex-direction:column; gap:10px; }
h4 { margin:0; font-size:16px; }
p { margin:0; color:var(--text-2); font-size:13.5px; }
button { align-self:flex-start; background:var(--accent-fill); color:#fff; border:0; border-radius:999px; padding:8px 16px; font-weight:600; }`,
      js: `let count = 0;
const btn = document.getElementById('ping');
btn.addEventListener('click', () => {
  count++;
  btn.textContent = 'Clicked (' + count + ')';
});`
    },
    logicGate: {
      title: 'Interactive Logic Gate',
      badge: 'Digital Logic · Interactive',
      description: 'Toggle inputs A and B and switch gates to inspect truth-table output live.',
      placement: 'skills',
      span: 'b-6',
      height: 220,
      html: `<div class="gate-ui">
  <div class="row">
    <button class="bit" id="inA">A = 0</button>
    <select id="op">
      <option value="AND">AND (&amp;)</option>
      <option value="OR">OR (|)</option>
      <option value="XOR">XOR (^)</option>
      <option value="NAND">NAND</option>
    </select>
    <button class="bit" id="inB">B = 0</button>
    <span class="eq">→</span>
    <span class="out" id="outY">Y = 0</span>
  </div>
  <div class="expr" id="expr">assign y = a &amp; b; // 0 &amp; 0 = 0</div>
</div>`,
      css: `.gate-ui { display:flex; flex-direction:column; gap:14px; padding-top:8px; }
.row { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
.bit, select { background:rgba(255,255,255,0.10); color:#fff; border:1px solid rgba(255,255,255,0.16); border-radius:10px; padding:8px 14px; font-family:var(--mono); font-size:13px; }
.bit.on { background:var(--accent-fill); border-color:var(--accent); font-weight:700; }
.eq { color:var(--text-3); font-family:var(--mono); }
.out { padding:8px 14px; border-radius:10px; font-family:var(--mono); font-size:13px; font-weight:700; background:rgba(255,255,255,0.06); color:var(--text-2); }
.out.high { background:#30d158; color:#000; }
.expr { font-family:var(--mono); font-size:12.5px; color:var(--text-2); background:rgba(0,0,0,0.35); padding:10px 12px; border-radius:10px; }`,
      js: `let a = 0, b = 0;
const btnA = document.getElementById('inA');
const btnB = document.getElementById('inB');
const op = document.getElementById('op');
const outY = document.getElementById('outY');
const expr = document.getElementById('expr');
function update() {
  const g = op.value;
  let y = 0, sym = '&';
  if (g === 'AND') { y = a & b; sym = '&'; }
  else if (g === 'OR') { y = a | b; sym = '|'; }
  else if (g === 'XOR') { y = a ^ b; sym = '^'; }
  else if (g === 'NAND') { y = (a & b) ? 0 : 1; sym = '~&'; }
  btnA.textContent = 'A = ' + a; btnA.classList.toggle('on', !!a);
  btnB.textContent = 'B = ' + b; btnB.classList.toggle('on', !!b);
  outY.textContent = 'Y = ' + y; outY.classList.toggle('high', !!y);
  expr.textContent = 'assign y = ' + (g === 'NAND' ? '~(a & b)' : 'a ' + sym + ' b') + '; // ' + a + ' ' + g + ' ' + b + ' = ' + y;
}
btnA.onclick = () => { a ^= 1; update(); };
btnB.onclick = () => { b ^= 1; update(); };
op.onchange = update;
update();`
    },
    clockStatus: {
      title: 'Live Bengaluru Clock & Status',
      badge: 'Live Widget',
      description: 'Shows current local time in IST and availability status.',
      placement: 'above-contact',
      span: 'b-12',
      height: 140,
      html: `<div class="strip">
  <div><small>Bengaluru · IST (UTC+5:30)</small><b id="clk">--:--:--</b></div>
  <span class="pill">Open to ECE / VLSI projects</span>
</div>`,
      css: `.strip { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; padding:6px 4px; }
small { display:block; color:var(--text-3); font-size:12px; }
b { font-family:var(--mono); font-size:28px; letter-spacing:-0.02em; }
.pill { background:rgba(41,151,255,0.18); color:var(--accent); padding:7px 14px; border-radius:999px; font-size:13px; font-weight:600; }`,
      js: `const el = document.getElementById('clk');
function tick() {
  el.textContent = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true });
}
tick();
setInterval(tick, 1000);`
    }
  };

  let state = Store.load();
  state.customWidgets = state.customWidgets || [];
  let activeTab = 'overview';
  let dirty = false;
  let splitOpen = window.innerWidth >= 1180;
  let previewReady = false;
  let syncTimer = null;
  let toastTimer = null;
  const widgetActiveCodeTab = {};

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  /* ── Compute Diff vs. Hosted Defaults ── */
  function computeDiffs() {
    const def = Store.getDefaults();
    def.customWidgets = def.customWidgets || [];
    const diffs = [];

    const checkSimple = (label, a, b) => {
      if (String(a ?? '') !== String(b ?? '')) {
        diffs.push({ field: label, oldVal: String(a ?? ''), newVal: String(b ?? '') });
      }
    };

    checkSimple('profile.name', def.profile.name, state.profile.name);
    checkSimple('profile.email', def.profile.email, state.profile.email);
    checkSimple('profile.github', def.profile.github, state.profile.github);
    checkSimple('profile.linkedin', def.profile.linkedin, state.profile.linkedin);
    checkSimple('profile.resumeUrl', def.profile.resumeUrl, state.profile.resumeUrl);
    checkSimple('hero.badge', def.hero.badge, state.hero.badge);
    checkSimple('hero.headlineLine1', def.hero.headlineLine1, state.hero.headlineLine1);
    checkSimple('hero.headlineLine2', def.hero.headlineLine2, state.hero.headlineLine2);
    checkSimple('hero.subtitle', def.hero.subtitle, state.hero.subtitle);
    checkSimple('contact.subtitle', def.contact.subtitle, state.contact.subtitle);
    checkSimple('profile.footerLeft', def.profile.footerLeft, state.profile.footerLeft);

    const checkCollection = (label, a, b) => {
      if (JSON.stringify(a) !== JSON.stringify(b)) {
        diffs.push({
          field: label,
          oldVal: `${(a || []).length} items`,
          newVal: `${(b || []).length} items (modified)`
        });
      }
    };
    checkCollection('marquee', def.marquee, state.marquee);
    checkCollection('skills', def.skills, state.skills);
    checkCollection('projects', def.projects, state.projects);
    checkCollection('bench', def.bench, state.bench);
    checkCollection('certificates', def.certificates, state.certificates);
    checkCollection('roadmap', def.roadmap, state.roadmap);
    checkCollection('customWidgets', def.customWidgets, state.customWidgets);

    if (JSON.stringify(def.sectionVisibility) !== JSON.stringify(state.sectionVisibility)) {
      const hidden = Object.entries(state.sectionVisibility || {}).filter(([, v]) => v === false).map(([k]) => k);
      diffs.push({ field: 'sectionVisibility', oldVal: 'All visible', newVal: hidden.length ? `Hidden: ${hidden.join(', ')}` : 'All visible' });
    }
    if (JSON.stringify(def.academics) !== JSON.stringify(state.academics)) {
      diffs.push({ field: 'academics', oldVal: def.academics.degree, newVal: `${state.academics.degree} (updated)` });
    }
    return diffs;
  }

  function updateDiffUI() {
    const diffs = computeDiffs();
    $('#diff-count').textContent = String(diffs.length);
    const list = $('#diff-list');
    if (!list) return;
    if (!diffs.length) {
      list.innerHTML = `<p class="diff-empty">No differences — matches the hosted default content.</p>`;
      return;
    }
    list.innerHTML = diffs.map((d) => `
      <div class="diff-row">
        <span class="diff-row__field">${esc(d.field)}</span>
        <span class="diff-row__old">${esc(d.oldVal.slice(0, 120))}</span>
        <span class="diff-row__new">${esc(d.newVal.slice(0, 120))}</span>
      </div>
    `).join('');
  }

  /* ── Side-by-Side Live Preview Sync ── */
  const workspace = $('#admin-workspace');
  const splitPane = $('#split-preview');
  const splitFrame = $('#split-frame');
  const splitBtn = $('#btn-split-toggle');

  function pushLivePreview(scrollTo = null) {
    if (!splitOpen || !previewReady || !splitFrame.contentWindow) return;
    splitFrame.contentWindow.postMessage({
      type: 'PORTFOLIO_LIVE_PREVIEW',
      data: state,
      scrollTo
    }, '*');
  }

  function scheduleLivePreview() {
    updateDiffUI();
    if (!splitOpen) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => pushLivePreview(), 180);
  }

  function setSplitOpen(open) {
    splitOpen = open;
    workspace.classList.toggle('is-split', open);
    splitPane.hidden = !open;
    splitBtn.classList.toggle('btn--active-toggle', open);
    if (open && (!splitFrame.src || splitFrame.src === 'about:blank')) {
      previewReady = false;
      splitFrame.src = 'index.html?split=1';
    } else if (open) {
      pushLivePreview(TAB_SCROLL_TARGET[activeTab] || null);
    }
  }

  splitFrame.addEventListener('load', () => {
    previewReady = true;
    pushLivePreview(TAB_SCROLL_TARGET[activeTab] || null);
  });

  splitBtn.addEventListener('click', () => setSplitOpen(!splitOpen));
  $('#btn-preview-reload').addEventListener('click', () => {
    previewReady = false;
    splitFrame.src = 'index.html?split=' + Date.now();
  });
  $$('[data-vp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('[data-vp]').forEach((b) => b.classList.toggle('is-active', b === btn));
      $('#split-preview-stage').classList.toggle('is-mobile', btn.dataset.vp === 'mobile');
    });
  });

  // Diff drawer toggle
  $('#btn-diff-toggle').addEventListener('click', () => {
    const drawer = $('#diff-drawer');
    drawer.hidden = !drawer.hidden;
    if (!drawer.hidden) updateDiffUI();
  });
  $('#btn-diff-close').addEventListener('click', () => { $('#diff-drawer').hidden = true; });

  function markDirty() {
    dirty = true;
    $('#dirty-badge').hidden = false;
    $('#save-status').textContent = 'Unsaved edits';
    scheduleLivePreview();
  }

  function persist(silent = false) {
    Store.save(state);
    dirty = false;
    $('#dirty-badge').hidden = true;
    $('#save-status').textContent = 'Saved locally';
    $('#side-initials').textContent = state.profile.initials || 'TN';
    updateDiffUI();
    pushLivePreview();
    if (!silent) showToast('Changes saved to portfolio');
  }

  function moveItem(arr, index, delta) {
    const next = index + delta;
    if (next < 0 || next >= arr.length) return;
    [arr[index], arr[next]] = [arr[next], arr[index]];
    markDirty();
    renderTab();
  }

  function downloadFile(filename, content, mime = 'text/plain;charset=utf-8') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function buildWidgetPreviewDoc(w) {
    const safeCss = (w.css || '').replace(/<\/style>/gi, '<\\/style>');
    const safeJs = (w.js || '').replace(/<\/script>/gi, '<\\/script>');
    return `<!doctype html><html><head><meta charset="utf-8" /><style>
      :root { color-scheme:dark; --bg:#08080a; --surface-1:#17171a; --text:#fff; --text-2:rgba(255,255,255,0.66); --text-3:rgba(255,255,255,0.42); --accent:#2997ff; --accent-fill:#0071e3; --font:-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif; --mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace; }
      * { box-sizing:border-box; }
      html,body { margin:0; padding:14px; background:transparent; color:var(--text); font-family:var(--font); font-size:14px; }
      button { font:inherit; cursor:pointer; }
      ${safeCss}
    </style></head><body>${w.html || ''}<script>try{${safeJs}}catch(e){document.body.insertAdjacentHTML('beforeend','<pre style="color:#ff6961;font:12px monospace">'+e.message+'</pre>');}<\/script></body></html>`;
  }

  /* ── Auth Gate ── */
  const authGate = $('#auth-gate');
  const adminShell = $('#admin-shell');

  function unlockUI() {
    authGate.hidden = true;
    adminShell.hidden = false;
    $('#side-initials').textContent = state.profile.initials || 'TN';
    $('#save-status').textContent = Store.hasLocalEdits() ? 'Local edits active' : 'Synced to defaults';
    updateDiffUI();
    renderTab();
    setSplitOpen(splitOpen);
    if (window.LumenGlass) window.LumenGlass.observe(adminShell);
  }

  // Always require passcode on every page load / refresh
  sessionStorage.removeItem('tirumala_admin_unlocked');

  $('#auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const pass = $('#auth-pass').value;
    const ok = await Store.verifyPass(pass);
    if (ok) {
      $('#auth-error').hidden = true;
      $('#auth-pass').value = '';
      unlockUI();
    } else {
      $('#auth-error').hidden = false;
    }
  });

  $('#lock-btn').addEventListener('click', () => {
    adminShell.hidden = true;
    authGate.hidden = false;
    $('#auth-pass').value = '';
    $('#auth-error').hidden = true;
  });

  /* ── Navigation & Global Actions ── */
  $('#side-nav').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab]');
    if (!btn) return;
    activeTab = btn.dataset.tab;
    $$('.side-nav__item').forEach((b) => b.classList.toggle('is-active', b === btn));
    $('#panel-title').textContent = TAB_TITLES[activeTab] || 'Admin';
    renderTab();
    if (TAB_SCROLL_TARGET[activeTab]) pushLivePreview(TAB_SCROLL_TARGET[activeTab]);
  });

  $('#btn-save').addEventListener('click', () => persist());

  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's' && !adminShell.hidden) {
      e.preventDefault();
      persist();
    }
  });

  /* ── Tab Renderers ── */
  function renderTab() {
    const root = $('#admin-content');
    switch (activeTab) {
      case 'overview': renderOverview(root); break;
      case 'profile': renderProfile(root); break;
      case 'skills': renderSkills(root); break;
      case 'builds': renderBuilds(root); break;
      case 'certificates': renderCertificates(root); break;
      case 'academics': renderAcademics(root); break;
      case 'roadmap': renderRoadmap(root); break;
      case 'widgets': renderWidgets(root); break;
      case 'contact': renderContact(root); break;
      case 'publish': renderPublish(root); break;
    }
  }

  function renderOverview(root) {
    const roadmapCount = (state.roadmap || []).reduce((sum, c) => sum + (c.items || []).length, 0);
    const sections = [
      ['hero', 'Hero & Terminal'],
      ['marquee', 'Skill Marquee'],
      ['skills', 'Engineering Focus'],
      ['builds', 'Builds & On the Bench'],
      ['certificates', 'Certificates'],
      ['academics', 'Academics & Honors'],
      ['roadmap', 'Learning Roadmap'],
      ['contact', 'Contact']
    ];

    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head">
          <div>
            <h3>Portfolio snapshot</h3>
            <p>Active content loaded from ${Store.hasLocalEdits() ? 'your saved local edits' : 'hosted production defaults'}.</p>
          </div>
          <div class="action-row">
            <button class="btn btn--neutral btn--sm" id="ov-export-js" type="button"><svg class="icon icon--sm"><use href="#i-download"/></svg>Export portfolio-data.js</button>
            <button class="btn btn--neutral btn--sm" id="ov-export-json" type="button">Export JSON</button>
          </div>
        </div>
        <div class="kpi-grid">
          <div class="kpi-tile"><b>${(state.skills || []).length}</b><span>Focus skills</span></div>
          <div class="kpi-tile"><b>${(state.projects || []).length}</b><span>Shipped builds</span></div>
          <div class="kpi-tile"><b>${(state.certificates || []).length}</b><span>Certificates</span></div>
          <div class="kpi-tile"><b>${roadmapCount}</b><span>Roadmap topics</span></div>
          <div class="kpi-tile"><b>${(state.customWidgets || []).length}</b><span>Custom widgets</span></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head">
          <div>
            <h3>Section visibility</h3>
            <p>Toggle any section on or off and watch the side-by-side preview update instantly.</p>
          </div>
        </div>
        <div class="toggle-list">
          ${sections.map(([key, label]) => `
            <label class="toggle-row">
              <span>${label}</span>
              <span class="switch">
                <input type="checkbox" data-vis="${key}" ${state.sectionVisibility?.[key] !== false ? 'checked' : ''} />
                <span class="switch__track"></span>
              </span>
            </label>
          `).join('')}
        </div>
      </div>
    `;

    $$('[data-vis]', root).forEach((cb) => {
      cb.addEventListener('change', () => {
        state.sectionVisibility = state.sectionVisibility || {};
        state.sectionVisibility[cb.dataset.vis] = cb.checked;
        markDirty();
      });
    });

    $('#ov-export-js', root).addEventListener('click', () => {
      downloadFile('portfolio-data.js', Store.buildPortfolioDataJs(state), 'application/javascript;charset=utf-8');
      showToast('Downloaded js/portfolio-data.js');
    });
    $('#ov-export-json', root).addEventListener('click', () => {
      downloadFile('tirumala-portfolio-backup.json', JSON.stringify(state, null, 2), 'application/json;charset=utf-8');
      showToast('Downloaded JSON backup');
    });
  }

  function renderProfile(root) {
    const p = state.profile;
    const h = state.hero;
    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Identity &amp; links</h3><p>Updates navbar, hero actions, contact buttons, and resume downloads.</p></div></div>
        <div class="form-grid">
          <div class="field"><label>Full name</label><input data-bind="profile.name" value="${esc(p.name)}" /></div>
          <div class="field"><label>Monogram initials</label><input data-bind="profile.initials" value="${esc(p.initials)}" maxlength="4" /></div>
          <div class="field"><label>Email address</label><input data-bind="profile.email" type="email" value="${esc(p.email)}" /></div>
          <div class="field"><label>GitHub URL</label><input data-bind="profile.github" type="url" value="${esc(p.github)}" /></div>
          <div class="field"><label>LinkedIn URL</label><input data-bind="profile.linkedin" type="url" value="${esc(p.linkedin)}" /></div>
          <div class="field"><label>Resume PDF URL</label><input data-bind="profile.resumeUrl" value="${esc(p.resumeUrl)}" /></div>
          <div class="field field--full"><label>Browser page title</label><input data-bind="profile.pageTitle" value="${esc(p.pageTitle)}" /></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Hero copy &amp; learning chip</h3><p>Edits appear live in the side-by-side preview.</p></div></div>
        <div class="form-grid">
          <div class="field field--full"><label>Top eyebrow badge</label><input data-bind="hero.badge" value="${esc(h.badge)}" /></div>
          <div class="field"><label>Headline line 1</label><input data-bind="hero.headlineLine1" value="${esc(h.headlineLine1)}" /></div>
          <div class="field"><label>Headline line 2 (dimmed)</label><input data-bind="hero.headlineLine2" value="${esc(h.headlineLine2)}" /></div>
          <div class="field field--full"><label>Intro subtitle</label><textarea data-bind="hero.subtitle">${esc(h.subtitle)}</textarea></div>
          <div class="field"><label>Primary CTA label</label><input data-bind="hero.primaryCtaLabel" value="${esc(h.primaryCtaLabel)}" /></div>
          <div class="field"><label>Primary CTA target</label><input data-bind="hero.primaryCtaHref" value="${esc(h.primaryCtaHref)}" /></div>
          <div class="field"><label>Terminal bar title</label><input data-bind="hero.terminalTitle" value="${esc(h.terminalTitle)}" /></div>
          <div class="field"><label>Terminal path</label><input data-bind="hero.terminalPath" value="${esc(h.terminalPath)}" /></div>
          <div class="field field--full">
            <label>Learning right now items (one per line)</label>
            <textarea id="now-items">${esc((h.learningNowItems || []).join('\n'))}</textarea>
          </div>
          <div class="field field--full">
            <label>Marquee ticker items (comma separated)</label>
            <input id="marquee-input" value="${esc((state.marquee || []).join(', '))}" />
          </div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head">
          <div><h3>Terminal commands</h3><p>Animated commands typed in the hero terminal.</p></div>
          <button class="btn btn--neutral btn--sm" id="add-cmd" type="button"><svg class="icon icon--sm"><use href="#i-plus"/></svg>Add command</button>
        </div>
        <div class="item-list">
          ${(h.terminalCommands || []).map((c, i) => `
            <div class="item-card">
              <div class="item-card__head">
                <span class="item-card__title"><span class="item-card__num">#${i + 1}</span>Command</span>
                <button class="btn-ghost btn-ghost--danger" data-del-cmd="${i}" type="button">Remove</button>
              </div>
              <div class="form-grid">
                <div class="field"><label>Shell command</label><input data-cmd="${i}" data-key="cmd" value="${esc(c.cmd)}" /></div>
                <div class="field"><label>Output line</label><input data-cmd="${i}" data-key="out" value="${esc(c.out)}" /></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindSimpleFields(root);
    $('#now-items', root).addEventListener('input', (e) => {
      state.hero.learningNowItems = e.target.value.split('\n').map((s) => s.trim()).filter(Boolean);
      markDirty();
    });
    $('#marquee-input', root).addEventListener('input', (e) => {
      state.marquee = e.target.value.split(',').map((s) => s.trim()).filter(Boolean);
      markDirty();
    });
    $('#add-cmd', root).addEventListener('click', () => {
      state.hero.terminalCommands.push({ cmd: 'echo "ready"', out: 'ready' });
      markDirty();
      renderTab();
    });
    $$('[data-cmd]', root).forEach((inp) => {
      inp.addEventListener('input', () => {
        state.hero.terminalCommands[Number(inp.dataset.cmd)][inp.dataset.key] = inp.value;
        markDirty();
      });
    });
    $$('[data-del-cmd]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.hero.terminalCommands.splice(Number(btn.dataset.delCmd), 1);
        markDirty();
        renderTab();
      });
    });
  }

  function renderSkills(root) {
    const s = state.skillsSection;
    const ICONS = ['i-chip', 'i-wave', 'i-code', 'i-terminal', 'i-cpu', 'i-branch', 'i-film', 'i-sparkle'];
    const SPANS = ['b-4', 'b-5', 'b-6', 'b-7', 'b-8', 'b-12'];
    const VIZ = ['none', 'mem', 'wave', 'bars', 'htop', 'fsm', 'git', 'timeline', 'tools'];

    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Section header</h3></div></div>
        <div class="form-grid">
          <div class="field"><label>Eyebrow</label><input data-bind="skillsSection.eyebrow" value="${esc(s.eyebrow)}" /></div>
          <div class="field"><label>Title line 1</label><input data-bind="skillsSection.titleLine1" value="${esc(s.titleLine1)}" /></div>
          <div class="field"><label>Title line 2 (dimmed)</label><input data-bind="skillsSection.titleLine2" value="${esc(s.titleLine2)}" /></div>
          <div class="field"><label>Subtitle</label><input data-bind="skillsSection.lede" value="${esc(s.lede)}" /></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head">
          <div><h3>Skill bento cards</h3><p>Add, edit, or reorder cards in the Engineering Focus grid.</p></div>
          <button class="btn btn--primary btn--sm" id="add-skill" type="button"><svg class="icon icon--sm"><use href="#i-plus"/></svg>Add skill</button>
        </div>
        <div class="item-list">
          ${(state.skills || []).map((sk, i) => `
            <div class="item-card">
              <div class="item-card__head">
                <span class="item-card__title"><span class="item-card__num">#${i + 1}</span>${esc(sk.title || 'Untitled skill')}</span>
                <div class="item-card__controls">
                  <button class="btn-ghost" data-move-sk="${i}" data-dir="-1" type="button">Up</button>
                  <button class="btn-ghost" data-move-sk="${i}" data-dir="1" type="button">Down</button>
                  <button class="btn-ghost btn-ghost--danger" data-del-sk="${i}" type="button">Remove</button>
                </div>
              </div>
              <div class="form-grid">
                <div class="field"><label>Skill title</label><input data-sk="${i}" data-key="title" value="${esc(sk.title)}" /></div>
                <div class="field"><label>Tier label</label><input data-sk="${i}" data-key="tier" value="${esc(sk.tier)}" /></div>
                <div class="field field--full"><label>Description</label><textarea data-sk="${i}" data-key="description">${esc(sk.description)}</textarea></div>
              </div>
              <div class="form-grid form-grid--3">
                <div class="field"><label>Icon</label><select data-sk="${i}" data-key="icon">${ICONS.map((ic) => `<option value="${ic}" ${sk.icon === ic ? 'selected' : ''}>${ic}</option>`).join('')}</select></div>
                <div class="field"><label>Bento width</label><select data-sk="${i}" data-key="span">${SPANS.map((sp) => `<option value="${sp}" ${sk.span === sp ? 'selected' : ''}>${sp}</option>`).join('')}</select></div>
                <div class="field"><label>Live demo visual</label><select data-sk="${i}" data-key="viz">${VIZ.map((v) => `<option value="${v}" ${(sk.viz || 'none') === v ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
              </div>
              <div class="form-grid">
                <div class="field"><label>Tool tags (comma separated)</label><input data-sk-tags="${i}" value="${esc((sk.toolTags || []).join(', '))}" /></div>
                <div class="field"><label>Extra note (Tools visual)</label><input data-sk="${i}" data-key="extraNote" value="${esc(sk.extraNote || '')}" /></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindSimpleFields(root);
    $('#add-skill', root).addEventListener('click', () => {
      state.skills.push({ id: 'skill-' + Date.now(), title: 'New skill', tier: 'Learning', description: 'Describe what you build or study with this skill.', icon: 'i-chip', span: 'b-6', viz: 'none', toolTags: [] });
      markDirty();
      renderTab();
    });
    $$('[data-sk]', root).forEach((el) => el.addEventListener('input', () => { state.skills[Number(el.dataset.sk)][el.dataset.key] = el.value; markDirty(); }));
    $$('[data-sk-tags]', root).forEach((el) => el.addEventListener('input', () => { state.skills[Number(el.dataset.skTags)].toolTags = el.value.split(',').map((t) => t.trim()).filter(Boolean); markDirty(); }));
    $$('[data-move-sk]', root).forEach((btn) => btn.addEventListener('click', () => moveItem(state.skills, Number(btn.dataset.moveSk), Number(btn.dataset.dir))));
    $$('[data-del-sk]', root).forEach((btn) => btn.addEventListener('click', () => { state.skills.splice(Number(btn.dataset.delSk), 1); markDirty(); renderTab(); }));
  }

  function renderBuilds(root) {
    const b = state.buildsSection;
    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Builds section header</h3></div></div>
        <div class="form-grid">
          <div class="field"><label>Eyebrow</label><input data-bind="buildsSection.eyebrow" value="${esc(b.eyebrow)}" /></div>
          <div class="field"><label>Title line 1</label><input data-bind="buildsSection.titleLine1" value="${esc(b.titleLine1)}" /></div>
          <div class="field"><label>Title line 2 (dimmed)</label><input data-bind="buildsSection.titleLine2" value="${esc(b.titleLine2)}" /></div>
          <div class="field"><label>Subtitle</label><input data-bind="buildsSection.lede" value="${esc(b.lede)}" /></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head">
          <div><h3>Shipped builds</h3><p>Projects featured with screenshots, tags, and links.</p></div>
          <button class="btn btn--primary btn--sm" id="add-proj" type="button"><svg class="icon icon--sm"><use href="#i-plus"/></svg>Add build</button>
        </div>
        <div class="item-list">
          ${(state.projects || []).map((p, i) => `
            <div class="item-card">
              <div class="item-card__head">
                <span class="item-card__title"><span class="item-card__num">#${i + 1}</span>${esc(p.title || 'Untitled build')}</span>
                <div class="item-card__controls">
                  <button class="btn-ghost" data-move-pr="${i}" data-dir="-1" type="button">Up</button>
                  <button class="btn-ghost" data-move-pr="${i}" data-dir="1" type="button">Down</button>
                  <button class="btn-ghost btn-ghost--danger" data-del-pr="${i}" type="button">Remove</button>
                </div>
              </div>
              <div class="form-grid">
                <div class="field"><label>Project title</label><input data-pr="${i}" data-key="title" value="${esc(p.title)}" /></div>
                <div class="field"><label>Kicker</label><input data-pr="${i}" data-key="kicker" value="${esc(p.kicker)}" /></div>
                <div class="field field--full"><label>Description</label><textarea data-pr="${i}" data-key="description">${esc(p.description)}</textarea></div>
                <div class="field"><label>Tags (comma separated)</label><input data-pr-tags="${i}" value="${esc((p.tags || []).join(', '))}" /></div>
                <div class="field"><label>Image caption</label><input data-pr="${i}" data-key="imageCaption" value="${esc(p.imageCaption || '')}" /></div>
                <div class="field"><label>Button label</label><input data-pr="${i}" data-key="linkLabel" value="${esc(p.linkLabel || '')}" /></div>
                <div class="field"><label>Button URL</label><input data-pr="${i}" data-key="linkUrl" value="${esc(p.linkUrl || '')}" /></div>
                <div class="field field--full">
                  <label>Screenshot path, URL, or upload image</label>
                  <div class="img-upload-row">
                    ${p.image ? `<img class="img-thumb" src="${esc(p.image)}" alt="" />` : ''}
                    <input style="flex:1" data-pr="${i}" data-key="image" value="${esc(p.image || '')}" placeholder="assets/lumina.webp or https://..." />
                    <label class="btn btn--neutral btn--sm" style="cursor:pointer">Upload image<input type="file" accept="image/*" data-pr-file="${i}" hidden /></label>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head">
          <div><h3>On the bench</h3><p>Planned or upcoming builds shown below shipped projects.</p></div>
          <button class="btn btn--neutral btn--sm" id="add-bench" type="button"><svg class="icon icon--sm"><use href="#i-plus"/></svg>Add planned item</button>
        </div>
        <div class="item-list">
          ${(state.bench || []).map((item, i) => `
            <div class="item-card">
              <div class="item-card__head">
                <span class="item-card__title"><span class="item-card__num">#${i + 1}</span>${esc(item.title)}</span>
                <button class="btn-ghost btn-ghost--danger" data-del-bn="${i}" type="button">Remove</button>
              </div>
              <div class="form-grid">
                <div class="field"><label>Title</label><input data-bn="${i}" data-key="title" value="${esc(item.title)}" /></div>
                <div class="field"><label>Status badge</label><input data-bn="${i}" data-key="status" value="${esc(item.status)}" /></div>
                <div class="field field--full"><label>Description</label><textarea data-bn="${i}" data-key="description">${esc(item.description)}</textarea></div>
                <div class="field field--full"><label>Tags (comma separated)</label><input data-bn-tags="${i}" value="${esc((item.tags || []).join(', '))}" /></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindSimpleFields(root);
    $('#add-proj', root).addEventListener('click', () => {
      state.projects.push({ id: 'proj-' + Date.now(), kicker: 'Personal project', title: 'New project', description: 'Describe what you built and tested.', tags: ['Verilog'], linkLabel: 'GitHub', linkUrl: state.profile.github || '', image: '', imageCaption: '' });
      markDirty(); renderTab();
    });
    $$('[data-pr]', root).forEach((el) => el.addEventListener('input', () => { state.projects[Number(el.dataset.pr)][el.dataset.key] = el.value; markDirty(); }));
    $$('[data-pr-tags]', root).forEach((el) => el.addEventListener('input', () => { state.projects[Number(el.dataset.prTags)].tags = el.value.split(',').map((t) => t.trim()).filter(Boolean); markDirty(); }));
    $$('[data-pr-file]', root).forEach((inp) => inp.addEventListener('change', () => {
      const file = inp.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => { state.projects[Number(inp.dataset.prFile)].image = reader.result; markDirty(); renderTab(); showToast('Image attached'); };
      reader.readAsDataURL(file);
    }));
    $$('[data-move-pr]', root).forEach((btn) => btn.addEventListener('click', () => moveItem(state.projects, Number(btn.dataset.movePr), Number(btn.dataset.dir))));
    $$('[data-del-pr]', root).forEach((btn) => btn.addEventListener('click', () => { state.projects.splice(Number(btn.dataset.delPr), 1); markDirty(); renderTab(); }));
    $('#add-bench', root).addEventListener('click', () => { state.bench.push({ id: 'bench-' + Date.now(), status: 'Planned (not started)', title: 'Planned project', description: 'Brief note on what you plan to build next.', tags: ['Planned'] }); markDirty(); renderTab(); });
    $$('[data-bn]', root).forEach((el) => el.addEventListener('input', () => { state.bench[Number(el.dataset.bn)][el.dataset.key] = el.value; markDirty(); }));
    $$('[data-bn-tags]', root).forEach((el) => el.addEventListener('input', () => { state.bench[Number(el.dataset.bnTags)].tags = el.value.split(',').map((t) => t.trim()).filter(Boolean); markDirty(); }));
    $$('[data-del-bn]', root).forEach((btn) => btn.addEventListener('click', () => { state.bench.splice(Number(btn.dataset.delBn), 1); markDirty(); renderTab(); }));
  }

  function renderCertificates(root) {
    const cs = state.certificatesSection;
    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Certificates section header</h3></div></div>
        <div class="form-grid">
          <div class="field"><label>Eyebrow</label><input data-bind="certificatesSection.eyebrow" value="${esc(cs.eyebrow)}" /></div>
          <div class="field"><label>Title line 1</label><input data-bind="certificatesSection.titleLine1" value="${esc(cs.titleLine1)}" /></div>
          <div class="field"><label>Title line 2 (dimmed)</label><input data-bind="certificatesSection.titleLine2" value="${esc(cs.titleLine2)}" /></div>
          <div class="field"><label>Subtitle</label><input data-bind="certificatesSection.lede" value="${esc(cs.lede)}" /></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head">
          <div><h3>Certificates &amp; hackathons</h3><p>Rendered as collapsible dropdown cards on the portfolio.</p></div>
          <button class="btn btn--primary btn--sm" id="add-cert" type="button"><svg class="icon icon--sm"><use href="#i-plus"/></svg>Add certificate</button>
        </div>
        <div class="item-list">
          ${(state.certificates || []).map((c, i) => `
            <div class="item-card">
              <div class="item-card__head">
                <span class="item-card__title"><span class="item-card__num">#${i + 1}</span>${esc(c.title)}</span>
                <div class="item-card__controls">
                  <button class="btn-ghost" data-move-ct="${i}" data-dir="-1" type="button">Up</button>
                  <button class="btn-ghost" data-move-ct="${i}" data-dir="1" type="button">Down</button>
                  <button class="btn-ghost btn-ghost--danger" data-del-ct="${i}" type="button">Remove</button>
                </div>
              </div>
              <div class="form-grid">
                <div class="field field--full"><label>Certificate title</label><input data-ct="${i}" data-key="title" value="${esc(c.title)}" /></div>
                <div class="field"><label>Issuer</label><input data-ct="${i}" data-key="issuer" value="${esc(c.issuer)}" /></div>
                <div class="field"><label>Date</label><input data-ct="${i}" data-key="date" value="${esc(c.date)}" /></div>
                <div class="field"><label>Credential ID</label><input data-ct="${i}" data-key="credentialId" value="${esc(c.credentialId || '')}" /></div>
                <div class="field"><label>Topics covered (comma separated)</label><input data-ct-topics="${i}" value="${esc((c.topics || []).join(', '))}" /></div>
                <div class="field field--full"><label>Description</label><textarea data-ct="${i}" data-key="description">${esc(c.description)}</textarea></div>
                <div class="field"><label>Verify URL</label><input data-ct="${i}" data-key="verifyUrl" value="${esc(c.verifyUrl || '')}" /></div>
                <div class="field"><label>PDF URL</label><input data-ct="${i}" data-key="pdfUrl" value="${esc(c.pdfUrl || '')}" /></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindSimpleFields(root);
    $('#add-cert', root).addEventListener('click', () => { state.certificates.push({ id: 'cert-' + Date.now(), title: 'New certificate', issuer: 'Platform · Issuer', date: '2026', credentialId: '', description: 'Course or event summary.', topics: [], verifyUrl: '', pdfUrl: '' }); markDirty(); renderTab(); });
    $$('[data-ct]', root).forEach((el) => el.addEventListener('input', () => { state.certificates[Number(el.dataset.ct)][el.dataset.key] = el.value; markDirty(); }));
    $$('[data-ct-topics]', root).forEach((el) => el.addEventListener('input', () => { state.certificates[Number(el.dataset.ctTopics)].topics = el.value.split(',').map((t) => t.trim()).filter(Boolean); markDirty(); }));
    $$('[data-move-ct]', root).forEach((btn) => btn.addEventListener('click', () => moveItem(state.certificates, Number(btn.dataset.moveCt), Number(btn.dataset.dir))));
    $$('[data-del-ct]', root).forEach((btn) => btn.addEventListener('click', () => { state.certificates.splice(Number(btn.dataset.delCt), 1); markDirty(); renderTab(); }));
  }

  function renderAcademics(root) {
    const a = state.academics;
    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Education details</h3></div></div>
        <div class="form-grid">
          <div class="field"><label>Degree</label><input data-bind="academics.degree" value="${esc(a.degree)}" /></div>
          <div class="field"><label>Expected graduation badge</label><input data-bind="academics.expectedGrad" value="${esc(a.expectedGrad)}" /></div>
          <div class="field field--full"><label>Institution</label><input data-bind="academics.institution" value="${esc(a.institution)}" /></div>
          <div class="field field--full"><label>Academic bio</label><textarea data-bind="academics.bio">${esc(a.bio)}</textarea></div>
          <div class="field field--full"><label>Honors &amp; recognitions (one per line)</label><textarea id="honors-input">${esc((a.honors || []).join('\n'))}</textarea></div>
          <div class="field field--full"><label>Tools used (comma separated)</label><input id="tools-input" value="${esc((a.toolsUsed || []).join(', '))}" /></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head">
          <div><h3>Academic metrics</h3><p>CGPA and board percentages displayed as highlight cards.</p></div>
          <button class="btn btn--neutral btn--sm" id="add-metric" type="button"><svg class="icon icon--sm"><use href="#i-plus"/></svg>Add metric</button>
        </div>
        <div class="item-list">
          ${(a.metrics || []).map((m, i) => `
            <div class="item-card">
              <div class="item-card__head">
                <span class="item-card__title"><span class="item-card__num">#${i + 1}</span>${esc(m.label)}</span>
                <button class="btn-ghost btn-ghost--danger" data-del-met="${i}" type="button">Remove</button>
              </div>
              <div class="form-grid">
                <div class="field"><label>Value</label><input data-met="${i}" data-key="value" value="${esc(m.value)}" /></div>
                <div class="field"><label>Label</label><input data-met="${i}" data-key="label" value="${esc(m.label)}" /></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindSimpleFields(root);
    $('#honors-input', root).addEventListener('input', (e) => { state.academics.honors = e.target.value.split('\n').map((s) => s.trim()).filter(Boolean); markDirty(); });
    $('#tools-input', root).addEventListener('input', (e) => { state.academics.toolsUsed = e.target.value.split(',').map((s) => s.trim()).filter(Boolean); markDirty(); });
    $('#add-metric', root).addEventListener('click', () => { state.academics.metrics.push({ value: '—', label: 'New metric' }); markDirty(); renderTab(); });
    $$('[data-met]', root).forEach((el) => el.addEventListener('input', () => { state.academics.metrics[Number(el.dataset.met)][el.dataset.key] = el.value; markDirty(); }));
    $$('[data-del-met]', root).forEach((btn) => btn.addEventListener('click', () => { state.academics.metrics.splice(Number(btn.dataset.delMet), 1); markDirty(); renderTab(); }));
  }

  function renderRoadmap(root) {
    const rs = state.roadmapSection;
    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Roadmap section header</h3></div></div>
        <div class="form-grid">
          <div class="field"><label>Eyebrow</label><input data-bind="roadmapSection.eyebrow" value="${esc(rs.eyebrow)}" /></div>
          <div class="field"><label>Title line 1</label><input data-bind="roadmapSection.titleLine1" value="${esc(rs.titleLine1)}" /></div>
          <div class="field"><label>Title line 2 (dimmed)</label><input data-bind="roadmapSection.titleLine2" value="${esc(rs.titleLine2)}" /></div>
          <div class="field"><label>Subtitle</label><input data-bind="roadmapSection.lede" value="${esc(rs.lede)}" /></div>
        </div>
      </div>

      ${(state.roadmap || []).map((col, ci) => `
        <div class="panel-card">
          <div class="panel-card__head">
            <div><h3>${esc(col.title)}</h3><p>Column ${ci + 1} topics</p></div>
            <button class="btn btn--neutral btn--sm" data-add-rm="${ci}" type="button"><svg class="icon icon--sm"><use href="#i-plus"/></svg>Add topic</button>
          </div>
          <div class="form-grid">
            <div class="field"><label>Column heading</label><input data-rm-col="${ci}" data-key="title" value="${esc(col.title)}" /></div>
            <div class="field"><label>Column sublabel</label><input data-rm-col="${ci}" data-key="subtitle" value="${esc(col.subtitle)}" /></div>
          </div>
          <div class="item-list">
            ${(col.items || []).map((it, ii) => `
              <div class="item-card">
                <div class="item-card__head">
                  <span class="item-card__title"><span class="item-card__num">#${ii + 1}</span>${esc(it.title)}</span>
                  <button class="btn-ghost btn-ghost--danger" data-del-rm="${ci}:${ii}" type="button">Remove</button>
                </div>
                <div class="form-grid">
                  <div class="field"><label>Topic title</label><input data-rm-it="${ci}:${ii}" data-key="title" value="${esc(it.title)}" /></div>
                  <div class="field"><label>Description</label><input data-rm-it="${ci}:${ii}" data-key="description" value="${esc(it.description)}" /></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    `;

    bindSimpleFields(root);
    $$('[data-rm-col]', root).forEach((el) => el.addEventListener('input', () => { state.roadmap[Number(el.dataset.rmCol)][el.dataset.key] = el.value; markDirty(); }));
    $$('[data-add-rm]', root).forEach((btn) => btn.addEventListener('click', () => { state.roadmap[Number(btn.dataset.addRm)].items.push({ title: 'New topic (Planned)', description: 'Short description.' }); markDirty(); renderTab(); }));
    $$('[data-rm-it]', root).forEach((el) => el.addEventListener('input', () => { const [ci, ii] = el.dataset.rmIt.split(':').map(Number); state.roadmap[ci].items[ii][el.dataset.key] = el.value; markDirty(); }));
    $$('[data-del-rm]', root).forEach((btn) => btn.addEventListener('click', () => { const [ci, ii] = btn.dataset.delRm.split(':').map(Number); state.roadmap[ci].items.splice(ii, 1); markDirty(); renderTab(); }));
  }

  /* ── Custom Widget Studio (HTML / CSS / JS Builder) ── */
  function renderWidgets(root) {
    state.customWidgets = state.customWidgets || [];
    const PLACEMENTS = [
      ['skills', 'Engineering Focus bento grid'],
      ['above-builds', 'Above Builds section'],
      ['below-builds', 'Below Builds section'],
      ['above-contact', 'Above Contact section']
    ];
    const SPANS = ['b-4', 'b-6', 'b-8', 'b-12'];

    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head">
          <div>
            <h3>Custom Widget Studio</h3>
            <p>Build your own interactive portfolio widgets with HTML, CSS, and JavaScript. Each widget runs in an isolated dark-themed sandbox and syncs straight to your portfolio.</p>
          </div>
        </div>
        <div class="action-row">
          <button class="btn btn--primary btn--sm" data-add-tpl="blank" type="button"><svg class="icon icon--sm"><use href="#i-plus"/></svg>Blank code widget</button>
          <button class="btn btn--neutral btn--sm" data-add-tpl="logicGate" type="button">+ Logic Gate Simulator</button>
          <button class="btn btn--neutral btn--sm" data-add-tpl="clockStatus" type="button">+ Live Bengaluru Clock</button>
        </div>
      </div>

      <div class="item-list">
        ${state.customWidgets.length === 0 ? `
          <div class="panel-card">
            <p class="diff-empty">No custom widgets yet. Pick a starter template above or create a blank HTML/CSS/JS widget to add it to your portfolio.</p>
          </div>
        ` : state.customWidgets.map((w, i) => {
          const codeTab = widgetActiveCodeTab[w.id] || 'html';
          return `
            <div class="panel-card" data-widget-card="${i}">
              <div class="item-card__head">
                <span class="item-card__title"><span class="item-card__num">#${i + 1}</span>${esc(w.title || 'Custom Widget')}</span>
                <div class="item-card__controls">
                  <label class="switch" title="Enable on portfolio">
                    <input type="checkbox" data-wg-en="${i}" ${w.enabled !== false ? 'checked' : ''} />
                    <span class="switch__track"></span>
                  </label>
                  <button class="btn-ghost" data-move-wg="${i}" data-dir="-1" type="button">Up</button>
                  <button class="btn-ghost" data-move-wg="${i}" data-dir="1" type="button">Down</button>
                  <button class="btn-ghost btn-ghost--danger" data-del-wg="${i}" type="button">Remove</button>
                </div>
              </div>

              <div class="form-grid">
                <div class="field"><label>Widget title</label><input data-wg="${i}" data-key="title" value="${esc(w.title)}" /></div>
                <div class="field"><label>Badge label</label><input data-wg="${i}" data-key="badge" value="${esc(w.badge || '')}" /></div>
                <div class="field field--full"><label>Short description (optional)</label><input data-wg="${i}" data-key="description" value="${esc(w.description || '')}" /></div>
              </div>

              <div class="form-grid form-grid--3">
                <div class="field">
                  <label>Placement on portfolio</label>
                  <select data-wg="${i}" data-key="placement">
                    ${PLACEMENTS.map(([val, lbl]) => `<option value="${val}" ${w.placement === val ? 'selected' : ''}>${lbl}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label>Bento width</label>
                  <select data-wg="${i}" data-key="span">
                    ${SPANS.map((sp) => `<option value="${sp}" ${(w.span || 'b-6') === sp ? 'selected' : ''}>${sp}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label>Height (px)</label>
                  <input type="number" min="100" max="700" step="10" data-wg="${i}" data-key="height" value="${esc(w.height || 220)}" />
                </div>
              </div>

              <div class="code-tabs">
                <button class="code-tab ${codeTab === 'html' ? 'is-active' : ''}" data-ctab="${i}:html" type="button">HTML</button>
                <button class="code-tab ${codeTab === 'css' ? 'is-active' : ''}" data-ctab="${i}:css" type="button">CSS</button>
                <button class="code-tab ${codeTab === 'js' ? 'is-active' : ''}" data-ctab="${i}:js" type="button">JavaScript</button>
              </div>

              <div class="field">
                <textarea class="code-area" data-wg-code="${i}" data-lang="${codeTab}" spellcheck="false">${esc(w[codeTab] || '')}</textarea>
              </div>

              <div class="widget-preview-box">
                <div class="widget-preview-box__head">
                  <span>Widget sandbox preview</span>
                  <button class="btn-ghost" data-run-wg="${i}" type="button">Run code</button>
                </div>
                <iframe data-wg-frame="${i}" sandbox="allow-scripts" style="height:${Number(w.height) || 220}px"></iframe>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Populate inline widget preview iframes
    state.customWidgets.forEach((w, i) => {
      const frame = $(`[data-wg-frame="${i}"]`, root);
      if (frame) frame.srcdoc = buildWidgetPreviewDoc(w);
    });

    $$('[data-add-tpl]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        const tpl = WIDGET_TEMPLATES[btn.dataset.addTpl];
        const w = { id: 'wg-' + Date.now(), enabled: true, icon: 'i-code', ...JSON.parse(JSON.stringify(tpl)) };
        state.customWidgets.push(w);
        markDirty();
        renderTab();
        showToast(`Added "${w.title}" widget`);
      });
    });

    $$('[data-wg]', root).forEach((el) => {
      el.addEventListener('input', () => {
        const i = Number(el.dataset.wg);
        const key = el.dataset.key;
        state.customWidgets[i][key] = key === 'height' ? Number(el.value) || 220 : el.value;
        if (key === 'height') {
          const frame = $(`[data-wg-frame="${i}"]`, root);
          if (frame) frame.style.height = state.customWidgets[i].height + 'px';
        }
        markDirty();
      });
    });

    $$('[data-wg-en]', root).forEach((cb) => {
      cb.addEventListener('change', () => {
        state.customWidgets[Number(cb.dataset.wgEn)].enabled = cb.checked;
        markDirty();
      });
    });

    $$('[data-ctab]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        const [idx, lang] = btn.dataset.ctab.split(':');
        widgetActiveCodeTab[state.customWidgets[Number(idx)].id] = lang;
        renderTab();
      });
    });

    $$('[data-wg-code]', root).forEach((ta) => {
      ta.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const s = ta.selectionStart;
          ta.value = ta.value.substring(0, s) + '  ' + ta.value.substring(ta.selectionEnd);
          ta.selectionStart = ta.selectionEnd = s + 2;
          ta.dispatchEvent(new Event('input'));
        }
      });
      ta.addEventListener('input', () => {
        const i = Number(ta.dataset.wgCode);
        state.customWidgets[i][ta.dataset.lang] = ta.value;
        markDirty();
      });
    });

    $$('[data-run-wg]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.runWg);
        const frame = $(`[data-wg-frame="${i}"]`, root);
        if (frame) frame.srcdoc = buildWidgetPreviewDoc(state.customWidgets[i]);
        pushLivePreview();
        showToast('Widget refreshed');
      });
    });

    $$('[data-move-wg]', root).forEach((btn) => btn.addEventListener('click', () => moveItem(state.customWidgets, Number(btn.dataset.moveWg), Number(btn.dataset.dir))));
    $$('[data-del-wg]', root).forEach((btn) => btn.addEventListener('click', () => { state.customWidgets.splice(Number(btn.dataset.delWg), 1); markDirty(); renderTab(); }));
  }

  function renderContact(root) {
    const c = state.contact;
    const p = state.profile;
    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Contact card</h3></div></div>
        <div class="form-grid">
          <div class="field"><label>Heading line 1</label><input data-bind="contact.headingLine1" value="${esc(c.headingLine1)}" /></div>
          <div class="field"><label>Heading line 2 (dimmed)</label><input data-bind="contact.headingLine2" value="${esc(c.headingLine2)}" /></div>
          <div class="field field--full"><label>Contact message</label><textarea data-bind="contact.subtitle">${esc(c.subtitle)}</textarea></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Footer text</h3></div></div>
        <div class="form-grid">
          <div class="field"><label>Footer left</label><input data-bind="profile.footerLeft" value="${esc(p.footerLeft)}" /></div>
          <div class="field"><label>Footer right</label><input data-bind="profile.footerRight" value="${esc(p.footerRight)}" /></div>
        </div>
      </div>
    `;
    bindSimpleFields(root);
  }

  function renderPublish(root) {
    const gh = Store.getGitHubConfig();
    root.innerHTML = `
      <div class="panel-card">
        <div class="panel-card__head">
          <div>
            <h3>Export for deployment</h3>
            <p>Download the updated <code>js/portfolio-data.js</code> (includes your custom widgets) and drop it into your repo to publish globally on Vercel.</p>
          </div>
        </div>
        <div class="action-row">
          <button class="btn btn--primary btn--sm" id="pub-js" type="button"><svg class="icon icon--sm"><use href="#i-download"/></svg>Download js/portfolio-data.js</button>
          <button class="btn btn--neutral btn--sm" id="pub-json" type="button">Export JSON backup</button>
          <label class="btn btn--neutral btn--sm" style="cursor:pointer">Import JSON backup<input type="file" accept=".json" id="pub-import" hidden /></label>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head">
          <div>
            <h3>Direct GitHub publish (auto-deploys to Vercel)</h3>
            <p>Commits <code>js/portfolio-data.js</code> straight to your GitHub repo so Vercel rebuilds automatically. Token is stored only in this browser.</p>
          </div>
        </div>
        <div class="form-grid">
          <div class="field"><label>GitHub username / owner</label><input id="gh-owner" value="${esc(gh.owner || 'tejeshnaik-eng')}" /></div>
          <div class="field"><label>Repository name</label><input id="gh-repo" value="${esc(gh.repo || '')}" placeholder="e.g. tirumala-portfolio" /></div>
          <div class="field"><label>Branch</label><input id="gh-branch" value="${esc(gh.branch || 'main')}" /></div>
          <div class="field"><label>File path in repo</label><input id="gh-path" value="${esc(gh.path || 'js/portfolio-data.js')}" /></div>
          <div class="field field--full">
            <label>GitHub Fine-Grained Personal Access Token (Contents: Read &amp; Write)</label>
            <input id="gh-token" type="password" value="${esc(gh.token || '')}" placeholder="github_pat_..." />
          </div>
        </div>
        <div class="action-row">
          <button class="btn btn--primary btn--sm" id="gh-push" type="button"><svg class="icon icon--sm"><use href="#i-upload"/></svg>Publish to GitHub</button>
          <button class="btn btn--neutral btn--sm" id="gh-save-cfg" type="button">Save settings</button>
          <span id="gh-status" style="font-size:13px;color:var(--text-2)"></span>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-card__head"><div><h3>Admin security &amp; reset</h3><p>Change your dashboard passcode or restore the exact hosted defaults.</p></div></div>
        <div class="form-grid">
          <div class="field"><label>New passcode</label><input id="new-pass" type="password" placeholder="At least 6 characters" /></div>
          <div class="field"><label>Confirm new passcode</label><input id="confirm-pass" type="password" placeholder="Repeat passcode" /></div>
        </div>
        <div class="action-row">
          <button class="btn btn--neutral btn--sm" id="update-pass" type="button">Update passcode</button>
          <button class="btn-ghost btn-ghost--danger" id="reset-defaults" type="button">Reset all content to hosted defaults</button>
        </div>
      </div>
    `;

    $('#pub-js', root).addEventListener('click', () => {
      persist(true);
      downloadFile('portfolio-data.js', Store.buildPortfolioDataJs(state), 'application/javascript;charset=utf-8');
      showToast('Downloaded js/portfolio-data.js');
    });
    $('#pub-json', root).addEventListener('click', () => {
      persist(true);
      downloadFile('tirumala-portfolio-backup.json', JSON.stringify(state, null, 2), 'application/json;charset=utf-8');
      showToast('Downloaded JSON backup');
    });
    $('#pub-import', root).addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = Store.save(parsed);
          state.customWidgets = state.customWidgets || [];
          dirty = false;
          $('#dirty-badge').hidden = true;
          updateDiffUI();
          pushLivePreview();
          showToast('Imported portfolio JSON');
          renderTab();
        } catch (_) {
          showToast('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    });

    const readGh = () => ({
      owner: $('#gh-owner', root).value.trim(),
      repo: $('#gh-repo', root).value.trim(),
      branch: $('#gh-branch', root).value.trim() || 'main',
      path: $('#gh-path', root).value.trim() || 'js/portfolio-data.js',
      token: $('#gh-token', root).value.trim()
    });
    $('#gh-save-cfg', root).addEventListener('click', () => { Store.saveGitHubConfig(readGh()); showToast('GitHub settings saved locally'); });
    $('#gh-push', root).addEventListener('click', async () => {
      const cfg = readGh();
      Store.saveGitHubConfig(cfg);
      persist(true);
      const st = $('#gh-status', root);
      st.textContent = 'Publishing to GitHub...';
      try {
        await Store.publishToGitHub(state, cfg);
        st.textContent = 'Committed to GitHub. Vercel will redeploy automatically.';
        showToast('Published to GitHub');
      } catch (err) {
        st.textContent = err.message;
        showToast('GitHub publish failed');
      }
    });

    $('#update-pass', root).addEventListener('click', async () => {
      const a = $('#new-pass', root).value;
      const b = $('#confirm-pass', root).value;
      if (a.length < 6) { showToast('Passcode must be at least 6 characters'); return; }
      if (a !== b) { showToast('Passcodes do not match'); return; }
      await Store.setPass(a);
      $('#new-pass', root).value = '';
      $('#confirm-pass', root).value = '';
      showToast('Passcode updated');
    });

    $('#reset-defaults', root).addEventListener('click', () => {
      if (!confirm('Reset all local edits and custom widgets back to the exact hosted portfolio content?')) return;
      state = Store.reset();
      state.customWidgets = state.customWidgets || [];
      dirty = false;
      $('#dirty-badge').hidden = true;
      $('#save-status').textContent = 'Synced to defaults';
      updateDiffUI();
      pushLivePreview();
      showToast('Restored hosted default content');
      renderTab();
    });
  }

  function bindSimpleFields(root) {
    $$('[data-bind]', root).forEach((el) => {
      el.addEventListener('input', () => {
        const [objKey, propKey] = el.dataset.bind.split('.');
        state[objKey][propKey] = el.value;
        markDirty();
      });
    });
  }
})();

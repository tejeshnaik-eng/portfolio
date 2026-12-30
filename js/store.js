/* ─────────────────────────────────────────────────────────
   Portfolio Dynamic Store (localStorage + JSON/JS export + GitHub publish)
   ───────────────────────────────────────────────────────── */
(() => {
  const STORAGE_KEY = 'tirumala_portfolio_cms_v1';
  const PASS_KEY = 'tirumala_portfolio_admin_pass_v1';
  const GH_KEY = 'tirumala_portfolio_gh_config_v1';
  const DEFAULT_PASS = 'tirumala2026';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function deepMerge(base, override) {
    if (!override || typeof override !== 'object' || Array.isArray(override)) {
      return override !== undefined ? clone(override) : clone(base);
    }
    const out = clone(base);
    for (const key of Object.keys(override)) {
      if (
        override[key] &&
        typeof override[key] === 'object' &&
        !Array.isArray(override[key]) &&
        base &&
        base[key] &&
        typeof base[key] === 'object' &&
        !Array.isArray(base[key])
      ) {
        out[key] = deepMerge(base[key], override[key]);
      } else {
        out[key] = clone(override[key]);
      }
    }
    return out;
  }

  function getDefaults() {
    return clone(window.DEFAULT_PORTFOLIO_DATA || {});
  }

  function load() {
    const defaults = getDefaults();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return deepMerge(defaults, parsed);
    } catch (_) {
      return defaults;
    }
  }

  function save(data) {
    const payload = clone(data);
    payload.updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return payload;
  }

  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    return getDefaults();
  }

  function hasLocalEdits() {
    return Boolean(localStorage.getItem(STORAGE_KEY));
  }

  function buildPortfolioDataJs(data) {
    const clean = clone(data);
    delete clean.updatedAt;
    const header = [
      '/* ─────────────────────────────────────────────────────────',
      '   Portfolio Data — Exported from Owner Admin Dashboard',
      '   Replace js/portfolio-data.js in your repo and deploy.',
      '   ───────────────────────────────────────────────────────── */',
      'window.DEFAULT_PORTFOLIO_DATA = '
    ].join('\n');
    return header + JSON.stringify(clean, null, 2) + ';\n';
  }

  async function hashPass(str) {
    if (window.crypto && crypto.subtle) {
      const buf = new TextEncoder().encode('tirumala-cms:' + str);
      const digest = await crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fnv-' + (h >>> 0).toString(16);
  }

  async function verifyPass(input) {
    const stored = localStorage.getItem(PASS_KEY);
    const target = stored || (await hashPass(DEFAULT_PASS));
    const entered = await hashPass(input);
    return entered === target;
  }

  async function setPass(newPass) {
    const hashed = await hashPass(newPass);
    localStorage.setItem(PASS_KEY, hashed);
  }

  function getGitHubConfig() {
    try {
      return JSON.parse(localStorage.getItem(GH_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }

  function saveGitHubConfig(cfg) {
    localStorage.setItem(GH_KEY, JSON.stringify(cfg));
  }

  async function publishToGitHub(data, cfg) {
    const { owner, repo, branch = 'main', path = 'js/portfolio-data.js', token, message = 'Update portfolio content via Admin Dashboard' } = cfg;
    if (!owner || !repo || !token) {
      throw new Error('Owner, repository, and GitHub token are required.');
    }
    const apiBase = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path.replace(/^\/+/, '')}`;
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    let sha = undefined;
    const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    } else if (getRes.status !== 404) {
      const errText = await getRes.text();
      throw new Error(`GitHub lookup failed (${getRes.status}): ${errText}`);
    }

    const jsContent = buildPortfolioDataJs(data);
    const bytes = new TextEncoder().encode(jsContent);
    let binary = '';
    bytes.forEach((b) => { binary += String.fromCharCode(b); });
    const content = btoa(binary);

    const putRes = await fetch(apiBase, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ message, content, branch, ...(sha ? { sha } : {}) })
    });
    if (!putRes.ok) {
      const errText = await putRes.text();
      throw new Error(`GitHub commit failed (${putRes.status}): ${errText}`);
    }
    return await putRes.json();
  }

  window.PortfolioStore = {
    STORAGE_KEY,
    DEFAULT_PASS,
    load,
    save,
    reset,
    getDefaults,
    hasLocalEdits,
    buildPortfolioDataJs,
    verifyPass,
    setPass,
    getGitHubConfig,
    saveGitHubConfig,
    publishToGitHub
  };
})();

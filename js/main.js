/* Portfolio dynamic renderer + live skill demos, custom code widgets,
   scroll reveals, and real-time postMessage preview sync. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const esc = (t = '') => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  let cleanups = [];
  function resetCleanups() {
    cleanups.forEach((fn) => { try { fn(); } catch (_) {} });
    cleanups = [];
  }

  function whenVisible(el, start) {
    if (!el) return;
    let stop = null;
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !stop) stop = start();
      else if (!e.isIntersecting && stop) { stop(); stop = null; }
    }));
    obs.observe(el);
    cleanups.push(() => {
      obs.disconnect();
      if (stop) { stop(); stop = null; }
    });
  }

  function buildWidgetSrcdoc(w) {
    const safeCss = (w.css || '').replace(/<\/style>/gi, '<\\/style>');
    const safeJs = (w.js || '').replace(/<\/script>/gi, '<\\/script>');
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  :root {
    color-scheme: dark;
    --bg: #08080a;
    --surface-1: #17171a;
    --surface-2: #1f1f22;
    --text: #ffffff;
    --text-2: rgba(255,255,255,0.66);
    --text-3: rgba(255,255,255,0.42);
    --hairline: rgba(255,255,255,0.08);
    --accent: #2997ff;
    --accent-fill: #0071e3;
    --font: -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "Segoe UI", sans-serif;
    --mono: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 14px; background: transparent; color: var(--text);
    font-family: var(--font); font-size: 14px; line-height: 1.45;
    -webkit-font-smoothing: antialiased;
  }
  button { font: inherit; cursor: pointer; }
  ${safeCss}
</style>
</head>
<body>
${w.html || ''}
<script>
try {
${safeJs}
} catch (err) {
  document.body.insertAdjacentHTML('beforeend', '<pre style="color:#ff6961;font:12px monospace;margin-top:8px">Widget error: ' + err.message + '</pre>');
}
<\/script>
</body>
</html>`;
  }

  function createWidgetCard(w) {
    const art = document.createElement('article');
    art.className = `cell ${w.span || 'b-6'} reveal in`;
    art.innerHTML = `
      <div class="cell__head">
        <div class="cell__top">
          <span class="ico"><svg class="icon"><use href="#${esc(w.icon || 'i-code')}"/></svg></span>
          <span class="tier">${esc(w.badge || 'Custom widget')}</span>
        </div>
        <h3>${esc(w.title || 'Custom Widget')}</h3>
        ${w.description ? `<p class="cell__desc">${esc(w.description)}</p>` : ''}
      </div>
      <div class="viz"></div>
    `;
    const iframe = document.createElement('iframe');
    iframe.className = 'widget-frame';
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.setAttribute('title', w.title || 'Custom Widget');
    iframe.style.height = (Number(w.height) || 220) + 'px';
    iframe.srcdoc = buildWidgetSrcdoc(w);
    art.querySelector('.viz').appendChild(iframe);
    return art;
  }

  function renderSkillViz(skill) {
    switch (skill.viz) {
      case 'mem':
        return `
          <div class="viz mem" id="viz-mem">
            <div class="code mono"><span class="k">int</span> *p = <span class="f">malloc</span>(<span class="k">4</span> * <span class="k">sizeof</span> *p);
<span class="k">for</span> (<span class="k">int</span> i = 0; i &lt; 4; i++)
    p[i] = i * i;
<span class="f">free</span>(p);
<span class="c">// every byte accounted for</span></div>
            <div class="cells mono">
              <div class="cellrow"><span class="ptr">p</span><span class="addr">0x1000</span><span class="val">0</span></div>
              <div class="cellrow"><span class="ptr">p</span><span class="addr">0x1004</span><span class="val">1</span></div>
              <div class="cellrow"><span class="ptr">p</span><span class="addr">0x1008</span><span class="val">4</span></div>
              <div class="cellrow"><span class="ptr">p</span><span class="addr">0x100c</span><span class="val">9</span></div>
            </div>
          </div>`;
      case 'wave':
        return `
          <div class="viz">
            <div class="wave" id="viz-wave"><div class="wave__head" aria-hidden="true"></div></div>
            <p class="wavecap mono">assign y = a &amp; b; // Icarus Verilog + GTKWave</p>
          </div>`;
      case 'bars':
        return `
          <div class="viz">
            <div class="bars" id="viz-bars" aria-hidden="true"></div>
            <div class="vizcap"><span>insertion sort</span><span class="mono">O(n²)</span></div>
          </div>`;
      case 'htop':
        return `
          <div class="viz">
            <div class="htop mono" id="viz-htop">
              <div class="htop__row"><span>cpu0</span><div class="htop__bar"><i></i></div><b>0%</b></div>
              <div class="htop__row"><span>cpu1</span><div class="htop__bar"><i></i></div><b>0%</b></div>
              <div class="htop__row"><span>cpu2</span><div class="htop__bar"><i></i></div><b>0%</b></div>
              <div class="htop__row"><span>cpu3</span><div class="htop__bar"><i></i></div><b>0%</b></div>
            </div>
          </div>`;
      case 'fsm':
        return `
          <div class="viz">
            <div class="fsm" id="viz-fsm">
              <div class="fsm__states">
                <span class="fsm__node active">IDLE</span>
                <span class="fsm__arrow">→</span>
                <span class="fsm__node">FETCH</span>
                <span class="fsm__arrow">→</span>
                <span class="fsm__node">EXEC</span>
              </div>
              <div class="vizcap"><span>synchronous FSM</span><span class="mono">posedge clk</span></div>
            </div>
          </div>`;
      case 'git':
        return `
          <div class="viz">
            <div class="git">
              <svg viewBox="0 0 300 120" aria-hidden="true">
                <path class="ln main" d="M14 30 H286"/>
                <path class="ln feat" d="M74 30 C96 30 92 90 116 90 H184 C208 90 204 30 226 30"/>
                <circle cx="14" cy="30" r="6"/><circle cx="74" cy="30" r="6"/><circle cx="226" cy="30" r="6"/><circle cx="286" cy="30" r="6"/>
                <circle class="feat" cx="130" cy="90" r="6"/><circle class="feat" cx="170" cy="90" r="6"/>
                <text x="74" y="14" text-anchor="middle">main</text>
                <text x="150" y="112" text-anchor="middle">feature/alu</text>
                <text x="226" y="14" text-anchor="middle">merge</text>
              </svg>
            </div>
          </div>`;
      case 'timeline':
        return `
          <div class="viz">
            <div class="tl" id="viz-tl">
              <div class="tl__ruler mono"><span>00:00</span><span>00:15</span><span>00:30</span><span>00:45</span><span>01:00</span></div>
              <div class="tl__row"><b>V2</b><div class="tl__track"><div class="clip mauve" style="left:6%;width:22%">Title</div><div class="clip sand" style="left:62%;width:26%">Lower third</div></div></div>
              <div class="tl__row"><b>V1</b><div class="tl__track"><div class="clip slate" style="left:0;width:31%">Opening</div><div class="clip sage" style="left:32%;width:38%">B-roll</div><div class="clip slate" style="left:71%;width:29%">Outro</div></div></div>
              <div class="tl__row"><b>A1</b><div class="tl__track"><div class="clip audio" style="left:0;width:100%"></div></div></div>
              <div class="tl__head" aria-hidden="true"></div>
              <div class="grades" aria-hidden="true">
                <div class="grade"><i style="background:#8a8a8a"></i><span>Neutral</span></div>
                <div class="grade"><i style="background:linear-gradient(135deg,#1f6f7a,#d98a4b)"></i><span>Teal-orange</span></div>
                <div class="grade"><i style="background:linear-gradient(135deg,#6b6b6b,#c9c2b3)"></i><span>Bleach</span></div>
                <div class="grade"><i style="background:linear-gradient(135deg,#3a2a1f,#c98f5a)"></i><span>Film</span></div>
                <div class="grade"><i style="background:linear-gradient(135deg,#111,#e8e8e8)"></i><span>Mono</span></div>
              </div>
            </div>
          </div>`;
      case 'tools': {
        const tags = (skill.toolTags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join('');
        return `
          <div class="viz">
            <div class="tools-viz">
              <span class="tools-viz__note">${esc(skill.extraNote || '')}</span>
              <div class="tools-viz__meta">
                <span class="tools-viz__label">Tools explored</span>
                <div class="chips">${tags}</div>
              </div>
            </div>
          </div>`;
      }
      default:
        if (skill.toolTags && skill.toolTags.length) {
          return `<div class="viz"><div class="chips">${skill.toolTags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>`;
        }
        return '';
    }
  }

  function renderCustomWidgets(widgets) {
    const active = (widgets || []).filter((w) => w.enabled !== false);
    const skillsBento = $('#skills-bento');
    active.filter((w) => w.placement === 'skills').forEach((w) => {
      skillsBento.appendChild(createWidgetCard(w));
    });

    ['above-builds', 'below-builds', 'above-contact'].forEach((slotName) => {
      const section = $(`#widgets-${slotName}`);
      const grid = $(`[data-widget-slot="${slotName}"]`);
      if (!section || !grid) return;
      grid.innerHTML = '';
      const matched = active.filter((w) => w.placement === slotName);
      section.hidden = matched.length === 0;
      matched.forEach((w) => grid.appendChild(createWidgetCard(w)));
    });
  }

  function renderAll(data, isLivePreview = false) {
    resetCleanups();
    const {
      profile, sectionVisibility = {}, hero, marquee = [],
      skillsSection, skills = [], buildsSection, projects = [], bench = [],
      certificatesSection, certificates = [], academics,
      roadmapSection, roadmap = [], contact, customWidgets = []
    } = data;

    document.title = profile.pageTitle || `${profile.name} — Portfolio`;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc && profile.metaDescription) metaDesc.setAttribute('content', profile.metaDescription);

    $$('[data-section]').forEach((el) => {
      el.hidden = sectionVisibility[el.dataset.section] === false;
    });

    $('#nav-initials').textContent = profile.initials || 'TN';
    const resumeHref = profile.resumeUrl || '#';
    $('#nav-resume').href = resumeHref;
    $('#hero-resume-cta').href = resumeHref;
    $('#contact-resume').href = resumeHref;
    $('#hero-github-cta').href = profile.github || '#';
    $('#contact-github').href = profile.github || '#';
    $('#contact-linkedin').href = profile.linkedin || '#';
    $('#contact-email').href = profile.email ? `mailto:${profile.email}` : '#';

    $('#hero-badge').textContent = hero.badge || '';
    $('#hero-headline').innerHTML = `${esc(hero.headlineLine1)}<br /><span class="dim">${esc(hero.headlineLine2)}</span>`;
    $('#hero-subtitle').textContent = hero.subtitle || '';
    const primaryCta = $('#hero-primary-cta');
    primaryCta.textContent = hero.primaryCtaLabel || 'View Certificates';
    primaryCta.href = hero.primaryCtaHref || '#certificates';
    $('#term-title').textContent = hero.terminalTitle || 'illustrative commands · digital design';
    $('#term-path').textContent = hero.terminalPath || '~/lab';
    $('#now-label').textContent = hero.learningNowLabel || 'Learning right now';

    const track = $('#marquee');
    const marqueeItems = marquee.map((m) => `<span>${esc(m)}</span>`).join('');
    track.innerHTML = marqueeItems + marqueeItems;

    $('#skills-eyebrow').textContent = skillsSection.eyebrow || 'Engineering focus';
    $('#skills-title').innerHTML = `${esc(skillsSection.titleLine1)}<br /><span class="dim">${esc(skillsSection.titleLine2)}</span>`;
    $('#skills-lede').textContent = skillsSection.lede || '';
    $('#skills-bento').innerHTML = skills.map((sk) => `
      <article class="cell ${esc(sk.span || 'b-6')} reveal${isLivePreview ? ' in' : ''}">
        <div class="cell__head">
          <div class="cell__top">
            <span class="ico"><svg class="icon"><use href="#${esc(sk.icon || 'i-chip')}"/></svg></span>
            <span class="tier">${esc(sk.tier || '')}</span>
          </div>
          <h3>${esc(sk.title)}</h3>
          <p class="cell__desc">${esc(sk.description)}</p>
        </div>
        ${renderSkillViz(sk)}
      </article>
    `).join('');

    $('#builds-eyebrow').textContent = buildsSection.eyebrow || 'Builds';
    $('#builds-title').innerHTML = `${esc(buildsSection.titleLine1)}<br /><span class="dim">${esc(buildsSection.titleLine2)}</span>`;
    $('#builds-lede').textContent = buildsSection.lede || '';
    $('#projects-list').innerHTML = projects.map((p) => {
      const mediaHtml = p.image
        ? `<div class="project__frame"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" /></div>`
        : `<div class="project__frame"><div class="project__placeholder"><span class="project__placeholder-ico"><svg class="icon icon--lg"><use href="#i-chip"/></svg></span><span>${esc(p.imageCaption || p.title)}</span></div></div>`;
      const captionHtml = p.image && p.imageCaption ? `<p class="project__caption">${esc(p.imageCaption)}</p>` : '';
      const linkHtml = p.linkUrl
        ? `<div class="project__actions"><a class="btn btn--neutral btn--sm" href="${esc(p.linkUrl)}" target="_blank" rel="noopener">${esc(p.linkLabel || 'View')}<svg class="icon icon--sm"><use href="#i-arrow"/></svg></a></div>`
        : '';
      return `
        <article class="project reveal${isLivePreview ? ' in' : ''}">
          <div class="project__shot" data-tilt>${mediaHtml}${captionHtml}</div>
          <div class="project__body">
            <span class="kicker">${esc(p.kicker || '')}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
            <div class="chips">${(p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
            ${linkHtml}
          </div>
        </article>`;
    }).join('');

    $('#bench-heading').innerHTML = `${esc(buildsSection.benchTitle || 'On the bench')} <small>${esc(buildsSection.benchSubtitle || '')}</small>`;
    $('#bench-list').innerHTML = bench.map((b) => `
      <article class="bench__card reveal${isLivePreview ? ' in' : ''}">
        <span class="status">${esc(b.status || 'Planned')}</span>
        <h4>${esc(b.title)}</h4>
        <p>${esc(b.description)}</p>
        <div class="chips">${(b.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      </article>
    `).join('');

    $('#certs-eyebrow').textContent = certificatesSection.eyebrow || 'Certificates';
    $('#certs-title').innerHTML = `${esc(certificatesSection.titleLine1)}<br /><span class="dim">${esc(certificatesSection.titleLine2)}</span>`;
    $('#certs-lede').textContent = certificatesSection.lede || '';
    $('#certs-list').innerHTML = certificates.map((c) => `
      <details class="cert reveal${isLivePreview ? ' in' : ''}">
        <summary>
          <div class="cert__head">
            <span class="cert__title">${esc(c.title)}</span>
            <span class="cert__meta"><span>${esc(c.issuer)}</span><span>·</span><span>${esc(c.date)}</span></span>
          </div>
          <span class="cert__chev" aria-hidden="true"><svg class="icon icon--sm"><use href="#i-chevron"/></svg></span>
        </summary>
        <div class="cert__body">
          <p class="cert__desc">${esc(c.description)}</p>
          ${c.credentialId ? `<span class="cert__cred">Credential ID: ${esc(c.credentialId)}</span>` : ''}
          ${(c.topics && c.topics.length) ? `<div class="chips">${c.topics.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>` : ''}
          <div class="cert__actions">
            ${c.verifyUrl ? `<a class="btn btn--primary btn--sm" href="${esc(c.verifyUrl)}" target="_blank" rel="noopener">Verify on Coursera<svg class="icon icon--sm"><use href="#i-arrow"/></svg></a>` : ''}
            ${c.pdfUrl ? `<a class="btn btn--neutral btn--sm" href="${esc(c.pdfUrl)}" target="_blank" rel="noopener"><svg class="icon icon--sm"><use href="#i-download"/></svg>View PDF</a>` : ''}
          </div>
        </div>
      </details>
    `).join('');

    $('#acad-eyebrow').textContent = academics.eyebrow || 'Education & Background';
    $('#acad-title').innerHTML = `${esc(academics.titleLine1)}<br /><span class="dim">${esc(academics.titleLine2)}</span>`;
    $('#acad-lede').textContent = academics.lede || '';
    $('#acad-grid').innerHTML = `
      <article class="acad-card reveal${isLivePreview ? ' in' : ''}">
        <div class="acad-header">
          <span class="status">${esc(academics.expectedGrad || '')}</span>
          <h3>${esc(academics.degree)}</h3>
          <p>${esc(academics.institution)}</p>
        </div>
        <div class="acad-metrics">
          ${(academics.metrics || []).map((m) => `
            <div class="metric-box">
              <b>${esc(m.value)}</b>
              <span>${esc(m.label)}</span>
            </div>
          `).join('')}
        </div>
        <p class="acad-bio">${esc(academics.bio)}</p>
      </article>
      <article class="acad-card acad-card--accent reveal${isLivePreview ? ' in' : ''}">
        <div class="acad-header">
          <h3>${esc(academics.honorsTitle || 'Honors & Resume')}</h3>
          <p>${esc(academics.honorsSubtitle || '')}</p>
        </div>
        <ul class="honors-list">
          ${(academics.honors || []).map((h) => `<li><svg class="icon icon--sm"><use href="#i-award"/></svg><span>${esc(h)}</span></li>`).join('')}
        </ul>
        <div>
          <span class="acad-tools-label">Tools used</span>
          <div class="chips">${(academics.toolsUsed || []).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
        </div>
        <div class="project__actions">
          <a class="btn btn--primary btn--sm" href="${esc(resumeHref)}" target="_blank" rel="noopener"><svg class="icon icon--sm"><use href="#i-download"/></svg>Download Resume PDF</a>
        </div>
      </article>
    `;

    $('#roadmap-eyebrow').textContent = roadmapSection.eyebrow || 'Roadmap (not started)';
    $('#roadmap-title').innerHTML = `${esc(roadmapSection.titleLine1)}<br /><span class="dim">${esc(roadmapSection.titleLine2)}</span>`;
    $('#roadmap-lede').textContent = roadmapSection.lede || '';
    $('#roadmap-grid').innerHTML = roadmap.map((col) => `
      <div class="col ${col.highlight ? 'col--now' : ''} reveal${isLivePreview ? ' in' : ''}">
        <h3>${esc(col.title)} <span>${esc(col.subtitle || '')}</span></h3>
        ${(col.items || []).map((it) => `
          <div class="item">
            <b>${esc(it.title)}</b>
            <p>${esc(it.description)}</p>
          </div>
        `).join('')}
      </div>
    `).join('');

    $('#contact-heading').innerHTML = `${esc(contact.headingLine1)}<br /><span class="dim">${esc(contact.headingLine2)}</span>`;
    $('#contact-subtitle').textContent = contact.subtitle || '';
    $('#footer-left').textContent = profile.footerLeft || '';
    $('#footer-right').textContent = profile.footerRight || '';

    renderCustomWidgets(customWidgets);

    const copyBtn = $('#copy-email');
    copyBtn.onclick = async () => {
      try { await navigator.clipboard.writeText(profile.email || ''); } catch (_) {}
      const label = $('span', copyBtn);
      label.textContent = 'Copied';
      setTimeout(() => { label.textContent = 'Copy email'; }, 1600);
    };

    initRevealAndSpy(isLivePreview);
    initTerminal(hero.terminalCommands || []);
    initNowRotator(hero.learningNowItems || []);
    initDemos();
    initTilt();
  }

  function initRevealAndSpy(isLivePreview) {
    if (isLivePreview) {
      $$('.reveal').forEach((el) => el.classList.add('in'));
    } else {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { threshold: 0.1, rootMargin: '0px 0px -4% 0px' });
      $$('.reveal').forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    const links = $$('.nav__links a');
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['skills', 'projects', 'certificates', 'academics', 'learning'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    cleanups.push(() => spy.disconnect());
  }

  function initTerminal(commands) {
    const term = $('#term');
    term.innerHTML = '';
    if (!commands.length) return;
    const line = (html, cls = '') => {
      const d = document.createElement('div');
      d.className = 'term__line ' + cls;
      d.innerHTML = html;
      term.appendChild(d);
      while (term.children.length > 9) term.removeChild(term.firstChild);
      return d;
    };
    if (reduce) {
      commands.forEach(({ cmd, out }) => {
        line('<span class="p">$</span> ' + esc(cmd));
        if (out) line(esc(out), 'out');
      });
      return;
    }
    let alive = true;
    cleanups.push(() => { alive = false; });
    (async function run() {
      while (alive) {
        for (const { cmd, out } of commands) {
          if (!alive) return;
          const d = line('<span class="p">$</span> <span class="t"></span><span class="caret"></span>');
          const t = $('.t', d);
          for (const ch of (cmd || '')) {
            if (!alive) return;
            t.textContent += ch;
            await sleep(24 + Math.random() * 30);
          }
          await sleep(340);
          if (!alive) return;
          const caret = $('.caret', d);
          if (caret) caret.remove();
          if (out) line(esc(out), 'out ok');
          await sleep(1250);
        }
        await sleep(1600);
        if (!alive) return;
        term.innerHTML = '';
      }
    })();
  }

  function initNowRotator(items) {
    const now = $('#now-text');
    if (!items.length) return;
    now.textContent = items[0];
    if (reduce || items.length < 2) return;
    let n = 0;
    now.style.transition = 'opacity .35s';
    const timer = setInterval(() => {
      now.style.opacity = 0;
      setTimeout(() => {
        n = (n + 1) % items.length;
        now.textContent = items[n];
        now.style.opacity = 1;
      }, 360);
    }, 4200);
    cleanups.push(() => clearInterval(timer));
  }

  function initDemos() {
    const memBox = $('#viz-mem');
    if (memBox) {
      const rows = $$('.cellrow', memBox);
      if (reduce) rows.forEach((r, i) => r.classList.add('on', 'set', i === 0 ? 'p' : 'x'));
      else whenVisible(memBox, () => {
        let on = true;
        (async function loop() {
          while (on) {
            rows.forEach((r) => r.classList.remove('on', 'set', 'p'));
            await sleep(800); if (!on) return;
            rows.forEach((r) => r.classList.add('on'));
            if (rows[0]) rows[0].classList.add('p');
            for (const r of rows) { await sleep(600); if (!on) return; r.classList.add('set'); }
            await sleep(1600); if (!on) return;
            rows.forEach((r) => r.classList.remove('set', 'on', 'p'));
            await sleep(800);
          }
        })();
        return () => { on = false; };
      });
    }

    const waveBox = $('#viz-wave');
    if (waveBox) {
      const head = $('.wave__head', waveBox);
      const U = 16, W = 440, L = 34, uw = (W - L - 6) / U, H = 16;
      const clk = Array.from({ length: U }, (_, t) => t % 2);
      const a = [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0];
      const b = [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1];
      const y = a.map((v, i) => v & b[i]);
      const sigs = [['clk', clk, ''], ['a', a, ''], ['b', b, ''], ['y', y, 'y']];
      const ROW = 38;
      let g = '';
      for (let t = 0; t <= U; t += 2) g += `<line class="grid" x1="${L + t * uw}" x2="${L + t * uw}" y1="0" y2="${sigs.length * ROW}"/>`;
      sigs.forEach(([name, s, cls], r) => {
        const y0 = r * ROW + 6, lv = (v) => (v ? y0 : y0 + H);
        let d = `M${L} ${lv(s[0])}`;
        for (let t = 0; t < U; t++) {
          d += ` H${(L + (t + 1) * uw).toFixed(1)}`;
          if (t + 1 < U && s[t + 1] !== s[t]) d += ` V${lv(s[t + 1])}`;
        }
        g += `<text x="0" y="${y0 + 13}">${name}</text><path class="sig ${cls}" d="${d}"/>`;
      });
      waveBox.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 ${W} ${sigs.length * ROW}" aria-hidden="true">${g}</svg>`);
      const fit = () => {
        const svg = $('svg', waveBox);
        if (!svg) return;
        const w = svg.getBoundingClientRect().width;
        head.style.left = 16 + (L / W) * w + 'px';
        head.style.setProperty('--sweep', (w * ((W - L - 6) / W)) + 'px');
      };
      fit();
      addEventListener('resize', fit);
      cleanups.push(() => removeEventListener('resize', fit));
      setTimeout(fit, 400);
      if (reduce) head.style.display = 'none';
    }

    const barsBox = $('#viz-bars');
    if (barsBox) {
      const N = 16;
      for (let i = 0; i < N; i++) barsBox.appendChild(document.createElement('i'));
      const bars = [...barsBox.children];
      const shuffled = () => {
        const arr = Array.from({ length: N }, (_, i) => i + 1);
        for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
        return arr;
      };
      function* insertion(arr) {
        const a = arr.slice(); yield { a: a.slice(), cmp: [], done: 1 };
        for (let i = 1; i < a.length; i++) {
          for (let j = i; j > 0; j--) {
            yield { a: a.slice(), cmp: [j - 1, j], done: i };
            if (a[j - 1] > a[j]) { [a[j - 1], a[j]] = [a[j], a[j - 1]]; yield { a: a.slice(), cmp: [j - 1, j], done: i }; } else break;
          }
        }
        yield { a, cmp: [], done: N };
      }
      const draw = ({ a, cmp, done }) => bars.forEach((b, i) => {
        b.style.height = (10 + (a[i] / N) * 90) + '%';
        b.className = cmp.includes(i) ? 'cmp' : (i < done ? 'done' : '');
      });
      if (reduce) draw({ a: Array.from({ length: N }, (_, i) => i + 1), cmp: [], done: N });
      else whenVisible(barsBox, () => {
        let on = true;
        (async function loop() {
          while (on) {
            for (const f of insertion(shuffled())) { if (!on) return; draw(f); await sleep(85); }
            await sleep(1600);
          }
        })();
        return () => { on = false; };
      });
    }

    const htopBox = $('#viz-htop');
    if (htopBox) {
      const rows = $$('.htop__row', htopBox);
      const tick = () => rows.forEach((r) => {
        const v = Math.round(8 + Math.random() * 82);
        $('i', r).style.width = v + '%';
        $('b', r).textContent = v + '%';
      });
      tick();
      if (!reduce) whenVisible(htopBox, () => { const t = setInterval(tick, 1300); return () => clearInterval(t); });
    }

    const fsmBox = $('#viz-fsm');
    if (fsmBox) {
      const nodes = $$('.fsm__node', fsmBox);
      if (!reduce && nodes.length) {
        let idx = 0;
        whenVisible(fsmBox, () => {
          const t = setInterval(() => {
            idx = (idx + 1) % nodes.length;
            nodes.forEach((n, i) => n.classList.toggle('active', i === idx));
          }, 1200);
          return () => clearInterval(t);
        });
      }
    }

    const tlBox = $('#viz-tl');
    if (tlBox) {
      const head = $('.tl__head', tlBox);
      const fit = () => {
        const w = tlBox.getBoundingClientRect().width;
        head.style.setProperty('--run', Math.max(80, w - 16 * 2 - 34 - 2) + 'px');
      };
      fit();
      addEventListener('resize', fit);
      cleanups.push(() => removeEventListener('resize', fit));
      setTimeout(fit, 400);
      if (reduce) head.style.display = 'none';
    }
  }

  function initTilt() {
    if (reduce) return;
    $$('[data-tilt]').forEach((wrap) => {
      const f = $('.project__frame', wrap);
      if (!f) return;
      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        f.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) scale(1.01)`;
      });
      wrap.addEventListener('pointerleave', () => { f.style.transform = ''; });
    });
  }

  // Initial render
  const isIframe = window.self !== window.top;
  renderAll(window.PortfolioStore.load(), isIframe);

  // Live cross-tab sync via localStorage
  window.addEventListener('storage', (e) => {
    if (e.key === window.PortfolioStore.STORAGE_KEY) {
      renderAll(window.PortfolioStore.load(), isIframe);
    }
  });

  // Instant side-by-side live preview via postMessage from admin.html (preserves scroll!)
  window.addEventListener('message', (e) => {
    if (!e.data || e.data.type !== 'PORTFOLIO_LIVE_PREVIEW') return;
    if (e.data.data) {
      renderAll(e.data.data, true);
    }
    if (e.data.scrollTo) {
      const target = document.getElementById(e.data.scrollTo);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
})();

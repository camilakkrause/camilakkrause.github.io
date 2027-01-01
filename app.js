/* ==========================================================================
   App logic: routing, bilingual toggle, light/dark mode, filtering,
   clipboard copy, and subtle interactive hero interference canvas.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  const VALID_TABS = ["home", "research", "projects", "playground", "cv"];

  function detectBrowserLang() {
    const raw = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    return /^pt\b/i.test(raw) ? "pt" : "en";
  }

  const state = {
    lang: readStorage("ckk_lang", detectBrowserLang()),
    theme: readStorage("ckk_theme", "light"),
    tab: readTabFromHash(),
    pgFilter: "all",
    fred: "hidden"
  };

  if (state.lang !== "en" && state.lang !== "pt") state.lang = detectBrowserLang();
  if (state.theme !== "light" && state.theme !== "dark") state.theme = "light";

  let waveRAF = null;
  let waveCleanup = null;
  let fredRAF = null;
  let fredEl = null;

  const FRED_SVG = `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="fredBodyGrad" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="72%" stop-color="#F6F7FA"/>
          <stop offset="100%" stop-color="#DFE4EC"/>
        </radialGradient>
        <clipPath id="fredClip">
          <circle cx="50" cy="52" r="36"/>
        </clipPath>
      </defs>
      <!-- Horns -->
      <path d="M31 24 C25 14 27 8 34 11 C36 16 38 19 40 22 Z" fill="#E8D7B9" stroke="#C6B18E" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M69 24 C75 14 73 8 66 11 C64 16 62 19 60 22 Z" fill="#E8D7B9" stroke="#C6B18E" stroke-width="1.4" stroke-linejoin="round"/>
      <!-- Floppy ears -->
      <ellipse cx="16" cy="40" rx="9" ry="5.5" transform="rotate(-24 16 40)" fill="#F3F5F8" stroke="#D1D7E2" stroke-width="1.5"/>
      <ellipse cx="16" cy="40" rx="5.5" ry="2.8" transform="rotate(-24 16 40)" fill="#F5A9B8" opacity="0.65"/>
      <ellipse cx="84" cy="40" rx="9" ry="5.5" transform="rotate(24 84 40)" fill="#F3F5F8" stroke="#D1D7E2" stroke-width="1.5"/>
      <ellipse cx="84" cy="40" rx="5.5" ry="2.8" transform="rotate(24 84 40)" fill="#F5A9B8" opacity="0.65"/>
      <!-- Tiny hooves -->
      <ellipse cx="38" cy="87" rx="5.5" ry="4" fill="#323846"/>
      <ellipse cx="62" cy="87" rx="5.5" ry="4" fill="#323846"/>
      <!-- Spherical body -->
      <circle cx="50" cy="52" r="36" fill="url(#fredBodyGrad)" stroke="#CBD2DF" stroke-width="1.8"/>
      <!-- Cow spots clipped to sphere -->
      <g clip-path="url(#fredClip)" fill="#242936">
        <path d="M12 52 C22 46 31 54 27 66 C23 75 12 72 10 62 Z"/>
        <path d="M68 20 C80 22 88 33 82 42 C76 47 64 41 64 31 C64 25 65 21 68 20 Z"/>
        <ellipse cx="76" cy="70" rx="11" ry="8" transform="rotate(-20 76 70)"/>
        <ellipse cx="44" cy="24" rx="7.5" ry="4.8" transform="rotate(-12 44 24)"/>
      </g>
      <!-- Eyes -->
      <circle cx="38" cy="46" r="3.4" fill="#181C24"/>
      <circle cx="62" cy="46" r="3.4" fill="#181C24"/>
      <circle cx="37" cy="44.8" r="1.1" fill="#FFFFFF"/>
      <circle cx="61" cy="44.8" r="1.1" fill="#FFFFFF"/>
      <!-- Pink muzzle -->
      <ellipse cx="50" cy="60" rx="14.5" ry="10.2" fill="#F5A9B8" stroke="#E08FA0" stroke-width="1.3"/>
      <ellipse cx="44.5" cy="58.5" rx="1.9" ry="2.5" fill="#9E5666"/>
      <ellipse cx="55.5" cy="58.5" rx="1.9" ry="2.5" fill="#9E5666"/>
      <path d="M45.5 64.5 Q50 68.2 54.5 64.5" fill="none" stroke="#9E5666" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Specular puff highlight -->
      <ellipse cx="36" cy="30" rx="8" ry="4" transform="rotate(-28 36 30)" fill="#FFFFFF" opacity="0.65"/>
    </svg>
  `;

  const appEl = document.getElementById("app");
  const navEl = document.getElementById("tabNav");
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const footerLoc = document.getElementById("footerLoc");
  const footerLinks = document.getElementById("footerLinks");

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function readTabFromHash() {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    return VALID_TABS.includes(hash) ? hash : "home";
  }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    writeStorage("ckk_theme", theme);
  }

  function setLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    langToggle.textContent = lang === "en" ? "PT" : "EN";
    writeStorage("ckk_lang", lang);
    render();
  }

  function setTab(tab, updateHash) {
    if (!VALID_TABS.includes(tab)) tab = "home";
    state.tab = tab;
    if (updateHash && window.location.hash !== "#" + tab) {
      history.pushState(null, "", "#" + tab);
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderProfileLinks(className, showArrow) {
    return DATA.profile.links
      .map(
        (link) =>
          `<a class="${className}" href="${link.url}" target="_blank" rel="noopener">${link.label}${
            showArrow ? ' <span class="ext" aria-hidden="true">↗</span>' : ""
          }</a>`
      )
      .join("");
  }

  function renderNav(t) {
    navEl.innerHTML = t.nav
      .map(
        (item) =>
          `<button class="tab-btn${state.tab === item.id ? " active" : ""}" type="button" data-tab="${item.id}" aria-current="${
            state.tab === item.id ? "page" : "false"
          }">${item.label}</button>`
      )
      .join("");

    navEl.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.tab, true));
    });
  }

  function renderHome(t) {
    const h = t.home;
    return `
      <div class="view-panel">
        <section class="hero-card" id="heroCard">
          <canvas id="waveCanvas" aria-hidden="true"></canvas>
          <div class="hero-content">
            <h1 class="hero-title">Camila Kleinschmitt <em>Krause</em></h1>
            <p class="hero-bio">${h.bio1}</p>
            <p class="hero-bio secondary">${h.bio2}</p>
            <div class="hero-links">
              ${renderProfileLinks("link-pill", true)}
            </div>
          </div>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2>${h.highlightsTitle}</h2>
          </div>
          <div class="cards-grid-3">
            ${h.highlights
              .map(
                (item) => `
              <button class="card card-btn" type="button" data-goto="${item.targetTab}">
                <div>
                  <div class="card-top">
                    <span>${item.category}</span>
                    <span class="card-year">${item.year}</span>
                  </div>
                  <h3>${item.title}</h3>
                  <p>${item.description}</p>
                </div>
                <div class="card-foot">
                  <span>${item.footer}</span>
                  <span class="arrow" aria-hidden="true">→</span>
                </div>
              </button>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderResearch(t) {
    const r = t.research;
    return `
      <div class="view-panel">
        <div class="page-header">
          <h1 class="page-title">${r.title}</h1>
          <p class="page-subtitle">${r.subtitle}</p>
        </div>

        <section>
          <div class="section-head">
            <h2>${r.projectsTitle}</h2>
          </div>
          <div class="research-stack">
            ${r.projects
              .map(
                (p) => `
              <article class="card research-card">
                <div class="research-card-head">
                  <div class="research-badges">
                    <span class="status-pill${p.upcoming ? " upcoming" : ""}">${p.status}</span>
                  </div>
                  <span class="research-period">${p.period}</span>
                </div>
                <h3>${p.title}</h3>
                <div class="research-meta">${p.meta}</div>
                <p>${p.description}</p>
                <div class="card-tags">
                  ${p.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
                </div>
              </article>`
              )
              .join("")}
          </div>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2>${r.conferencesTitle}</h2>
          </div>
          <ul class="editorial-list">
            ${r.conferences
              .map(
                (c) => `
              <li>
                <span class="el-year">${c.year}</span>
                <div>
                  <div class="el-title">${c.title}</div>
                  <div class="el-desc">${c.detail}</div>
                </div>
                <span class="el-tag">${c.type}</span>
              </li>`
              )
              .join("")}
          </ul>
        </section>

        <section class="pre-uni-section" aria-label="${r.preUni.title}">
          <div class="pre-uni-head">
            <h2>${r.preUni.title}</h2>
            <p>${r.preUni.subtitle}</p>
          </div>
          <div class="pre-uni-grid">
            ${r.preUni.cards
              .map(
                (card) => `
              <article class="pre-uni-card${card.full ? " full" : ""}">
                <div class="sub-meta">${card.meta}</div>
                <h3>${card.title}</h3>
                <p>${card.text}</p>
              </article>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderProjects(t) {
    const p = t.projects;
    return `
      <div class="view-panel">
        <div class="page-header">
          <h1 class="page-title">${p.title}</h1>
          <p class="page-subtitle">${p.subtitle}</p>
        </div>

        <div class="projects-stack">
          ${p.items
            .map(
              (item, idx) => `
            <article class="card project-card">
              <div class="project-card-top">
                <div>
                  <h3>${item.name}</h3>
                </div>
                <a class="project-repo-link" href="${item.url}" target="_blank" rel="noopener">${p.viewRepo}</a>
              </div>
              <p class="project-summary">${item.summary}</p>
              ${
                item.install
                  ? `<div class="install-box">
                      <span>${item.install}</span>
                      <button class="copy-btn" type="button" data-copy="${item.install}" data-idx="${idx}">${p.copyLabel}</button>
                    </div>`
                  : ""
              }
              <ul class="project-highlights">
                ${item.highlights.map((hl) => `<li>${hl}</li>`).join("")}
              </ul>
              <div class="card-tags">
                ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              </div>
            </article>`
            )
            .join("")}
        </div>

        <section class="github-cta">
          <div>
            <h3>${p.ctaTitle}</h3>
            <p>${p.ctaText}</p>
          </div>
          <a class="primary-link" href="${DATA.profile.githubRepos}" target="_blank" rel="noopener">${p.ctaBtn}</a>
        </section>
      </div>
    `;
  }

  function resolvePlaygroundUrl(url) {
    if (window.location.protocol === "file:" && url.endsWith("/")) {
      return url + "index.html";
    }
    return url;
  }

  function renderPlayground(t) {
    const pg = t.playground;
    const counts = {
      all: pg.items.length,
      explanations: pg.items.filter((i) => i.category === "explanations").length,
      tools: pg.items.filter((i) => i.category === "tools").length,
      interactive: pg.items.filter((i) => i.category === "interactive").length
    };
    const visible =
      state.pgFilter === "all"
        ? pg.items
        : pg.items.filter((i) => i.category === state.pgFilter);

    return `
      <div class="view-panel">
        <div class="page-header">
          <h1 class="page-title">${pg.title}</h1>
          <div class="playground-intro-row">
            <p class="page-subtitle">${pg.subtitle}</p>
            <div class="fred-anchor" id="fredAnchor">
              ${
                state.fred === "revealed"
                  ? `<div class="fred-popup" role="status">${pg.fredPopup}</div>
                     <button class="fred-btn is-fred" id="fredBtn" type="button" aria-label="Fred">${FRED_SVG}</button>`
                  : state.fred === "bouncing"
                  ? `<button class="fred-btn is-gone" id="fredBtn" type="button" aria-hidden="true" tabindex="-1"></button>`
                  : `<button class="fred-btn is-orb" id="fredBtn" type="button" aria-label="${pg.fredAria}"></button>`
              }
            </div>
          </div>
        </div>

        <div class="filter-bar" role="group" aria-label="Filter experiments by category">
          ${pg.filters
            .map(
              (f) => `
            <button class="filter-btn${state.pgFilter === f.id ? " active" : ""}" type="button" data-filter="${f.id}">
              ${f.label}<span class="filter-count">${counts[f.id]}</span>
            </button>`
            )
            .join("")}
        </div>

        <div class="playground-grid">
          ${visible
            .map(
              (item) => `
            <a class="card card-link" href="${resolvePlaygroundUrl(item.url)}" target="_blank" rel="noopener">
              <div>
                <div class="card-top">
                  <span class="pg-emoji" aria-hidden="true">${item.emoji}</span>
                  <span class="pg-badges">
                    ${item.lang ? `<span class="lang-chip">${item.lang}</span>` : ""}
                    <span>${pg.catLabels[item.category]}</span>
                  </span>
                </div>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
              </div>
              <div class="pg-card-arrow" aria-hidden="true">↗</div>
            </a>`
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function renderCV(t) {
    const cv = t.cv;
    const confs = t.research.conferences;
    return `
      <div class="view-panel">
        <section class="cv-header-card">
          <div>
            <h1 class="cv-name">${DATA.profile.name}</h1>
            <p class="cv-affil">${cv.affil}</p>
            <div class="cv-langs">${cv.langs}</div>
          </div>
          <div class="cv-profile-links">
            ${renderProfileLinks("link-pill", true)}
          </div>
        </section>

        <section>
          <div class="section-head">
            <h2>${cv.educationTitle}</h2>
          </div>
          <ul class="editorial-list">
            ${cv.education
              .map(
                (e) => `
              <li>
                <span class="el-year">${e.year}</span>
                <div>
                  <div class="el-title">${e.title}</div>
                  <div class="el-desc">${e.desc}</div>
                </div>
                <span class="el-tag">${e.tag}</span>
              </li>`
              )
              .join("")}
          </ul>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2>${cv.experienceTitle}</h2>
          </div>
          <ul class="editorial-list">
            ${cv.experience
              .map(
                (e) => `
              <li>
                <span class="el-year">${e.year}</span>
                <div>
                  <div class="el-title">${e.title}</div>
                  <div class="el-desc">${e.desc}</div>
                </div>
                <span class="el-tag">${e.tag}</span>
              </li>`
              )
              .join("")}
          </ul>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2>${cv.publicationsTitle}</h2>
          </div>
          <ul class="editorial-list">
            ${cv.publications
              .map(
                (p) => `
              <li>
                <span class="el-year">${p.year}</span>
                <div>
                  <div class="el-title">${p.title}</div>
                  <div class="el-desc">${p.desc}</div>
                </div>
                <span class="el-tag">${p.tag}</span>
              </li>`
              )
              .join("")}
          </ul>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2>${cv.presentationsTitle}</h2>
          </div>
          <ul class="editorial-list">
            ${confs
              .map(
                (c) => `
              <li>
                <span class="el-year">${c.year}</span>
                <div>
                  <div class="el-title">${c.title}</div>
                  <div class="el-desc">${c.detail}</div>
                </div>
                <span class="el-tag">${c.type}</span>
              </li>`
              )
              .join("")}
          </ul>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2>${cv.skillsTitle}</h2>
          </div>
          <div class="skills-grid">
            ${cv.skills
              .map(
                (group) => `
              <div class="skill-box">
                <h3>${group.title}</h3>
                <div class="skill-tags">
                  ${group.items.map((item) => `<span class="tag">${item}</span>`).join("")}
                </div>
              </div>`
              )
              .join("")}
          </div>
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2>${cv.outreachTitle}</h2>
          </div>
          <ul class="simple-list">
            ${cv.outreach
              .map(
                (item) => `
              <li>
                <span class="el-year">${item.year}</span>
                <span>${item.text}</span>
              </li>`
              )
              .join("")}
          </ul>
        </section>

        <section class="pre-uni-section" aria-label="${cv.preUni.title}">
          <div class="pre-uni-head">
            <h2>${cv.preUni.title}</h2>
            <p>${cv.preUni.subtitle}</p>
          </div>

          <div class="pre-uni-grid">
            <div class="pre-uni-card full">
              <div class="sub-meta">${cv.preUni.highSchoolTitle}</div>
              <p>${cv.preUni.highSchoolText}</p>
            </div>

            <div class="pre-uni-card">
              <div class="sub-meta">${cv.preUni.commTitle}</div>
              <ul class="olympiad-group" style="list-style:none;display:flex;flex-direction:column;gap:0.65rem;font-size:0.88rem;color:var(--muted);">
                ${cv.preUni.commItems.map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>

            <div class="pre-uni-card">
              <div class="sub-meta">${cv.preUni.fairsTitle}</div>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:0.55rem;font-size:0.88rem;color:var(--muted);">
                ${cv.preUni.fairsItems.map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>

            <div class="pre-uni-card full">
              <div class="sub-meta">${cv.preUni.olympiadsTitle}</div>
              <div class="olympiad-cols">
                <div class="olympiad-group">
                  <h4>${cv.preUni.olympiadsIntlTitle}</h4>
                  <ul>
                    ${cv.preUni.olympiadsIntl.map((item) => `<li>${item}</li>`).join("")}
                  </ul>
                </div>
                <div class="olympiad-group">
                  <h4>${cv.preUni.olympiadsNatTitle}</h4>
                  <ul>
                    ${cv.preUni.olympiadsNat.map((item) => `<li>${item}</li>`).join("")}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function stopWave() {
    if (waveRAF !== null) {
      cancelAnimationFrame(waveRAF);
      waveRAF = null;
    }
    if (waveCleanup) {
      waveCleanup();
      waveCleanup = null;
    }
  }

  function initWaveCanvas() {
    stopWave();
    const canvas = document.getElementById("waveCanvas");
    const heroCard = document.getElementById("heroCard");
    if (!canvas || !heroCard) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = 0.78;
    let pointerY = 0.5;
    let targetX = 0.78;
    let targetY = 0.5;
    let phase = 0;

    function resize() {
      const rect = heroCard.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e) {
      const rect = heroCard.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / Math.max(1, rect.width);
      targetY = (e.clientY - rect.top) / Math.max(1, rect.height);
    }

    function onLeave() {
      targetX = 0.78;
      targetY = 0.5;
    }

    function drawWave(color, amp, freq, speed, offset, verticalShift, lineWidth) {
      ctx.beginPath();
      const baseY = height * (0.52 + verticalShift) + (pointerY - 0.5) * 18;
      const center = 0.77 + (pointerX - 0.5) * 0.24;
      for (let x = 0; x <= width; x += 6) {
        const nx = x / Math.max(1, width);
        const envelope = Math.exp(-Math.pow((nx - center) / 0.42, 2));
        const y =
          baseY +
          Math.sin(nx * freq + phase * speed + offset) *
            amp *
            (0.14 + 0.86 * envelope);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function drawFrame() {
      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;
      if (!prefersReduced) phase += 0.014;
      ctx.clearRect(0, 0, width, height);

      const cs = getComputedStyle(document.documentElement);
      drawWave(cs.getPropertyValue("--wave-a").trim(), 36, 13.5, 1.0, 0.0, -0.05, 1.4);
      drawWave(cs.getPropertyValue("--wave-b").trim(), 28, 18.0, -0.78, 1.35, 0.03, 1.35);
      drawWave(cs.getPropertyValue("--wave-c").trim(), 20, 23.0, 0.56, 2.7, 0.1, 1.15);

      if (!prefersReduced) {
        waveRAF = requestAnimationFrame(drawFrame);
      }
    }

    resize();
    heroCard.addEventListener("pointermove", onMove);
    heroCard.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    drawFrame();

    waveCleanup = function () {
      heroCard.removeEventListener("pointermove", onMove);
      heroCard.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }

  function stopFred() {
    if (fredRAF !== null) {
      cancelAnimationFrame(fredRAF);
      fredRAF = null;
    }
    if (fredEl) {
      fredEl.remove();
      fredEl = null;
    }
    state.fred = "hidden";
  }

  function launchFred(startRect) {
    stopFred();
    state.fred = "bouncing";

    const btn = document.createElement("button");
    btn.className = "fred-bouncer";
    btn.type = "button";
    btn.setAttribute("aria-label", "Fred");
    btn.innerHTML = FRED_SVG;
    document.body.appendChild(btn);
    fredEl = btn;

    const size = 64;
    let x = startRect.left + (startRect.width - size) / 2;
    let y = startRect.top + (startRect.height - size) / 2;
    let vx = -310 - Math.random() * 140;
    let vy = -260 - Math.random() * 90;
    let angle = 0;
    let vr = -220;

    // Puffy squash & stretch spring state
    let sx = 1.24;
    let sy = 0.78;
    let svx = 0;
    let svy = 0;

    const gravity = 980;
    const floorBounce = 0.86;
    const wallBounce = 0.92;
    let lastTime = performance.now();

    function squash(ix, iy) {
      sx = ix;
      sy = iy;
      svx = 0;
      svy = 0;
    }

    btn.addEventListener("click", () => {
      vx = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 240);
      vy = -520 - Math.random() * 160;
      vr = (Math.random() - 0.5) * 620;
      squash(0.74, 1.3);
    });

    function step(now) {
      if (!fredEl) return;
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      vy += gravity * dt;
      vx *= Math.pow(0.992, dt * 60);
      x += vx * dt;
      y += vy * dt;
      angle += vr * dt;

      const maxX = Math.max(0, window.innerWidth - size);
      const maxY = Math.max(0, window.innerHeight - size);

      if (x <= 0) {
        x = 0;
        vx = Math.abs(vx) * wallBounce;
        vr = -vr * 0.82 + vy * 0.25;
        squash(0.76, 1.26);
      } else if (x >= maxX) {
        x = maxX;
        vx = -Math.abs(vx) * wallBounce;
        vr = -vr * 0.82 - vy * 0.25;
        squash(0.76, 1.26);
      }

      if (y <= 0) {
        y = 0;
        vy = Math.abs(vy) * wallBounce;
        squash(1.26, 0.76);
      } else if (y >= maxY) {
        y = maxY;
        if (Math.abs(vy) < 150) {
          vy = -420 - Math.random() * 120;
          vx += (Math.random() - 0.5) * 180;
          vr = vx * 0.9;
        } else {
          vy = -Math.abs(vy) * floorBounce;
          vr = vx * 0.85;
        }
        squash(1.32, 0.72);
      }

      // Recover squash-and-stretch with damped spring
      const k = 220;
      const damp = 14;
      svx += ((1 - sx) * k - svx * damp) * dt;
      svy += ((1 - sy) * k - svy * damp) * dt;
      sx += svx * dt;
      sy += svy * dt;

      btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)}) rotate(${angle.toFixed(1)}deg)`;
      fredRAF = requestAnimationFrame(step);
    }

    btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    fredRAF = requestAnimationFrame(step);
  }

  function bindViewEvents(t) {
    appEl.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.goto, true));
    });

    appEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pgFilter = btn.dataset.filter;
        render();
      });
    });

    const fredBtn = document.getElementById("fredBtn");
    if (fredBtn) {
      fredBtn.addEventListener("click", () => {
        if (state.fred === "hidden") {
          state.fred = "revealed";
          render();
        } else if (state.fred === "revealed") {
          const rect = fredBtn.getBoundingClientRect();
          state.fred = "bouncing";
          const anchor = document.getElementById("fredAnchor");
          if (anchor) {
            anchor.innerHTML = `<button class="fred-btn is-gone" id="fredBtn" type="button" aria-hidden="true" tabindex="-1"></button>`;
          }
          launchFred(rect);
        }
      });
    }

    appEl.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.dataset.copy;
        const done = () => {
          btn.textContent = t.projects.copiedLabel;
          btn.classList.add("copied");
          setTimeout(() => {
            btn.textContent = t.projects.copyLabel;
            btn.classList.remove("copied");
          }, 1600);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
        } else {
          fallbackCopy(text, done);
        }
      });
    });
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      cb();
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function render() {
    const t = DATA[state.lang];
    document.title = t.metaTitle;
    footerLoc.textContent = t.footerLoc;
    footerLinks.innerHTML = renderProfileLinks("footer-link", false);
    renderNav(t);

    stopWave();
    if (state.tab !== "playground") {
      stopFred();
    }

    switch (state.tab) {
      case "research":
        appEl.innerHTML = renderResearch(t);
        break;
      case "projects":
        appEl.innerHTML = renderProjects(t);
        break;
      case "playground":
        appEl.innerHTML = renderPlayground(t);
        break;
      case "cv":
        appEl.innerHTML = renderCV(t);
        break;
      case "home":
      default:
        appEl.innerHTML = renderHome(t);
        initWaveCanvas();
        break;
    }

    bindViewEvents(t);
  }

  // Global event listeners
  langToggle.addEventListener("click", () => setLang(state.lang === "en" ? "pt" : "en"));
  themeToggle.addEventListener("click", () => setTheme(state.theme === "dark" ? "light" : "dark"));

  document.querySelectorAll("[data-route]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      setTab(link.dataset.route, true);
    });
  });

  window.addEventListener("hashchange", () => {
    const next = readTabFromHash();
    if (next !== state.tab) {
      state.tab = next;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.fred === "bouncing") {
      stopFred();
      if (state.tab === "playground") render();
    }
  });

  // DevTools console easter egg
  console.log(
    "%cHey, looks like you're an advanced user 👀",
    "font-family: Georgia, serif; font-size: 16px; font-weight: bold; color: #3B4CCA; padding: 6px 0 2px;"
  );
  console.log(
    "%cNothing fancy under the hood — just plain HTML, CSS, and JS.\n(Psst: there's a quiet little white circle in the Playground.)",
    "font-family: monospace; font-size: 12px; color: #586174; line-height: 1.6;"
  );

  // Boot
  setTheme(state.theme);
  document.documentElement.lang = state.lang;
  langToggle.textContent = state.lang === "en" ? "PT" : "EN";
  render();
})();

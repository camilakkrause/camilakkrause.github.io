/* ==========================================================================
   App logic: routing, bilingual toggle, light/dark mode, filtering,
   clipboard copy, and subtle interactive hero interference canvas.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  const VALID_TABS = ["home", "research", "projects", "playground", "cv"];

  const state = {
    lang: readStorage("ckk_lang", "en"),
    theme: readStorage("ckk_theme", "light"),
    tab: readTabFromHash(),
    pgFilter: "all"
  };

  if (state.lang !== "en" && state.lang !== "pt") state.lang = "en";
  if (state.theme !== "light" && state.theme !== "dark") state.theme = "light";

  let waveRAF = null;
  let waveCleanup = null;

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
          <p class="page-subtitle">${pg.subtitle}</p>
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

  // Boot
  setTheme(state.theme);
  langToggle.textContent = state.lang === "en" ? "PT" : "EN";
  render();
})();

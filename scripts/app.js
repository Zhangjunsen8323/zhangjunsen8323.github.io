(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const state = {
    lang: localStorage.getItem("jz_lang") || "zh",
    theme: localStorage.getItem("jz_theme") || "light"
  };

  function t(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.zh || obj.en || "";
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = state.theme === "dark" ? "Light" : "Dark";
    localStorage.setItem("jz_theme", state.theme);
  }

  function applyLang() {
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = state.lang === "zh" ? "EN" : "中文";
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    localStorage.setItem("jz_lang", state.lang);
  }

  function renderTopAndAbout() {
    const ui = data.ui[state.lang];
    document.querySelectorAll("[data-nav]").forEach((el) => {
      const key = el.getAttribute("data-nav");
      if (ui.nav[key]) el.textContent = ui.nav[key];
    });

    const navResume = document.getElementById("nav-resume");
    if (navResume) {
      if (data.profile.resumePdf) {
        navResume.textContent = ui.navResume;
        navResume.href = data.profile.resumePdf;
        navResume.style.display = "";
      } else {
        navResume.style.display = "none";
      }
    }

    document.getElementById("hero-name").innerHTML = t(data.profile.heroName);

    const paragraphs = data.profile.bio[state.lang] || [];
    document.getElementById("hero-bio").innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join("");

    const resumeLinkHtml = data.profile.resumePdf
      ? `<a class="plink" href="${data.profile.resumePdf}" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5z"/><path d="M4.5 12.5A.5.5 0 0 1 5 12h3a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5m0-2A.5.5 0 0 1 5 10h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5m0-2A.5.5 0 0 1 5 8h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5"/></svg>
        <span>${ui.cvLabel}</span>
      </a>`
      : "";

    const linksEl = document.getElementById("profile-links");
    linksEl.innerHTML = `
      ${resumeLinkHtml}
      <a class="plink" href="mailto:${data.profile.email}">
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z"/></svg>
        <span>${ui.emailLabel}</span>
      </a>
    `;
  }

  function renderDemos() {
    const ui = data.ui[state.lang];
    document.getElementById("sec-demos-title").textContent = ui.secDemosTitle;

    const grid = document.getElementById("demo-grid");
    grid.innerHTML = data.demos
      .map(
        (d) => `
      <article class="demo-card" role="button" tabindex="0" data-demo-id="${d.id}">
        <div class="demo-media">
          <video src="${d.thumbVideo}" poster="${d.poster}" muted loop playsinline autoplay preload="metadata"></video>
        </div>
        <div class="demo-title">${t(d.title)}</div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-demo-id]").forEach((card) => {
      const openDemo = () => {
        const demo = data.demos.find((x) => x.id === card.dataset.demoId);
        if (demo) openModal({ type: "video", title: t(demo.title), subtitle: t(demo.subtitle), src: demo.fullVideo, poster: demo.poster });
      };
      card.addEventListener("click", openDemo);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDemo();
        }
      });
    });
  }

  function renderPublications() {
    const ui = data.ui[state.lang];
    document.getElementById("sec-pub-title").textContent = ui.secPubTitle;

    const list = document.getElementById("pub-list");
    list.innerHTML = data.publications
      .map((p) => {
        // 已公开论文：teaser 缩略图（可点击放大）；未公开论文：仅显示简称占位，不放任何论文图
        const thumbHtml = p.teaser
          ? `<button class="pub-thumb" type="button" data-pub-id="${p.id}" aria-label="${p.short} teaser">
          <img src="${p.teaser.thumb}" alt="${p.teaser.alt}" loading="lazy" />
        </button>`
          : `<div class="pub-thumb is-placeholder" aria-hidden="true"><span>${p.short}</span></div>`;
        const linksHtml = (p.links || []).length
          ? `<p class="pub-links">${p.links
              .map((l) => `<a href="${l.href}" target="_blank" rel="noopener noreferrer">[${l.label}]</a>`)
              .join("")}</p>`
          : "";
        return `
      <li class="pub">
        ${thumbHtml}
        <div class="pub-body">
          <h3 class="pub-title">${p.title}</h3>
          <p class="pub-authors">${p.authors}</p>
          <p class="pub-venue">${p.venue}</p>
          ${linksHtml}
        </div>
      </li>`;
      })
      .join("");

    list.querySelectorAll("[data-pub-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = data.publications.find((x) => x.id === btn.dataset.pubId);
        if (p && p.teaser) openModal({ type: "image", title: p.title, subtitle: p.venue, src: p.teaser.full, alt: p.teaser.alt });
      });
    });
  }

  function renderWork() {
    const ui = data.ui[state.lang];
    document.getElementById("sec-work-title").textContent = ui.secWorkTitle;

    document.getElementById("work-grid").innerHTML = data.work
      .map(
        (w) => `
      <article class="work-card">
        <h3 class="work-title">${t(w.title)}</h3>
        <p class="work-desc">${t(w.desc)}</p>
        <div class="work-meta">${w.meta}</div>
      </article>`
      )
      .join("");
  }

  function renderExperience() {
    const ui = data.ui[state.lang];
    document.getElementById("sec-exp-title").textContent = ui.secExpTitle;
    document.getElementById("exp-list").innerHTML = data.experience
      .map(
        (e) => `
      <li>
        <span class="exp-period">${t(e.period)}</span>
        <span class="exp-detail">${t(e.detail)}</span>
      </li>`
      )
      .join("");
  }

  function openModal(item) {
    const modal = document.getElementById("lightbox-modal");
    document.getElementById("modal-title").textContent = item.title;
    const subEl = document.getElementById("modal-subtitle");
    subEl.textContent = item.subtitle || "";
    subEl.style.display = item.subtitle ? "" : "none";

    const media = document.getElementById("modal-media");
    if (item.type === "video") {
      document.querySelectorAll("#demo-grid video").forEach((v) => v.pause());
      media.innerHTML = `<video src="${item.src}" poster="${item.poster || ""}" preload="auto" autoplay muted loop controls playsinline></video>`;
      const v = media.querySelector("video");
      if (v) v.play().catch(() => {});
    } else {
      media.innerHTML = `<img src="${item.src}" alt="${item.alt || item.title}" />`;
    }
    modal.classList.remove("hidden");
  }

  function closeModal() {
    const modal = document.getElementById("lightbox-modal");
    const vid = modal.querySelector("video");
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
    }
    document.getElementById("modal-media").innerHTML = "";
    modal.classList.add("hidden");
    document.querySelectorAll("#demo-grid video").forEach((v) => v.play().catch(() => {}));
  }

  function renderAll() {
    applyTheme();
    applyLang();
    renderTopAndAbout();
    renderDemos();
    renderPublications();
    renderWork();
    renderExperience();
  }

  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  });

  document.getElementById("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    renderAll();
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("lightbox-modal").addEventListener("click", (e) => {
    if (e.target.id === "lightbox-modal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  renderAll();
})();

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
      navResume.textContent = ui.navResume;
      navResume.href = data.profile.resumePdf;
    }

    document.getElementById("hero-name").innerHTML = t(data.profile.heroName);

    const paragraphs = data.profile.bio[state.lang] || [];
    document.getElementById("hero-bio").innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join("");

    const linksEl = document.getElementById("profile-links");
    linksEl.innerHTML = `
      <a class="plink" href="${data.profile.resumePdf}" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5z"/><path d="M4.5 12.5A.5.5 0 0 1 5 12h3a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5m0-2A.5.5 0 0 1 5 10h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5m0-2A.5.5 0 0 1 5 8h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5"/></svg>
        <span>${ui.cvLabel}</span>
      </a>
      <a class="plink" href="mailto:${data.profile.email}">
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z"/></svg>
        <span>${ui.emailLabel}</span>
      </a>
      <button class="plink" type="button" id="wechat-copy-btn">
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M11.176 14.429c-2.665 0-4.826-1.8-4.826-4.018 0-2.22 2.159-4.02 4.824-4.02S16 8.191 16 10.411c0 1.21-.65 2.301-1.666 3.036a.32.32 0 0 0-.12.366l.218.81a.6.6 0 0 1 .029.117.166.166 0 0 1-.162.162.2.2 0 0 1-.092-.03l-1.057-.61a.5.5 0 0 0-.256-.074.5.5 0 0 0-.142.021 5.7 5.7 0 0 1-1.576.22M9.064 9.542a.647.647 0 1 0 .557-1 .645.645 0 0 0-.646.647.6.6 0 0 0 .09.353Zm3.232.001a.646.646 0 1 0 .546-1 .645.645 0 0 0-.644.644.63.63 0 0 0 .098.356"/><path d="M0 6.826c0 1.455.781 2.765 2.001 3.656a.385.385 0 0 1 .143.439l-.161.6-.1.373a.5.5 0 0 0-.032.14.19.19 0 0 0 .193.193q.06 0 .111-.029l1.268-.733a.6.6 0 0 1 .308-.088q.088 0 .171.025a6.8 6.8 0 0 0 1.625.26 4.5 4.5 0 0 1-.177-1.251c0-2.936 2.785-5.02 5.824-5.02l.15.002C10.587 3.429 8.392 2 5.796 2 2.596 2 0 4.16 0 6.826m4.632-1.555a.77.77 0 1 1-1.54 0 .77.77 0 0 1 1.54 0m3.875 0a.77.77 0 1 1-1.54 0 .77.77 0 0 1 1.54 0"/></svg>
        <span id="wechat-label">${ui.wechatLabel}</span>
      </button>
    `;

    document.getElementById("wechat-copy-btn").addEventListener("click", () => {
      const label = document.getElementById("wechat-label");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(data.profile.wechat).catch(() => {});
      }
      label.textContent = data.ui[state.lang].wechatCopied;
      setTimeout(() => {
        const cur = document.getElementById("wechat-label");
        if (cur) cur.textContent = data.ui[state.lang].wechatLabel;
      }, 2200);
    });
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
        if (demo) openModal({ type: "video", title: t(demo.title), subtitle: "", src: demo.fullVideo, poster: demo.poster });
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
        const mediaHtml =
          p.mediaType === "video"
            ? `<video src="${p.mediaSrc}" poster="${p.poster}" muted loop playsinline autoplay preload="metadata"></video>`
            : `<img src="${p.mediaSrc}" alt="${p.title}" loading="lazy" />`;
        return `
      <li class="pub">
        <button class="pub-thumb ${p.mediaType === "video" ? "is-video" : ""}" type="button" data-pub-id="${p.id}">
          ${mediaHtml}
        </button>
        <div class="pub-body">
          <h3 class="pub-title">${p.title}</h3>
          <p class="pub-authors">${p.authors}</p>
          <p class="pub-venue">${p.venue}</p>
        </div>
      </li>`;
      })
      .join("");

    list.querySelectorAll("[data-pub-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = data.publications.find((x) => x.id === btn.dataset.pubId);
        if (p) openModal({ type: p.mediaType, title: p.title, subtitle: p.venue, src: p.mediaSrc, poster: p.poster });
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
      media.innerHTML = `<video src="${item.src}" poster="${item.poster || ""}" autoplay muted loop controls playsinline></video>`;
    } else {
      media.innerHTML = `<img src="${item.src}" alt="${item.title}" />`;
    }
    modal.classList.remove("hidden");
  }

  function closeModal() {
    const modal = document.getElementById("lightbox-modal");
    const vid = modal.querySelector("video");
    if (vid) vid.pause();
    document.getElementById("modal-media").innerHTML = "";
    modal.classList.add("hidden");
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

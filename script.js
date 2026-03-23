(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------------------------
  // Theme
  // ---------------------------
  const THEME_KEY = "shahbaz_theme";
  const rootEl = document.documentElement;
  const themeIcon = $("#themeIcon");

  function applyTheme(theme) {
    if (!theme) return;
    rootEl.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.textContent = theme === "light" ? "☀" : "☾";
  }

  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  applyTheme(getPreferredTheme());

  const themeToggle = $("#themeToggle");
  themeToggle?.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  // ---------------------------
  // Mobile menu
  // ---------------------------
  const menuBtn = $("#menuBtn");
  const mobileMenu = $("#mobileMenu");

  function setMobileOpen(isOpen) {
    if (!mobileMenu || !menuBtn) return;
    if (isOpen) {
      mobileMenu.hidden = false;
      menuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileMenu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    }
  }

  menuBtn?.addEventListener("click", () => {
    const isOpen = mobileMenu && !mobileMenu.hidden;
    setMobileOpen(!isOpen);
  });

  $$("#mobileMenu a").forEach((a) => {
    a.addEventListener("click", () => setMobileOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMobileOpen(false);
  });

  // ---------------------------
  // Smooth scrolling + scroll progress
  // ---------------------------
  function scrollPageToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const link = e.target && e.target.closest ? e.target.closest("a[href^='#']") : null;
    if (!link) return;
    const href = (link.getAttribute("href") || "").trim();
    if (href === "#" || href === "#top") {
      e.preventDefault();
      scrollPageToTop();
      return;
    }
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const progressBar = $("#progressBar");
  function updateProgress() {
    if (!progressBar) return;
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const max = (doc.scrollHeight || 1) - doc.clientHeight;
    const pct = max <= 0 ? 0 : scrollTop / max;
    progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // ---------------------------
  // Back to top button
  // ---------------------------
  const backToTop = $("#backToTop");
  function updateFab() {
    if (!backToTop) return;
    backToTop.hidden = window.scrollY < 600;
  }
  window.addEventListener("scroll", updateFab, { passive: true });
  updateFab();
  backToTop?.addEventListener("click", (e) => {
    e.preventDefault();
    scrollPageToTop();
  });

  // ---------------------------
  // Typed.js hero
  // ---------------------------
  const typedTarget = $("#typed");
  if (typedTarget && window.Typed) {
    // If Typed.js fails to load, the site still looks good without it.
    // eslint-disable-next-line no-new
    new Typed(typedTarget, {
      strings: ["Microservices Architect", "Performance + Reliability Builder", "AI-Enabled Product Engineer"],
      typeSpeed: 55,
      backSpeed: 25,
      backDelay: 900,
      loop: true,
      smartBackspace: true
    });
  }

  // ---------------------------
  // Scrollspy nav
  // ---------------------------
  const navLinks = $$('a.nav__link[data-nav]');
  const sections = $$("[data-section]").map((el) => ({
    id: el.getAttribute("data-section"),
    el
  }));

  function setActiveNav(activeId) {
    navLinks.forEach((a) => {
      const id = a.getAttribute("data-nav");
      if (id === activeId) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0));
      if (!visible.length) return;
      const top = visible[0].target;
      const activeId = top.getAttribute("data-section");
      if (activeId) setActiveNav(activeId);
    },
    { root: null, threshold: [0.12, 0.2, 0.32], rootMargin: "-30% 0px -55% 0px" }
  );
  sections.forEach(({ el }) => observer.observe(el));

  // ---------------------------
  // Skills rendering + filtering
  // ---------------------------
  const skillData = [
    {
      name: "Frontend Performance",
      category: "frontend",
      desc: "SSR, caching strategies, render optimization, and UX-first speed.",
      tags: ["SSR", "Caching", "React"]
    },
    {
      name: "Modern React UI",
      category: "frontend",
      desc: "Component architecture, state management, and maintainable UI systems.",
      tags: ["React", "Next.js", "Design Systems"]
    },
    {
      name: "TypeScript Engineering",
      category: "frontend",
      desc: "Reliable types, scalable patterns, and developer productivity improvements.",
      tags: ["TS", "DX", "Code Quality"]
    },
    {
      name: "Microservices + APIs",
      category: "backend",
      desc: "REST/GraphQL contracts, service boundaries, and robust integration patterns.",
      tags: ["REST", "GraphQL", "Contracts"]
    },
    {
      name: "Backend Systems",
      category: "backend",
      desc: "Node.js + Python services with async workflows and queue-based workflows.",
      tags: ["Node.js", "Python", "Queues"]
    },
    {
      name: "Data + Caching",
      category: "backend",
      desc: "Postgres/Mongo patterns, Redis caching, and throughput-focused design.",
      tags: ["Redis", "Postgres", "Throughput"]
    },
    {
      name: "Cloud & Kubernetes",
      category: "platform",
      desc: "AWS/EKS and infrastructure automation that supports safe, repeatable releases.",
      tags: ["EKS", "Terraform", "CI/CD"]
    },
    {
      name: "Observability",
      category: "platform",
      desc: "Monitoring, tracing, and incident readiness for high-availability systems.",
      tags: ["Tracing", "Monitoring", "Reliability"]
    },
    {
      name: "AI Integrations",
      category: "ai",
      desc: "LLM-powered experiences and semantic search used in real production flows.",
      tags: ["LLM", "Semantic Search", "Recommendations"]
    }
  ];

  const skillsGrid = $("#skillsGrid");
  const skillChips = $$("button[data-skill-filter]");
  function renderSkills(filter) {
    if (!skillsGrid) return;
    const filtered = filter === "all" ? skillData : skillData.filter((s) => s.category === filter);
    skillsGrid.innerHTML = filtered
      .map(
        (s) => `
        <div class="skill-card">
          <h3 class="skill-card__name">${escapeHtml(s.name)}</h3>
          <p class="skill-card__desc">${escapeHtml(s.desc)}</p>
          <div class="skill-card__meta" aria-label="Skill tags">
            ${s.tags.map((t) => `<span class="mini-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  skillChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      skillChips.forEach((c) => c.classList.remove("chip--active"));
      chip.classList.add("chip--active");
      const filter = chip.getAttribute("data-skill-filter") || "all";
      renderSkills(filter);
    });
  });

  renderSkills("all");

  // ---------------------------
  // Projects carousel + modal
  // ---------------------------
  const projectsData = [
    {
      id: "groupon",
      title: "Groupon",
      subtitle: "Deals & local experiences marketplace",
      url: "https://groupon.com",
      image: "./assets/projects/groupon.png",
      description:
        "Groupon is a global e‑commerce marketplace that connects people with discounted local experiences, goods, getaways, and services—discovery, checkout, and fulfillment at consumer scale.",
      bullets: [
        "Consumer marketplace for local deals, activities, and travel-style offers.",
        "Heavy emphasis on search, merchandising, and conversion across categories.",
        "Operates as a high-traffic digital retail surface with ongoing seasonal demand."
      ],
      tags: ["Marketplace", "E‑commerce", "Local services", "Consumer scale"]
    },
    {
      id: "beetech",
      title: "BeeTech",
      subtitle: "Technology & digital solutions (Albania)",
      url: "https://beetech.al",
      image: "./assets/projects/beetech.png",
      description:
        "BeeTech is an Albanian technology company focused on building digital products and software solutions for businesses—covering web platforms, integrations, and tailored engineering for regional clients.",
      bullets: [
        "Regional technology partner for organizations modernizing operations online.",
        "Delivers bespoke software and product engineering beyond off-the-shelf tools.",
        "Serves as a bridge between business goals and shipped, maintainable software."
      ],
      tags: ["B2B software", "Digital products", "Regional tech", "Consulting"]
    },
    {
      id: "hcltech",
      title: "HCLTech",
      subtitle: "Global IT services & digital transformation",
      url: "https://hcltech.com",
      image: "./assets/projects/hcltech.png",
      description:
        "HCLTech is a multinational IT services and consulting firm that helps enterprises modernize through cloud, engineering, data, cybersecurity, and industry-specific digital programs worldwide.",
      bullets: [
        "Large-scale IT services partner for Fortune‑class enterprises.",
        "Breadth across cloud migration, managed services, and product engineering.",
        "Known for global delivery models and long-running client transformations."
      ],
      tags: ["IT services", "Consulting", "Cloud", "Enterprise"]
    },
    {
      id: "platinumlist",
      title: "Platinumlist",
      subtitle: "Events, shows & ticketing discovery",
      url: "https://platinumlist.com",
      image: "./assets/projects/platinumlist.png",
      description:
        "Platinumlist is an events and entertainment platform where people discover concerts, shows, nightlife, and experiences—often with ticketing, venue information, and curated listings across cities.",
      bullets: [
        "Discovery-first surface for live entertainment and nightlife.",
        "Connects audiences with venues, promoters, and ticketed experiences.",
        "Regional strength in the Middle East events and lifestyle ecosystem."
      ],
      tags: ["Events", "Ticketing", "Entertainment", "Lifestyle"]
    }
  ];

  const projectsWrapper = $("#projectsWrapper");
  const shuffleBtn = $("#shuffleProjects");
  let projectsOrder = [...projectsData];

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function renderProjectSlides(order) {
    if (!projectsWrapper) return;
    projectsWrapper.innerHTML = order
      .map(
        (p) => `
          <div class="swiper-slide">
            <article class="proj-card" aria-label="${escapeHtml(p.title)}">
              <div class="proj-head">
                <a class="proj-logo proj-logo--link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${escapeHtml(p.title)} (opens in new tab)">
                  <img src="${p.image}" alt="" loading="lazy" />
                </a>
                <div style="flex:1">
                  <h3 class="proj-title">${escapeHtml(p.title)}</h3>
                  <p class="proj-sub">${escapeHtml(p.subtitle)}</p>
                </div>
              </div>

              <div class="proj-body">
                <p class="proj-desc">${escapeHtml(p.description)}</p>
              </div>

              <div class="proj-footer">
                <div class="proj-tags" aria-label="Project tags">
                  ${p.tags.slice(0, 5).map((t) => `<span class="proj-tag">${escapeHtml(t)}</span>`).join("")}
                  ${p.tags.length > 5 ? `<span class="proj-tag">+${p.tags.length - 5}</span>` : ""}
                </div>
                <div class="proj-actions proj-actions--split">
                  <a class="btn btn--primary btn--small" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">Visit site</a>
                  <button class="btn btn--ghost btn--small" type="button" data-project-open="${escapeHtml(p.id)}">
                    About platform
                  </button>
                </div>
              </div>
            </article>
          </div>
        `
      )
      .join("");
  }

  function openProject(projectId) {
    const p = projectsData.find((x) => x.id === projectId);
    if (!p) return;
    const modal = $("#projectModal");
    const title = $("#modalTitle");
    const eyebrow = $("#modalEyebrow");
    const content = $("#modalContent");
    const visitLink = $("#modalVisitLink");
    if (!modal || !title || !eyebrow || !content) return;

    title.textContent = p.title;
    eyebrow.textContent = p.subtitle;

    content.innerHTML = `
      <div class="modal-grid">
        <div class="modal-logo" aria-hidden="true">
          <img src="${p.image}" alt="" loading="lazy" />
        </div>
        <div class="modal-copy">
          <p>${escapeHtml(p.description)}</p>
          <ul class="modal-list">
            ${p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <p class="muted small" style="margin-top:12px">Platform website: <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.url.replace(/^https?:\/\//, ""))}</a></p>
          <div class="modal-tags" aria-label="Full tag list">
            ${p.tags.map((t) => `<span class="proj-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </div>
    `;

    if (visitLink) {
      if (p.url) {
        visitLink.href = p.url;
        visitLink.textContent = "Visit site";
        visitLink.hidden = false;
      } else {
        visitLink.hidden = true;
      }
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const modal = $("#projectModal");
    const visitLink = $("#modalVisitLink");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (visitLink) {
      visitLink.hidden = true;
      visitLink.removeAttribute("href");
    }
  }

  // Render + init Swiper
  renderProjectSlides(projectsOrder);

  let swiper = null;
  function initSwiper() {
    const el = document.querySelector(".projectsSwiper");
    if (!el || typeof window.Swiper === "undefined") return null;
    // eslint-disable-next-line no-undef
    swiper = new window.Swiper(el, {
      slidesPerView: 1,
      spaceBetween: 16,
      loop: true,
      centeredSlides: false,
      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
      },
      breakpoints: {
        640: { slidesPerView: 2 },
        980: { slidesPerView: 3 }
      }
    });
    return swiper;
  }

  initSwiper();

  window.addEventListener("load", () => {
    try {
      swiper?.update?.();
    } catch {
      /* ignore */
    }
  });

  projectsWrapper?.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-project-open]") : null;
    if (!btn) return;
    const id = btn.getAttribute("data-project-open");
    openProject(id);
  });

  document.addEventListener("click", (e) => {
    const closeTarget = e.target && e.target.closest ? e.target.closest("[data-modal-close]") : null;
    const backdrop = e.target && e.target.closest ? e.target.closest(".modal__backdrop") : null;
    if (backdrop || closeTarget) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  shuffleBtn?.addEventListener("click", () => {
    projectsOrder = shuffleArray(projectsOrder);
    renderProjectSlides(projectsOrder);
    if (swiper && swiper.update) {
      // Recreate for safety when DOM changes.
      try {
        swiper.destroy(true, true);
      } catch {
        // ignore
      }
      initSwiper();
    } else {
      initSwiper();
    }
  });

  // ---------------------------
  // Copy Email
  // ---------------------------
  async function copyText(text) {
    if (!text) return false;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "true");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    }
  }

  const emailStatus = $("#emailStatus");
  async function onCopy(btn) {
    const email = btn?.getAttribute("data-email") || "";
    const ok = await copyText(email);
    if (!emailStatus) return;
    emailStatus.textContent = ok ? "Email copied to clipboard." : "Could not copy email automatically.";
    setTimeout(() => {
      if (emailStatus) emailStatus.textContent = "";
    }, 2400);
  }

  $("#copyEmail")?.addEventListener("click", (e) => {
    e.preventDefault();
    onCopy(e.currentTarget);
  });
  $("#copyEmail2")?.addEventListener("click", (e) => {
    e.preventDefault();
    onCopy(e.currentTarget);
  });

  // ---------------------------
  // Contact form: generate email draft
  // ---------------------------
  const form = $("#contactForm");
  const formStatus = $("#formStatus");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!formStatus) return;
    const fd = new FormData(form);
    const name = fd.get("name");
    const email = fd.get("email");
    const message = fd.get("message");
    const to = "shahbaz888.hussain@gmail.com";
    if (!name || !email || !message) {
      formStatus.textContent = "Please fill out all fields.";
      return;
    }

    const subject = `Portfolio inquiry from ${name}`;
    const body = [
      `Hi Shahbaz,`,
      ``,
      message,
      ``,
      `—`,
      `From: ${name} <${email}>`
    ].join("\n");

    const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = "Opening your email client with a pre-filled message…";
    window.location.href = mailto;
  });

  // ---------------------------
  // Footer year
  // ---------------------------
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();


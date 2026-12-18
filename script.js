document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. CONFIG & PROJECT DATA
     ========================================================= */
  const CONTACT_EMAIL = "ahmadadeniran78@gmail.com";
  const CONTACT_PHONE = "07076472796";
  const WHATSAPP_INTL = "2347076472796";

  const PROJECT_KEYS = ["portfolio", "landing", "todo", "ui-kit"];

  const PROJECTS = {
    portfolio: {
      kicker: "Practice Project · HTML & CSS",
      title: "Personal Portfolio Website",
      summary:
        "A structured personal website designed to present developer information, skills, CV, and sample frontend work clearly across all screen sizes.",
      approach:
        "Focused on semantic HTML5 page structure, modular CSS custom properties for dark and light modes, and clean responsive grids that adapt smoothly from desktop to mobile.",
      points: [
        "Semantic HTML structure with clean visual hierarchy",
        "Dark and light mode switching saved in localStorage",
        "Interactive 3D hanging ID card, modals, and custom desktop cursor"
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      repo: "https://github.com/",
      live: "#top"
    },
    landing: {
      kicker: "Practice Project · HTML & CSS",
      title: "Responsive Landing Page",
      summary:
        "A practice webpage crafted to introduce a product, service, or organisation with clear messaging and a crisp mobile-first layout.",
      approach:
        "Built using CSS Grid and Flexbox with careful attention to spacing, typography scale, and readable contrast across phones, tablets, and desktop monitors.",
      points: [
        "Clear section flow and visual hierarchy for fast scanning",
        "Fluid breakpoints tested across mobile, tablet, and desktop screens",
        "Accessible buttons, clean navigation, and fast load performance"
      ],
      tags: ["HTML5", "CSS Grid", "Flexbox", "Mobile-First"],
      repo: "https://github.com/",
      live: "#projects"
    },
    todo: {
      kicker: "Practice Project · JavaScript",
      title: "To-Do List App (JavaScript)",
      summary:
        "An interactive task-list application built to practise real-world DOM updates, event handling, and browser state management.",
      approach:
        "Separated task state logic from DOM rendering so adding, completing, filtering, and deleting tasks feels instant and stays organized.",
      points: [
        "Add, display, complete, and remove tasks dynamically with JavaScript",
        "Instant status filtering and clean keyboard input flow",
        "Persistent task storage using browser LocalStorage"
      ],
      tags: ["JavaScript", "DOM API", "LocalStorage", "CSS3"],
      repo: "https://github.com/",
      live: "#projects"
    },
    "ui-kit": {
      kicker: "Frontend Practice · UI Components",
      title: "ARCHMADE Interactive UI Kit",
      summary:
        "A growing set of reusable frontend patterns built while practising interactive web development and layout architecture.",
      approach:
        "Engineered lightweight components without heavy dependencies so every interaction—from modal dialogs to filter tabs—stays snappy and maintainable.",
      points: [
        "Reusable theme tokens supporting instant dark and light modes",
        "Keyboard-accessible modals with Escape and backdrop dismissal",
        "Custom desktop cursor and scroll-triggered reveal animations"
      ],
      tags: ["CSS Variables", "JavaScript", "UI Architecture", "Accessibility"],
      repo: "https://github.com/",
      live: "#projects"
    }
  };

  function renderIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  /* =========================================================
     2. TOAST HELPER
     ========================================================= */
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  /* =========================================================
     3. DARK & LIGHT MODE TOGGLE
     ========================================================= */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  function applyTheme(theme, notify = false) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("archmade-theme", theme);
    } catch (_) {}

    const isDark = theme === "dark";
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      if (window.lucide) {
        themeToggle.innerHTML = `<i data-lucide="${isDark ? "sun" : "moon"}" width="16" height="16"></i>`;
        renderIcons();
      } else {
        themeToggle.textContent = isDark ? "☀" : "🌙";
      }
    }

    if (notify) {
      showToast(isDark ? "Dark mode enabled" : "Light mode enabled");
    }
  }

  let storedTheme = null;
  try {
    storedTheme = localStorage.getItem("archmade-theme");
  } catch (_) {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(storedTheme || (prefersDark ? "dark" : "light"), false);

  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
  });

  /* =========================================================
     4. CUSTOM SMOOTH CURSOR (DESKTOP ONLY)
     ========================================================= */
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const canUseCustomCursor =
    dot &&
    ring &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canUseCustomCursor) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let activated = false;

    const hoverSelector =
      "a, button, input, textarea, [role='tab'], .project-card, .mini-card, .id-card-rig";

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!activated) {
        ringX = mouseX;
        ringY = mouseY;
        document.body.classList.add("custom-cursor-active");
        activated = true;
      }

      document.body.classList.remove("cursor-hidden");
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      const hovering = Boolean(e.target?.closest?.(hoverSelector));
      document.body.classList.toggle("cursor-hover", hovering);
    });

    document.addEventListener("mousedown", () => document.body.classList.add("cursor-down"));
    document.addEventListener("mouseup", () => document.body.classList.remove("cursor-down"));
    document.addEventListener("mouseleave", () => document.body.classList.add("cursor-hidden"));

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  /* =========================================================
     5. LIVE BLUEPRINT COORDINATES & RULER IN HERO
     ========================================================= */
  const heroEl = document.getElementById("hero");
  const bpWidthCoord = document.getElementById("bpWidthCoord");
  const bpHeightCoord = document.getElementById("bpHeightCoord");
  const bpCursorCoord = document.getElementById("bpCursorCoord");
  const bpRulerLabel = document.getElementById("bpRulerLabel");
  const guideX = document.getElementById("guideX");
  const guideY = document.getElementById("guideY");

  function updateHeroDimensions() {
    if (!heroEl) return;
    const rect = heroEl.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (bpWidthCoord) bpWidthCoord.textContent = `${w},0`;
    if (bpHeightCoord) bpHeightCoord.textContent = `0,${h}`;
    if (bpRulerLabel) bpRulerLabel.textContent = `${w} px`;
  }

  updateHeroDimensions();
  window.addEventListener("resize", updateHeroDimensions);

  heroEl?.addEventListener("mousemove", (e) => {
    const rect = heroEl.getBoundingClientRect();
    const x = Math.max(0, Math.round(e.clientX - rect.left));
    const y = Math.max(0, Math.round(e.clientY - rect.top));

    heroEl.classList.add("tracking");
    if (guideY) guideY.style.left = `${x}px`;
    if (guideX) guideX.style.top = `${y}px`;
    if (bpCursorCoord) bpCursorCoord.textContent = `X:${x} Y:${y}`;
  });

  heroEl?.addEventListener("mouseleave", () => {
    heroEl.classList.remove("tracking");
    if (bpCursorCoord) bpCursorCoord.textContent = "X:0 Y:0";
  });

  /* =========================================================
     6. SCROLL PROGRESS, ACTIVE NAV & MOBILE DRAWER
     ========================================================= */
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-link");
  const trackedSections = document.querySelectorAll("section[id]");

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (scrollProgress) scrollProgress.style.width = `${pct}%`;

      let currentId = "";
      trackedSections.forEach((sec) => {
        if (scrollTop >= sec.offsetTop - 160) currentId = sec.id;
      });

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    },
    { passive: true }
  );

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function closeMobileDrawer() {
    mobileDrawer?.classList.remove("open");
    mobileMenuBtn?.setAttribute("aria-expanded", "false");
    if (mobileMenuBtn) mobileMenuBtn.textContent = "☰";
  }

  mobileMenuBtn?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(Boolean(isOpen)));
    mobileMenuBtn.textContent = isOpen ? "✕" : "☰";
  });

  mobileDrawer?.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", closeMobileDrawer);
  });

  document.getElementById("backTopBtn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* =========================================================
     7. PROJECT CATEGORY FILTER
     ========================================================= */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll("#projectsGrid .project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  /* =========================================================
     8. BENTO TABS (SKILLS / CORE STRENGTHS)
     ========================================================= */
  const bentoTabs = document.querySelectorAll(".bento-tab");
  const bentoPanels = {
    skillset: document.getElementById("panel-skillset"),
    strengths: document.getElementById("panel-strengths")
  };

  bentoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.bentoTab;
      bentoTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      Object.entries(bentoPanels).forEach(([key, panel]) => {
        panel?.classList.toggle("active", key === target);
      });
    });
  });

  /* =========================================================
     9. MODALS — HIRE ME, CV PREVIEW & CASE STUDIES
     ========================================================= */
  const caseModal = document.getElementById("caseModal");
  const cvModal = document.getElementById("cvModal");
  const contactModal = document.getElementById("contactModal");
  const allModals = [caseModal, cvModal, contactModal].filter(Boolean);
  let currentProjectIndex = 0;

  function openModal(modal) {
    if (!modal) return;
    allModals.forEach((m) => {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    });
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModals() {
    allModals.forEach((m) => {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", closeModals);
  });

  allModals.forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModals();
  });

  document.querySelectorAll("[data-open-contact]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(contactModal);
      setTimeout(() => document.getElementById("msgName")?.focus(), 60);
    });
  });

  function renderCaseStudy(index) {
    currentProjectIndex = (index + PROJECT_KEYS.length) % PROJECT_KEYS.length;
    const key = PROJECT_KEYS[currentProjectIndex];
    const data = PROJECTS[key];
    if (!data) return;

    const setText = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText("cmKicker", data.kicker);
    setText("cmTitle", data.title);
    setText("cmSummary", data.summary);
    setText("cmApproach", data.approach);
    setText("pagerCount", `${currentProjectIndex + 1} / ${PROJECT_KEYS.length}`);

    const pointsEl = document.getElementById("cmPoints");
    if (pointsEl) pointsEl.innerHTML = data.points.map((p) => `<li>${p}</li>`).join("");

    const tagsEl = document.getElementById("cmTags");
    if (tagsEl) tagsEl.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join("");

    const repoEl = document.getElementById("cmRepo");
    if (repoEl) repoEl.href = data.repo;

    const liveEl = document.getElementById("cmLive");
    if (liveEl) liveEl.href = data.live;
  }

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = PROJECT_KEYS.indexOf(btn.dataset.project);
      renderCaseStudy(idx >= 0 ? idx : 0);
      openModal(caseModal);
    });
  });

  document.getElementById("prevProjectBtn")?.addEventListener("click", () => {
    renderCaseStudy(currentProjectIndex - 1);
  });

  document.getElementById("nextProjectBtn")?.addEventListener("click", () => {
    renderCaseStudy(currentProjectIndex + 1);
  });

  document.getElementById("openCvBtn")?.addEventListener("click", () => openModal(cvModal));

  document.getElementById("downloadCvLink")?.addEventListener("click", () => {
    showToast("Downloading CV PDF…");
  });

  document.getElementById("printCvBtn")?.addEventListener("click", () => {
    const cvHtml = document.getElementById("cvSheet")?.innerHTML;
    if (!cvHtml) return;
    const printWin = window.open("", "_blank", "width=760,height=900");
    if (!printWin) {
      showToast("Allow pop-ups to print CV");
      return;
    }
    printWin.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Adeniran Ahmad - Frontend Developer CV</title>
          <style>
            body { font-family: Inter, Arial, sans-serif; color: #111; padding: 36px; line-height: 1.55; }
            h3 { margin: 0 0 4px; font-size: 22px; }
            h4 { margin: 16px 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #555; }
            .cv-head { display: flex; justify-content: space-between; border-bottom: 1px solid #ddd; padding-bottom: 12px; }
            .cv-contact-meta { display: flex; flex-direction: column; align-items: flex-end; font-size: 12.5px; color: #444; }
            p, li { font-size: 13.5px; color: #222; }
            ul { margin: 4px 0 0; padding-left: 18px; }
          </style>
        </head>
        <body>${cvHtml}</body>
      </html>
    `);
    printWin.document.close();
    printWin.focus();
    printWin.print();
  });

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  }

  document.getElementById("copyEmailBtn")?.addEventListener("click", () => {
    copyText(CONTACT_EMAIL, "Email");
  });

  document.getElementById("copyPhoneBtn")?.addEventListener("click", () => {
    copyText(CONTACT_PHONE, "Phone number");
  });

  document.getElementById("messageForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("msgName")?.value.trim() || "";
    const email = document.getElementById("msgEmail")?.value.trim() || "";
    const body = document.getElementById("msgBody")?.value.trim() || "";

    const subject = encodeURIComponent(`Hiring / Project Inquiry from ${name}`);
    const mailBody = encodeURIComponent(`Hi Ahmad,\n\n${body}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${mailBody}`;
    showToast("Opening your email app…");
    closeModals();
  });

  document.getElementById("sendWhatsAppBtn")?.addEventListener("click", () => {
    const name = document.getElementById("msgName")?.value.trim() || "a visitor";
    const body =
      document.getElementById("msgBody")?.value.trim() ||
      "I saw your portfolio and would like to discuss a project.";
    const text = encodeURIComponent(`Hi Ahmad, I'm ${name}. ${body}`);
    window.open(`https://wa.me/${WHATSAPP_INTL}?text=${text}`, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp…");
    closeModals();
  });

  /* =========================================================
     10. SAFE SCROLL REVEAL
     ========================================================= */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    document.documentElement.classList.add("js-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* =========================================================
     11. INTERACTIVE 3D HANGING ID CARD (UP/DOWN + TURN AROUND)
     ========================================================= */
  const rig = document.getElementById("idCardRig");
  const card3d = document.getElementById("idCard3d");
  const strap = document.getElementById("lanyardStrap");
  const glare = document.getElementById("idGlare");
  const flipBtn = document.getElementById("idFlipBtn");
  const spinBtn = document.getElementById("idSpinBtn");

  if (rig && card3d && strap) {
    const BASE_STRAP_LEN = 72;

    let x = 0;
    let y = 0;
    let vx = 0;
    let vy = 0;

    let currentRotY = 0;
    let targetRotY = 0;
    let tiltX = 0;
    let targetTiltX = 0;
    let tiltY = 0;
    let targetTiltY = 0;

    let isDragging = false;
    let pointerId = null;
    let startClientX = 0;
    let startClientY = 0;
    let startX = 0;
    let startY = 0;
    let movedDistance = 0;
    let time = 0;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    rig.addEventListener("pointerdown", (e) => {
      isDragging = true;
      pointerId = e.pointerId;
      try {
        rig.setPointerCapture(pointerId);
      } catch (_) {}
      rig.classList.add("dragging");

      startClientX = e.clientX;
      startClientY = e.clientY;
      startX = x;
      startY = y;
      movedDistance = 0;
      vx = 0;
      vy = 0;
    });

    rig.addEventListener("pointermove", (e) => {
      const rect = rig.getBoundingClientRect();

      if (!isDragging) {
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        targetTiltY = (px - 0.5) * 18;
        targetTiltX = (0.5 - py) * 14;

        if (glare) {
          glare.style.background = `radial-gradient(circle at ${Math.round(px * 100)}% ${Math.round(py * 100)}%, rgba(255,255,255,0.28), transparent 60%)`;
        }
        return;
      }

      if (e.pointerId !== pointerId) return;

      const dx = e.clientX - startClientX;
      const dy = e.clientY - startClientY;
      movedDistance = Math.hypot(dx, dy);

      const nextX = clamp(startX + dx, -110, 110);
      const nextY = clamp(startY + dy, -55, 95);

      vx = nextX - x;
      vy = nextY - y;
      x = nextX;
      y = nextY;

      targetTiltY = clamp(dx * 0.16, -24, 24);
      targetTiltX = clamp(-dy * 0.14, -18, 18);
    });

    function endDrag(e) {
      if (!isDragging || (pointerId !== null && e.pointerId !== pointerId)) return;
      isDragging = false;
      rig.classList.remove("dragging");

      try {
        if (pointerId !== null && rig.hasPointerCapture(pointerId)) {
          rig.releasePointerCapture(pointerId);
        }
      } catch (_) {}
      pointerId = null;

      if (movedDistance < 7) {
        targetRotY += 180;
      } else {
        vx *= 0.85;
        vy *= 0.85;
      }
    }

    rig.addEventListener("pointerup", endDrag);
    rig.addEventListener("pointercancel", endDrag);

    rig.addEventListener("pointerleave", () => {
      if (!isDragging) {
        targetTiltX = 0;
        targetTiltY = 0;
      }
    });

    rig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        targetRotY += 180;
      }
    });

    flipBtn?.addEventListener("click", () => {
      targetRotY += 180;
      vy -= 4.5;
    });

    spinBtn?.addEventListener("click", () => {
      targetRotY += 360;
      vy -= 6;
    });

    function tick() {
      time += 0.032;

      if (!isDragging) {
        const floatY = Math.sin(time) * 7;
        const floatX = Math.sin(time * 0.65) * 3;
        const stiffness = 0.085;
        const damping = 0.84;

        vx = (vx + (floatX - x) * stiffness) * damping;
        vy = (vy + (floatY - y) * stiffness) * damping;

        x += vx;
        y += vy;
      }

      currentRotY += (targetRotY - currentRotY) * 0.11;
      tiltX += (targetTiltX - tiltX) * 0.12;
      tiltY += (targetTiltY - tiltY) * 0.12;

      const swingZ = clamp(-x * 0.09 - vx * 0.45, -18, 18);

      rig.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotateZ(${swingZ.toFixed(2)}deg)`;
      card3d.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${(currentRotY + tiltY).toFixed(2)}deg)`;

      const strapDx = x;
      const strapDy = Math.max(24, BASE_STRAP_LEN + y);
      const strapLen = Math.hypot(strapDx, strapDy);
      const strapAngle = -Math.atan2(strapDx, strapDy) * (180 / Math.PI);

      strap.style.height = `${strapLen.toFixed(1)}px`;
      strap.style.transform = `rotate(${strapAngle.toFixed(2)}deg)`;

      requestAnimationFrame(tick);
    }

    tick();
  }

  renderIcons();
});
(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Mobile Navigation Drawer
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const menuBackdrop = document.getElementById("menuBackdrop");

  function setMenuOpen(open) {
    document.body.classList.toggle("menu-open", open);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const next = !document.body.classList.contains("menu-open");
      setMenuOpen(next);
    });

    primaryNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    if (menuBackdrop) {
      menuBackdrop.addEventListener("click", () => setMenuOpen(false));
    }

    document.addEventListener("keydown", evt => {
      if (evt.key === "Escape" && document.body.classList.contains("menu-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    const desktopMq = window.matchMedia("(min-width: 901px)");
    const onResizeDesktop = e => {
      if (e.matches && document.body.classList.contains("menu-open")) {
        setMenuOpen(false);
      }
    };
    if (desktopMq.addEventListener) {
      desktopMq.addEventListener("change", onResizeDesktop);
    }
  }

  // 2. Active Navigation Link Marker
  if (primaryNav) {
    const rawPath = window.location.pathname.split("/").pop() || "index.html";
    const currentFile = rawPath === "" ? "index.html" : rawPath.toLowerCase();
    primaryNav.querySelectorAll("a").forEach(link => {
      const href = (link.getAttribute("href") || "").split("#")[0].toLowerCase();
      if (href === currentFile || (currentFile === "index.html" && href === "./")) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  // 3. Entrance Choreography Safety Fallback
  const appearEls = Array.from(document.querySelectorAll(".appear"));
  appearEls.forEach(el => {
    el.addEventListener("animationend", () => el.classList.add("is-in"), { once: true });
  });

  if (prefersReducedMotion) {
    appearEls.forEach(el => el.classList.add("is-in"));
  } else {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        appearEls.forEach(el => {
          const anims = typeof el.getAnimations === "function" ? el.getAnimations() : [];
          const active = anims.some(a => a.playState === "running" || a.playState === "finished");
          if (!active) el.classList.add("is-in");
        });
      });
    });
  }

  // 4. Scroll Reveal with Reduced-Motion & No-Observer Fallback
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (revealEls.length > 0 && !prefersReducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("has-reveal-js");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(el => observer.observe(el));

    // Safety fallback so nothing remains hidden if layout shifts or observer skips
    window.setTimeout(() => {
      revealEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add("is-visible");
        }
      });
    }, 900);
  } else {
    revealEls.forEach(el => el.classList.add("is-visible"));
  }

  // 5. Interactive Hero Video Playback Pause / Resume Toggle
  const heroVideo = document.getElementById("heroVideo");
  const heroPlaybackBtn = document.getElementById("heroPlaybackBtn");
  const heroPlaybackLabel = document.getElementById("heroPlaybackLabel");

  function syncVideoButton(paused) {
    if (!heroPlaybackBtn) return;
    heroPlaybackBtn.setAttribute("aria-pressed", String(paused));
    if (heroPlaybackLabel) {
      heroPlaybackLabel.textContent = paused ? "Resume backdrop" : "Pause backdrop";
    }
  }

  if (heroVideo) {
    if (prefersReducedMotion) {
      heroVideo.pause();
      syncVideoButton(true);
    } else {
      syncVideoButton(heroVideo.paused);
    }

    heroVideo.addEventListener("play", () => syncVideoButton(false));
    heroVideo.addEventListener("pause", () => syncVideoButton(true));

    if (heroPlaybackBtn) {
      heroPlaybackBtn.addEventListener("click", () => {
        if (heroVideo.paused) {
          const playPromise = heroVideo.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {});
          }
          syncVideoButton(false);
        } else {
          heroVideo.pause();
          syncVideoButton(true);
        }
      });
    }
  }
})();

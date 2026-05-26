/**
 * Portfolio — Valikala Sudesh Chandra
 * Particles, scroll reveals, nav, counters
 */

(function () {
  "use strict";

  // ---- Year in footer ----
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---- Nav scroll & active ----
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
  const sections = [...navLinks]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter((s) => s && s.id);

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 40);

    const y = window.scrollY + nav.offsetHeight + 80;
    let current = "";
    sections.forEach((sec) => {
      if (sec && sec.offsetTop <= y) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Mobile nav ----
  const toggle = document.getElementById("navToggle");
  const linksEl = document.getElementById("navLinks");

  toggle.addEventListener("click", () => {
    linksEl.classList.toggle("open");
    toggle.classList.toggle("active");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      linksEl.classList.remove("open");
      toggle.classList.remove("active");
    });
  });

  // ---- Cursor glow ----
  const glow = document.querySelector(".cursor-glow");
  let glowX = 0;
  let glowY = 0;
  let targetX = 0;
  let targetY = 0;

  document.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function animateGlow() {
    glowX += (targetX - glowX) * 0.08;
    glowY += (targetY - glowY) * 0.08;
    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  // ---- Scroll reveal (skip locked pac-sections until eaten) ----
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const pacSection = entry.target.closest(".pac-section");
        if (pacSection && !pacSection.classList.contains("is-unlocked")) return;
        entry.target.classList.add("visible");
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => {
    const pacSection = el.closest(".pac-section");
    if (pacSection && !pacSection.classList.contains("is-unlocked")) {
      return;
    }
    revealObserver.observe(el);
  });

  // ---- Animated counters ----
  function animateCounter(el, target, decimals = 0) {
    const duration = 1800;
    const start = performance.now();
    const isFloat = decimals > 0;

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = eased * target;
      el.textContent = isFloat ? value.toFixed(decimals) : Math.floor(value);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = isFloat ? target.toFixed(decimals) : target;
    }
    requestAnimationFrame(tick);
  }

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const nums = entry.target.querySelectorAll(".stat-num[data-target]");
        nums.forEach((num) => {
          const target = parseFloat(num.dataset.target);
          const decimals = target % 1 !== 0 ? 1 : 0;
          animateCounter(num, target, decimals);
          delete num.dataset.target;
        });
        statsObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  const heroStats = document.querySelector(".hero-stats");
  if (heroStats) statsObserver.observe(heroStats);
})();

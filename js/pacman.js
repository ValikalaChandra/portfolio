/**
 * Pac-Man section gates — bidirectional eat-to-unlock
 */
(function () {
  "use strict";

  const PAC_SECTIONS = [
    { id: "about", label: "01 · ABOUT" },
    { id: "experience", label: "02 · EXPERIENCE" },
    { id: "projects", label: "03 · PROJECTS" },
    { id: "skills", label: "04 · SKILLS" },
    { id: "education", label: "05 · EDUCATION" },
    { id: "contact", label: "06 · CONTACT" },
  ];

  const EAT_DURATION = 850;
  const PELLET_COUNT = 48;
  const LOCK_DELAY = 320;

  let scrollDir = "down";
  let lastScrollY = window.scrollY;
  const unlocking = new Set();
  const lockTimers = new Map();
  const gateVisible = new Map();

  window.addEventListener(
    "scroll",
    () => {
      scrollDir = window.scrollY > lastScrollY ? "down" : "up";
      lastScrollY = window.scrollY;
    },
    { passive: true }
  );

  function createGate(label, sectionId, index) {
    const pellets = Array.from({ length: PELLET_COUNT }, (_, i) => {
      const power = (i + 1) % 12 === 0 ? " power" : "";
      return `<span class="pellet${power}"></span>`;
    }).join("");

    const gate = document.createElement("div");
    gate.className = "pac-gate";
    gate.dataset.for = sectionId;
    gate.dataset.index = String(index);
    gate.setAttribute("aria-label", `Unlock ${label}`);

    gate.innerHTML = `
      <div class="container pac-gate-inner">
        <p class="pac-gate-label">${label}</p>
        <div class="pac-track">
          <div class="pac-vintage-overlay" aria-hidden="true"></div>
          <div class="pac-speedlines" aria-hidden="true"></div>
          <div class="pac-pellets">${pellets}</div>
          <div class="pac-muncher" aria-hidden="true">
            <div class="pac-body"></div>
          </div>
          <span class="pac-waka" aria-hidden="true">WAKA!</span>
          <span class="pac-score-pop" aria-hidden="true">+1000</span>
        </div>
        <div class="pac-gate-footer">
          <span class="pac-ghost-peek" aria-hidden="true"></span>
          <p class="pac-gate-hint">${scrollDir === "up" ? "▲" : "▼"} scroll · eat to enter</p>
        </div>
      </div>
    `;
    return gate;
  }

  function initGates() {
    PAC_SECTIONS.forEach(({ id, label }, index) => {
      const section = document.getElementById(id);
      if (!section) return;
      const gate = createGate(label, id, index);
      section.parentNode.insertBefore(gate, section);
      gateVisible.set(id, false);
      lockSection(id, { direction: "down", instant: true });
    });
  }

  function lockSection(id, options = {}) {
    const { direction = "down", instant = false } = options;
    const section = document.getElementById(id);
    const gate = document.querySelector(`.pac-gate[data-for="${id}"]`);
    if (!section || !gate || unlocking.has(id)) return;

    const isUp = direction === "up";
    gate.classList.remove("is-eating", "is-done", "is-unlocked-fx");
    gate.classList.toggle("is-reverse", isUp);
    section.classList.remove("is-unlocked", "is-unlocking");
    section.classList.toggle("curtain-from-right", isUp);

    gate.querySelectorAll(".pellet").forEach((p) => p.classList.remove("eaten"));
    gate.style.setProperty("--eat-progress", isUp ? "1" : "0");
    section.style.setProperty("--reveal-progress", "0");

    section.querySelectorAll(".reveal").forEach((el) => el.classList.remove("visible"));

    if (instant) {
      return;
    }

    section.classList.add("is-locking");
    setTimeout(() => section.classList.remove("is-locking"), 600);
  }

  function spawnFx(gate, direction) {
    gate.classList.add("is-unlocked-fx");
    const waka = gate.querySelector(".pac-waka");
    const score = gate.querySelector(".pac-score-pop");
    if (waka) {
      waka.classList.remove("show");
      void waka.offsetWidth;
      waka.classList.add("show");
      waka.style.left = direction === "up" ? "18%" : "72%";
    }
    if (score) {
      score.classList.remove("show");
      void score.offsetWidth;
      score.classList.add("show");
    }
    setTimeout(() => gate.classList.remove("is-unlocked-fx"), 900);
  }

  function unlockSection(id, options = {}) {
    const { direction = "down", force = false } = options;
    const section = document.getElementById(id);
    const gate = document.querySelector(`.pac-gate[data-for="${id}"]`);

    if (!section || !gate) return Promise.resolve();
    if (section.classList.contains("is-unlocked") && !force) return Promise.resolve();

    if (unlocking.has(id)) {
      return new Promise((resolve) => {
        const wait = setInterval(() => {
          if (!unlocking.has(id)) {
            clearInterval(wait);
            resolve();
          }
        }, 40);
      });
    }

    cancelScheduledLock(id);
    unlocking.add(id);

    const isReverse = direction === "up";
    gate.classList.remove("is-done");
    gate.classList.add("is-eating");
    gate.classList.toggle("is-reverse", isReverse);
    section.classList.add("is-unlocking");
    section.classList.toggle("curtain-from-right", isReverse);

    const pellets = gate.querySelectorAll(".pellet");
    const start = performance.now();

    return new Promise((resolve) => {
      let revealed = false;

      function tick(now) {
        const t = Math.min((now - start) / EAT_DURATION, 1);
        const eased = 1 - Math.pow(1 - t, 2);
        const pacProgress = isReverse ? 1 - eased : eased;
        const eatenCount = Math.floor(eased * pellets.length);

        gate.style.setProperty("--eat-progress", String(pacProgress));
        section.style.setProperty("--reveal-progress", String(eased));

        pellets.forEach((p, i) => {
          const eaten = isReverse ? i >= pellets.length - eatenCount : i < eatenCount;
          p.classList.toggle("eaten", eaten);
        });

        if (eased >= 0.5 && !revealed) {
          revealed = true;
          section.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
        }

        if (t >= 1) {
          gate.classList.remove("is-eating");
          gate.classList.add("is-done");
          section.classList.remove("is-unlocking");
          section.classList.add("is-unlocked");
          section.style.setProperty("--reveal-progress", "1");
          unlocking.delete(id);
          spawnFx(gate, direction);

          if (!revealed) {
            section.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
          }

          resolve();
        } else {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    });
  }

  function cancelScheduledLock(id) {
    const t = lockTimers.get(id);
    if (t) clearTimeout(t);
    lockTimers.delete(id);
  }

  function isSectionInView(section) {
    if (!section) return false;
    const r = section.getBoundingClientRect();
    return r.top < window.innerHeight * 0.92 && r.bottom > 72;
  }

  function scheduleLock(id, direction) {
    cancelScheduledLock(id);
    lockTimers.set(
      id,
      setTimeout(() => {
        const gate = document.querySelector(`.pac-gate[data-for="${id}"]`);
        const section = document.getElementById(id);
        if (!gate || !section || unlocking.has(id)) return;

        const gateRect = gate.getBoundingClientRect();
        const gateOut = gateRect.bottom < -50 || gateRect.top > window.innerHeight + 50;

        if (gateOut && !isSectionInView(section)) {
          lockSection(id, { direction });
        }
      }, LOCK_DELAY)
    );
  }

  function setupScrollUnlock() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.dataset.for;
          if (!id) return;

          if (entry.isIntersecting && entry.intersectionRatio >= 0.28) {
            cancelScheduledLock(id);
            if (!gateVisible.get(id)) {
              gateVisible.set(id, true);
              unlockSection(id, { direction: scrollDir, force: true });
            }
          } else if (!entry.isIntersecting || entry.intersectionRatio < 0.08) {
            if (gateVisible.get(id)) {
              gateVisible.set(id, false);
              const section = document.getElementById(id);
              if (!isSectionInView(section)) {
                scheduleLock(id, scrollDir);
              }
            }
          }
        });
      },
      { threshold: [0, 0.08, 0.28, 0.45], rootMargin: "0px 0px 0px 0px" }
    );

    document.querySelectorAll(".pac-gate").forEach((gate) => observer.observe(gate));
  }

  async function unlockPathTo(targetId, direction = "down") {
    const order = PAC_SECTIONS.map((s) => s.id);
    const targetIdx = order.indexOf(targetId);
    if (targetIdx < 0) return;

    if (direction === "down") {
      for (let i = 0; i <= targetIdx; i++) {
        await unlockSection(order[i], { direction: "down", force: true });
      }
    } else {
      for (let i = order.length - 1; i >= targetIdx; i--) {
        await unlockSection(order[i], { direction: "up", force: true });
      }
    }
  }

  function setupNavUnlock() {
    document.querySelectorAll('.nav-links a[href^="#"], [data-pac-nav]').forEach((link) => {
      link.addEventListener("click", async (e) => {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return;
        const id = link.dataset.pacNav || href.slice(1);
        if (id === "home") return;

        const section = document.getElementById(id);
        if (!section) return;

        const order = PAC_SECTIONS.map((s) => s.id);
        const currentIdx = order.findIndex((sid) => {
          const g = document.querySelector(`.pac-gate[data-for="${sid}"]`);
          if (!g) return false;
          const r = g.getBoundingClientRect();
          return r.top < window.innerHeight * 0.5 && r.bottom > 0;
        });
        const targetIdx = order.indexOf(id);
        const dir = targetIdx < currentIdx || currentIdx === -1 ? "up" : "down";

        if (!section.classList.contains("is-unlocked")) {
          e.preventDefault();
          await unlockPathTo(id, dir);
        }

        section.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  initGates();
  setupScrollUnlock();
  setupNavUnlock();

  window.pacUnlock = unlockSection;
  window.pacLock = lockSection;
})();

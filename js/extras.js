/**
 * Portfolio extras — pitch modal, copy email, level rail
 */
(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const EMAIL = "valikalaisro@gmail.com";
  const RESUME_PDF = cfg.RESUME_PDF || "assets/VALIKALA_SUDESH_DS_1PAGE.pdf";

  document.querySelectorAll(".site-resume").forEach((el) => {
    el.href = RESUME_PDF;
    el.setAttribute("download", "VALIKALA_SUDESH_DS_1PAGE.pdf");
  });
  const LEVELS = ["about", "experience", "projects", "skills", "education", "contact"];

  // ---- Toast ----
  const toast = document.getElementById("toast");

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast("Email copied — let's connect!");
    } catch {
      showToast(EMAIL);
    }
  }

  document.getElementById("copyEmailBtn")?.addEventListener("click", copyEmail);
  document.getElementById("copyEmailBanner")?.addEventListener("click", copyEmail);

  // ---- Pitch modal ----
  const modal = document.getElementById("pitchModal");
  const openModal = () => {
    if (!modal) return;
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
  };
  const closeModal = () => {
    if (!modal) return;
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  };

  document.getElementById("pitchBtn")?.addEventListener("click", openModal);
  document.getElementById("heroPitchBtn")?.addEventListener("click", openModal);
  document.getElementById("pitchModalClose")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // ---- Level progress rail ----
  const rail = document.getElementById("levelRail");
  const railLinks = rail?.querySelectorAll("[data-level]");

  function setActiveLevel(id) {
    if (!railLinks) return;
    const idx = LEVELS.indexOf(id);
    railLinks.forEach((link) => {
      const active = link.dataset.level === id;
      link.classList.toggle("active", active);
      const section = document.getElementById(link.dataset.level);
      if (section?.classList.contains("is-unlocked")) {
        link.classList.add("cleared");
      }
    });
    if (rail && idx >= 0) {
      rail.style.setProperty("--level-index", String(idx));
    }
  }

  function updateLevelRail() {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = LEVELS[0];
    LEVELS.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= y) current = id;
    });
    setActiveLevel(current);

    LEVELS.forEach((id) => {
      const section = document.getElementById(id);
      const link = rail?.querySelector(`[data-level="${id}"]`);
      if (link && section?.classList.contains("is-unlocked")) {
        link.classList.add("cleared");
      }
    });
  }

  window.addEventListener("scroll", updateLevelRail, { passive: true });
  updateLevelRail();

  // Re-check cleared state when sections unlock
  const observer = new MutationObserver(updateLevelRail);
  LEVELS.forEach((id) => {
    const section = document.getElementById(id);
    if (section) {
      observer.observe(section, { attributes: true, attributeFilter: ["class"] });
    }
  });

  railLinks?.forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.dataset.level;
      if (document.getElementById(id)?.classList.contains("pac-section") &&
          !document.getElementById(id).classList.contains("is-unlocked")) {
        e.preventDefault();
        if (typeof window.pacUnlock === "function") {
          window.pacUnlock(id, { direction: "down", force: true }).then(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
          });
        }
      }
    });
  });
})();

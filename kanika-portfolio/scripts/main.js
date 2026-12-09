/* ==========================================================================
   Kanika Kanugo Portfolio — Interactive Behaviors
   Handles mobile drawer, copy-email toast, tabs, and screen carousels
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Drawer
  const hamburger = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Copy Email to Clipboard + Toast
  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email") || "Kanika.knugoo@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard!`);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  // 3. Accessible Tabs (Croma 6 Features, Metro 3 Journeys, SealQ Iterations)
  document.querySelectorAll("[data-tabs]").forEach((tabGroup) => {
    const buttons = tabGroup.querySelectorAll("[data-tab-target]");
    const panels = tabGroup.querySelectorAll("[data-tab-panel]");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab-target");

        buttons.forEach((b) => b.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));

        btn.classList.add("active");
        const activePanel = tabGroup.querySelector(`[data-tab-panel="${target}"]`);
        if (activePanel) activePanel.classList.add("active");
      });
    });
  });

  // 4. Carousel Next/Prev Controls (SmartAssist 12 Screens)
  document.querySelectorAll("[data-carousel]").forEach((shell) => {
    const track = shell.querySelector("[data-carousel-track]");
    const prevBtn = shell.querySelector("[data-carousel-prev]");
    const nextBtn = shell.querySelector("[data-carousel-next]");

    if (!track) return;
    const step = 250;

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -step, behavior: "smooth" });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: step, behavior: "smooth" });
      });
    }
  });
});

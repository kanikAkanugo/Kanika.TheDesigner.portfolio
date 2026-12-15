/* ==========================================================================
   Crisp Coral Star Cursor (✸) + Precision Center Dot
   ========================================================================== */

(function () {
  function initCustomCursor() {
    var cursor = document.getElementById("custom-cursor");
    if (!cursor) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    document.body.classList.add("has-custom-cursor");
    var labelEl = cursor.querySelector(".custom-cursor__label");
    var pourTimer = null;

    window.addEventListener("mousemove", function (e) {
      if (window.innerWidth <= 760) {
        cursor.classList.remove("is-visible", "is-pressed", "is-link", "is-pill", "is-water-can");
        return;
      }
      cursor.style.transform = "translate3d(" + e.clientX + "px, " + e.clientY + "px, 0)";
      cursor.classList.add("is-visible");

      var target = e.target.closest("[data-cursor], a, button");
      cursor.classList.remove("is-link", "is-pill", "is-water-can");
      if (labelEl) labelEl.textContent = "";

      if (!target) return;

      var mode = target.getAttribute("data-cursor");
      if (mode === "water-can") {
        cursor.classList.add("is-water-can");
      } else if (mode === "case-study") {
        cursor.classList.add("is-pill");
        if (labelEl) labelEl.textContent = "Case study →";
      } else if (mode === "external") {
        cursor.classList.add("is-pill");
        if (labelEl) labelEl.textContent = "Open ↗";
      } else {
        cursor.classList.add("is-link");
      }
    });

    window.addEventListener("mousedown", function () {
      cursor.classList.add("is-pressed");
      if (cursor.classList.contains("is-water-can")) {
        cursor.classList.add("is-pouring");
        if (pourTimer) clearTimeout(pourTimer);
        pourTimer = setTimeout(function () {
          cursor.classList.remove("is-pouring");
        }, 720);
      }
    });

    window.addEventListener("mouseup", function () {
      cursor.classList.remove("is-pressed");
    });

    document.addEventListener("mouseleave", function () {
      cursor.classList.remove("is-visible", "is-pressed", "is-link", "is-pill", "is-water-can", "is-pouring");
      if (labelEl) labelEl.textContent = "";
    });

    window.addEventListener("hashchange", function () {
      cursor.classList.remove("is-pressed", "is-link", "is-pill", "is-water-can", "is-pouring");
      if (labelEl) labelEl.textContent = "";
    });
  }

  window.initCustomCursor = initCustomCursor;
})();

/* ==========================================================================
   Native System Pointer + Trailing Magnetic Coral Star (✸)
   ========================================================================== */

(function () {
  function initCustomCursor() {
    var cursor = document.getElementById("custom-cursor");
    if (!cursor) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    var labelEl = cursor.querySelector(".custom-cursor__label");
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var lerpFactor = reducedMotion ? 1 : 0.2;

    var targetX = -100;
    var targetY = -100;
    var curX = -100;
    var curY = -100;
    var visible = false;
    var rafId = null;

    function tick() {
      curX += (targetX - curX) * lerpFactor;
      curY += (targetY - curY) * lerpFactor;
      cursor.style.transform = "translate3d(" + curX.toFixed(1) + "px, " + curY.toFixed(1) + "px, 0)";

      if (Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curY = targetY;
        cursor.style.transform = "translate3d(" + curX + "px, " + curY + "px, 0)";
        rafId = null;
      }
    }

    window.addEventListener("mousemove", function (e) {
      targetX = e.clientX + 14;
      targetY = e.clientY + 16;

      if (!visible) {
        curX = targetX;
        curY = targetY;
        visible = true;
        cursor.classList.add("is-visible");
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }

      var target = e.target.closest("[data-cursor], a, button");
      cursor.classList.remove("is-link", "is-pill");
      if (labelEl) labelEl.textContent = "";

      if (!target) return;

      var mode = target.getAttribute("data-cursor");
      if (mode === "case-study") {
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
    });

    window.addEventListener("mouseup", function () {
      cursor.classList.remove("is-pressed");
    });

    document.addEventListener("mouseleave", function () {
      visible = false;
      cursor.classList.remove("is-visible", "is-pressed", "is-link", "is-pill");
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
  }

  window.initCustomCursor = initCustomCursor;
})();

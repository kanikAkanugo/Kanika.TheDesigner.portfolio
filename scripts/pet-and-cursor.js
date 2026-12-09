/* ==========================================================================
   Clean Apple-Minimal Custom Cursor (No Mascot Clutter)
   ========================================================================== */

(function () {
  function initCustomCursor() {
    var cursor = document.getElementById("custom-cursor");
    if (!cursor) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    document.body.classList.add("has-custom-cursor");
    var labelEl = cursor.querySelector(".custom-cursor__label");

    window.addEventListener("mousemove", function (e) {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
      cursor.classList.add("is-visible");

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

    document.addEventListener("mouseleave", function () {
      cursor.classList.remove("is-visible");
    });
  }

  window.initCustomCursor = initCustomCursor;
})();

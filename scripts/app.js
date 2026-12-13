/* ==========================================================================
   Kanika's Portfolio 2026 — Apple/Google Minimal + Pixel-Playful App
   ========================================================================== */

(function () {
  var DATA = window.PORTFOLIO_DATA;
  var appRoot = document.getElementById("app-root");
  var pendingScrollId = null;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderBurstStarSvg(className, fill) {
    var color = fill || "#FF583B";
    return (
      '<svg class="' + (className || "") + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<path d="M32 2 L38 22 L56 12 L42 28 L62 32 L42 36 L56 52 L38 42 L32 62 L26 42 L8 52 L22 36 L2 32 L22 28 L8 12 L26 22 Z" fill="' + color + '" />' +
      '</svg>'
    );
  }

  function renderSingleStarSvg(size, fill) {
    var s = size || 220;
    var c = fill || "#FF3D1B";
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 200 200" fill="none" aria-hidden="true">' +
        '<path d="M100 8 L124 68 L188 72 L138 112 L154 176 L100 140 L46 176 L62 112 L12 72 L76 68 Z" fill="' + c + '" />' +
        '<path d="M100 18 L120 71 L176 74 L132 109 L146 164 L100 133 L54 164 L68 109 L24 74 L80 71 Z" stroke="#ffffff" stroke-width="2" opacity="0.45" />' +
      '</svg>'
    );
  }

  var GARDEN_DROPS_KEY = "kanika_garden_drops";

  function renderFooterGardenSvg() {
    return (
      '<svg class="garden-svg" id="garden-svg" viewBox="0 0 360 220" fill="none" role="img" aria-label="Illustrated cluster of rubber plant, money plant, sunflower, and lilies">' +
        '<defs>' +
          '<filter id="garden-crayon" x="-6%" y="-6%" width="112%" height="112%">' +
            '<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" result="noise" />' +
            '<feDisplacementMap in="SourceGraphic" in2="noise" scale="2.1" xChannelSelector="R" yChannelSelector="G" />' +
          '</filter>' +
        '</defs>' +
        '<ellipse cx="180" cy="202" rx="142" ry="9" fill="rgba(15, 23, 42, 0.08)" />' +
        '<g filter="url(#garden-crayon)">' +
          '<!-- 1. Sunflower (Back-center terracotta pot) -->' +
          '<g class="garden-plant garden-plant--sunflower">' +
            '<path d="M188 158 Q186 112 190 68" stroke="#3b7a48" stroke-width="5" stroke-linecap="round" />' +
            '<path d="M187 124 Q166 112 162 126 Q174 134 187 124 Z" fill="#469156" />' +
            '<path d="M189 108 Q211 94 214 110 Q200 120 189 108 Z" fill="#3b7a48" />' +
            '<g transform="translate(190 64)">' +
              '<g class="sunflower-bloom">' +
              '<g fill="#fbbf24" stroke="#f59e0b" stroke-width="1.2">' +
                '<ellipse cx="0" cy="-22" rx="6.5" ry="12" />' +
                '<ellipse cx="0" cy="22" rx="6.5" ry="12" />' +
                '<ellipse cx="-22" cy="0" rx="12" ry="6.5" />' +
                '<ellipse cx="22" cy="0" rx="12" ry="6.5" />' +
                '<ellipse cx="-16" cy="-16" rx="11" ry="6" transform="rotate(45 -16 -16)" />' +
                '<ellipse cx="16" cy="-16" rx="11" ry="6" transform="rotate(-45 16 -16)" />' +
                '<ellipse cx="-16" cy="16" rx="11" ry="6" transform="rotate(-45 -16 16)" />' +
                '<ellipse cx="16" cy="16" rx="11" ry="6" transform="rotate(45 16 16)" />' +
              '</g>' +
              '<circle cx="0" cy="0" r="15" fill="#4a2816" />' +
              '<circle cx="-5" cy="-2" r="2.2" fill="#ffffff" />' +
              '<circle cx="5" cy="-2" r="2.2" fill="#ffffff" />' +
              '<circle cx="-4.5" cy="-2" r="1.1" fill="#111111" />' +
              '<circle cx="5.5" cy="-2" r="1.1" fill="#111111" />' +
              '<ellipse cx="-8" cy="2.5" rx="2.6" ry="1.5" fill="#ff7e79" opacity="0.85" />' +
              '<ellipse cx="8" cy="2.5" rx="2.6" ry="1.5" fill="#ff7e79" opacity="0.85" />' +
              '<path d="M-3.5 4.5 Q0 7.5 3.5 4.5" stroke="#fde68a" stroke-width="1.5" stroke-linecap="round" />' +
              '</g>' +
            '</g>' +
            '<g class="garden-sprout garden-sprout--sunflower">' +
              '<path d="M190 128 Q216 96 225 60" stroke="#3b7a48" stroke-width="4" stroke-linecap="round" />' +
              '<g transform="translate(226 57) scale(0.74)">' +
                '<g fill="#fcd34d" stroke="#f59e0b" stroke-width="1.2">' +
                  '<ellipse cx="0" cy="-20" rx="6" ry="11" />' +
                  '<ellipse cx="0" cy="20" rx="6" ry="11" />' +
                  '<ellipse cx="-20" cy="0" rx="11" ry="6" />' +
                  '<ellipse cx="20" cy="0" rx="11" ry="6" />' +
                  '<ellipse cx="-14" cy="-14" rx="10" ry="5.5" transform="rotate(45 -14 -14)" />' +
                  '<ellipse cx="14" cy="-14" rx="10" ry="5.5" transform="rotate(-45 14 -14)" />' +
                  '<ellipse cx="-14" cy="14" rx="10" ry="5.5" transform="rotate(-45 -14 14)" />' +
                  '<ellipse cx="14" cy="14" rx="10" ry="5.5" transform="rotate(45 14 14)" />' +
                '</g>' +
                '<circle cx="0" cy="0" r="13" fill="#4a2816" />' +
              '</g>' +
            '</g>' +
            '<path d="M162 156 L218 156 L211 197 Q190 202 169 197 Z" fill="#d96b43" stroke="#b94d28" stroke-width="1.4" />' +
            '<rect x="158" y="150" width="64" height="10" rx="4" fill="#e57c56" stroke="#b94d28" stroke-width="1.4" />' +
          '</g>' +

          '<!-- 2. Rubber Plant (Left dark clay pot) -->' +
          '<g class="garden-plant garden-plant--rubber">' +
            '<path d="M78 160 Q76 122 82 88" stroke="#4d3b32" stroke-width="4.5" stroke-linecap="round" />' +
            '<path d="M79 138 C52 128 42 104 60 96 C74 90 82 114 79 138 Z" fill="#214f3b" stroke="#183a2b" stroke-width="1.2" />' +
            '<path d="M79 136 Q64 114 61 100" stroke="#8ec49f" stroke-width="1.3" stroke-linecap="round" />' +
            '<path d="M80 128 C108 118 118 94 100 86 C86 80 78 104 80 128 Z" fill="#4d2638" stroke="#361926" stroke-width="1.2" />' +
            '<path d="M81 125 Q95 104 99 90" stroke="#d99aaa" stroke-width="1.2" stroke-linecap="round" />' +
            '<path d="M81 102 C64 80 72 56 84 56 C96 56 100 80 81 102 Z" fill="#296248" stroke="#183a2b" stroke-width="1.2" />' +
            '<path d="M82 99 L83 62" stroke="#9ad4ae" stroke-width="1.2" stroke-linecap="round" />' +
            '<g class="garden-sprout garden-sprout--rubber">' +
              '<path d="M82 84 Q78 58 84 38" stroke="#296248" stroke-width="3.2" stroke-linecap="round" />' +
              '<path d="M83 64 C56 54 52 34 68 30 C80 28 84 48 83 64 Z" fill="#347556" stroke="#183a2b" stroke-width="1.2" />' +
              '<path d="M83 56 C104 44 108 26 94 24 C83 22 80 42 83 56 Z" fill="#ff583b" opacity="0.88" />' +
              '<path d="M84 42 Q90 20 82 14 Q76 24 84 42 Z" fill="#ff7e67" />' +
            '</g>' +
            '<path d="M52 158 L104 158 L98 197 Q78 201 58 197 Z" fill="#323542" stroke="#1e2029" stroke-width="1.4" />' +
            '<rect x="48" y="152" width="60" height="9" rx="4" fill="#3f4352" stroke="#1e2029" stroke-width="1.4" />' +
          '</g>' +

          '<!-- 3. Money Plant / Pothos (Front-left speckled ceramic pot) -->' +
          '<g class="garden-plant garden-plant--money">' +
            '<path d="M126 164 Q118 140 108 128" stroke="#358654" stroke-width="3" stroke-linecap="round" />' +
            '<path d="M132 164 Q142 138 152 130" stroke="#358654" stroke-width="3" stroke-linecap="round" />' +
            '<path d="M108 130 C92 122 92 104 108 112 C116 102 124 116 108 130 Z" fill="#46ae6e" stroke="#287246" stroke-width="1.2" />' +
            '<path d="M152 132 C168 124 166 104 150 114 C142 104 136 118 152 132 Z" fill="#358654" stroke="#245d3a" stroke-width="1.2" />' +
            '<path d="M130 156 C114 138 122 122 131 130 C140 122 148 138 130 156 Z" fill="#57c482" stroke="#2d7a4c" stroke-width="1.2" />' +
            '<g class="garden-sprout garden-sprout--money">' +
              '<path d="M116 166 Q98 184 108 202" stroke="#2d7a4c" stroke-width="2.6" stroke-linecap="round" />' +
              '<path d="M105 186 C89 180 88 196 102 198 C108 202 114 192 105 186 Z" fill="#8ee3af" stroke="#2d7a4c" stroke-width="1.1" />' +
              '<path d="M142 166 Q160 184 150 202" stroke="#2d7a4c" stroke-width="2.6" stroke-linecap="round" />' +
              '<path d="M153 188 C168 182 169 198 155 200 C149 204 144 194 153 188 Z" fill="#46ae6e" stroke="#245d3a" stroke-width="1.1" />' +
            '</g>' +
            '<path d="M108 164 L152 164 L147 198 Q130 202 113 198 Z" fill="#f2eadc" stroke="#cfc2ae" stroke-width="1.4" />' +
            '<rect x="104" y="159" width="52" height="8" rx="4" fill="#fbf6ee" stroke="#cfc2ae" stroke-width="1.4" />' +
            '<circle cx="122" cy="179" r="1.4" fill="#b8aa96" />' +
            '<circle cx="137" cy="186" r="1.2" fill="#b8aa96" />' +
          '</g>' +

          '<!-- 4. Lilies (Right sage pot) -->' +
          '<g class="garden-plant garden-plant--lily">' +
            '<path d="M266 158 Q250 112 246 84" stroke="#2f7d54" stroke-width="4" stroke-linecap="round" />' +
            '<path d="M276 158 Q290 114 298 86" stroke="#276946" stroke-width="4" stroke-linecap="round" />' +
            '<path d="M270 158 Q272 118 272 90" stroke="#368b5e" stroke-width="3.6" stroke-linecap="round" />' +
            '<!-- Base Lily -->' +
            '<g transform="translate(272 86)">' +
              '<path d="M0 6 C-18 -2 -22 -20 -4 -18 C-10 -32 10 -32 4 -18 C22 -20 18 -2 0 6 Z" fill="#fff8f6" stroke="#e4b3a6" stroke-width="1.4" />' +
              '<circle cx="0" cy="-9" r="3" fill="#ff583b" />' +
              '<path d="M0 -9 L-6 -16 M0 -9 L6 -16 M0 -9 L0 -18" stroke="#f59e0b" stroke-width="1.3" stroke-linecap="round" />' +
            '</g>' +
            '<!-- Opening Twin Lily + Star Sparkle -->' +
            '<g class="garden-sprout garden-sprout--lily">' +
              '<path d="M274 114 Q298 84 304 56" stroke="#2f7d54" stroke-width="3" stroke-linecap="round" />' +
              '<g transform="translate(305 52) rotate(14)">' +
                '<path d="M0 6 C-16 -2 -20 -18 -4 -16 C-8 -28 8 -28 4 -16 C20 -18 16 -2 0 6 Z" fill="#fff5f2" stroke="#ff7e67" stroke-width="1.4" />' +
                '<circle cx="0" cy="-8" r="2.8" fill="#ff3d1b" />' +
              '</g>' +
              '<g transform="translate(245 58) rotate(-14) scale(0.86)">' +
                '<path d="M0 6 C-16 -2 -20 -18 -4 -16 C-8 -28 8 -28 4 -16 C20 -18 16 -2 0 6 Z" fill="#fff5f2" stroke="#e4b3a6" stroke-width="1.4" />' +
                '<circle cx="0" cy="-8" r="2.6" fill="#ff583b" />' +
              '</g>' +
              '<path class="garden-coral-star" d="M274 28 L277 35 L284 32 L279 38 L286 40 L279 42 L284 48 L277 45 L274 52 L271 45 L264 48 L269 42 L262 40 L269 38 L264 32 L271 35 Z" fill="#ff583b" />' +
            '</g>' +
            '<path d="M244 158 L298 158 L292 197 Q271 201 250 197 Z" fill="#cedbd0" stroke="#9fb3a2" stroke-width="1.4" />' +
            '<rect x="240" y="152" width="62" height="9" rx="4" fill="#dde7df" stroke="#9fb3a2" stroke-width="1.4" />' +
          '</g>' +
        '</g>' +

        '<!-- Animated Watering Drops & Sparkles -->' +
        '<g class="garden-water-fx" aria-hidden="true">' +
          '<path class="water-drop water-drop--1" d="M84 12 C84 12 78 21 78 25 A6 6 0 0 0 90 25 C90 21 84 12 84 12 Z" fill="#38bdf8" />' +
          '<path class="water-drop water-drop--2" d="M134 18 C134 18 128 27 128 31 A6 6 0 0 0 140 31 C140 27 134 18 134 18 Z" fill="#0ea5e9" />' +
          '<path class="water-drop water-drop--3" d="M190 8 C190 8 184 17 184 21 A6 6 0 0 0 196 21 C196 17 190 8 190 8 Z" fill="#38bdf8" />' +
          '<path class="water-drop water-drop--4" d="M244 16 C244 16 238 25 238 29 A6 6 0 0 0 250 29 C250 25 244 16 244 16 Z" fill="#0ea5e9" />' +
          '<path class="water-drop water-drop--5" d="M294 10 C294 10 288 19 288 23 A6 6 0 0 0 300 23 C300 19 294 10 294 10 Z" fill="#38bdf8" />' +
          '<circle class="water-sparkle water-sparkle--1" cx="110" cy="48" r="3" fill="#ff583b" />' +
          '<circle class="water-sparkle water-sparkle--2" cx="218" cy="30" r="3" fill="#fbbf24" />' +
          '<circle class="water-sparkle water-sparkle--3" cx="268" cy="40" r="2.8" fill="#ff583b" />' +
        '</g>' +
      '</svg>'
    );
  }

  function getSavedGardenDrops() {
    try {
      var n = parseInt(localStorage.getItem(GARDEN_DROPS_KEY), 10);
      if (!isNaN(n) && n >= 0) return n;
    } catch (e) {}
    return 0;
  }

  function renderFooter() {
    var drops = getSavedGardenDrops();
    var stage = Math.min(4, drops);
    var countText = drops > 0 ? drops + (drops === 1 ? " drop given" : " drops given") : "Needs water";
    return (
      '<footer class="site-footer">' +
        '<div class="footer-garden-stage garden-stage-' + stage + '" id="footer-garden-stage">' +
          '<div class="footer-garden-canvas" id="footer-garden-canvas">' +
            renderFooterGardenSvg() +
          '</div>' +
          '<button type="button" class="garden-water-btn" id="garden-water-btn">' +
            '<span class="garden-water-btn__label">Water the plants</span>' +
            '<span class="garden-water-btn__drop" aria-hidden="true">💧</span>' +
          '</button>' +
          '<p class="footer-garden-caption" id="footer-garden-caption">' +
            'Help grow Kanika’s studio plants — a rubber plant, money plant, sunflower &amp; lilies. ' +
            '<span class="footer-garden-count" id="footer-garden-count">(' + escapeHtml(countText) + ')</span>' +
          '</p>' +
        '</div>' +
        '<div class="site-footer__inner">' +
          '<div class="site-footer__brand">' +
            '<p class="site-footer__quote">“' + escapeHtml(DATA.owner.quote) + '”</p>' +
          '</div>' +
          '<div class="site-footer__actions">' +
            '<div class="footer-cta-group" aria-label="Connect with Kanika">' +
              '<a class="footer-cta-btn" href="mailto:' + escapeHtml(DATA.owner.email) + '">Email ↗</a>' +
              '<a class="footer-cta-btn" href="' + escapeHtml(DATA.owner.linkedin) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">LinkedIn ↗</a>' +
              '<a class="footer-cta-btn" href="' + escapeHtml(DATA.owner.behance) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">Behance ↗</a>' +
            '</div>' +
            '<button type="button" class="footer-top-btn" data-scroll-top="true" aria-label="Back to top">Top ↑</button>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  var gardenShowerTimer = null;

  function initFooterGarden() {
    var stageEl = document.getElementById("footer-garden-stage");
    var waterBtn = document.getElementById("garden-water-btn");
    var captionEl = document.getElementById("footer-garden-caption");
    var svgEl = document.getElementById("garden-svg");
    if (!stageEl || !waterBtn || !captionEl) return;

    var messages = [
      "Fresh drop! The Money Plant unfurled new trailing heart leaves.",
      "Splash! The Rubber Plant pushed up a glossy burgundy-green shoot.",
      "Sunlight & water — a second golden Sunflower bloomed beside the first!",
      "Full bloom! Soft ivory & coral Lilies opened with a ✸ sparkle.",
      "Every visitor drop keeps Kanika’s studio bunch thriving!"
    ];

    function triggerWater() {
      var drops = getSavedGardenDrops() + 1;
      try { localStorage.setItem(GARDEN_DROPS_KEY, String(drops)); } catch (e) {}

      var stage = Math.min(4, drops);
      stageEl.className = "footer-garden-stage garden-stage-" + stage + " is-watering";
      void stageEl.offsetWidth;

      if (gardenShowerTimer) clearTimeout(gardenShowerTimer);
      gardenShowerTimer = setTimeout(function () {
        stageEl.classList.remove("is-watering");
      }, 900);

      var msg = drops <= 4 ? messages[drops - 1] : messages[(drops - 1) % messages.length];
      var countLabel = drops + (drops === 1 ? " drop given" : " drops given");
      captionEl.innerHTML =
        escapeHtml(msg) + ' <span class="footer-garden-count" id="footer-garden-count">(' + escapeHtml(countLabel) + ')</span>';
    }

    waterBtn.addEventListener("click", triggerWater);
    if (svgEl) svgEl.addEventListener("click", triggerWater);
  }

  /* ---------- Main Portfolio Page (#/) ---------- */
  function renderMainPortfolio() {
    var dnaCardsHtml = DATA.meetDesigner.cards
      .map(function (card, cardIdx) {
        var inner = "";
        var footerHtml = "";

        if (cardIdx === 0 && card.bullets) {
          inner =
            '<div class="dna-perk-list" id="dna-perk-list">' +
              card.bullets
                .map(function (b, bIdx) {
                  var checked = bIdx < 2 ? " is-checked" : "";
                  return (
                    '<button type="button" class="dna-perk-btn' + checked + '" data-perk-idx="' + bIdx + '">' +
                      '<span class="dna-perk-check" aria-hidden="true">✓</span>' +
                      '<span>' + escapeHtml(b) + '</span>' +
                    '</button>'
                  );
                })
                .join("") +
            '</div>';
          footerHtml = '<div class="dna-card__foot"><span class="dna-card__foot-tag" id="dna-perk-count">2/' + card.bullets.length + ' · Tap traits</span></div>';
        } else if (cardIdx === 1 && card.items) {
          inner =
            '<div class="dna-strand-list" id="dna-strand-list">' +
              card.items
                .map(function (it, sIdx) {
                  var active = sIdx === 0 ? " is-active" : "";
                  return (
                    '<button type="button" class="dna-strand-btn' + active + '" data-strand-idx="' + sIdx + '">' +
                      '<span class="dna-strand-head"><strong>' + escapeHtml(it.label) + '</strong><span class="dna-strand-num">0' + (sIdx + 1) + '</span></span>' +
                      '<span class="dna-strand-quote">' + escapeHtml(it.quote) + '</span>' +
                    '</button>'
                  );
                })
                .join("") +
            '</div>';
          footerHtml = '<div class="dna-card__foot"><button type="button" class="dna-card__foot-btn" id="dna-strand-next">Next · 1/' + card.items.length + ' ↻</button></div>';
        } else if (cardIdx === 2 && card.bullets) {
          var appBullets = card.bullets.slice(0, 3);
          inner =
            '<div class="dna-app-list" id="dna-app-list">' +
              appBullets
                .map(function (b, aIdx) {
                  var on = aIdx !== 1 ? " is-on" : "";
                  return (
                    '<button type="button" class="dna-app-toggle' + on + '" data-app-idx="' + aIdx + '" aria-pressed="' + (aIdx !== 1 ? "true" : "false") + '">' +
                      '<span class="dna-app-label">' + escapeHtml(b) + '</span>' +
                      '<span class="dna-switch" aria-hidden="true"><span class="dna-switch-knob"></span></span>' +
                    '</button>'
                  );
                })
                .join("") +
            '</div>' +
            '<div class="dna-app-undo-note" id="dna-app-undo-note">Infinite Undo (I iterate, not regret.)</div>';
          footerHtml =
            '<div class="dna-card__foot">' +
              '<span class="dna-app-ver" id="dna-app-ver"><span class="dna-live-dot" aria-hidden="true"></span>v2.6</span>' +
              '<button type="button" class="dna-card__foot-btn" id="dna-undo-btn">⌘Z Undo</button>' +
            '</div>';
        }

        return (
          '<div class="dna-card dna-card--' + escapeHtml(card.variant) + '" data-dna-card="' + cardIdx + '">' +
            '<h3 class="dna-card__title">' + escapeHtml(card.title) + '</h3>' +
            inner +
            footerHtml +
            renderBurstStarSvg("dna-card__star", "#ffffff") +
          '</div>'
        );
      })
      .join("");

    var statementHtml = DATA.statement.lines
      .map(function (line) {
        return (
          '<div>' +
            (line.pre ? escapeHtml(line.pre) : "") +
            '<span class="is-accent">' + escapeHtml(line.accent) + '</span>' +
            (line.mid ? escapeHtml(line.mid) : "") +
            (line.post ? escapeHtml(line.post) : "") +
          '</div>'
        );
      })
      .join("");

    function renderPillIconSvg(name) {
      if (name === "heart") {
        return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.4l-1.3-1.2C5.4 14.4 2 11.3 2 7.5 2 4.5 4.4 2.2 7.4 2.2c1.7 0 3.4.8 4.6 2.1 1.2-1.3 2.9-2.1 4.6-2.1 3 0 5.4 2.3 5.4 5.3 0 3.8-3.4 6.9-8.7 11.7L12 20.4z"/></svg>';
      }
      if (name === "layers") {
        return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3L3 8l9 5 9-5-9-5zm-9 9l9 5 9-5-2.1-1.2L12 14.7 5.1 10.8 3 12zm0 4l9 5 9-5-2.1-1.2L12 18.7l-6.9-3.9L3 16z"/></svg>';
      }
      if (name === "bolt") {
        return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 2L5 13h6l-1.5 9L19 10h-6l.5-8z"/></svg>';
      }
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7l10 10M17 8v9H8"/></svg>';
    }

    function renderTagButton(t, idx) {
      var isIcon = Boolean(t.icon);
      var inner = isIcon ? renderPillIconSvg(t.icon) : escapeHtml(t.text);
      return (
        '<button type="button" class="capability-pill' + (isIcon ? " capability-pill--icon" : "") + '" ' +
        'data-cap-idx="' + idx + '" ' +
        'style="background:' + escapeHtml(t.bg) + ';color:' + escapeHtml(t.color) + ';--pill-rot:' + escapeHtml(t.rot) + ';"' +
        (isIcon ? ' aria-label="' + escapeHtml(t.note) + '"' : "") + '>' +
          inner +
        '</button>'
      );
    }

    var row1Html = DATA.statement.tags
      .map(function (t, idx) { return t.row === 1 ? renderTagButton(t, idx) : ""; })
      .join("");
    var row2Html = DATA.statement.tags
      .map(function (t, idx) { return t.row !== 1 ? renderTagButton(t, idx) : ""; })
      .join("");

    var capabilityPillsHtml =
      '<div class="capability-row">' + row1Html + '</div>' +
      '<div class="capability-row">' + row2Html + '</div>';

    var marqueeSegment = DATA.owner.marqueeItems
      .map(function (item) {
        return '<span>' + escapeHtml(item) + '</span><span class="ticker-star" aria-hidden="true">✸</span>';
      })
      .join("");

    var highlightsHtml = DATA.starSpotlight.highlights
      .map(function (h, idx) {
        if (h.posts && h.posts.length) {
          return (
            '<div class="star-highlight-row" id="linkedin-live-card" data-hi="' + idx + '">' +
              '<div class="star-highlight-top">' +
                '<div class="star-highlight-tag">' + escapeHtml(h.tag) + '</div>' +
                '<div class="star-highlight-actions">' +
                  '<button type="button" class="star-mini-btn" id="li-next-btn">1/' + h.posts.length + ' · Next ↻</button>' +
                  '<a class="star-mini-btn" href="' + escapeHtml(h.profileUrl) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">Open ↗</a>' +
                '</div>' +
              '</div>' +
              '<div class="star-highlight-metric" id="li-metric">' + escapeHtml(h.posts[0].metric) + '</div>' +
              '<div id="li-detail" style="font-size:13.5px;color:var(--color-ink-secondary);">' + escapeHtml(h.posts[0].detail) + '</div>' +
            '</div>'
          );
        }
        return (
          '<div class="star-highlight-row" data-hi="' + idx + '">' +
            '<div class="star-highlight-tag">' + escapeHtml(h.tag) + '</div>' +
            '<div class="star-highlight-metric">' + escapeHtml(h.metric) + '</div>' +
            '<div style="font-size:13.5px;color:var(--color-ink-secondary);">' + escapeHtml(h.detail) + '</div>' +
          '</div>'
        );
      })
      .join("");

    var orbitPillsHtml = (DATA.starSpotlight.orbitRoles || [])
      .map(function (role, idx) {
        var postAttr = typeof role.liPostIndex === "number" ? ' data-li-post="' + role.liPostIndex + '"' : "";
        return (
          '<button type="button" class="orbit-pill orbit-pill--' + escapeHtml(role.pos) + '"' +
            ' data-orbit-idx="' + idx + '"' +
            ' data-target-hi="' + role.targetHighlight + '"' +
            postAttr + '>' +
            '<span class="orbit-pill-dot" aria-hidden="true"></span>' +
            '<span>' + escapeHtml(role.label) + '</span>' +
          '</button>'
        );
      })
      .join("");

    var sideHustlesHtml = DATA.sideHustles
      .map(function (item) {
        var imgs = (item.images || [])
          .map(function (im) {
            return '<img class="' + escapeHtml(im.className) + '" src="' + escapeHtml(im.src) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async" />';
          })
          .join("");

        var hasMultiLinks = Boolean(item.links && item.links.length);
        var cardOpen = item.url
          ? '<a class="side-folder-card" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">'
          : hasMultiLinks
            ? '<button type="button" class="side-folder-card side-folder-card--btn" data-side-modal="' + escapeHtml(item.id) + '" data-cursor="external">'
            : '<div class="side-folder-card">';
        var cardClose = item.url ? '</a>' : hasMultiLinks ? '</button>' : '</div>';

        return (
          '<div class="side-card-wrap">' +
            (item.stickerTopRight ? '<img class="side-sticker-tr" src="' + escapeHtml(item.stickerTopRight) + '" alt="" aria-hidden="true" loading="lazy" />' : "") +
            cardOpen +
              '<div class="side-folder-media side-folder-media--' + escapeHtml(item.id) + '">' + imgs + '</div>' +
              '<div class="side-folder-flap">' +
                '<h3>' + escapeHtml(item.title) + (item.url || hasMultiLinks ? '&nbsp;<span style="font-size:14px;opacity:0.65;white-space:nowrap;">↗</span>' : '') + '</h3>' +
                '<p>' + escapeHtml(item.subtitle) + '</p>' +
              '</div>' +
            cardClose +
            (item.stickerBottomLeft ? '<img class="side-sticker-bl" src="' + escapeHtml(item.stickerBottomLeft) + '" alt="" aria-hidden="true" loading="lazy" />' : "") +
          '</div>'
        );
      })
      .join("");

    var folderFxBySlug = {
      "pharmaceutical":
        '<span class="pharma-folder-laser" aria-hidden="true"></span>' +
        '<span class="pharma-folder-verified" aria-hidden="true">✓ Verified</span>',
      "redesigning-croma":
        '<span class="croma-folder-sheen" aria-hidden="true"></span>' +
        '<span class="croma-folder-badge" aria-hidden="true">◆ Price Locked</span>',
      "delhi-metro-sarthi":
        '<div class="metro-folder-track" aria-hidden="true"><span class="metro-track-dot"></span></div>' +
        '<span class="metro-folder-badge" aria-hidden="true">● Live Route</span>',
      "courier-service":
        '<div class="courier-folder-sync" aria-hidden="true"><span class="courier-sync-dot"></span></div>' +
        '<span class="courier-folder-badge" aria-hidden="true">⇄ Synced</span>'
    };

    var projectsHtml = DATA.projects
      .map(function (proj) {
        var imgs = proj.images
          .map(function (im) {
            return '<img class="' + escapeHtml(im.className) + '" src="' + escapeHtml(im.src) + '" alt="' + escapeHtml(proj.title) + '" loading="lazy" decoding="async" />';
          })
          .join("");

        var stageContent = imgs + (folderFxBySlug[proj.slug] || "");

        return (
          '<div class="project-folder-col">' +
            '<a class="apple-folder-card" href="#/work/' + escapeHtml(proj.slug) + '" style="background:' + escapeHtml(proj.gradient) + ';" data-cursor="case-study">' +
              '<div class="folder-visual-stage">' + stageContent + '</div>' +
              '<div class="folder-glass-flap">' +
                '<h3>' + escapeHtml(proj.title) + '</h3>' +
                '<p>' + escapeHtml(proj.subtitle) + '</p>' +
              '</div>' +
            '</a>' +
            '<div class="project-index-num">' + escapeHtml(proj.number) + '</div>' +
          '</div>'
        );
      })
      .join("");

    var heroLettersHtml = "Kanika"
      .split("")
      .map(function (ch, idx) {
        return '<span class="hero-k-letter" style="--li:' + idx + ';"><span class="hero-k-char">' + ch + '</span></span>';
      })
      .join("") +
      '<span class="hero-k-letter hero-k-dot" style="--li:6;" id="hero-k-dot"><span class="hero-k-char">.</span></span>';

    appRoot.innerHTML =
      '<div class="portfolio-main">' +
        '<!-- Section 1: Kinetic Open Editorial Hero (Kanika) -->' +
        '<section class="hero-section">' +
          '<div class="hero-open-canvas" id="hero-open-canvas">' +
            '<div class="hero-ambient-glow" aria-hidden="true"></div>' +
            '<div class="hero-editorial-col">' +
              '<h1 class="hero-editorial-title" id="hero-editorial-title">' +
                '<span class="hero-line-mask"><span class="hero-editorial-muted hero-line-in" style="--di:0;">hello,</span></span>' +
                '<span class="hero-line-mask"><span class="hero-editorial-muted hero-line-in" style="--di:1;">my name is</span></span>' +
                '<span class="hero-line-mask hero-line-mask--name">' +
                  '<button type="button" class="hero-editorial-name" id="hero-name-trigger" aria-label="Kanika">' +
                    heroLettersHtml +
                  '</button>' +
                '</span>' +
              '</h1>' +
              '<p class="hero-role-statement">' +
                '<span class="hero-line-mask"><span class="hero-line-in" style="--di:3.8;">I am a <span class="hero-role-accent">UX/UI Designer.</span></span></span>' +
              '</p>' +
            '</div>' +
            '<div class="hero-editorial-bio">' +
              '<p class="hero-editorial-sub">' + escapeHtml(DATA.owner.philosophy) + '</p>' +
              '<div class="hero-actions">' +
                '<a class="btn-apple-primary" href="#sec-projects" data-anchor="sec-projects">Explore work ↓</a>' +
                '<a class="btn-apple-ghost" href="#sec-about" data-anchor="sec-about">Meet Kanika</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- Section 2: Slide 2 Meet The Designer -->' +
        '<section class="meet-grid" id="sec-about">' +
          '<div class="portrait-stage">' +
            '<div class="portrait-arch-card">' +
              '<img src="' + escapeHtml(DATA.meetDesigner.portrait) + '" alt="' + escapeHtml(DATA.owner.fullName) + '" decoding="async" />' +
              '<span class="portrait-caption-pill"><span class="live-loc-dot" aria-hidden="true"></span>' + escapeHtml(DATA.owner.location) + '</span>' +
            '</div>' +
            '<div class="portrait-star-accent" aria-hidden="true">' + renderSingleStarSvg(48, "#FF583B") + '</div>' +
          '</div>' +
          '<div class="meet-content-col">' +
            '<h2 class="meet-pixel-heading">Meet The<br/>Designer <span style="color:var(--color-primary);font-size:0.65em;">✸</span></h2>' +
            '<p class="meet-intro-copy"><strong>Multidisciplinary</strong> designer exploring the intersection of research, interaction, systems thinking, and visual craft. Design, to me, is the art of making complexity disappear.</p>' +
            '<div class="dna-mobile-tabs" id="dna-mobile-tabs" aria-label="Switch designer card">' +
              '<button type="button" class="dna-mobile-tab is-active" data-dna-tab="0">Traits</button>' +
              '<button type="button" class="dna-mobile-tab" data-dna-tab="1">Design DNA</button>' +
              '<button type="button" class="dna-mobile-tab" data-dna-tab="2">If App</button>' +
              '<span class="dna-mobile-hint" aria-hidden="true">Swipe →</span>' +
            '</div>' +
            '<div class="dna-cards-grid" id="dna-cards-grid">' + dnaCardsHtml + '</div>' +
          '</div>' +
        '</section>' +

        '<!-- Section 3: Slide 3 Statement + Slide 4 Marquee -->' +
        '<section class="statement-section">' +
          '<h2 class="statement-headline">' + statementHtml + '</h2>' +
          '<div class="capability-pills" id="capability-pills">' + capabilityPillsHtml + '</div>' +
          '<div class="capability-note-line" id="capability-note-line"><span class="capability-note-dot" id="capability-note-dot"></span><span id="capability-note-text">Tap any pill to see how it shapes my work.</span></div>' +
        '</section>' +

        '<div class="ticker-ribbon" aria-hidden="true">' +
          '<div class="ticker-track">' + marqueeSegment + marqueeSegment + marqueeSegment + '</div>' +
        '</div>' +

        '<!-- Section 4: Slide 5 Interactive Orbiting Role Hub -->' +
        '<section class="star-spotlight-wrap" id="star-spotlight-section">' +
          '<div class="star-spotlight-emblem" id="star-orbit-hub">' +
            '<div class="star-orbit-ring" aria-hidden="true"></div>' +
            '<button type="button" class="star-hub-core" id="star-hub-core" aria-label="Highlight all roles around Kanika">' +
              renderSingleStarSvg(190, "#FF3D1B") +
              '<h2 class="star-spotlight-title">' + escapeHtml(DATA.starSpotlight.headline) + '</h2>' +
            '</button>' +
            orbitPillsHtml +
          '</div>' +
          '<div class="star-highlights-list" id="star-highlights-list">' +
            highlightsHtml +
          '</div>' +
        '</section>' +

        '<!-- Section 6: Slide 6 Others (Side Hustle) -->' +
        '<section id="sec-side-hustle">' +
          '<div class="section-header-clean">' +
            '<div class="others-heading-lockup">' +
              '<div class="others-title-row">' +
                '<h2 class="section-heading-apple">Others</h2>' +
                '<img class="others-pixel-avatar" src="assets/side-avatar.png" alt="" aria-hidden="true" loading="lazy" />' +
              '</div>' +
              '<p class="section-sub-apple">( Side Hustle )</p>' +
            '</div>' +
          '</div>' +
          '<div class="side-hustle-grid">' + sideHustlesHtml + '</div>' +
        '</section>' +

        '<!-- Section 7: Slide 7 Selected Projects -->' +
        '<section id="sec-projects">' +
          '<div class="section-header-clean">' +
            '<div>' +
              '<h2 class="section-heading-apple">Selected<br/>Projects</h2>' +
            '</div>' +
            '<span style="font-size:13.5px;color:var(--color-ink-muted);">Click any folder to open case study →</span>' +
          '</div>' +
          '<div class="selected-projects-grid">' + projectsHtml + '</div>' +
        '</section>' +
      '</div>' +
      renderFooter();

    initHeroInteraction();
    initDnaCards();
    initCapabilityPills();
    initLinkedInCard();
    initStarOrbitHub();
  }

  function initDnaCards() {
    var perkList = document.getElementById("dna-perk-list");
    var perkCountEl = document.getElementById("dna-perk-count");
    if (perkList && perkCountEl) {
      var perkBtns = Array.prototype.slice.call(perkList.querySelectorAll(".dna-perk-btn"));
      function syncPerks() {
        var count = perkBtns.filter(function (b) { return b.classList.contains("is-checked"); }).length;
        perkCountEl.textContent = count === perkBtns.length
          ? count + "/" + perkBtns.length + " · Ready to ship ✸"
          : count + "/" + perkBtns.length + " · Tap traits";
      }
      perkBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          btn.classList.toggle("is-checked");
          syncPerks();
        });
      });
    }

    var strandList = document.getElementById("dna-strand-list");
    var strandNextBtn = document.getElementById("dna-strand-next");
    if (strandList && strandNextBtn) {
      var strandBtns = Array.prototype.slice.call(strandList.querySelectorAll(".dna-strand-btn"));
      var activeStrand = 0;
      function setStrand(idx) {
        activeStrand = ((idx % strandBtns.length) + strandBtns.length) % strandBtns.length;
        strandBtns.forEach(function (b, i) {
          b.classList.toggle("is-active", i === activeStrand);
        });
        strandNextBtn.textContent = "Next · " + (activeStrand + 1) + "/" + strandBtns.length + " ↻";
      }
      strandBtns.forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          setStrand(idx);
        });
      });
      strandNextBtn.addEventListener("click", function () {
        setStrand(activeStrand + 1);
      });
    }

    var appList = document.getElementById("dna-app-list");
    var undoBtn = document.getElementById("dna-undo-btn");
    var verEl = document.getElementById("dna-app-ver");
    var undoNoteEl = document.getElementById("dna-app-undo-note");
    if (appList) {
      var toggles = Array.prototype.slice.call(appList.querySelectorAll(".dna-app-toggle"));
      var appNotes = [
        "Always learning mode: ON",
        "Pixel grid snapped cleanly",
        "Espresso fuel topped up"
      ];
      toggles.forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          var nextOn = !btn.classList.contains("is-on");
          btn.classList.toggle("is-on", nextOn);
          btn.setAttribute("aria-pressed", nextOn ? "true" : "false");
          if (undoNoteEl) {
            undoNoteEl.textContent = nextOn ? appNotes[idx] : "Infinite Undo (I iterate, not regret.)";
          }
        });
      });
    }

    if (undoBtn && verEl && undoNoteEl) {
      var versions = [
        { ver: "v2.6", note: "Infinite Undo (I iterate, not regret.)" },
        { ver: "v2.7", note: "Undid clutter · 1px sharper!" },
        { ver: "v2.8", note: "Iterating fast · Zero regrets." },
        { ver: "∞.0", note: "All toggles synced & ready." }
      ];
      var vIdx = 0;
      var softCard = undoBtn.closest(".dna-card");
      undoBtn.addEventListener("click", function () {
        vIdx = (vIdx + 1) % versions.length;
        verEl.innerHTML = '<span class="dna-live-dot" aria-hidden="true"></span>' + escapeHtml(versions[vIdx].ver);
        undoNoteEl.textContent = versions[vIdx].note;
        if (softCard) {
          softCard.classList.remove("is-undo-pop");
          void softCard.offsetWidth;
          softCard.classList.add("is-undo-pop");
        }
      });
    }

    var cardsGrid = document.getElementById("dna-cards-grid");
    var mobileTabsWrap = document.getElementById("dna-mobile-tabs");
    if (cardsGrid && mobileTabsWrap) {
      var tabBtns = Array.prototype.slice.call(mobileTabsWrap.querySelectorAll(".dna-mobile-tab"));
      var cards = Array.prototype.slice.call(cardsGrid.querySelectorAll(".dna-card"));
      function setActiveTab(idx) {
        tabBtns.forEach(function (b, i) {
          b.classList.toggle("is-active", i === idx);
        });
      }
      tabBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-dna-tab"));
          setActiveTab(idx);
          if (cards[idx]) {
            cardsGrid.scrollTo({ left: Math.max(0, cards[idx].offsetLeft - 4), behavior: "smooth" });
          }
        });
      });
      var scrollTick = null;
      cardsGrid.addEventListener("scroll", function () {
        if (scrollTick) return;
        scrollTick = window.requestAnimationFrame(function () {
          scrollTick = null;
          var bestIdx = 0;
          var bestDist = Infinity;
          cards.forEach(function (c, i) {
            var dist = Math.abs((c.offsetLeft - 4) - cardsGrid.scrollLeft);
            if (dist < bestDist) {
              bestDist = dist;
              bestIdx = i;
            }
          });
          setActiveTab(bestIdx);
        });
      }, { passive: true });
    }
  }

  var setLinkedInPostFn = null;

  function initLinkedInCard() {
    var nextBtn = document.getElementById("li-next-btn");
    var metricEl = document.getElementById("li-metric");
    var detailEl = document.getElementById("li-detail");
    var liItem = DATA.starSpotlight.highlights.find(function (h) { return h.posts && h.posts.length; });
    if (!nextBtn || !metricEl || !detailEl || !liItem) return;

    var postIdx = 0;
    function applyPost(idx) {
      postIdx = ((idx % liItem.posts.length) + liItem.posts.length) % liItem.posts.length;
      var cur = liItem.posts[postIdx];
      metricEl.textContent = cur.metric;
      detailEl.textContent = cur.detail;
      nextBtn.textContent = (postIdx + 1) + "/" + liItem.posts.length + " · Next ↻";
    }
    setLinkedInPostFn = applyPost;

    nextBtn.addEventListener("click", function () {
      applyPost(postIdx + 1);
    });
  }

  function initStarOrbitHub() {
    var hub = document.getElementById("star-orbit-hub");
    var coreBtn = document.getElementById("star-hub-core");
    var list = document.getElementById("star-highlights-list");
    if (!hub || !coreBtn || !list) return;

    var pills = Array.prototype.slice.call(hub.querySelectorAll(".orbit-pill"));
    var rows = Array.prototype.slice.call(list.querySelectorAll(".star-highlight-row"));
    var lockedMode = null; // null | { type: "pill", idx: number } | { type: "all" }

    function applyHighlightState(mode) {
      pills.forEach(function (p) { p.classList.remove("is-active"); });
      rows.forEach(function (r) { r.classList.remove("is-spotlighted"); });
      coreBtn.classList.remove("is-active");
      list.classList.remove("has-focus");

      if (!mode) return;

      if (mode.type === "all") {
        coreBtn.classList.add("is-active");
        rows.forEach(function (r) { r.classList.add("is-spotlighted"); });
        return;
      }

      if (mode.type === "pill") {
        var pill = pills[mode.idx];
        if (!pill) return;
        pill.classList.add("is-active");
        var targetHi = Number(pill.getAttribute("data-target-hi"));
        list.classList.add("has-focus");
        rows.forEach(function (r) {
          if (Number(r.getAttribute("data-hi")) === targetHi) {
            r.classList.add("is-spotlighted");
          }
        });
        var postAttr = pill.getAttribute("data-li-post");
        if (postAttr !== null && setLinkedInPostFn) {
          setLinkedInPostFn(Number(postAttr));
        }
      } else if (mode.type === "row") {
        list.classList.add("has-focus");
        rows.forEach(function (r) {
          if (Number(r.getAttribute("data-hi")) === mode.hi) {
            r.classList.add("is-spotlighted");
          }
        });
        pills.forEach(function (p) {
          if (Number(p.getAttribute("data-target-hi")) === mode.hi) {
            p.classList.add("is-active");
          }
        });
      }
    }

    pills.forEach(function (pill, idx) {
      pill.addEventListener("mouseenter", function () {
        applyHighlightState({ type: "pill", idx: idx });
      });
      pill.addEventListener("focus", function () {
        applyHighlightState({ type: "pill", idx: idx });
      });
      pill.addEventListener("mouseleave", function () {
        applyHighlightState(lockedMode);
      });
      pill.addEventListener("blur", function () {
        applyHighlightState(lockedMode);
      });
      pill.addEventListener("click", function () {
        if (lockedMode && lockedMode.type === "pill" && lockedMode.idx === idx) {
          lockedMode = null;
        } else {
          lockedMode = { type: "pill", idx: idx };
        }
        applyHighlightState(lockedMode);
      });
    });

    coreBtn.addEventListener("mouseenter", function () {
      applyHighlightState({ type: "all" });
    });
    coreBtn.addEventListener("focus", function () {
      applyHighlightState({ type: "all" });
    });
    coreBtn.addEventListener("mouseleave", function () {
      applyHighlightState(lockedMode);
    });
    coreBtn.addEventListener("blur", function () {
      applyHighlightState(lockedMode);
    });
    coreBtn.addEventListener("click", function () {
      if (lockedMode && lockedMode.type === "all") {
        lockedMode = null;
      } else {
        lockedMode = { type: "all" };
      }
      applyHighlightState(lockedMode);
    });

    rows.forEach(function (row) {
      var hi = Number(row.getAttribute("data-hi"));
      row.addEventListener("mouseenter", function () {
        applyHighlightState({ type: "row", hi: hi });
      });
      row.addEventListener("mouseleave", function () {
        applyHighlightState(lockedMode);
      });
    });
  }

  function initCapabilityPills() {
    var wrap = document.getElementById("capability-pills");
    var noteTextEl = document.getElementById("capability-note-text");
    var noteDotEl = document.getElementById("capability-note-dot");
    if (!wrap || !noteTextEl) return;

    wrap.querySelectorAll("[data-cap-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-cap-idx"));
        var item = DATA.statement.tags[idx];
        wrap.querySelectorAll(".capability-pill").forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        if (item) {
          noteTextEl.textContent = (item.text ? item.text + ": " : "") + item.note;
          if (noteDotEl) noteDotEl.style.background = item.bg;
        }
      });
    });
  }

  function initHeroInteraction() {
    var canvas = document.getElementById("hero-open-canvas");
    var nameBtn = document.getElementById("hero-name-trigger");
    if (!canvas || !nameBtn) return;

    var letters = Array.prototype.slice.call(nameBtn.querySelectorAll(".hero-k-letter"));
    var rafId = null;
    var pointerX = 0;
    var pointerY = 0;

    function updateLetters() {
      rafId = null;
      var radius = 155;
      letters.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var cx = r.left + r.width * 0.5;
        var cy = r.top + r.height * 0.5;
        var dx = pointerX - cx;
        var dy = pointerY - cy;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < radius) {
          var t = Math.pow(1 - dist / radius, 1.6);
          var lift = (-12 * t).toFixed(2);
          var scale = (1 + 0.12 * t).toFixed(3);
          var tilt = ((dx / radius) * -6 * t).toFixed(2);
          el.style.transform = "translateY(" + lift + "px) scale(" + scale + ") rotate(" + tilt + "deg)";
        } else {
          el.style.transform = "";
        }
      });
    }

    canvas.addEventListener("mousemove", function (e) {
      var rect = canvas.getBoundingClientRect();
      canvas.style.setProperty("--hero-mx", ((e.clientX - rect.left) / rect.width * 100).toFixed(1) + "%");
      canvas.style.setProperty("--hero-my", ((e.clientY - rect.top) / rect.height * 100).toFixed(1) + "%");
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(updateLetters);
    });

    canvas.addEventListener("mouseleave", function () {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      letters.forEach(function (el) { el.style.transform = ""; });
    });

    var waveTimer = null;
    nameBtn.addEventListener("click", function () {
      nameBtn.classList.remove("is-waving");
      void nameBtn.offsetWidth;
      nameBtn.classList.add("is-waving");
      if (waveTimer) clearTimeout(waveTimer);
      waveTimer = setTimeout(function () {
        nameBtn.classList.remove("is-waving");
      }, 900);
    });
  }

  /* ---------- Case Study View (#/work/:slug) ---------- */
  function renderCaseStudy(slug) {
    var idx = DATA.projects.findIndex(function (p) { return p.slug === slug; });
    var proj = idx >= 0 ? DATA.projects[idx] : DATA.projects[0];
    var nextProj = DATA.projects[(Math.max(idx, 0) + 1) % DATA.projects.length];

    var imgsHtml = proj.images
      .map(function (im) {
        return '<img src="' + escapeHtml(im.src) + '" alt="' + escapeHtml(proj.title) + '" />';
      })
      .join("");

    var metricsHtml = proj.metrics
      .map(function (m) {
        return (
          '<div class="bento-card" style="padding:18px 20px;">' +
            '<div style="font-size:20px;font-weight:700;">' + escapeHtml(m.value) + '</div>' +
            '<div style="font-family:var(--font-mono);font-size:11px;color:var(--color-ink-muted);margin-top:4px;">' + escapeHtml(m.label) + '</div>' +
          '</div>'
        );
      })
      .join("");

    var sectionsHtml = proj.sections
      .map(function (sec) {
        return (
          '<section class="case-section-card">' +
            '<div style="font-family:var(--font-mono);font-size:11.5px;color:var(--color-primary);font-weight:600;">' + escapeHtml(sec.index) + '</div>' +
            '<h2>' + escapeHtml(sec.title) + '</h2>' +
            '<p style="margin:0;color:var(--color-ink-secondary);line-height:1.68;">' + escapeHtml(sec.body) + '</p>' +
          '</section>'
        );
      })
      .join("");

    var hasExternalUrl = Boolean(proj.externalCaseStudyUrl && proj.externalCaseStudyUrl.trim());
    var ctaHref = hasExternalUrl ? proj.externalCaseStudyUrl : "#";
    var ctaAttrs = hasExternalUrl
      ? ' target="_blank" rel="noopener noreferrer" data-cursor="external"'
      : ' data-cursor="external"';

    var visualsHtml = imgsHtml;
    if (proj.slug === "pharmaceutical") {
      visualsHtml =
        '<div class="pharma-scanner-stage">' +
          '<img class="pharma-hero-scanner" src="' + escapeHtml(proj.images[0].src) + '" alt="' + escapeHtml(proj.title) + ' scanner" />' +
        '</div>' +
        '<div class="pharma-pack-stage">' +
          '<img class="pharma-hero-pack" src="' + escapeHtml(proj.images[1].src) + '" alt="' + escapeHtml(proj.title) + ' medicine pack" />' +
          '<span class="pharma-hero-laser" aria-hidden="true"></span>' +
          '<span class="pharma-hero-verified" aria-hidden="true">✓ Verified · 500 mg</span>' +
        '</div>';
    } else if (proj.slug === "redesigning-croma") {
      visualsHtml =
        '<div class="croma-hero-stage">' +
          '<img class="croma-hero-phone" src="' + escapeHtml(proj.images[0].src) + '" alt="' + escapeHtml(proj.title) + ' app" />' +
          '<span class="croma-hero-sheen" aria-hidden="true"></span>' +
          '<span class="croma-hero-badge" aria-hidden="true">◆ Price Locked</span>' +
        '</div>';
    } else if (proj.slug === "delhi-metro-sarthi") {
      visualsHtml =
        '<div class="metro-hero-stage">' +
          '<img class="metro-hero-phone" src="' + escapeHtml(proj.images[0].src) + '" alt="' + escapeHtml(proj.title) + ' app" />' +
          '<div class="metro-hero-track" aria-hidden="true"><span class="metro-track-dot"></span></div>' +
          '<span class="metro-hero-badge" aria-hidden="true">● Live · +10 Streak</span>' +
        '</div>';
    } else if (proj.slug === "courier-service") {
      visualsHtml =
        '<div class="courier-web-stage">' +
          '<img class="courier-hero-web" src="' + escapeHtml(proj.images[0].src) + '" alt="' + escapeHtml(proj.title) + ' SaaS dashboard" />' +
        '</div>' +
        '<div class="courier-hero-bridge" aria-hidden="true"><span class="courier-sync-dot"></span></div>' +
        '<div class="courier-phone-stage">' +
          '<img class="courier-hero-phone" src="' + escapeHtml(proj.images[1].src) + '" alt="' + escapeHtml(proj.title) + ' mobile app" />' +
          '<span class="courier-hero-badge" aria-hidden="true">⇄ SaaS Synced</span>' +
        '</div>';
    }

    appRoot.innerHTML =
      '<article class="case-study-wrap">' +
        '<a class="case-back-link" href="#/">← Back to Portfolio</a>' +
        '<div class="case-hero-banner" data-slug="' + escapeHtml(proj.slug) + '" style="background:' + escapeHtml(proj.gradient) + ';">' +
          '<div>' +
            '<div class="case-eyebrow-row" style="font-family:var(--font-mono);font-size:12px;">' +
              '<span style="opacity:0.88;">' + escapeHtml(proj.heroLabel || (proj.number + ' · ' + proj.subtitle.toUpperCase())) + '</span>' +
              (proj.product ? '<span class="case-product-pill">Product · ' + escapeHtml(proj.product) + '</span>' : '') +
            '</div>' +
            '<h1>' + escapeHtml(proj.title) + '</h1>' +
            (proj.heroLabel && proj.subtitle ? '<div style="margin:-4px 0 10px;font-size:16px;font-weight:500;opacity:0.92;letter-spacing:-0.01em;">' + escapeHtml(proj.subtitle) + '</div>' : '') +
            '<p style="margin:0;font-size:15px;opacity:0.94;">' + escapeHtml(proj.summary) + '</p>' +
            '<div class="case-cta-row">' +
              '<a class="case-cta-btn" id="case-cta-btn" href="' + escapeHtml(ctaHref) + '"' + ctaAttrs + '>View Full Case Study ↗</a>' +
              '<span class="case-cta-note hidden" id="case-cta-note">Behance / Figma link coming soon</span>' +
            '</div>' +
          '</div>' +
          '<div class="case-hero-visuals">' + visualsHtml + '</div>' +
        '</div>' +
        '<div class="bento-card case-info-bar' + (proj.tools ? ' case-info-bar--4' : '') + '">' +
          '<div><div style="font-size:11px;color:var(--color-ink-muted);">ROLE</div><strong>' + escapeHtml(proj.role) + '</strong></div>' +
          '<div><div style="font-size:11px;color:var(--color-ink-muted);">TIMELINE</div><strong>' + escapeHtml(proj.timeline) + '</strong></div>' +
          '<div><div style="font-size:11px;color:var(--color-ink-muted);">FOCUS</div><strong>' + escapeHtml(proj.skills) + '</strong></div>' +
          (proj.tools ? '<div><div style="font-size:11px;color:var(--color-ink-muted);">TOOLS</div><strong>' + escapeHtml(proj.tools) + '</strong></div>' : '') +
        '</div>' +
        '<div class="case-meta-strip">' + metricsHtml + '</div>' +
        sectionsHtml +
        '<a class="bento-card" href="#/work/' + escapeHtml(nextProj.slug) + '" data-cursor="case-study" style="margin-top:26px;display:flex;align-items:center;justify-content:space-between;gap:16px;">' +
          '<div><div style="font-size:11px;color:var(--color-ink-muted);">NEXT PROJECT</div><strong style="font-size:19px;">' + escapeHtml(nextProj.number) + ' ' + escapeHtml(nextProj.title) + '</strong></div>' +
          '<span style="color:var(--color-primary);font-weight:600;white-space:nowrap;flex-shrink:0;">Read next →</span>' +
        '</a>' +
      '</article>' +
      renderFooter();

    if (!hasExternalUrl) {
      var ctaBtn = document.getElementById("case-cta-btn");
      var ctaNote = document.getElementById("case-cta-note");
      if (ctaBtn && ctaNote) {
        ctaBtn.addEventListener("click", function (e) {
          e.preventDefault();
          ctaNote.classList.remove("hidden");
        });
      }
    }
  }

  /* ---------- Router ---------- */
  function renderRoute() {
    var hash = window.location.hash || "#/";
    if (hash.indexOf("#/work/") === 0) {
      renderCaseStudy(hash.replace("#/work/", ""));
      window.scrollTo(0, 0);
    } else {
      renderMainPortfolio();
      if (pendingScrollId) {
        var el = document.getElementById(pendingScrollId);
        pendingScrollId = null;
        if (el) setTimeout(function () { el.scrollIntoView({ behavior: "smooth" }); }, 40);
      } else {
        window.scrollTo(0, 0);
      }
    }
    initFooterGarden();
  }

  function openSideChooserModal(sideId) {
    var item = DATA.sideHustles.find(function (s) { return s.id === sideId; });
    if (!item || !item.links || !item.links.length) return;

    var existing = document.getElementById("side-chooser-modal");
    if (existing) existing.remove();

    var optionsHtml = item.links
      .map(function (lnk) {
        return (
          '<a class="chooser-option-card" href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">' +
            '<div class="chooser-option-thumb">' +
              '<img src="' + escapeHtml(lnk.image) + '" alt="' + escapeHtml(lnk.title) + '" />' +
            '</div>' +
            '<div>' +
              '<div style="font-size:16px;font-weight:600;letter-spacing:-0.01em;">' + escapeHtml(lnk.title) + '</div>' +
              '<div style="font-size:12.5px;color:var(--color-ink-secondary);margin-top:2px;">' + escapeHtml(lnk.subtitle) + '</div>' +
              '<span class="chooser-option-cta">Open on Behance ↗</span>' +
            '</div>' +
          '</a>'
        );
      })
      .join("");

    var modal = document.createElement("div");
    modal.id = "side-chooser-modal";
    modal.className = "chooser-modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", item.title);
    modal.innerHTML =
      '<div class="chooser-modal-card">' +
        '<div class="chooser-modal-header">' +
          '<div>' +
            '<div style="font-family:var(--font-mono);font-size:11px;color:var(--color-primary);font-weight:600;">SELECT A PROJECT</div>' +
            '<h3 style="margin:4px 0 0;font-size:22px;font-weight:600;letter-spacing:-0.02em;">' + escapeHtml(item.title) + '</h3>' +
          '</div>' +
          '<button type="button" class="chooser-modal-close" id="chooser-modal-close" aria-label="Close">×</button>' +
        '</div>' +
        '<div class="chooser-options-grid">' + optionsHtml + '</div>' +
      '</div>';

    document.body.appendChild(modal);

    function closeModal() {
      modal.remove();
      document.removeEventListener("keydown", onEsc);
    }
    function onEsc(ev) {
      if (ev.key === "Escape") closeModal();
    }

    document.getElementById("chooser-modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) closeModal();
    });
    document.addEventListener("keydown", onEsc);
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-scroll-top]")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    var modalTrigger = e.target.closest("[data-side-modal]");
    if (modalTrigger) {
      openSideChooserModal(modalTrigger.getAttribute("data-side-modal"));
      return;
    }

    var menuBtn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-nav-drawer");

    if (e.target.closest("#mobile-menu-btn") && menuBtn && drawer) {
      var isHidden = drawer.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", isHidden ? "false" : "true");
      return;
    }

    var link = e.target.closest("[data-anchor]");
    if (link) {
      e.preventDefault();
      if (drawer) drawer.classList.add("hidden");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      var targetId = link.getAttribute("data-anchor");
      var hash = window.location.hash || "#/";
      if (hash.indexOf("#/work/") === 0) {
        pendingScrollId = targetId;
        window.location.hash = "#/";
      } else {
        var target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (drawer && !drawer.classList.contains("hidden") && !e.target.closest("#top-nav-wrap")) {
      drawer.classList.add("hidden");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  function initThemeToggle() {
    var btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;

    function syncThemeUi() {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-checked", isDark ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }

    syncThemeUi();

    btn.addEventListener("click", function () {
      var nextDark = document.documentElement.getAttribute("data-theme") !== "dark";
      if (nextDark) {
        document.documentElement.setAttribute("data-theme", "dark");
        try { localStorage.setItem("kanika_theme", "dark"); } catch (e) {}
      } else {
        document.documentElement.removeAttribute("data-theme");
        try { localStorage.setItem("kanika_theme", "light"); } catch (e) {}
      }
      syncThemeUi();
    });
  }

  function syncActiveNavLink() {
    var navLinks = document.querySelectorAll(".top-nav__links a");
    if (!navLinks.length) return;

    var hash = window.location.hash || "#/";
    var activeKey = "sec-about";
    if (hash.indexOf("#/work/") === 0) {
      activeKey = "sec-projects";
    } else {
      var projectsEl = document.getElementById("sec-projects");
      var craftEl = document.getElementById("sec-side-hustle");
      var probeY = 180;
      if (projectsEl && projectsEl.getBoundingClientRect().top <= probeY) {
        activeKey = "sec-projects";
      } else if (craftEl && craftEl.getBoundingClientRect().top <= probeY) {
        activeKey = "sec-side-hustle";
      } else {
        activeKey = "sec-about";
      }
    }

    navLinks.forEach(function (a) {
      var key = a.getAttribute("data-anchor") || a.getAttribute("href");
      a.classList.toggle("is-active", key === activeKey);
    });
  }

  window.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    if (window.initCustomCursor) window.initCustomCursor();
    window.addEventListener("hashchange", function () {
      renderRoute();
      syncActiveNavLink();
    });
    window.addEventListener("scroll", syncActiveNavLink, { passive: true });
    renderRoute();
    syncActiveNavLink();
  });
})();

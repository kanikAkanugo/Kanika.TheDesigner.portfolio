/* ==========================================================================
   Kanika's Portfolio 2026 — Apple/Google Minimal + Pixel-Playful App
   ========================================================================== */

(function () {
  var DATA = window.PORTFOLIO_DATA;
  var appRoot = document.getElementById("app-root");
  var pendingScrollId = null;
  var activeBtsCleanup = null;
  var activeCraftCleanup = null;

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

  function renderPolaroidPinHtml() {
    return '<span class="polaroid-pin">' + renderBurstStarSvg("polaroid-pin__star", "#FF583B") + '</span>';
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

  function renderSpotlightHubStarSvg(size, fill) {
    var s = size || 214;
    var c = fill || "#FF3D1B";
    return (
      '<svg class="star-hub-svg" width="' + s + '" height="' + s + '" viewBox="0 0 200 200" fill="none" aria-hidden="true">' +
        '<defs>' +
          '<path id="star-arc-top" d="M 65 92 Q 100 66 135 92" />' +
          '<path id="star-arc-bottom" d="M 68 124 Q 100 146 132 124" />' +
        '</defs>' +
        '<path d="M100 14 L128 68 L188 78 L145 121 L154 180 L100 153 L46 180 L55 121 L12 78 L72 68 Z" fill="' + c + '" />' +
        '<path d="M100 23 L125 72 L179 81 L140 119 L149 173 L100 148 L51 173 L60 119 L21 81 L75 72 Z" stroke="#ffffff" stroke-width="1.8" opacity="0.48" />' +
        '<text fill="#ffffff" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="10.5" font-weight="800" letter-spacing="0.8">' +
          '<textPath href="#star-arc-top" startOffset="50%" text-anchor="middle">WHAT ELSE</textPath>' +
        '</text>' +
        '<text x="100" y="110" fill="#ffffff" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="19.5" font-weight="800" letter-spacing="0.4" text-anchor="middle">KANIKA</text>' +
        '<text fill="#ffffff" font-family="Inter, -apple-system, BlinkMacSystemFont, sans-serif" font-size="10.5" font-weight="800" letter-spacing="0.9">' +
          '<textPath href="#star-arc-bottom" startOffset="50%" text-anchor="middle">DOES?</textPath>' +
        '</text>' +
      '</svg>'
    );
  }

  var GARDEN_DROPS_KEY = "kanika_garden_drops";

  var FOOTER_PLANTS = [
    { id: "rubber",    src: "assets/plant-rubber.png",    alt: "Rubber Plant",              sparkle: "✦", edge: true },
    { id: "pilea",     src: "assets/plant-pilea.png",     alt: "Pilea Money Plant",         sparkle: "✸", edge: false },
    { id: "tulips",    src: "assets/plant-tulips.png",    alt: "Coral Tulips and Daisies",  sparkle: "✦", edge: false },
    { id: "sunflower", src: "assets/plant-sunflower.png", alt: "Smiling Sunflowers",        sparkle: "✸", edge: false },
    { id: "lily",      src: "assets/plant-lily.png",      alt: "Creamy Blush Lilies",       sparkle: "✦", edge: false },
    { id: "caladium",  src: "assets/plant-caladium.png",  alt: "Pink Speckled Caladium",    sparkle: "✸", edge: false },
    { id: "pothos",    src: "assets/plant-pothos.png",    alt: "Golden Pothos Money Plant", sparkle: "✦", edge: true }
  ];

  function renderButterflySvg(className, wingFill, accentFill) {
    return (
      '<svg class="' + className + '" viewBox="0 0 36 28" fill="none" aria-hidden="true">' +
        '<g class="butterfly-wing butterfly-wing--left">' +
          '<path d="M17 14 C9 4 2 6 4 14 C2 20 10 23 17 17 Z" fill="' + wingFill + '" />' +
          '<circle cx="9.5" cy="11.5" r="2.2" fill="' + accentFill + '" opacity="0.85" />' +
        '</g>' +
        '<g class="butterfly-wing butterfly-wing--right">' +
          '<path d="M19 14 C27 4 34 6 32 14 C34 20 26 23 19 17 Z" fill="' + wingFill + '" />' +
          '<circle cx="26.5" cy="11.5" r="2.2" fill="' + accentFill + '" opacity="0.85" />' +
        '</g>' +
        '<rect x="17" y="9" width="2" height="11" rx="1" fill="#3f2a1d" />' +
        '<path d="M17.5 9 Q15 5 13.5 5 M18.5 9 Q21 5 22.5 5" stroke="#3f2a1d" stroke-width="1" stroke-linecap="round" />' +
      '</svg>'
    );
  }

  function renderFooterGardenMarkup() {
    var slotsHtml = FOOTER_PLANTS
      .map(function (plant, idx) {
        var edgeClass = plant.edge ? " garden-slot--edge" : "";
        return (
          '<div class="garden-slot garden-slot--' + plant.id + edgeClass + '" data-plant-idx="' + idx + '" style="--sway-delay:' + (idx * -0.85).toFixed(2) + 's;--sway-dur:' + (4.4 + (idx % 3) * 0.65).toFixed(2) + 's;">' +
            '<span class="garden-slot__sparkle" aria-hidden="true">' + plant.sparkle + '</span>' +
            '<div class="garden-slot__sway">' +
              '<div class="garden-slot__grow">' +
                '<img class="garden-plant-img" src="' + plant.src + '" alt="' + escapeHtml(plant.alt) + '" loading="lazy" draggable="false" />' +
              '</div>' +
            '</div>' +
            '<span class="garden-pot-shadow" aria-hidden="true"></span>' +
          '</div>'
        );
      })
      .join("");

    return (
      '<div class="footer-garden-glow" aria-hidden="true"></div>' +
      '<div class="garden-critters" aria-hidden="true">' +
        renderButterflySvg("garden-critter garden-critter--butterfly-a", "#ff8a73", "#fef08a") +
        renderButterflySvg("garden-critter garden-critter--butterfly-b", "#fbbf24", "#fffbeb") +
        '<span class="garden-float-star garden-float-star--1">✸</span>' +
        '<span class="garden-float-star garden-float-star--2">✦</span>' +
        '<span class="garden-float-star garden-float-star--3">✸</span>' +
        '<span class="garden-float-star garden-float-star--4">✦</span>' +
      '</div>' +
      '<div class="garden-studio-shelf" aria-hidden="true">' +
        slotsHtml +
      '</div>' +
      '<div class="garden-ledge" aria-hidden="true"></div>'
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
    return (
      '<footer class="site-footer">' +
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
        '<div class="footer-garden-stage garden-stage-' + stage + '" id="footer-garden-stage" data-cursor="water-can" role="button" tabindex="0" aria-label="Water Kanika’s studio plants">' +
          renderFooterGardenMarkup() +
          '<div class="garden-pour-layer" id="garden-pour-layer" aria-hidden="true"></div>' +
        '</div>' +
      '</footer>'
    );
  }

  var gardenShowerTimer = null;

  function initFooterGarden() {
    var stageEl = document.getElementById("footer-garden-stage");
    var pourLayer = document.getElementById("garden-pour-layer");
    if (!stageEl || !pourLayer) return;

    function spawnPourSplash(clientX, clientY) {
      var rect = stageEl.getBoundingClientRect();
      var x = typeof clientX === "number" ? clientX - rect.left : rect.width * 0.5;
      var y = typeof clientY === "number" ? clientY - rect.top : rect.height * 0.35;

      var burst = document.createElement("div");
      burst.className = "garden-pour-burst";
      burst.style.left = x + "px";
      burst.style.top = y + "px";
      burst.innerHTML =
        '<span class="pour-drop pour-drop--1"></span>' +
        '<span class="pour-drop pour-drop--2"></span>' +
        '<span class="pour-drop pour-drop--3"></span>' +
        '<span class="pour-drop pour-drop--4"></span>' +
        '<span class="pour-drop pour-drop--5"></span>' +
        '<span class="pour-sparkle pour-sparkle--1">✦</span>' +
        '<span class="pour-sparkle pour-sparkle--2">✸</span>';

      pourLayer.appendChild(burst);
      setTimeout(function () {
        if (burst.parentNode) burst.parentNode.removeChild(burst);
      }, 950);
    }

    function triggerWater(e) {
      var drops = getSavedGardenDrops() + 1;
      try { localStorage.setItem(GARDEN_DROPS_KEY, String(drops)); } catch (err) {}

      var stage = Math.min(4, drops);
      stageEl.className = "footer-garden-stage garden-stage-" + stage + " is-watering";
      void stageEl.offsetWidth;

      spawnPourSplash(e && e.clientX, e && e.clientY);

      var slots = stageEl.querySelectorAll(".garden-slot");
      var targetSlot = e && e.target ? e.target.closest(".garden-slot") : null;
      if (!targetSlot && slots.length) {
        var clickX = e && typeof e.clientX === "number" ? e.clientX : null;
        if (clickX !== null) {
          var bestDist = Infinity;
          slots.forEach(function (slot) {
            var r = slot.getBoundingClientRect();
            var d = Math.abs(clickX - (r.left + r.width / 2));
            if (d < bestDist) {
              bestDist = d;
              targetSlot = slot;
            }
          });
        } else {
          targetSlot = slots[Math.floor(slots.length / 2)];
        }
      }

      slots.forEach(function (slot) { slot.classList.remove("is-joyful"); });
      if (targetSlot) {
        void targetSlot.offsetWidth;
        targetSlot.classList.add("is-joyful");
      }

      if (gardenShowerTimer) clearTimeout(gardenShowerTimer);
      gardenShowerTimer = setTimeout(function () {
        stageEl.classList.remove("is-watering");
        slots.forEach(function (slot) { slot.classList.remove("is-joyful"); });
      }, 860);
    }

    stageEl.addEventListener("click", triggerWater);
    stageEl.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerWater();
      }
    });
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

    var highlightsHtml = DATA.starSpotlight.highlights
      .map(function (h, idx) {
        var photos = Array.isArray(h.photos) ? h.photos : [];
        var photoAttr = photos.length > 0 ? ' data-has-photos="true"' : "";

        if (h.posts && h.posts.length) {
          var defaultHref = h.posts[0].url || h.activityUrl || h.profileUrl;
          var firstBadge = h.posts[0].badge || "Recent activity";
          return (
            '<div class="star-highlight-row" id="linkedin-live-card" data-hi="' + idx + '"' + photoAttr + '>' +
              '<div class="star-highlight-top">' +
                '<div class="star-highlight-tag-group">' +
                  '<div class="star-highlight-tag">' + escapeHtml(h.tag) + '</div>' +
                  '<span class="li-live-pill" id="li-live-pill"><span class="li-live-dot" aria-hidden="true"></span><span id="li-live-label">' + escapeHtml(firstBadge) + '</span></span>' +
                '</div>' +
                '<div class="star-highlight-actions">' +
                  '<button type="button" class="star-mini-btn" id="li-next-btn">1/' + h.posts.length + ' · Next ↻</button>' +
                  '<a class="star-mini-btn star-mini-btn--open" id="li-open-link" href="' + escapeHtml(defaultHref) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">Recent posts ↗</a>' +
                '</div>' +
              '</div>' +
              '<a class="star-highlight-post-link" id="li-post-link" href="' + escapeHtml(defaultHref) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">' +
                '<div class="star-highlight-metric" id="li-metric">' + escapeHtml(h.posts[0].metric) + '</div>' +
                '<div class="star-highlight-detail" id="li-detail">' + escapeHtml(h.posts[0].detail) + '</div>' +
              '</a>' +
            '</div>'
          );
        }
        return (
          '<div class="star-highlight-row" data-hi="' + idx + '"' + photoAttr + '>' +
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

    var gallerySlidesHtml = (DATA.starSpotlight.highlights || [])
      .map(function (h, hi) {
        var photos = Array.isArray(h.photos) ? h.photos : [];
        return photos
          .map(function (p, pi) {
            var containClass = p.fit === "contain" ? " is-contain" : "";
            var bgStyle = p.bg ? ' style="background:' + escapeHtml(p.bg) + ';"' : "";
            return (
              '<div class="star-gallery-slide" data-hi="' + hi + '" data-pi="' + pi + '"' + bgStyle + '>' +
                '<img class="star-gallery-img' + containClass + '" src="' + escapeHtml(p.src) + '" alt="' + escapeHtml(p.caption || h.tag || "") + '" loading="eager" decoding="async" />' +
              '</div>'
            );
          })
          .join("");
      })
      .join("");

    var sideHustlesHtml = DATA.sideHustles
      .map(function (item, idx) {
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
          '<div class="side-card-wrap' + (idx === 0 ? " is-mobile-active" : "") + '" data-side-idx="' + idx + '">' +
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

    var sideTabsHtml =
      '<div class="side-mobile-tabs" id="side-mobile-tabs" role="tablist" aria-label="Switch side hustle project">' +
        DATA.sideHustles
          .map(function (item, idx) {
            var shortLabel = idx === 1 ? "Front-end" : idx === 2 ? "Brand Design" : item.title;
            return (
              '<button type="button" class="side-mobile-tab' + (idx === 0 ? " is-active" : "") + '" data-side-tab="' + idx + '" role="tab" aria-selected="' + (idx === 0 ? "true" : "false") + '">' +
                escapeHtml(shortLabel) +
              '</button>'
            );
          })
          .join("") +
      '</div>';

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

    var portraitsList = (DATA.meetDesigner.portraits && DATA.meetDesigner.portraits.length)
      ? DATA.meetDesigner.portraits
      : [{ src: DATA.meetDesigner.portrait, alt: DATA.owner.fullName, pos: "62% 28%" }];

    var polaroidCardsHtml = portraitsList
      .map(function (p, idx) {
        return (
          '<span class="polaroid-card" data-photo-idx="' + idx + '" data-depth="' + idx + '">' +
            '<span class="polaroid-photo">' +
              '<img src="' + escapeHtml(p.src) + '" alt="' + escapeHtml(p.alt || DATA.owner.fullName) + '" style="object-position:' + escapeHtml(p.pos || "50% 30%") + ';" decoding="async" />' +
            '</span>' +
          '</span>'
        );
      })
      .join("");

    var paperclipSvg =
      '<svg class="polaroid-paperclip" viewBox="0 0 34 74" fill="none" aria-hidden="true">' +
        '<path d="M26 24V55C26 63.284 19.284 70 11 70C5.477 70 3 63.284 3 55V16C3 8.268 9.268 2 17 2C24.732 2 31 8.268 31 16V49C31 54.523 26.523 59 21 59C15.477 59 11 54.523 11 49V19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' +
      '</svg>';

    var portraitDeckHtml =
      '<div class="portrait-polaroid-wrap">' +
        '<button type="button" class="polaroid-deck" id="polaroid-deck" aria-label="Click to view more photos of Kanika (showing 1 of ' + portraitsList.length + ')">' +
          polaroidCardsHtml +
          paperclipSvg +
          '<span class="portrait-caption-pill"><span class="live-loc-dot" aria-hidden="true"></span>' + escapeHtml(DATA.owner.location) + '</span>' +
          '<span class="polaroid-note polaroid-note--left" aria-hidden="true">' + renderPolaroidPinHtml() + 'learning as I go</span>' +
          '<span class="polaroid-note polaroid-note--right" aria-hidden="true">' + renderPolaroidPinHtml() + 'tastefully overthinking</span>' +
        '</button>' +
        '<div class="portrait-star-accent" aria-hidden="true">' + renderSingleStarSvg(48, "#FF583B") + '</div>' +
      '</div>' +
      '<div class="polaroid-hint" id="polaroid-hint" aria-live="polite">click for more photos · <span id="polaroid-count">1 / ' + portraitsList.length + '</span></div>';

    appRoot.innerHTML =
      '<div class="portfolio-main">' +
        '<!-- Section 1: Kinetic Open Editorial Hero (Kanika) -->' +
        '<section class="hero-section">' +
          '<div class="hero-open-canvas" id="hero-open-canvas">' +
            '<div class="hero-ambient-glow" aria-hidden="true"></div>' +
            '<div class="hero-id-copy">' +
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
              '<p class="hero-editorial-sub">' + escapeHtml(DATA.owner.philosophy) + '</p>' +
              '<div class="hero-actions">' +
                '<a class="btn-apple-primary" href="#/say-hi">Say Hi ↗</a>' +
                '<a class="btn-apple-ghost" id="hero-meet-btn" href="#sec-about" data-anchor="sec-about">Meet Kanika</a>' +
              '</div>' +
            '</div>' +
            '<div class="hero-id-stage" id="hero-id-stage">' +
              '<svg class="hero-id-rope" aria-hidden="true"><path id="hero-id-rope" /><path id="hero-id-core" /></svg>' +
              '<div class="hero-id-rig" id="hero-id-rig" tabindex="0" role="button" aria-label="Kanika\u2019s ID card. Press Enter to flip it.">' +
                '<img class="hero-id-hook" src="assets/kanika-id-clean.png" alt="" draggable="false" />' +
                '<div class="hero-id-flip">' +
                  '<div class="hero-id-front">' +
                    '<img src="assets/kanika-id-clean.png" alt="Kanika Chitkara Design School ID Card" draggable="false" />' +
                                      '</div>' +
                  '<div class="hero-id-back">' +
                    '<b>Great taste builds better products.</b>' +
                    '<span>UX/UI design, and hands-on AI experiments.</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="hero-id-hint"><span class="hero-id-hint-line" id="hero-id-hint-line">Click anywhere for sound. Tap the card to flip, pull for lights.</span><button type="button" class="hero-id-snd-btn" id="hero-id-snd" aria-pressed="true"><span class="snd-star" aria-hidden="true">✶</span> Sound on ♪</button></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- Section 2: Slide 2 Meet The Designer -->' +
        '<section class="meet-grid" id="sec-about">' +
          '<div class="portrait-stage">' +
            portraitDeckHtml +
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

        '<!-- Section 3: Slide 3 Statement -->' +
        '<section class="statement-section">' +
          '<h2 class="statement-headline">' + statementHtml + '</h2>' +
          '<div class="capability-pills" id="capability-pills">' + capabilityPillsHtml + '</div>' +
          '<div class="capability-note-line" id="capability-note-line"><span class="capability-note-dot" id="capability-note-dot"></span><span id="capability-note-text">Tap any pill to see how it shapes my work.</span></div>' +
        '</section>' +

        '<!-- Section 4: Slide 5 Interactive Orbiting Role Hub -->' +
        '<section class="star-spotlight-wrap" id="star-spotlight-section">' +
          '<div class="star-spotlight-emblem" id="star-orbit-hub">' +
            '<div class="star-orbit-ring" aria-hidden="true"></div>' +
            '<div class="star-orbit-ring star-orbit-ring--inner" aria-hidden="true"></div>' +
            '<button type="button" class="star-hub-core" id="star-hub-core" aria-label="' + escapeHtml(DATA.starSpotlight.headline) + '">' +
              renderSpotlightHubStarSvg(214, "#FF3D1B") +
              '<h2 class="star-spotlight-sr-title">' + escapeHtml(DATA.starSpotlight.headline) + '</h2>' +
            '</button>' +
            '<div class="star-stage-gallery" id="star-stage-gallery" aria-hidden="true">' +
              '<button type="button" class="star-gallery-close" id="star-gallery-close" aria-label="Back to star view">×</button>' +
              '<div class="star-gallery-media" id="star-gallery-media">' +
                gallerySlidesHtml +
              '</div>' +
              '<div class="star-gallery-foot">' +
                '<span class="star-gallery-caption" id="star-gallery-caption"></span>' +
                '<button type="button" class="star-gallery-next" id="star-gallery-next" aria-label="Next photo">1/1 →</button>' +
              '</div>' +
            '</div>' +
            orbitPillsHtml +
          '</div>' +
          '<div class="star-spotlight-cards-col">' +
            '<div class="star-mobile-tabs" id="star-mobile-tabs" aria-label="Switch highlight card">' +
              '<button type="button" class="star-mobile-tab is-active" data-star-tab="0">LinkedIn</button>' +
              '<button type="button" class="star-mobile-tab" data-star-tab="1">Jury</button>' +
              '<button type="button" class="star-mobile-tab" data-star-tab="2">UGC</button>' +
              '<span class="star-mobile-hint" aria-hidden="true">Swipe · Tap for photos →</span>' +
            '</div>' +
            '<div class="star-highlights-list" id="star-highlights-list">' +
              highlightsHtml +
            '</div>' +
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
          sideTabsHtml +
          '<div class="side-hustle-grid" id="side-hustle-grid">' + sideHustlesHtml + '</div>' +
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
    initPortraitPolaroidDeck();
    initPrintIdIntro();
  function initPrintIdIntro() {
    try {
      var HASH = window.location.hash || "#/";
      if (HASH !== "#/" && HASH !== "" && HASH !== "#") return;
      if (sessionStorage.getItem("kanika_id_printed") === "1") return;
    } catch (e) {
      return;
    }

    var rig = document.getElementById("hero-id-rig");
    var stage = document.getElementById("hero-id-stage");
    var ropeSvg = stage ? stage.querySelector(".hero-id-rope") : null;
    if (!rig || !stage) return;

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var overlay = document.createElement("div");
    overlay.className = "print-id-intro";
    overlay.id = "print-id-intro";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Print Kanika\u2019s ID card intro");
    overlay.innerHTML =
      '<div class="print-id-machine">' +
        '<div class="print-id-slot" id="print-id-slot" aria-hidden="true"></div>' +
        '<div class="print-id-chute" id="print-id-chute">' +
          '<div class="print-id-scanline" id="print-id-scanline" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="print-id-controls" id="print-id-controls">' +
          '<div class="print-id-label" id="print-id-label" aria-live="polite">Hold to print my ID</div>' +
          '<div class="print-id-bar" aria-hidden="true"><i id="print-id-bar-fill"></i></div>' +
          '<button type="button" class="print-id-hold-btn" id="print-id-hold-btn">Hold</button>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="print-id-skip" id="print-id-skip">Skip</button>';

    document.documentElement.classList.add("is-print-intro-locked");
    document.body.classList.add("is-print-intro-locked");
    document.body.appendChild(overlay);

    var slotEl = document.getElementById("print-id-slot");
    var chuteEl = document.getElementById("print-id-chute");
    var scanEl = document.getElementById("print-id-scanline");
    var controlsEl = document.getElementById("print-id-controls");
    var labelEl = document.getElementById("print-id-label");
    var fillEl = document.getElementById("print-id-bar-fill");
    var holdBtn = document.getElementById("print-id-hold-btn");
    var skipBtn = document.getElementById("print-id-skip");

    // Reuse the REAL hero ID card (never duplicate it!)
    var origParent = rig.parentNode;
    var origNext = rig.nextSibling;
    var origStyleTransform = rig.style.transform;
    var origStylePosition = rig.style.position;
    var origStyleTop = rig.style.top;
    var origStyleLeft = rig.style.left;
    var origStyleWidth = rig.style.width;
    if (ropeSvg) ropeSvg.style.opacity = "0";

    rig.style.position = "absolute";
    rig.style.top = "0";
    rig.style.left = "0";
    rig.style.width = "100%";
    rig.style.transform = "translate3d(0, -100%, 0)";
    rig.style.willChange = "transform";
    window.__printIdIntroActive = true;
    chuteEl.insertBefore(rig, scanEl);

    var progress = 0; // 0..1
    var isHolding = false;
    var isDone = false;
    var raf = null;
    var lastTs = performance.now();
    var HOLD_MS = 1800;
    var audioCtx = null;
    var printOsc = null;
    var printGain = null;

    function startPrintSound() {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = audioCtx || new AC();
        if (audioCtx.state === "suspended") audioCtx.resume().catch(function () {});
        if (printOsc || audioCtx.state !== "running") return;
        printOsc = audioCtx.createOscillator();
        printGain = audioCtx.createGain();
        printOsc.type = "triangle";
        printOsc.frequency.value = 140;
        printGain.gain.value = 0.03;
        printOsc.connect(printGain).connect(audioCtx.destination);
        printOsc.start();
      } catch (e) {}
    }

    function stopPrintSound() {
      try {
        if (printOsc) { printOsc.stop(); printOsc.disconnect(); printOsc = null; }
        if (printGain) { printGain.disconnect(); printGain = null; }
      } catch (e) {}
    }

    function applyProgress(p) {
      var clamped = Math.max(0, Math.min(1, p));
      fillEl.style.transform = "scaleX(" + clamped.toFixed(4) + ")";
      var translateY = (-100 + clamped * 100).toFixed(2);
      rig.style.transform = "translate3d(0, " + translateY + "%, 0)";
    }

    function finishIntro(skipImmediate) {
      if (isDone) return;
      isDone = true;
      isHolding = false;
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      stopPrintSound();
      try { sessionStorage.setItem("kanika_id_printed", "1"); } catch (e) {}

      // Restore the REAL card back into #hero-id-stage
      rig.style.position = origStylePosition;
      rig.style.top = origStyleTop;
      rig.style.left = origStyleLeft;
      rig.style.width = origStyleWidth;
      rig.style.transform = origStyleTransform;
      rig.style.willChange = "";
      if (origNext) origParent.insertBefore(rig, origNext);
      else origParent.appendChild(rig);
      if (ropeSvg) ropeSvg.style.opacity = "1";

      window.__printIdIntroActive = false;
      document.documentElement.classList.remove("is-print-intro-locked");
      document.body.classList.remove("is-print-intro-locked");

      if (skipImmediate || reduceMotion) {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      } else {
        overlay.classList.add("is-leaving");
        setTimeout(function () {
          if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        }, 560);
      }
    }

    function startCheckingIn() {
      isDone = true;
      isHolding = false;
      stopPrintSound();
      slotEl.classList.remove("is-vibrating");
      controlsEl.classList.add("is-faded");
      labelEl.textContent = "Checking you in\u2026";
      if (!reduceMotion) scanEl.classList.add("is-scanning");
      setTimeout(function () {
        labelEl.textContent = "Welcome in";
        labelEl.style.color = "var(--color-ink)";
        controlsEl.classList.remove("is-faded");
        if (holdBtn) holdBtn.style.display = "none";
        var bar = overlay.querySelector(".print-id-bar");
        if (bar) bar.style.display = "none";
      }, 950);
      setTimeout(function () {
        isDone = false;
        finishIntro(false);
      }, 1700);
    }

    function tick(ts) {
      raf = null;
      if (isDone) return;
      var dt = Math.min(48, Math.max(0, ts - lastTs));
      lastTs = ts;
      if (isHolding) {
        progress = Math.min(1, progress + dt / HOLD_MS);
        applyProgress(progress);
        if (progress >= 1) {
          startCheckingIn();
          return;
        }
      } else if (progress > 0) {
        progress = Math.max(0, progress - (dt / 520));
        applyProgress(progress);
        if (progress <= 0) return;
      } else {
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    function beginHold(e) {
      if (isDone) return;
      if (reduceMotion) { finishIntro(false); return; }
      if (e && e.preventDefault) e.preventDefault();
      isHolding = true;
      holdBtn.classList.add("is-holding");
      slotEl.classList.add("is-vibrating");
      startPrintSound();
      lastTs = performance.now();
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function endHold() {
      if (!isHolding) return;
      isHolding = false;
      holdBtn.classList.remove("is-holding");
      slotEl.classList.remove("is-vibrating");
      stopPrintSound();
      lastTs = performance.now();
      if (!raf && progress > 0 && progress < 1) raf = requestAnimationFrame(tick);
    }

    holdBtn.addEventListener("pointerdown", beginHold);
    window.addEventListener("pointerup", endHold);
    window.addEventListener("pointercancel", endHold);
    holdBtn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    holdBtn.addEventListener("keydown", function (e) {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) beginHold(e);
    });
    holdBtn.addEventListener("keyup", function (e) {
      if (e.key === " " || e.key === "Enter") endHold();
    });
    skipBtn.addEventListener("click", function () { finishIntro(true); });
  }

    initDnaCards();
    initCapabilityPills();
    initLinkedInCard();
    initStarOrbitHub();
    initSideMobileTabs();
  }

  function initSideMobileTabs() {
    var tabsWrap = document.getElementById("side-mobile-tabs");
    var grid = document.getElementById("side-hustle-grid");
    if (!tabsWrap || !grid) return;

    var tabBtns = Array.prototype.slice.call(tabsWrap.querySelectorAll(".side-mobile-tab"));
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".side-card-wrap"));
    if (!tabBtns.length || !cards.length) return;

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-side-tab"));
        tabBtns.forEach(function (t, i) {
          var active = i === idx;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        cards.forEach(function (c, i) {
          c.classList.toggle("is-mobile-active", i === idx);
        });
      });
    });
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
    var badgeLabelEl = document.getElementById("li-live-label");
    var openLinkEl = document.getElementById("li-open-link");
    var postLinkEl = document.getElementById("li-post-link");
    var liItem = DATA.starSpotlight.highlights.find(function (h) { return h.posts && h.posts.length; });
    if (!nextBtn || !metricEl || !detailEl || !liItem) return;

    var posts = liItem.posts.slice();
    var postIdx = 0;

    function applyPost(idx) {
      if (!posts.length) return;
      postIdx = ((idx % posts.length) + posts.length) % posts.length;
      var cur = posts[postIdx];
      var href = cur.url || liItem.activityUrl || liItem.profileUrl;
      metricEl.textContent = cur.metric;
      detailEl.textContent = cur.detail;
      if (badgeLabelEl) badgeLabelEl.textContent = cur.badge || "Recent activity";
      if (openLinkEl && href) openLinkEl.setAttribute("href", href);
      if (postLinkEl && href) postLinkEl.setAttribute("href", href);
      nextBtn.textContent = (postIdx + 1) + "/" + posts.length + " · Next ↻";
    }
    setLinkedInPostFn = applyPost;

    nextBtn.addEventListener("click", function () {
      applyPost(postIdx + 1);
    });

    if (liItem.liveJsonUrl && window.fetch) {
      fetch(liItem.liveJsonUrl, { cache: "no-store" })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (remote) {
          if (remote && Array.isArray(remote.posts) && remote.posts.length) {
            posts = remote.posts;
            applyPost(postIdx);
          }
        })
        .catch(function () {});
    }
  }

  function initStarOrbitHub() {
    var hub = document.getElementById("star-orbit-hub");
    var coreBtn = document.getElementById("star-hub-core");
    var list = document.getElementById("star-highlights-list");
    var gallery = document.getElementById("star-stage-gallery");
    var galleryMedia = document.getElementById("star-gallery-media");
    var galleryCap = document.getElementById("star-gallery-caption");
    var galleryNext = document.getElementById("star-gallery-next");
    var galleryClose = document.getElementById("star-gallery-close");
    if (!hub || !coreBtn || !list) return;

    var pills = Array.prototype.slice.call(hub.querySelectorAll(".orbit-pill"));
    var rows = Array.prototype.slice.call(list.querySelectorAll(".star-highlight-row"));
    var slides = galleryMedia ? Array.prototype.slice.call(galleryMedia.querySelectorAll(".star-gallery-slide")) : [];
    var mobileTabs = Array.prototype.slice.call(document.querySelectorAll("#star-mobile-tabs .star-mobile-tab"));
    var lockedMode = null; // null | { type: "pill", idx: number } | { type: "row", hi: number } | { type: "all" }
    var activeGalleryHi = -1;
    var photoPositions = {};
    var hoverLeaveTimer = null;
    var pointerInGallery = false;

    slides.forEach(function (slide) {
      var img = slide.querySelector("img");
      if (img && typeof img.decode === "function") {
        img.decode().catch(function () {});
      }
    });

    function syncMobileTabs(activeHi) {
      if (!mobileTabs.length) return;
      mobileTabs.forEach(function (t, i) {
        t.classList.toggle("is-active", i === activeHi);
      });
    }

    function scrollRowIntoCarousel(hi) {
      var row = rows[hi];
      if (!row || window.innerWidth > 860) return;
      list.scrollTo({ left: Math.max(0, row.offsetLeft - 4), behavior: "smooth" });
    }

    function syncStageGallery(targetHi) {
      if (!gallery || !galleryMedia || !galleryCap) return;
      var itemData = typeof targetHi === "number" && targetHi >= 0 ? DATA.starSpotlight.highlights[targetHi] : null;
      var photos = itemData && Array.isArray(itemData.photos) ? itemData.photos : [];
      if (!photos.length) {
        activeGalleryHi = -1;
        slides.forEach(function (slide) { slide.classList.remove("is-active"); });
        hub.classList.remove("has-gallery");
        gallery.setAttribute("aria-hidden", "true");
        return;
      }
      activeGalleryHi = targetHi;
      var pos = typeof photoPositions[targetHi] === "number" ? photoPositions[targetHi] : 0;
      pos = ((pos % photos.length) + photos.length) % photos.length;
      photoPositions[targetHi] = pos;
      var p = photos[pos];
      slides.forEach(function (slide) {
        var isMatch = Number(slide.getAttribute("data-hi")) === targetHi && Number(slide.getAttribute("data-pi")) === pos;
        slide.classList.toggle("is-active", isMatch);
      });
      galleryCap.textContent = p.caption || "";
      if (galleryNext) {
        if (photos.length > 1) {
          galleryNext.style.display = "inline-flex";
          galleryNext.textContent = (pos + 1) + "/" + photos.length + " →";
        } else {
          galleryNext.style.display = "none";
        }
      }
      hub.classList.add("has-gallery");
      gallery.setAttribute("aria-hidden", "false");
    }

    function applyHighlightState(mode) {
      pills.forEach(function (p) { p.classList.remove("is-active"); });
      rows.forEach(function (r) { r.classList.remove("is-spotlighted"); });
      coreBtn.classList.remove("is-active");
      list.classList.remove("has-focus");

      if (!mode) {
        syncStageGallery(-1);
        return;
      }

      if (mode.type === "all") {
        coreBtn.classList.add("is-active");
        rows.forEach(function (r) { r.classList.add("is-spotlighted"); });
        syncStageGallery(-1);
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
        syncMobileTabs(targetHi);
        syncStageGallery(targetHi);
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
        syncMobileTabs(mode.hi);
        syncStageGallery(mode.hi);
      }
    }

    function scheduleReset() {
      if (hoverLeaveTimer) clearTimeout(hoverLeaveTimer);
      hoverLeaveTimer = setTimeout(function () {
        if (!pointerInGallery) {
          applyHighlightState(lockedMode);
        }
      }, 160);
    }

    function cancelReset() {
      if (hoverLeaveTimer) {
        clearTimeout(hoverLeaveTimer);
        hoverLeaveTimer = null;
      }
    }

    if (gallery) {
      gallery.addEventListener("mouseenter", function () {
        pointerInGallery = true;
        cancelReset();
      });
      gallery.addEventListener("mouseleave", function () {
        pointerInGallery = false;
        scheduleReset();
      });
    }

    if (galleryNext) {
      galleryNext.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (activeGalleryHi < 0) return;
        photoPositions[activeGalleryHi] = (photoPositions[activeGalleryHi] || 0) + 1;
        syncStageGallery(activeGalleryHi);
      });
    }

    if (galleryMedia) {
      galleryMedia.addEventListener("click", function (e) {
        e.stopPropagation();
        if (activeGalleryHi < 0) return;
        var itemData = DATA.starSpotlight.highlights[activeGalleryHi];
        var photos = itemData && Array.isArray(itemData.photos) ? itemData.photos : [];
        if (photos.length > 1) {
          photoPositions[activeGalleryHi] = (photoPositions[activeGalleryHi] || 0) + 1;
          syncStageGallery(activeGalleryHi);
        }
      });
    }

    if (galleryClose) {
      galleryClose.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        pointerInGallery = false;
        lockedMode = null;
        applyHighlightState(null);
      });
    }

    pills.forEach(function (pill, idx) {
      pill.addEventListener("mouseenter", function () {
        cancelReset();
        applyHighlightState({ type: "pill", idx: idx });
      });
      pill.addEventListener("focus", function () {
        cancelReset();
        applyHighlightState({ type: "pill", idx: idx });
      });
      pill.addEventListener("mouseleave", scheduleReset);
      pill.addEventListener("blur", scheduleReset);
      pill.addEventListener("click", function (e) {
        e.stopPropagation();
        if (lockedMode && lockedMode.type === "pill" && lockedMode.idx === idx) {
          lockedMode = null;
        } else {
          lockedMode = { type: "pill", idx: idx };
          scrollRowIntoCarousel(Number(pill.getAttribute("data-target-hi")));
        }
        applyHighlightState(lockedMode);
      });
    });

    coreBtn.addEventListener("mouseenter", function () {
      cancelReset();
      if (!hub.classList.contains("has-gallery")) {
        applyHighlightState({ type: "all" });
      }
    });
    coreBtn.addEventListener("focus", function () {
      cancelReset();
      if (!hub.classList.contains("has-gallery")) {
        applyHighlightState({ type: "all" });
      }
    });
    coreBtn.addEventListener("mouseleave", scheduleReset);
    coreBtn.addEventListener("blur", scheduleReset);
    coreBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (lockedMode && lockedMode.type === "all") {
        lockedMode = null;
      } else {
        lockedMode = { type: "all" };
      }
      applyHighlightState(lockedMode);
    });

    list.addEventListener("mouseenter", cancelReset);
    list.addEventListener("mouseleave", scheduleReset);

    rows.forEach(function (row) {
      var hi = Number(row.getAttribute("data-hi"));
      row.addEventListener("mouseenter", function () {
        cancelReset();
        applyHighlightState({ type: "row", hi: hi });
      });

      row.addEventListener("click", function (e) {
        if (e.target.closest("a, button")) return;
        e.stopPropagation();
        var itemData = DATA.starSpotlight.highlights[hi];
        var photos = itemData && Array.isArray(itemData.photos) ? itemData.photos : [];
        if (lockedMode && lockedMode.type === "row" && lockedMode.hi === hi) {
          if (photos.length > 1) {
            photoPositions[hi] = (photoPositions[hi] || 0) + 1;
            applyHighlightState(lockedMode);
            return;
          }
          lockedMode = null;
        } else {
          lockedMode = { type: "row", hi: hi };
          scrollRowIntoCarousel(hi);
        }
        applyHighlightState(lockedMode);
      });
    });

    if (mobileTabs.length) {
      mobileTabs.forEach(function (tab) {
        tab.addEventListener("click", function (e) {
          e.stopPropagation();
          var hi = Number(tab.getAttribute("data-star-tab"));
          syncMobileTabs(hi);
          scrollRowIntoCarousel(hi);
          lockedMode = { type: "row", hi: hi };
          applyHighlightState(lockedMode);
        });
      });

      var starScrollTick = null;
      list.addEventListener("scroll", function () {
        if (starScrollTick) return;
        starScrollTick = window.requestAnimationFrame(function () {
          starScrollTick = null;
          var bestIdx = 0;
          var bestDist = Infinity;
          rows.forEach(function (r, i) {
            var dist = Math.abs((r.offsetLeft - 4) - list.scrollLeft);
            if (dist < bestDist) {
              bestDist = dist;
              bestIdx = i;
            }
          });
          syncMobileTabs(bestIdx);
        });
      }, { passive: true });
    }

    document.addEventListener("click", function (e) {
      if (lockedMode && !e.target.closest("#star-spotlight-section")) {
        lockedMode = null;
        pointerInGallery = false;
        applyHighlightState(null);
      }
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

  function initPortraitPolaroidDeck() {
    var deck = document.getElementById("polaroid-deck");
    var countEl = document.getElementById("polaroid-count");
    if (!deck) return;

    var cards = Array.prototype.slice.call(deck.querySelectorAll(".polaroid-card"));
    if (cards.length < 2) return;

    var activeIdx = 0;
    var isAnimating = false;
    var total = cards.length;

    function syncDepths() {
      cards.forEach(function (card, idx) {
        var depth = (idx - activeIdx + total) % total;
        card.setAttribute("data-depth", String(depth));
        card.classList.remove("is-leaving");
      });
      if (countEl) countEl.textContent = (activeIdx + 1) + " / " + total;
      deck.setAttribute("aria-label", "Click to view more photos of Kanika (showing " + (activeIdx + 1) + " of " + total + ")");
    }

    syncDepths();

    deck.addEventListener("click", function () {
      if (isAnimating) return;
      var topCard = cards[activeIdx];
      if (!topCard) return;

      var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) {
        activeIdx = (activeIdx + 1) % total;
        syncDepths();
        return;
      }

      isAnimating = true;
      topCard.classList.add("is-leaving");
      setTimeout(function () {
        activeIdx = (activeIdx + 1) % total;
        syncDepths();
        isAnimating = false;
      }, 210);
    });
  }

  function initHeroInteraction() {
    var S = document.getElementById("hero-id-stage");
    var r = document.getElementById("hero-id-rig");
    var rope = document.getElementById("hero-id-rope");
    var core = document.getElementById("hero-id-core");
    var sndBtn = document.getElementById("hero-id-snd");
    var hintLine = document.getElementById("hero-id-hint-line");
    if (hintLine && window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      hintLine.textContent = "Tap the card to flip. Pull it for lights.";
    }
    var meetBtn = document.getElementById("hero-meet-btn");
    if (S && r && rope && core) {
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var L = Math.max(24, Math.min(54, window.innerHeight * 0.045));
      var x = calm ? 0 : 90, y = calm ? L : 28, vx = 0, vy = 0, rot = 0, w = 0;
      var drag = null, lastT = performance.now(), ac = null, mute = false, rang = 0;
      var isVisible = true, rafId = null;

      var cachedStartY = -(S.getBoundingClientRect().top + window.scrollY) - 40;
      var cachedC = S.clientWidth / 2;
      var cachedW = r.offsetWidth || 220;
      function updateStartY() {
        cachedStartY = -(S.getBoundingClientRect().top + window.scrollY) - 40;
        cachedC = S.clientWidth / 2;
        cachedW = r.offsetWidth || 220;
        rope.style.strokeWidth = (cachedW * 0.14).toFixed(1);
        core.style.strokeWidth = (cachedW * 0.125).toFixed(1);
      }
      function size() {
        L = Math.max(24, Math.min(54, window.innerHeight * 0.045));
        updateStartY();
      }
      size();
      window.addEventListener("resize", size);

      function jingle(s) {
        if (mute || !ac || ac.state !== "running" || performance.now() - rang < 110) return;
        rang = performance.now();
        for (var i = 0; i < 5; i++) {
          var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + Math.random() * 0.08;
          o.frequency.value = [2150, 2900, 3700, 4600, 5900][i] * (0.95 + Math.random() * 0.1);
          g.gain.setValueAtTime(0.09 * Math.min(s, 1), t);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12 + Math.random() * 0.25);
          o.connect(g).connect(ac.destination);
          o.start(t); o.stop(t + 0.4);
        }
      }

      function wake() {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ac = ac || new AC();
        if (ac.resume) ac.resume().catch(function () {});
      }

      function tone(f, len, vol, type, at) {
        if (mute || !ac) return;
        var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + (at || 0);
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + len);
        o.connect(g).connect(ac.destination);
        o.start(t); o.stop(t + len);
      }

      function flick() {
        if (mute || !ac) return;
        var n = (ac.sampleRate * 0.09) | 0;
        var b = ac.createBuffer(1, n, ac.sampleRate);
        var a = b.getChannelData(0);
        for (var i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
        var s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
        s.buffer = b; f.type = "bandpass"; f.frequency.value = 2400; g.gain.value = 0.35;
        s.connect(f).connect(g).connect(ac.destination); s.start();
      }

      function flip() {
        r.classList.toggle("on");
        w += 1.5;
        flick();
        jingle(0.3);
      }

      function step(t) {
        rafId = null;
        if (document.hidden && !drag) return;
        if (window.__printIdIntroActive) {
          rafId = window.requestAnimationFrame(step);
          return;
        }
        var d = Math.max(0.001, Math.min((t - lastT) / 1000, 0.02));
        lastT = t;
        if (!drag) {
          var l = Math.hypot(x, y) || 1;
          var f = 110 * (l - L + 15);
          vx += (-f * x / l - 1.35 * vx) * d;
          vy += (1750 - f * y / l - 4.2 * vy) * d;
          x += vx * d; y += vy * d;
        }
        var aim = -Math.atan2(x, y + 200), ow = w;
        w += ((aim - rot) * 68 - w * 4.5) * d;
        rot += w * d;
        if (ow * w < 0 && Math.abs(rot - aim) > 0.035) jingle(Math.abs(rot - aim) * 5);
        var c = cachedC;
        var W = cachedW;
        r.style.transform = "translate3d(" + (c + x - W / 2).toFixed(2) + "px," + y.toFixed(2) + "px,0) rotate(" + rot.toFixed(4) + "rad)";
        var k = W * 1616 / 700 * 0.109;
        var ux = -Math.sin(rot), uy = Math.cos(rot);
        var ex = c + x + ux * k, ey = y + uy * k;
        var startY = cachedStartY;
        var path = "M" + c + " " + startY.toFixed(1) + " C" + c + " " + (startY * 0.4 + y * 0.4).toFixed(1) + " " + (ex - ux * (k + y * 0.35)).toFixed(1) + " " + (ey - uy * (k + y * 0.35)).toFixed(1) + " " + ex.toFixed(1) + " " + ey.toFixed(1);
        rope.setAttribute("d", path);
        core.setAttribute("d", path);
        rafId = window.requestAnimationFrame(step);
      }

      function ensureLoop() {
        if (!rafId) {
          lastT = performance.now();
          rafId = window.requestAnimationFrame(step);
        }
      }

      document.addEventListener("visibilitychange", function () {
        if (!document.hidden) ensureLoop();
      });
      ensureLoop();

      r.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        wake();
        document.body.style.userSelect = "none";
        try { r.setPointerCapture(e.pointerId); } catch (err) {}
        drag = { px: e.clientX, py: e.clientY, x: x, y: y, m: 0 };
        vx = vy = 0;
        jingle(0.6);
        ensureLoop();
      });

      r.addEventListener("pointermove", function (e) {
        if (!drag && !calm && e.pointerType === "mouse") vx += e.movementX * 4;
      });
      window.addEventListener("pointermove", function (e) {
        if (!drag) return;
        var dx = e.clientX - drag.px, dy = e.clientY - drag.py;
        var nx = drag.x + dx, ny = Math.max(10, Math.min(window.innerHeight - 60, drag.y + dy));
        vx = (nx - x) * 25; vy = (ny - y) * 25; x = nx; y = ny;
        drag.m = Math.max(drag.m, Math.hypot(dx, dy));
        if (Math.hypot(e.movementX, e.movementY) > 9) jingle(0.7);
      });

      function endDrag() {
        if (!drag) return;
        document.body.style.userSelect = "";
        if (drag.m < 6) {
          flip();
        } else if (y > L + 110) {
          var themeBtn = document.getElementById("theme-toggle-btn");
          if (themeBtn) themeBtn.click();
          tone(1500, 0.03, 0.2, "square");
          tone(700, 0.05, 0.2, "square", 0.09);
        }
        drag = null;
        jingle(1);
      }

      r.addEventListener("pointerup", endDrag);
      r.addEventListener("pointercancel", endDrag);
      window.addEventListener("pointerup", endDrag);
      window.addEventListener("blur", endDrag);
      r.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          wake();
          flip();
        }
      });

      if (meetBtn) {
        meetBtn.addEventListener("click", function () {
          wake();
          if (!calm) vx += 700;
          tone(1760, 0.16, 0.12, "sine");
          jingle(0.5);
          ensureLoop();
        });
      }

      if (sndBtn) {
        sndBtn.addEventListener("click", function () {
          mute = !mute;
          wake();
          sndBtn.innerHTML = mute ? '<span class="snd-star" aria-hidden="true">✶</span> Sound off' : '<span class="snd-star" aria-hidden="true">✶</span> Sound on ♪';
          sndBtn.setAttribute("aria-pressed", mute ? "false" : "true");
          if (!mute) jingle(1);
        });
      }

      var greeted = false;
      function hello() {
        if (greeted || mute) return;
        wake();
        if (!ac) return;
        ac.resume().then(function () {
          if (greeted || ac.state !== "running") return;
          greeted = true;
          if (!calm) vx += 450;
          [0, 160, 340].forEach(function (ms, i) {
            setTimeout(function () { rang = 0; jingle(1 - i * 0.25); }, ms);
          });
        }).catch(function () {});
      }
      ["pointerup", "click", "keydown", "touchend"].forEach(function (n) {
        window.addEventListener(n, hello, { once: true });
      });
      setTimeout(hello, 700);
    }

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
    var isPdfEmbed = hasExternalUrl && /\.pdf(\?|#|$)/i.test(proj.externalCaseStudyUrl);
    var isFigmaEmbed = hasExternalUrl && proj.externalCaseStudyUrl.indexOf("figma.com") !== -1;
    var isInlineEmbed = isPdfEmbed || isFigmaEmbed;
    var ctaAttrs = isInlineEmbed
      ? ' data-cursor="case-study"'
      : (hasExternalUrl
        ? ' target="_blank" rel="noopener noreferrer" data-cursor="external"'
        : ' data-cursor="external"');
    var ctaLabel = isInlineEmbed ? 'View Full Case Study' : 'View Full Case Study ↗';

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

    var portraitsList = (DATA.meetDesigner.portraits && DATA.meetDesigner.portraits.length)
      ? DATA.meetDesigner.portraits
      : [{ src: DATA.meetDesigner.portrait, alt: DATA.owner.fullName, pos: "62% 28%" }];

    var polaroidCardsHtml = portraitsList
      .map(function (p, idx) {
        return (
          '<span class="polaroid-card" data-photo-idx="' + idx + '" data-depth="' + idx + '">' +
            '<span class="polaroid-photo">' +
              '<img src="' + escapeHtml(p.src) + '" alt="' + escapeHtml(p.alt || DATA.owner.fullName) + '" style="object-position:' + escapeHtml(p.pos || "50% 30%") + ';" decoding="async" />' +
            '</span>' +
          '</span>'
        );
      })
      .join("");

    var paperclipSvg =
      '<svg class="polaroid-paperclip" viewBox="0 0 34 74" fill="none" aria-hidden="true">' +
        '<path d="M26 24V55C26 63.284 19.284 70 11 70C5.477 70 3 63.284 3 55V16C3 8.268 9.268 2 17 2C24.732 2 31 8.268 31 16V49C31 54.523 26.523 59 21 59C15.477 59 11 54.523 11 49V19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' +
      '</svg>';

    var portraitDeckHtml =
      '<div class="portrait-polaroid-wrap">' +
        '<button type="button" class="polaroid-deck" id="polaroid-deck" aria-label="Click to view more photos of Kanika (showing 1 of ' + portraitsList.length + ')">' +
          polaroidCardsHtml +
          paperclipSvg +
          '<span class="portrait-caption-pill"><span class="live-loc-dot" aria-hidden="true"></span>' + escapeHtml(DATA.owner.location) + '</span>' +
          '<span class="polaroid-note polaroid-note--left" aria-hidden="true">' + renderPolaroidPinHtml() + 'learning as I go</span>' +
          '<span class="polaroid-note polaroid-note--right" aria-hidden="true">' + renderPolaroidPinHtml() + 'tastefully overthinking</span>' +
        '</button>' +
        '<div class="portrait-star-accent" aria-hidden="true">' + renderSingleStarSvg(48, "#FF583B") + '</div>' +
      '</div>' +
      '<div class="polaroid-hint" id="polaroid-hint" aria-live="polite">click for more photos · <span id="polaroid-count">1 / ' + portraitsList.length + '</span></div>';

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
              '<a class="case-cta-btn" id="case-cta-btn" href="' + escapeHtml(ctaHref) + '"' + ctaAttrs + '>' + ctaLabel + '</a>' +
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

    if (isInlineEmbed) {
      var existingModal = document.getElementById("case-embed-modal");
      if (existingModal) existingModal.remove();
      var embedSrc = isPdfEmbed
        ? (proj.externalCaseStudyUrl + "#toolbar=0&navpanes=0&scrollbar=0&view=FitH")
        : ("https://www.figma.com/embed?embed_host=share&url=" + encodeURIComponent(proj.externalCaseStudyUrl.replace("scaling=min-zoom", "scaling=scale-down-width")));
      var modal = document.createElement("div");
      modal.id = "case-embed-modal";
      modal.className = "case-embed-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-hidden", "true");
      modal.setAttribute("aria-label", proj.title + " full case study");
      modal.innerHTML =
        '<div class="case-embed-dialog">' +
          '<div class="case-embed-head">' +
            '<span class="case-embed-title">' + escapeHtml(proj.title) + ' — Case Study</span>' +
            '<button type="button" class="case-embed-close" id="case-embed-close" aria-label="Close case study">Close ×</button>' +
          '</div>' +
          '<div class="case-embed-stage">' +
            '<iframe class="case-embed-frame" src="' + escapeHtml(embedSrc) + '" allowfullscreen title="' + escapeHtml(proj.title) + ' Figma deck"></iframe>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      function closeEmbed() {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onEsc);
      }
      function onEsc(ev) {
        if (ev.key === "Escape") closeEmbed();
      }
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeEmbed();
      });
      var closeBtn = document.getElementById("case-embed-close");
      if (closeBtn) closeBtn.addEventListener("click", closeEmbed);

      var embedBtn = document.getElementById("case-cta-btn");
      if (embedBtn) {
        embedBtn.addEventListener("click", function (e) {
          e.preventDefault();
          modal.classList.add("is-open");
          modal.setAttribute("aria-hidden", "false");
          document.body.style.overflow = "hidden";
          document.addEventListener("keydown", onEsc);
          if (closeBtn) closeBtn.focus();
        });
      }
    } else if (!hasExternalUrl) {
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

  function renderSayHiPage() {
    var email = (DATA.owner && DATA.owner.email) ? DATA.owner.email : "kanika.knugoo@gmail.com";
    appRoot.innerHTML =
      '<section class="sayhi-pond" id="sayhi-pond" aria-label="Contact Kanika">' +
        '<canvas class="sayhi-koi-canvas" id="sayhi-koi-canvas" aria-hidden="true"></canvas>' +
        '<a class="sayhi-pond-back" href="#/">← Back to Portfolio</a>' +
        '<div class="sayhi-pond-stack">' +
          '<h1 class="sayhi-pond-title">Say hi to Kanika.</h1>' +
          '<form class="sayhi-pond-card" id="sayhi-pond-form">' +
            '<textarea class="sayhi-pond-input" id="sayhi-pond-input" rows="2" placeholder="✸ Drop a note — let\u2019s build something great..." aria-label="Your message to Kanika"></textarea>' +
            '<div class="sayhi-pond-bar">' +
              '<span></span>' +
              '<button type="submit" class="sayhi-pond-submit" id="sayhi-pond-submit" aria-label="Send message">↑</button>' +
            '</div>' +
          '</form>' +
          '<div class="sayhi-pond-chips" role="group" aria-label="Quick message prompts">' +
            '<button type="button" class="sayhi-pond-chip" data-prompt="Hi Kanika, I\u2019d love to chat about a design role.">Design role</button>' +
            '<button type="button" class="sayhi-pond-chip" data-prompt="Hey Kanika! I have a product collaboration in mind.">Product collaboration</button>' +
            '<button type="button" class="sayhi-pond-chip" data-prompt="Hi Kanika, just saying hi and loved your portfolio!">Just saying hi</button>' +
          '</div>' +
          '<div class="sayhi-pond-links">' +
            '<button type="button" class="sayhi-pond-link" id="sayhi-copy-email">' + escapeHtml(email) + ' · Copy</button>' +
            '<a class="sayhi-pond-link" href="' + escapeHtml((DATA.owner && DATA.owner.linkedin) || "https://www.linkedin.com") + '" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>' +
            '<a class="sayhi-pond-link" href="' + escapeHtml((DATA.owner && DATA.owner.behance) || "https://www.behance.net") + '" target="_blank" rel="noopener noreferrer">Behance ↗</a>' +
          '</div>' +
        '</div>' +
      '</section>';

    var canvas = document.getElementById("sayhi-koi-canvas");
    var pond = document.getElementById("sayhi-pond");
    var input = document.getElementById("sayhi-pond-input");
    var form = document.getElementById("sayhi-pond-form");
    var copyBtn = document.getElementById("sayhi-copy-email");

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            copyBtn.textContent = "Copied ✓";
            window.setTimeout(function () { copyBtn.textContent = email + " · Copy"; }, 1800);
          });
        }
      });
    }

    Array.prototype.slice.call(document.querySelectorAll(".sayhi-pond-chip")).forEach(function (chip) {
      chip.addEventListener("click", function () {
        if (!input) return;
        input.value = chip.getAttribute("data-prompt") || "";
        input.focus();
        input.dispatchEvent(new Event("input"));
      });
    });

    if (form && input) {
      function submitMail() {
        var msg = (input.value || "").trim();
        if (!msg) return;
        window.location.href = "mailto:" + encodeURIComponent(email) + "?subject=" + encodeURIComponent("Portfolio Inquiry") + "&body=" + encodeURIComponent(msg);
      }
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        submitMail();
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          input.value = "";
          input.dispatchEvent(new Event("input"));
        } else if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          submitMail();
        }
      });
    }

    if (canvas && pond) {
      var ctx = canvas.getContext("2d");
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var w = 0, h = 0, cell = 14;
      var mouse = { x: -9999, y: -9999 };
      var typingBoost = 0;
      var ripples = [];

      function resize() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = pond.clientWidth || window.innerWidth;
        h = pond.clientHeight || window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener("resize", resize);

      if (input) {
        input.addEventListener("input", function () {
          typingBoost = input.value.trim().length > 0 ? 1 : 0;
        });
      }

      pond.addEventListener("pointermove", function (e) {
        var r = pond.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
      });
      pond.addEventListener("pointerleave", function () {
        mouse.x = -9999; mouse.y = -9999;
      });
      pond.addEventListener("click", function (e) {
        if (e.target.closest(".sayhi-pond-card, .sayhi-pond-chips, .sayhi-pond-links, .sayhi-pond-back")) return;
        var r = pond.getBoundingClientRect();
        ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 4, a: 0.7 });
      });

      var stars = [];
      var rings = [
        { count: 8, r: 0.22, offset: 0 },
        { count: 12, r: 0.34, offset: Math.PI / 12 },
        { count: 12, r: 0.45, offset: Math.PI / 8 }
      ];
      var idx = 0;
      for (var rg = 0; rg < rings.length; rg++) {
        var ring = rings[rg];
        for (var j = 0; j < ring.count; j++) {
          var ang = (j / ring.count) * Math.PI * 2 + ring.offset;
          var hx = 0.5 + Math.cos(ang) * ring.r;
          var hy = 0.5 + Math.sin(ang) * ring.r;
          stars.push({
            hx: hx,
            hy: hy,
            x: (w || 1000) * hx,
            y: (h || 600) * hy,
            vx: 0,
            vy: 0,
            size: 6.5 + (idx % 4) * 2.2,
            rot: ang,
            accent: idx % 3 === 0,
            phase: idx * 0.65
          });
          idx++;
        }
      });
        }
      }

      function drawStar(x, y, r, rot, color, alpha, isChrome) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        for (var p = 0; p < 16; p++) {
          var rad = (p % 2 === 0) ? r : r * 0.28;
          var a = (p / 16) * Math.PI * 2;
          if (p === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        if (isChrome) {
          var grad = ctx.createLinearGradient(-r, -r, r, r);
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.45, "#cfd6df");
          grad.addColorStop(0.8, "#8c96a6");
          grad.addColorStop(1, "#e5eaf0");
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.lineWidth = 0.7;
          ctx.strokeStyle = "rgba(90, 100, 115, 0.45)";
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.fill();
        }
        ctx.restore();
      }

      var last = performance.now();
      function frame(now) {
        if (!document.getElementById("sayhi-koi-canvas")) return;
        var dt = Math.min((now - last) / 1000, 0.04);
        last = now;
        ctx.clearRect(0, 0, w, h);

        for (var ri = ripples.length - 1; ri >= 0; ri--) {
          var rp = ripples[ri];
          rp.r += dt * 180;
          rp.a -= dt * 0.9;
          if (rp.a <= 0) { ripples.splice(ri, 1); continue; }
          ctx.strokeStyle = "rgba(222,61,31," + rp.a.toFixed(2) + ")";
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.stroke();
        }

        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        var cx = w / 2, cy = h / 2;
        for (var k = 0; k < stars.length; k++) {
          var st = stars[k];
          var homeX = w * st.hx + (reduceMotion ? 0 : Math.sin(now * 0.0008 + st.phase) * 10);
          var homeY = h * st.hy + (reduceMotion ? 0 : Math.cos(now * 0.0007 + st.phase) * 10);
          if (typingBoost) {
            var cdx = homeX - cx, cdy = homeY - cy;
            var cd = Math.hypot(cdx, cdy) || 1;
            if (cd < 320) {
              homeX += (cdx / cd) * 90;
              homeY += (cdy / cd) * 90;
            }
          }
          var fx = (homeX - st.x) * 14;
          var fy = (homeY - st.y) * 14;
          var dx = st.x - mouse.x, dy = st.y - mouse.y;
          var md = Math.hypot(dx, dy);
          if (!reduceMotion && md < 150 && md > 1) {
            var push = (150 - md) * 18;
            fx += (dx / md) * push;
            fy += (dy / md) * push;
          }
          st.vx = (st.vx + fx * dt) * 0.85;
          st.vy = (st.vy + fy * dt) * 0.85;
          st.x += st.vx * dt;
          st.y += st.vy * dt;
          if (!reduceMotion) st.rot += dt * 0.25 + Math.hypot(st.vx, st.vy) * 0.0006;

          var twinkle = reduceMotion ? 1 : (0.55 + 0.45 * Math.sin(now * 0.0045 + st.phase));
          var col = st.accent ? "#FF583B" : "#d4dce8";
          var alpha = st.accent ? 0.8 : (0.45 + 0.45 * twinkle);
          drawStar(st.x, st.y, st.size, st.rot, col, alpha, !st.accent);
        }

        if (!document.hidden) window.requestAnimationFrame(frame);
      }
      window.requestAnimationFrame(frame);
    }
  }

  /* ---------- Router ---------- */
  function renderRoute() {
    if (activeBtsCleanup) {
      activeBtsCleanup();
      activeBtsCleanup = null;
    }
    if (activeCraftCleanup) {
      activeCraftCleanup();
      activeCraftCleanup = null;
    }
    var hash = window.location.hash || "#/";
    var isBtsRoute = hash.indexOf("#/bts") === 0;
    var isCraftRoute = hash.indexOf("#/craft") === 0;
    document.documentElement.classList.toggle("is-bts-page", isBtsRoute);
    document.body.classList.toggle("is-bts-page", isBtsRoute);
    document.documentElement.classList.toggle("is-craft-page", isCraftRoute);
    document.body.classList.toggle("is-craft-page", isCraftRoute);
    if (hash.indexOf("#/work/") === 0) {
      renderCaseStudy(hash.replace("#/work/", ""));
      window.scrollTo(0, 0);
    } else if (isCraftRoute) {
      renderCraftPage();
      window.scrollTo(0, 0);
    } else if (isBtsRoute) {
      renderBtsPage();
      window.scrollTo(0, 0);
    } else if (hash.indexOf("#/say-hi") === 0) {
      renderSayHiPage();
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

    var drawerLink = e.target.closest("#mobile-nav-drawer a");
    if (drawerLink && drawer && menuBtn) {
      drawer.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    }

    var link = e.target.closest("[data-anchor]");
    if (link) {
      e.preventDefault();
      if (drawer) drawer.classList.add("hidden");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      var targetId = link.getAttribute("data-anchor");
      var hash = window.location.hash || "#/";
      if (hash.indexOf("#/work/") === 0 || hash.indexOf("#/say-hi") === 0 || hash.indexOf("#/bts") === 0 || hash.indexOf("#/craft") === 0) {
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
      var artFrame = document.getElementById("bts-artifact-frame");
      if (artFrame && artFrame.contentWindow) {
        artFrame.contentWindow.postMessage({ type: "kanika-theme", theme: nextDark ? "dark" : "light" }, "*");
      }
    });
  }

  function syncActiveNavLink() {
    var navLinks = document.querySelectorAll(".top-nav__links a");
    var floatingHi = document.getElementById("floating-hi-btn");
    var hash = window.location.hash || "#/";
    var isSayHi = hash.indexOf("#/say-hi") === 0;
    var isBts = hash.indexOf("#/bts") === 0;
    var isCraft = hash.indexOf("#/craft") === 0;
    if (floatingHi) floatingHi.classList.toggle("is-hidden", isSayHi);
    if (!navLinks.length) return;

    var activeKey = "sec-about";
    if (isSayHi) {
      activeKey = "";
    } else if (isCraft) {
      activeKey = "#/craft";
    } else if (isBts) {
      activeKey = "#/bts";
    } else if (hash.indexOf("#/work/") === 0) {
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
      a.classList.toggle("is-active", Boolean(activeKey) && key === activeKey);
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
  /* ---------- Router ---------- */
  function renderRoute() {
    if (activeBtsCleanup) {
      activeBtsCleanup();
      activeBtsCleanup = null;
    }
    if (activeCraftCleanup) {
      activeCraftCleanup();
      activeCraftCleanup = null;
    }
    var hash = window.location.hash || "#/";
    var isBtsRoute = hash.indexOf("#/bts") === 0;
    var isCraftRoute = hash.indexOf("#/craft") === 0;
    document.documentElement.classList.toggle("is-bts-page", isBtsRoute);
    document.body.classList.toggle("is-bts-page", isBtsRoute);
    document.documentElement.classList.toggle("is-craft-page", isCraftRoute);
    document.body.classList.toggle("is-craft-page", isCraftRoute);
    if (hash.indexOf("#/work/") === 0) {
      renderCaseStudy(hash.replace("#/work/", ""));
      window.scrollTo(0, 0);
    } else if (isCraftRoute) {
      renderCraftPage();
      window.scrollTo(0, 0);
    } else if (isBtsRoute) {
      renderBtsPage();
      window.scrollTo(0, 0);
    } else if (hash.indexOf("#/say-hi") === 0) {
      renderSayHiPage();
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

    var drawerLink = e.target.closest("#mobile-nav-drawer a");
    if (drawerLink && drawer && menuBtn) {
      drawer.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    }

    var link = e.target.closest("[data-anchor]");
    if (link) {
      e.preventDefault();
      if (drawer) drawer.classList.add("hidden");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      var targetId = link.getAttribute("data-anchor");
      var hash = window.location.hash || "#/";
      if (hash.indexOf("#/work/") === 0 || hash.indexOf("#/say-hi") === 0 || hash.indexOf("#/bts") === 0 || hash.indexOf("#/craft") === 0) {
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
      var artFrame = document.getElementById("bts-artifact-frame");
      if (artFrame && artFrame.contentWindow) {
        artFrame.contentWindow.postMessage({ type: "kanika-theme", theme: nextDark ? "dark" : "light" }, "*");
      }
    });
  }

  function syncActiveNavLink() {
    var navLinks = document.querySelectorAll(".top-nav__links a");
    var floatingHi = document.getElementById("floating-hi-btn");
    var hash = window.location.hash || "#/";
    var isSayHi = hash.indexOf("#/say-hi") === 0;
    var isBts = hash.indexOf("#/bts") === 0;
    var isCraft = hash.indexOf("#/craft") === 0;
    if (floatingHi) floatingHi.classList.toggle("is-hidden", isSayHi);
    if (!navLinks.length) return;

    var activeKey = "sec-about";
    if (isSayHi) {
      activeKey = "";
    } else if (isCraft) {
      activeKey = "#/craft";
    } else if (isBts) {
      activeKey = "#/bts";
    } else if (hash.indexOf("#/work/") === 0) {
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
      a.classList.toggle("is-active", Boolean(activeKey) && key === activeKey);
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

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

  function renderBtsPage() {
    // Story chapters (newest/future at top, earliest at bottom).
    // To add your own photograph for any chapter, replace image: "" with a file path (e.g. "assets/bts/now-next.jpg").
    var events = [
      {
        label: "Now → Next",
        pinned: true,
        tag: "Now",
        t: "Design Engineer, AI-driven",
        role: "Designer who codes",
        y: "2026 → 2027",
        tilt: -2.4,
        pal: ["#15171c", "#ff583b", "#f4f4f6", "#ff7e67"],
        images: ["assets/bts-now-next.jpg", "assets/bts-now-next-ipad.jpg", "assets/bts-now-next-book.jpg"],
        imgPos: ["50% 58%", "50% 72%", "50% 52%"],
        s: [
          "I design, I code, and I'm building AI into how I work. I started as a designer, became a UX/UI designer, then an AI-aware designer, and in 2026 I began coding and grew into a design engineer. In 2027 I'm focusing on integrating AI into my workflows and my design practice. This is where my story is heading."
        ]
      },
      {
        label: "04",
        t: "Field Research",
        role: "UX researcher",
        y: "2026",
        tilt: 2.4,
        pal: ["#1b1e26", "#ff7e67", "#fdfdfd", "#ff583b"],
        images: [
          "assets/bts-field-1.jpg",
          "assets/bts-field-2.jpg",
          "assets/bts-field-3.jpg",
          "assets/bts-field-video.mp4"
        ],
        imgPos: [
          "68% 45%",
          "42% 45%",
          "45% 65%",
          "50% 50%"
        ],
        s: [
          "I worked on many projects, ran primary and field research, and spoke with real users. I also completed multiple design and AI certifications to keep evolving as a designer.",
          "I worked on many projects, ran primary and field research, and spoke with real users. I also completed multiple design and AI certifications to keep evolving as a designer.",
          "I worked on many projects, ran primary and field research, and spoke with real users. I also completed multiple design and AI certifications to keep evolving as a designer.",
          "I worked on many projects, ran primary and field research, and spoke with real users. I also completed multiple design and AI certifications to keep evolving as a designer."
        ]
      },
      {
        label: "03",
        t: "Learning the Craft",
        role: "Designer",
        y: "2025",
        tilt: -2.2,
        pal: ["#2A3B2E", "#F0A04B", "#fdfdfd", "#ff7e67"],
        images: [
          "assets/bts-learning-video.mp4",
          "assets/bts-learning-1.jpg",
          "assets/bts-learning-2.jpg"
        ],
        imgPos: [
          "50% 50%",
          "55% 42%",
          "62% 38%"
        ],
        s: [
          "I learned Figma and Adobe tools, started working with a proper design process, and built my first projects.",
          "I learned Figma and Adobe tools, started working with a proper design process, and built my first projects.",
          "I learned Figma and Adobe tools, started working with a proper design process, and built my first projects."
        ]
      },
      {
        label: "02",
        t: "Discovering UX/UI",
        role: "Curious beginner",
        y: "2024",
        tilt: 2.8,
        pal: ["#15171c", "#ff7e67", "#ffe3dc", "#ff583b"],
        images: [
          "assets/bts-discovering-1.jpg",
          "assets/bts-discovering-2.jpg",
          "assets/bts-discovering-3.jpg"
        ],
        imgPos: [
          "50% 45%",
          "50% 8%",
          "36% 42%"
        ],
        s: [
          "In 12th, I discovered UX/UI design. In 2024, I joined Chitkara University for a B.Des in UX/UI design and learned design principles and fundamentals.",
          "In 12th, I discovered UX/UI design. In 2024, I joined Chitkara University for a B.Des in UX/UI design and learned design principles and fundamentals.",
          "In 12th, I discovered UX/UI design. In 2024, I joined Chitkara University for a B.Des in UX/UI design and learned design principles and fundamentals."
        ]
      },
      {
        label: "01",
        t: "Drawing to Canva",
        role: "Self-taught designer",
        y: "10th to 12th",
        tilt: -1.8,
        pal: ["#3A2540", "#ff7e67", "#fdfdfd", "#FFB347"],
        image: "assets/bts-drawing-to-canva.jpg",
        imgPos: ["50% 82%"],
        s: [
          "I loved drawing and drew constantly. I chose non-medical in 11th despite disliking maths, because I wanted to keep creating. On Canva, I started building templates. This is where my design journey began."
        ]
      }
    ];

    events.forEach(function (ev) {
      if (Array.isArray(ev.images) && ev.images.length) {
        ev.imgs = ev.images.slice();
      } else {
        var imgSrc = ev.image && ev.image.trim() ? ev.image.trim() : renderBtsArtSvg(ev);
        ev.imgs = ev.s.map(function () { return imgSrc; });
      }
    });

    var SCROLL_TRAVELS_BACK = true;
    var stops = events.slice().reverse(); // oldest first: 01, 02, 03, 04, Now → Next
    var stopCount = stops.length;
    var AUTO_PLAY_MS = 5000;

    function formatDisplayYear(ev) {
      if (ev.pinned) return "2026\u20132027";
      return String(ev.y);
    }

    function formatNavYear(ev) {
      if (ev.pinned) return "2026\u201327";
      return String(ev.y);
    }

    function formatNavShortTitle(ev) {
      if (ev.pinned) return "Design Engineer";
      return ev.t;
    }

    function getMediaItems(ev) {
      var list = ev.imgs.map(function (src, idx) {
        var pos = (ev.imgPos && ev.imgPos[idx]) || "50% 50%";
        var isVideo = /\.(mp4|webm|ogg)$/i.test(src);
        return { src: src, pos: pos, isVideo: isVideo, cap: ev.t };
      });
      var nonVideo = list.filter(function (m) { return !m.isVideo; });
      var thumbFallback = nonVideo.length ? nonVideo[0].src : renderBtsArtSvg(ev);
      var result = list.slice(0, 3);
      return result.map(function (item) {
        return {
          src: item.src,
          pos: item.pos,
          isVideo: item.isVideo,
          thumbSrc: item.isVideo ? thumbFallback : item.src,
          cap: item.cap
        };
      });
    }

    var segmentsHtml = stops.map(function (ev, sIdx) {
      var starHtml = ev.pinned ? '<span class="bts-st-nav-star" aria-hidden="true">&#10035;</span>' : "";
      return (
        '<button type="button" role="tab" class="bts-st-seg" id="bts-st-tab-' + sIdx + '" data-stop-idx="' + sIdx + '" aria-selected="false" aria-controls="bts-st-stage">' +
          '<span class="bts-st-seg-yr">' + starHtml + escapeHtml(formatNavYear(ev)) + '</span>' +
          '<span class="bts-st-seg-ttl">' + escapeHtml(formatNavShortTitle(ev)) + '</span>' +
          '<span class="bts-st-seg-bar" aria-hidden="true"><i></i></span>' +
        '</button>'
      );
    }).join("");

    appRoot.innerHTML =
      '<section class="bts-st-page" aria-label="My personal story time machine">' +
        '<div class="bts-st-scroll" id="bts-st-scroll">' +
          '<div class="bts-st-sticky">' +
            '<div class="bts-st-head-wrap">' +
              '<a class="case-back-link" href="#/">&#8592; Back to Portfolio</a>' +
              '<header class="bts-events-head">' +
                '<h1 class="bts-events-title">My story, <span style="color:var(--color-primary);">so far</span> <span class="bts-events-star" aria-hidden="true">&#10035;</span></h1>' +
                '<p class="bts-events-sub">Scroll or drag the handle to travel through time.</p>' +
              '</header>' +
            '</div>' +
            '<div class="bts-st-frame" id="bts-st-stage" role="tabpanel" aria-live="polite">' +
              '<div class="bts-st-top">' +
                '<div class="bts-st-text-tile">' +
                  '<div class="bts-st-year-wrap">' +
                    '<div class="bts-st-year" id="bts-st-year"></div>' +
                  '</div>' +
                  '<div class="bts-st-text-bottom">' +
                    '<h2 class="bts-st-title" id="bts-st-title"></h2>' +
                    '<div class="bts-st-role" id="bts-st-role"></div>' +
                    '<p class="bts-st-story" id="bts-st-story"></p>' +
                  '</div>' +
                '</div>' +
                '<div class="bts-st-photo-tile" id="bts-st-photo-tile">' +
                  '<img class="bts-st-photo-main" id="bts-st-photo-main" alt="" />' +
                  '<video class="bts-st-video-main" id="bts-st-video-main" controls muted loop playsinline preload="metadata" style="display:none;"></video>' +
                  '<span class="bts-st-cap-pill" id="bts-st-cap-pill"></span>' +
                  '<div class="bts-st-rail" id="bts-st-rail" role="listbox" aria-label="Chapter photos"></div>' +
                '</div>' +
              '</div>' +
              '<div class="bts-st-nav-tile">' +
                '<div class="bts-st-controls">' +
                  '<button type="button" class="bts-st-ctl bts-st-ctl--rewind" id="bts-st-rewind" aria-label="Rewind to earliest chapter">' +
                    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="11 19 2 12 11 5 11 19"/><polygon points="22 19 13 12 22 5 22 19"/></svg>' +
                  '</button>' +
                  '<button type="button" class="bts-st-ctl bts-st-ctl--play" id="bts-st-play" aria-label="Play story">' +
                    '<svg class="bts-st-ico-play" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5"/></svg>' +
                    '<svg class="bts-st-ico-pause" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" style="display:none;"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>' +
                  '</button>' +
                '</div>' +
                '<div class="bts-st-segs" id="bts-st-segs" role="tablist" aria-label="Story chapters">' + segmentsHtml + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="bts-story-modal" id="bts-story-modal" role="dialog" aria-modal="true" aria-label="Story chapter">' +
          '<div class="bts-story-panel">' +
            '<div class="bts-story-bars" id="bts-story-bars"></div>' +
            '<div class="bts-story-meta">' +
              '<span id="bts-story-title"></span>' +
              '<button type="button" id="bts-story-close" aria-label="Close story">Close</button>' +
            '</div>' +
            '<div class="bts-story-shot" id="bts-story-shot">' +
              '<img id="bts-story-img" alt="" />' +
              '<video id="bts-story-video" muted loop playsinline autoplay preload="metadata" style="display:none;width:100%;height:100%;object-fit:cover;"></video>' +
              '<button type="button" class="bts-story-nav bts-story-nav--prev" id="bts-story-prev" aria-label="Previous chapter"></button>' +
              '<button type="button" class="bts-story-nav bts-story-nav--next" id="bts-story-next" aria-label="Next chapter"></button>' +
            '</div>' +
            '<p class="bts-story-cap" id="bts-story-cap" aria-live="polite"></p>' +
          '</div>' +
        '</div>' +
      '</section>';

    var scrollArea = document.getElementById("bts-st-scroll");
    var stageEl = document.getElementById("bts-st-stage");
    var yearEl = document.getElementById("bts-st-year");
    var titleEl = document.getElementById("bts-st-title");
    var roleEl = document.getElementById("bts-st-role");
    var storyEl = document.getElementById("bts-st-story");
    var readBtn = document.getElementById("bts-st-read-btn");
    var photoMain = document.getElementById("bts-st-photo-main");
    var videoMain = document.getElementById("bts-st-video-main");
    var capPill = document.getElementById("bts-st-cap-pill");
    var railEl = document.getElementById("bts-st-rail");
    var rewindBtn = document.getElementById("bts-st-rewind");
    var playBtn = document.getElementById("bts-st-play");
    var icoPlay = playBtn ? playBtn.querySelector(".bts-st-ico-play") : null;
    var icoPause = playBtn ? playBtn.querySelector(".bts-st-ico-pause") : null;
    var segsEl = document.getElementById("bts-st-segs");
    var segBtns = Array.prototype.slice.call(document.querySelectorAll(".bts-st-seg"));
    var modal = document.getElementById("bts-story-modal");
    var barsEl = document.getElementById("bts-story-bars");
    var mt = document.getElementById("bts-story-title");
    var mi = document.getElementById("bts-story-img");
    var mv = document.getElementById("bts-story-video");
    var mc = document.getElementById("bts-story-cap");
    var closeBtn = document.getElementById("bts-story-close");
    var prevBtn = document.getElementById("bts-story-prev");
    var nextBtn = document.getElementById("bts-story-next");
    var shotEl = document.getElementById("bts-story-shot");
    if (!scrollArea || !stageEl || !modal) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var curStopIdx = SCROLL_TRAVELS_BACK ? stopCount - 1 : 0;
    var curMediaIdx = 0;
    var curMediaList = [];
    var isPlaying = false;
    var playTimer = null;
    var scrollRaf = null;
    var curEvent = -1;
    var curSlide = 0;
    var openerBtn = null;

    function stopIdxToEventIdx(sIdx) {
      return events.indexOf(stops[sIdx]);
    }

    function setMediaView(mIdx, animate) {
      var item = curMediaList[mIdx];
      if (!item) return;
      curMediaIdx = mIdx;
      var thumbs = railEl.querySelectorAll(".bts-st-thumb");
      thumbs.forEach(function (t, i) {
        t.classList.toggle("is-active", i === mIdx);
        t.setAttribute("aria-selected", i === mIdx ? "true" : "false");
      });
      capPill.textContent = item.cap;

      if (item.isVideo) {
        photoMain.style.display = "none";
        videoMain.style.display = "block";
        videoMain.style.objectPosition = item.pos;
        if (videoMain.getAttribute("src") !== item.src) {
          videoMain.setAttribute("src", item.src);
        }
      } else {
        videoMain.pause();
        videoMain.style.display = "none";
        photoMain.style.display = "block";
        if (animate && !reduceMotion.matches) {
          photoMain.classList.add("is-fading");
          setTimeout(function () {
            photoMain.src = item.src;
            photoMain.style.objectPosition = item.pos;
            photoMain.alt = item.cap;
            photoMain.classList.remove("is-fading");
          }, 120);
        } else {
          photoMain.src = item.src;
          photoMain.style.objectPosition = item.pos;
          photoMain.alt = item.cap;
        }
      }
    }

    function renderChapter(sIdx, isInitial) {
      var ev = stops[sIdx];
      if (!ev) return;
      curStopIdx = sIdx;
      var displayYr = formatDisplayYear(ev);
      var isLong = displayYr.length > 5;
      yearEl.classList.toggle("is-long", isLong);

      if (!reduceMotion.matches) {
        yearEl.classList.remove("is-rolling");
        void yearEl.offsetWidth;
        yearEl.classList.add("is-rolling");
      }
      yearEl.textContent = displayYr;

      titleEl.innerHTML = (ev.pinned ? '<span class="bts-st-title-star" aria-hidden="true">&#10035;</span>' : "") + escapeHtml(ev.t);
      roleEl.textContent = ev.role;
      storyEl.textContent = ev.s[0] || "";

      curMediaList = getMediaItems(ev);
      if (curMediaList.length <= 1) {
        railEl.innerHTML = "";
        railEl.style.display = "none";
      } else {
        railEl.style.display = "";
        railEl.innerHTML = curMediaList.map(function (m, idx) {
          return (
            '<button type="button" role="option" class="bts-st-thumb' + (idx === 0 ? " is-active" : "") + '" data-media-idx="' + idx + '" aria-selected="' + (idx === 0 ? "true" : "false") + '" aria-label="View photo ' + (idx + 1) + '">' +
              '<img src="' + escapeHtml(m.thumbSrc) + '" alt="" style="object-position:' + escapeHtml(m.pos) + ';" />' +
              (m.isVideo ? '<span class="bts-st-thumb-play" aria-hidden="true">&#9654;</span>' : '') +
            '</button>'
          );
        }).join("");
      }

      Array.prototype.slice.call(railEl.querySelectorAll(".bts-st-thumb")).forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          setMediaView(idx, true);
        });
        btn.addEventListener("keydown", function (e) {
          if (e.key === "ArrowDown" || e.key === "ArrowRight") {
            e.preventDefault();
            var next = (idx + 1) % curMediaList.length;
            setMediaView(next, true);
            railEl.querySelectorAll(".bts-st-thumb")[next].focus();
          } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
            e.preventDefault();
            var prev = (idx - 1 + curMediaList.length) % curMediaList.length;
            setMediaView(prev, true);
            railEl.querySelectorAll(".bts-st-thumb")[prev].focus();
          }
        });
      });

      setMediaView(0, !isInitial);

      segBtns.forEach(function (btn, idx) {
        var active = idx === sIdx;
        btn.classList.toggle("is-active", active);
        btn.classList.toggle("is-playing", active && isPlaying);
        btn.setAttribute("aria-selected", active ? "true" : "false");
        btn.setAttribute("tabindex", active ? "0" : "-1");
        if (active && window.innerWidth <= 640 && typeof btn.scrollIntoView === "function") {
          btn.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", inline: "center", block: "nearest" });
        }
      });
    }

    function getScrollProgress() {
      var rect = scrollArea.getBoundingClientRect();
      var total = scrollArea.offsetHeight - window.innerHeight;
      if (total <= 0) return 0;
      return Math.max(0, Math.min(1, -rect.top / total));
    }

    function scrollToStop(sIdx, instant) {
      var total = scrollArea.offsetHeight - window.innerHeight;
      var scrollFrac = stopCount > 1 ? sIdx / (stopCount - 1) : 0;
      var mapped = SCROLL_TRAVELS_BACK ? 1 - scrollFrac : scrollFrac;
      var targetTop = scrollArea.offsetTop + mapped * Math.max(0, total);
      window.scrollTo({
        top: targetTop,
        behavior: (instant || reduceMotion.matches) ? "auto" : "smooth"
      });
    }

    function stopAutoPlay() {
      isPlaying = false;
      if (playTimer) { clearTimeout(playTimer); playTimer = null; }
      if (icoPlay) icoPlay.style.display = "block";
      if (icoPause) icoPause.style.display = "none";
      if (playBtn) playBtn.setAttribute("aria-label", "Play story");
      segBtns.forEach(function (btn) { btn.classList.remove("is-playing"); });
    }

    function scheduleNextPlay() {
      if (!isPlaying) return;
      if (playTimer) clearTimeout(playTimer);
      playTimer = setTimeout(function () {
        if (!isPlaying) return;
        var nextIdx = (curStopIdx + 1) % stopCount;
        scrollToStop(nextIdx, false);
        renderChapter(nextIdx, false);
        scheduleNextPlay();
      }, AUTO_PLAY_MS);
    }

    function togglePlay() {
      if (isPlaying) {
        stopAutoPlay();
      } else {
        isPlaying = true;
        if (icoPlay) icoPlay.style.display = "none";
        if (icoPause) icoPause.style.display = "block";
        if (playBtn) playBtn.setAttribute("aria-label", "Pause story");
        if (segBtns[curStopIdx]) segBtns[curStopIdx].classList.add("is-playing");
        scheduleNextPlay();
      }
    }

    function onScrollTick() {
      scrollRaf = null;
      var p = getScrollProgress();
      var timelineFrac = SCROLL_TRAVELS_BACK ? 1 - p : p;
      var nextStop = Math.max(0, Math.min(stopCount - 1, Math.round(timelineFrac * (stopCount - 1))));
      if (nextStop !== curStopIdx) {
        renderChapter(nextStop, false);
      }
    }

    window.addEventListener("scroll", function () {
      if (!scrollRaf) scrollRaf = window.requestAnimationFrame(onScrollTick);
    }, { passive: true });

    var wheelLock = false;
    stageEl.addEventListener("wheel", function (e) {
      if (modal && modal.classList.contains("open")) return;
      var dy = e.deltaY;
      if (Math.abs(dy) < 12) return;
      var step = dy > 0 ? (SCROLL_TRAVELS_BACK ? -1 : 1) : (SCROLL_TRAVELS_BACK ? 1 : -1);
      var targetIdx = curStopIdx + step;
      if (targetIdx < 0 || targetIdx >= stopCount) return; // let page scroll normally past ends
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      stopAutoPlay();
      renderChapter(targetIdx, false);
      scrollToStop(targetIdx, false);
      setTimeout(function () { wheelLock = false; }, 380);
    }, { passive: false });

    if (rewindBtn) {
      rewindBtn.addEventListener("click", function () {
        stopAutoPlay();
        scrollToStop(0, false);
        renderChapter(0, false);
      });
    }

    if (playBtn) {
      playBtn.addEventListener("click", togglePlay);
    }

    segBtns.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        stopAutoPlay();
        scrollToStop(idx, false);
        renderChapter(idx, false);
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          var next = Math.min(stopCount - 1, idx + 1);
          stopAutoPlay();
          scrollToStop(next, false);
          renderChapter(next, false);
          segBtns[next].focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          var prev = Math.max(0, idx - 1);
          stopAutoPlay();
          scrollToStop(prev, false);
          renderChapter(prev, false);
          segBtns[prev].focus();
        } else if (e.key === "Home") {
          e.preventDefault();
          stopAutoPlay();
          scrollToStop(0, false);
          renderChapter(0, false);
          segBtns[0].focus();
        } else if (e.key === "End") {
          e.preventDefault();
          stopAutoPlay();
          scrollToStop(stopCount - 1, false);
          renderChapter(stopCount - 1, false);
          segBtns[stopCount - 1].focus();
        }
      });
    });

    if (readBtn) {
      readBtn.addEventListener("click", function () {
        stopAutoPlay();
        openStory(stopIdxToEventIdx(curStopIdx), readBtn);
      });
    }

    renderChapter(curStopIdx, true);

    function renderSlide(idx, animate) {
      var ev = events[curEvent];
      if (!ev) return;
      curSlide = idx;

      barsEl.innerHTML = "";
      ev.s.forEach(function (_, j) {
        var b = document.createElement("div");
        b.className = "bts-story-bar";
        if (j < curSlide) b.classList.add("done");
        if (j === curSlide) b.classList.add("cur");
        if (j === curSlide && (reduceMotion.matches || ev.s.length === 1)) b.classList.add("still");
        var fill = document.createElement("i");
        if (j === curSlide && !reduceMotion.matches && ev.s.length > 1) {
          fill.addEventListener("animationend", function () { stepStory(1); });
        }
        b.appendChild(fill);
        barsEl.appendChild(b);
      });

      mt.textContent = ev.s.length > 1
        ? ev.label + " · " + ev.t + " (" + (curSlide + 1) + "/" + ev.s.length + ")"
        : ev.label + " · " + ev.t;

      var pos = (ev.imgPos && ev.imgPos[curSlide]) || "center center";
      var mediaSrc = ev.imgs[curSlide] || "";
      var isVideo = /\.(mp4|webm|ogg)$/i.test(mediaSrc);

      if (isVideo && mv) {
        mi.style.display = "none";
        mv.style.display = "block";
        mv.style.objectPosition = pos;
        mv.muted = true;
        if (mv.getAttribute("src") !== mediaSrc) {
          mv.setAttribute("src", mediaSrc);
        }
        mv.currentTime = 0;
        var p = mv.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      } else {
        if (mv) {
          mv.pause();
          mv.style.display = "none";
        }
        mi.style.display = "block";
        if (animate && !reduceMotion.matches) {
          mi.classList.add("swap");
          setTimeout(function () {
            mi.src = mediaSrc;
            mi.style.objectPosition = pos;
            mi.alt = ev.t + " — frame " + (curSlide + 1);
            window.requestAnimationFrame(function () { mi.classList.remove("swap"); });
          }, 120);
        } else {
          mi.src = mediaSrc;
          mi.style.objectPosition = pos;
          mi.alt = ev.t + " — frame " + (curSlide + 1);
        }
      }

      mc.innerHTML = "<small>" + escapeHtml(ev.role.toUpperCase()) + " · " + escapeHtml(String(ev.y)) + "</small>" + escapeHtml(ev.s[curSlide]);
    }

    function closeStory() {
      if (mv) {
        mv.pause();
        mv.style.display = "none";
      }
      modal.classList.remove("open");
      curEvent = -1;
      if (openerBtn && typeof openerBtn.focus === "function") openerBtn.focus();
    }

    function stepStory(delta) {
      if (curEvent < 0) return;
      var ev = events[curEvent];
      var next = curSlide + delta;
      if (next < 0) {
        if (curEvent > 0) {
          curEvent -= 1;
          renderSlide(events[curEvent].s.length - 1, true);
        } else {
          renderSlide(0, true);
        }
      } else if (next >= ev.s.length) {
        if (curEvent + 1 < events.length) {
          curEvent += 1;
          renderSlide(0, true);
        } else {
          closeStory();
        }
      } else {
        renderSlide(next, true);
      }
    }

    function openStory(idx, triggerEl) {
      if (idx < 0) return;
      openerBtn = triggerEl || null;
      curEvent = idx;
      renderSlide(0, false);
      modal.classList.add("open");
      closeBtn.focus();
    }

    function onMouseMove(e) {
      tx = e.clientX;
      ty = e.clientY;
    }
    function setPaused(paused) {
      var curBar = barsEl.querySelector(".bts-story-bar.cur");
      if (curBar) curBar.classList.toggle("paused", paused);
    }
    function onPointerUp() { setPaused(false); }
    function onKeyDown(e) {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") closeStory();
      else if (e.key === "ArrowRight") stepStory(1);
      else if (e.key === "ArrowLeft") stepStory(-1);
    }

        shotEl.addEventListener("pointerdown", function () { setPaused(true); });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("keydown", onKeyDown);

    closeBtn.addEventListener("click", closeStory);
    prevBtn.addEventListener("click", function () { stepStory(-1); });
    nextBtn.addEventListener("click", function () { stepStory(1); });
    modal.addEventListener("click", function (e) { if (e.target === modal) closeStory(); });

    activeBtsCleanup = function () {
      stopAutoPlay();
      if (scrollRaf) {
        window.cancelAnimationFrame(scrollRaf);
        scrollRaf = null;
      }
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
    };
  }

  var CRAFT_TOOLKIT = [
    {
      name: "Figma",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6Z" fill="#F24E1E"/><path d="M12 3h3.5a3 3 0 1 1 0 6H12V3Z" fill="#FF7262"/><path d="M12 9h3.5a3 3 0 1 1 0 6H12V9Z" fill="#1ABCFE"/><path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6Z" fill="#A259FF"/><path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83"/></svg>',
      caption: "I design and prototype every interface here."
    },
    {
      name: "Photoshop",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#001E36"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#31A8FF">Ps</text></svg>',
      caption: "I edit images and polish visuals."
    },
    {
      name: "Illustrator",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#330000"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#FF9A00">Ai</text></svg>',
      caption: "I make vector graphics, icons and brand marks."
    },
    {
      name: "Canva",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#00C4CC"/><path d="M15.4 14.3a4.1 4.1 0 0 1-3.2 1.5c-2.3 0-3.9-1.7-3.9-3.9 0-2.3 1.7-4 3.9-4 1.3 0 2.3.5 3 1.3l-1.3 1.2a2.1 2.1 0 0 0-1.7-.8c-1.2 0-2 .9-2 2.3s.8 2.2 2 2.2c.8 0 1.4-.3 1.9-.9l1.3 1.1Z" fill="#ffffff"/></svg>',
      caption: "Where I started. I still use it for quick visuals."
    },
    {
      name: "After Effects",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#00005B"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#9999FF">Ae</text></svg>',
      caption: "I animate interfaces and create motion design."
    },
    {
      name: "HTML",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26"/><path d="M12 4.6v14.8l5-1.4L18.2 4.6H12Z" fill="#EF652A"/><path d="M7.8 8h8.4l-.3 2.3H10.1l.2 2.2h5.3l-.5 4.5L12 18l-3.1-1-.2-2.3h2.1l.1 1 1.1.3 1.2-.3.2-1.7H8.4L7.8 8Z" fill="#ffffff"/></svg>',
      caption: "I write the structure of my pages."
    },
    {
      name: "CSS",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6"/><path d="M12 4.6v14.8l5-1.4L18.2 4.6H12Z" fill="#33A9DC"/><path d="M7.9 8h8.2l-.2 2.2H12l-.1 1.8h3.8l-.4 4.8-3.3 1-3.3-1-.2-2.2h2.1l.1 1 1.3.4 1.3-.4.2-1.7H8.6L7.9 8Z" fill="#ffffff"/></svg>',
      caption: "I style layouts and make them responsive."
    },
    {
      name: "JavaScript",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E"/><text x="12.5" y="16.5" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#111111">JS</text></svg>',
      caption: "I add interactions and make designs behave."
    },
    {
      name: "GitHub",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.47.09.65-.2.65-.45v-1.6c-2.64.57-3.2-1.12-3.2-1.12-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.46.98 1.46.98.85 1.45 2.22 1.03 2.76.79.09-.62.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.88.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.62.97a9.1 9.1 0 0 1 4.76 0c1.82-1.23 2.62-.97 2.62-.97.51 1.31.19 2.28.09 2.52.61.67.98 1.51.98 2.55 0 3.65-2.22 4.45-4.34 4.68.34.29.65.87.65 1.76v2.61c0 .25.18.55.66.45A9.5 9.5 0 0 0 12 2.5Z"/></svg>',
      caption: "I version my code and host my projects."
    },
    {
      name: "Vercel",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 21 19.5H3L12 4Z" fill="currentColor"/></svg>',
      caption: "I deploy my websites with it."
    },
    {
      name: "Lovable",
      category: "BUILD WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="cg-lov" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF583B"/><stop offset="55%" stop-color="#FF4D8D"/><stop offset="100%" stop-color="#4F6DFF"/></linearGradient></defs><path d="M12 20.3s-7.2-4.5-8.9-9.2C1.9 7.8 4 4.5 7.4 4.5c1.9 0 3.6 1 4.6 2.6 1-1.6 2.7-2.6 4.6-2.6 3.4 0 5.5 3.3 4.3 6.6-1.7 4.7-8.9 9.2-8.9 9.2Z" fill="url(#cg-lov)"/></svg>',
      caption: "I turn ideas into working prototypes fast."
    },
    {
      name: "Replit",
      category: "BUILD WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h6.5v5H5a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 5 4.5Zm6.5 5H18A1.5 1.5 0 0 1 19.5 11v2A1.5 1.5 0 0 1 18 14.5h-6.5v-5ZM5 14.5h6.5v5H5A1.5 1.5 0 0 1 3.5 18v-2A1.5 1.5 0 0 1 5 14.5Z" fill="#F26207"/></svg>',
      caption: "I build and test ideas in the browser."
    },
    {
      name: "Antigravity",
      category: "BUILD WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 14.3 9l6.2-2.7-4 5.5 6 2.2-6 2.2 4 5.5-6.2-2.7L12 21.5l-2.3-6.5-6.2 2.7 4-5.5-6-2.2 6-2.2-4-5.5L9.7 9 12 2.5Z" fill="#FF583B"/></svg>',
      caption: "I build and edit my portfolio with it."
    },
    {
      name: "Claude",
      category: "THINK WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v19M4.2 7l15.6 10M19.8 7 4.2 17M6.5 4l11 16M17.5 4l-11 16" stroke="#D97757" stroke-width="2" stroke-linecap="round"/></svg>',
      caption: "I think through ideas and write code with it."
    },
    {
      name: "ChatGPT",
      category: "THINK WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><circle cx="12" cy="8.5" r="4.2"/><circle cx="15" cy="10.2" r="4.2"/><circle cx="15" cy="13.8" r="4.2"/><circle cx="12" cy="15.5" r="4.2"/><circle cx="9" cy="13.8" r="4.2"/><circle cx="9" cy="10.2" r="4.2"/></g></svg>',
      caption: "I use it to visualise my concepts."
    },
    {
      name: "Gemini",
      category: "THINK WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="cg-gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4E82EE"/><stop offset="100%" stop-color="#FF583B"/></linearGradient></defs><path d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5Z" fill="url(#cg-gem)"/></svg>',
      caption: "I use it to visualise and explore concepts."
    },
    {
      name: "Perplexity",
      category: "THINK WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M5.5 6.5 12 12l6.5-5.5M5.5 6.5v6.5l6.5 5M18.5 6.5v6.5l-6.5 5M4 12h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      caption: "I use it to understand the market."
    }
  ];

  // Memory match game pairs — edit or add entries here ({ name, icon, caption })
  var CRAFT_MATCH_TOOLS = [
    {
      name: "Figma",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6Z" fill="#F24E1E"/><path d="M12 3h3.5a3 3 0 1 1 0 6H12V3Z" fill="#FF7262"/><path d="M12 9h3.5a3 3 0 1 1 0 6H12V9Z" fill="#1ABCFE"/><path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6Z" fill="#A259FF"/><path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83"/></svg>',
      caption: "I design and prototype every interface here."
    },
    {
      name: "Photoshop",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#001E36"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#31A8FF">Ps</text></svg>',
      caption: "I edit images and polish visuals."
    },
    {
      name: "Illustrator",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#330000"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#FF9A00">Ai</text></svg>',
      caption: "I make vector graphics, icons and brand marks."
    },
    {
      name: "Canva",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#00C4CC"/><path d="M15.4 14.3a4.1 4.1 0 0 1-3.2 1.5c-2.3 0-3.9-1.7-3.9-3.9 0-2.3 1.7-4 3.9-4 1.3 0 2.3.5 3 1.3l-1.3 1.2a2.1 2.1 0 0 0-1.7-.8c-1.2 0-2 .9-2 2.3s.8 2.2 2 2.2c.8 0 1.4-.3 1.9-.9l1.3 1.1Z" fill="#ffffff"/></svg>',
      caption: "Where I started. I still use it for quick visuals."
    },
    {
      name: "After Effects",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#00005B"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#9999FF">Ae</text></svg>',
      caption: "I animate interfaces and create motion design."
    },
    {
      name: "Claude",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v19M4.2 7l15.6 10M19.8 7 4.2 17M6.5 4l11 16M17.5 4l-11 16" stroke="#D97757" stroke-width="2" stroke-linecap="round"/></svg>',
      caption: "I think through ideas and write code with it."
    },
    {
      name: "GitHub",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.47.09.65-.2.65-.45v-1.6c-2.64.57-3.2-1.12-3.2-1.12-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.46.98 1.46.98.85 1.45 2.22 1.03 2.76.79.09-.62.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.88.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.62.97a9.1 9.1 0 0 1 4.76 0c1.82-1.23 2.62-.97 2.62-.97.51 1.31.19 2.28.09 2.52.61.67.98 1.51.98 2.55 0 3.65-2.22 4.45-4.34 4.68.34.29.65.87.65 1.76v2.61c0 .25.18.55.66.45A9.5 9.5 0 0 0 12 2.5Z"/></svg>',
      caption: "I version my code and host my projects."
    }
  ];

  // On repeat vinyl player — edit URL, titles, artists, local cover paths, and YouTube IDs
  var APPLE_MUSIC_PLAYLIST_URL = "https://music.apple.com/in/playlist/pl.u-leyl0Y6tPLGEdMJ";
  var CRAFT_PLAYLIST = [
    { title: "Moonroof", artist: "Jass Manak", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6c/51/90/6c5190fd-4a2c-6197-114c-392e30bb3a7f/3615937368016.jpg/400x400bb.jpg", youtubeId: "", previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/40/ba/af40baf9-e8d0-4543-8929-fa881f3a6a5e/mzaf_2051242409440404566.plus.aac.p.m4a" },
    { title: "Straight Up", artist: "Karan Aujla & MXRCI", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f7/6d/78/f76d78c5-cc9c-f2d6-8603-ba690eaa5c7d/5064089826918_cover.jpg/400x400bb.jpg", youtubeId: "", previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/29/ab/17/29ab1762-e621-dcd1-45f9-cfea31d346e7/mzaf_6277928135385171838.plus.aac.p.m4a" },
    { title: "Star Girl", artist: "Navaan Sandhu, JayB Singh & Mickey Singh", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/dc/ae/b7/dcaeb77a-0d81-2ca6-941a-f6a9ac7b1197/26UMGIM64188.rgb.jpg/400x400bb.jpg", youtubeId: "", previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3e/24/b9/3e24b9f0-15d3-1e10-7963-51b609e79f37/mzaf_17179767877204596916.plus.aac.p.m4a" },
    { title: "Itz A Hustle", artist: "Karan Aujla", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5e/72/19/5e721924-43dc-4362-3fcf-6d664c1eb0c7/8902633324657.jpg/400x400bb.jpg", youtubeId: "", previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/61/02/37/61023758-7c42-0aac-59f9-a45993e9ce5e/mzaf_15225870501082820495.plus.aac.p.m4a" }
  ];

  function renderVinylCoverPlaceholderSvg(track, idx) {
    var palettes = [
      ["#15171c", "#FF583B", "#ffe3dc"],
      ["#2a1814", "#ff7e67", "#f5ebe0"],
      ["#1b1e26", "#FF583B", "#d6dce8"],
      ["#241c18", "#ff9a62", "#fff1ed"],
      ["#17151c", "#FF583B", "#e8e4ee"],
      ["#18201e", "#ff7e67", "#edf2f0"]
    ];
    var p = palettes[idx % palettes.length];
    var num = String(idx + 1).padStart(2, "0");
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
        '<rect width="200" height="200" fill="' + p[0] + '"/>' +
        '<circle cx="145" cy="55" r="72" fill="' + p[1] + '" opacity="0.24"/>' +
        '<circle cx="58" cy="150" r="50" fill="' + p[2] + '" opacity="0.14"/>' +
        '<text x="100" y="108" text-anchor="middle" font-family="monospace" font-size="38" font-weight="700" fill="' + p[2] + '">' + num + '</text>' +
      '</svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  // Chandigarh coffee spots — replace names, photos, and text with your real spots
  var CRAFT_COFFEE_SPOTS = [
    {
      name: "My coffee spot",
      area: "Chandigarh",
      caption: "Black coffee, no sugar.",
      why: "Quiet corner where I think best.",
      order: "Black coffee",
      image: "",
      mapsQuery: "coffee shop Chandigarh"
    },
    {
      name: "Sector 10 Café",
      area: "Sector 10, Chandigarh",
      caption: "Warm light and calm playlists.",
      why: "Great spot to sketch ideas offline.",
      order: "Iced Americano",
      image: "",
      mapsQuery: "cafe Sector 10 Chandigarh"
    },
    {
      name: "Weekend Roast",
      area: "Sector 17, Chandigarh",
      caption: "Slow mornings after a long week.",
      why: "Easy pace and strong pour-over.",
      order: "Pour-over, black",
      image: "",
      mapsQuery: "coffee Sector 17 Chandigarh"
    }
  ];

  function renderChdSpotPlaceholderSvg(spot, idx) {
    var palettes = [
      ["#1c1714", "#ff583b", "#f5ebe0"],
      ["#1b1d24", "#ff7e67", "#eceef2"],
      ["#241915", "#ff583b", "#ffe3dc"]
    ];
    var pal = palettes[idx % palettes.length];
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240">' +
        '<rect width="320" height="240" fill="' + pal[0] + '"/>' +
        '<circle cx="245" cy="55" r="70" fill="' + pal[1] + '" opacity="0.16"/>' +
        '<g fill="none" stroke="' + pal[2] + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M112 96h78v48a30 30 0 0 1-30 30h-18a30 30 0 0 1-30-30V96Z" fill="' + pal[1] + '" fill-opacity="0.18"/>' +
          '<path d="M190 108h16a14 14 0 0 1 0 28h-16"/>' +
          '<path d="M135 66c0-10 8-12 8-22M160 66c0-10 8-12 8-22" stroke="' + pal[1] + '"/>' +
        '</g>' +
        '<text x="160" y="210" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" letter-spacing="2" fill="' + pal[1] + '">' + escapeHtml(spot.name.toUpperCase()) + '</text>' +
      '</svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function mapWmoWeather(code) {
    if (code === 0) return { label: "Clear", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#FF583B"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" stroke="#FF583B" stroke-width="2" stroke-linecap="round"/></svg>' };
    if (code >= 1 && code <= 3) return { label: "Cloudy", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 9 3.8 3.8 0 0 0 7 18Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>' };
    if (code === 45 || code === 48) return { label: "Fog", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16M3 13h18M6 17h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' };
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { label: "Rain", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .7-6.9A5 5 0 0 0 7.9 6 3.5 3.5 0 0 0 7 14Z" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9 17l-1 3M13 17l-1 3M17 17l-1 3" stroke="#FF583B" stroke-width="2" stroke-linecap="round"/></svg>' };
    if (code >= 71 && code <= 77) return { label: "Snow", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' };
    if (code >= 95) return { label: "Storm", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 6 13h5l-1 8 8-11h-5l0-7Z" fill="#FF583B"/></svg>' };
    return { label: "Clear", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#FF583B"/></svg>' };
  }

  // Replace image: "" with your own 4:5 photo path (e.g. "assets/fav-coffee.jpg")
  var CRAFT_FAVOURITES = [
    {
      name: "Black coffee",
      caption: "Strong, no sugar. My design fuel.",
      image: "assets/fav-coffee.jpg"
    },
    {
      name: "Pizza",
      caption: "Always a yes.",
      image: "assets/fav-pizza.jpg"
    },
    {
      name: "Driving",
      caption: "Where I think best.",
      image: "assets/fav-driving.jpg"
    }
  ];

  function renderCraftFavPlaceholderSvg(fav, idx) {
    var palettes = [
      ["#1c1714", "#ff7e67", "#f5ebe0"],
      ["#2a1814", "#ff583b", "#ffe3dc"],
      ["#141820", "#ff583b", "#d6dce8"]
    ];
    var pal = palettes[idx % palettes.length];
    var art = "";
    if (idx === 0) {
      art =
        '<g fill="none" stroke="' + pal[2] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M136 228h110v68a44 44 0 0 1-44 44h-22a44 44 0 0 1-44-44v-68Z" fill="' + pal[1] + '" fill-opacity="0.16"/>' +
          '<path d="M246 244h22a22 22 0 0 1 0 44h-22"/>' +
          '<path d="M168 184c0-18 14-20 14-36M198 184c0-18 14-20 14-36M228 184c0-18 14-20 14-36" stroke="' + pal[1] + '"/>' +
        '</g>';
    } else if (idx === 1) {
      art =
        '<g fill="none" stroke="' + pal[2] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M200 144 294 336c-60 22-128 22-188 0L200 144Z" fill="' + pal[1] + '" fill-opacity="0.18"/>' +
          '<path d="M118 312c54 18 110 18 164 0" stroke="' + pal[1] + '"/>' +
          '<circle cx="190" cy="248" r="13" fill="' + pal[1] + '" stroke="none"/>' +
          '<circle cx="222" cy="276" r="11" fill="' + pal[1] + '" stroke="none"/>' +
          '<circle cx="176" cy="288" r="10" fill="' + pal[2] + '" fill-opacity="0.85" stroke="none"/>' +
        '</g>';
    } else {
      art =
        '<g fill="none" stroke="' + pal[2] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="200" cy="252" r="76" fill="' + pal[1] + '" fill-opacity="0.12"/>' +
          '<circle cx="200" cy="252" r="18" stroke="' + pal[1] + '"/>' +
          '<path d="M126 244h56M218 244h56M200 270v58"/>' +
          '<path d="M96 156c54-22 154-22 208 0" stroke="' + pal[1] + '" stroke-opacity="0.7"/>' +
        '</g>';
    }
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
        '<rect width="400" height="500" fill="' + pal[0] + '"/>' +
        '<circle cx="315" cy="95" r="110" fill="' + pal[1] + '" opacity="0.14"/>' +
        art +
        '<text x="200" y="424" text-anchor="middle" font-family="monospace" font-size="20" font-weight="700" letter-spacing="3" fill="' + pal[1] + '">' + escapeHtml(fav.name.toUpperCase()) + '</text>' +
      '</svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function renderToolkitItemHtml(tool, globalIdx) {
    return (
      '<button type="button" class="craft-tool-link" data-tool-idx="' + globalIdx + '" data-tool-cat="' + escapeHtml(tool.category) + '" aria-pressed="false">' +
        '<span class="craft-tool-name">' + escapeHtml(tool.name) + '</span>' +
      '</button>'
    );
  }

  function renderCraftPage() {
    var now = new Date();
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var dateStr = now.getDate() + " " + months[now.getMonth()] + " " + now.getFullYear();
    function formatClock(d) {
      return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    }

    var dailyTools = ["Figma", "Photoshop", "Illustrator", "Canva"]
      .map(function (n) {
        return CRAFT_TOOLKIT.find(function (t) { return t.name === n; });
      })
      .filter(Boolean);

    var dailyChipsHtml = dailyTools
      .map(function (t, i) {
        return (
          '<span class="craft-daily-item">' +
            '<span class="craft-daily-num">' + String(i + 1).padStart(2, "0") + '</span>' +
            '<span class="craft-daily-name">' + escapeHtml(t.name) + '</span>' +
          '</span>'
        );
      })
      .join("");

    var categories = ["DESIGN", "CODE", "BUILD WITH AI", "THINK WITH AI"];
    var toolkitColsHtml = categories
      .map(function (cat, colIdx) {
        var catNum = String(colIdx + 1).padStart(2, "0");
        var itemsHtml = CRAFT_TOOLKIT
          .map(function (t, idx) {
            return t.category === cat ? renderToolkitItemHtml(t, idx) : "";
          })
          .join("");
        return (
          '<div class="craft-toolkit-col" data-cat-col="' + colIdx + '" data-cat-name="' + escapeHtml(cat) + '">' +
            '<span class="craft-toolkit-cat-label" tabindex="0"><span class="craft-toolkit-cat-num">' + catNum + ' /</span> ' + escapeHtml(cat) + '</span>' +
            '<div class="craft-toolkit-list">' + itemsHtml + '</div>' +
            '<p class="craft-toolkit-caption" id="craft-cat-cap-' + colIdx + '" aria-live="polite"></p>' +
          '</div>'
        );
      })
      .join("");

    var favCardsHtml = CRAFT_FAVOURITES
      .map(function (fav, idx) {
        var imgSrc = fav.image && fav.image.trim() ? fav.image.trim() : renderCraftFavPlaceholderSvg(fav, idx);
        return (
          '<div class="craft-fav-card" data-fav-idx="' + idx + '" data-pos="' + idx + '">' +
            '<div class="craft-fav-polaroid craft-fav-polaroid--' + idx + '">' +
              '<img class="craft-fav-img" src="' + imgSrc + '" alt="' + escapeHtml(fav.name) + '" decoding="async" />' +
            '</div>' +
          '</div>'
        );
      })
      .join("");

    var favDotsHtml = CRAFT_FAVOURITES
      .map(function (fav, idx) {
        return '<span class="craft-fav-dot' + (idx === 0 ? " is-active" : "") + '" data-dot-idx="' + idx + '"></span>';
      })
      .join("");

    var toolkitCats = [
      { key: "DESIGN", label: "Design" },
      { key: "CODE", label: "Code" },
      { key: "BUILD WITH AI", label: "Build with AI" },
      { key: "THINK WITH AI", label: "Think with AI" }
    ];

    var toolkitTabsHtml = toolkitCats
      .map(function (c, i) {
        return (
          '<button type="button" role="tab" class="craft-tk-tab' + (i === 0 ? " is-active" : "") + '" id="craft-tk-tab-' + i + '" data-tk-cat="' + escapeHtml(c.key) + '" aria-selected="' + (i === 0 ? "true" : "false") + '" aria-controls="craft-tk-panel">' +
            escapeHtml(c.label) +
          '</button>'
        );
      })
      .join("");

    appRoot.innerHTML =
      '<section class="craft-bento-wrap" aria-label="Kanika Studio Bento">' +
        '<a class="case-back-link craft-back-link" href="#/">← Back to Portfolio</a>' +
        '<div class="craft-bento-board craft-bento-redesign">' +
          '<!-- 1. Left Full-Height Interactive Drops Deck (~60% width) -->' +
          '<section class="craft-tile craft-tile--drops" id="craft-mindmap-tile" aria-label="Interactive creative collection">' +
            '<div class="craft-drops-head">' +
              '<span class="craft-drops-eyebrow"><span style="color:var(--color-primary);" aria-hidden="true">✸</span> Studio</span>' +
              '<h2 class="craft-drops-title">Behind the work.<br/>Moments in progress.</h2>' +
              '<div class="craft-drops-actions">' +
                '<a class="craft-drops-btn craft-drops-btn--primary" href="#sec-projects" data-anchor="sec-projects">Explore work</a>' +
              '</div>' +
            '</div>' +
            '<div class="craft-arc-stage" id="craft-arc-stage" aria-label="Interactive arched project showcase">' +
              '<div class="craft-arc-track" id="craft-arc-track">' +
                [
                  { video: "assets/craft-linkedin-error.mp4", label: "LinkedIn Error Page", tag: "Motion", href: "#/bts" },
                  { video: "assets/craft-blue-swirl.mp4", label: "Blue Swirl", tag: "Motion", href: "#/bts" },
                  { src: "assets/bts-drawing-to-canva.jpg", label: "Drawing to Canva", tag: "2024", href: "#/bts" },
                  { src: "assets/bts-learning-1.jpg", label: "Learning the Craft", tag: "2025", href: "#/bts" },
                  { src: "assets/bts-field-2.jpg", label: "User Research", tag: "2026", href: "#/bts" },
                  { src: "assets/bts-now-next-book.jpg", label: "Design Decisions", tag: "Ongoing", href: "#/bts" },
                  { src: "assets/bts-now-next-ipad.jpg", label: "AI Exploration", tag: "Ongoing", href: "#/bts" }
                ].map(function (it, idx) {
                  var mediaHtml = it.video
                    ? '<video src="' + escapeHtml(it.video) + '" autoplay loop muted playsinline preload="metadata"></video>'
                    : '<img src="' + escapeHtml(it.src) + '" alt="' + escapeHtml(it.label) + '" draggable="false" />';
                  return (
                    '<a class="craft-arc-card" href="' + escapeHtml(it.href) + '" data-arc-idx="' + idx + '">' +
                      mediaHtml +
                      '<span class="craft-arc-pill"><span class="craft-pan-tag">' + escapeHtml(it.tag) + '</span> ' + escapeHtml(it.label) + '</span>' +
                    '</a>'
                  );
                }).join("") +
              '</div>' +
            '</div>' +
          '</section>' +

          '<!-- 2. Top Right Row: Favourite Things + On Repeat -->' +
          '<div class="craft-right-top">' +
            '<section class="craft-tile craft-tile--favs" id="craft-favs-tile" aria-label="Favourite things">' +
              '<div class="craft-fav-head">' +
                '<span class="craft-fav-heading">Favourite things <span class="craft-fav-star" aria-hidden="true">✸</span></span>' +
                '<button type="button" class="craft-fav-next" id="craft-fav-next" aria-label="Next favourite">Next →</button>' +
              '</div>' +
              '<button type="button" class="craft-fav-stack" id="craft-fav-stack" aria-label="Favourite things photo stack, click for next">' +
                favCardsHtml +
              '</button>' +
              '<div class="craft-fav-meta">' +
                '<strong class="craft-fav-name" id="craft-fav-name">' + escapeHtml(CRAFT_FAVOURITES[0].name) + '</strong>' +
                '<p class="craft-fav-caption" id="craft-fav-caption" aria-live="polite">' + escapeHtml(CRAFT_FAVOURITES[0].caption) + '</p>' +
                '<div class="craft-fav-dots" id="craft-fav-dots" aria-hidden="true">' + favDotsHtml + '</div>' +
              '</div>' +
            '</section>' +

            '<section class="craft-tile craft-tile--vinyl" id="craft-vinyl-tile" tabindex="0" aria-label="On repeat vinyl music player">' +
              '<div class="craft-vinyl-head">' +
                '<span class="craft-vinyl-heading">On repeat <span class="craft-vinyl-star" aria-hidden="true">✸</span></span>' +
                '<span class="craft-vinyl-head-right">' +
                  '<span class="craft-vinyl-count" id="craft-vinyl-count">01 / ' + String(CRAFT_PLAYLIST.length).padStart(2, "0") + '</span>' +
                  '<a class="craft-vinyl-apple-icon" href="' + escapeHtml(APPLE_MUSIC_PLAYLIST_URL) + '" target="_blank" rel="noopener" aria-label="Open full playlist on Apple Music" title="Apple Music">↗</a>' +
                '</span>' +
              '</div>' +
              '<div class="craft-vinyl-tall-body">' +
                '<div class="craft-vinyl-stage">' +
                  '<button type="button" class="craft-vinyl-disc-btn" id="craft-vinyl-disc-btn" aria-label="Play or pause current track">' +
                    '<span class="craft-vinyl-disc" id="craft-vinyl-disc">' +
                      '<span class="craft-vinyl-sheen" aria-hidden="true"></span>' +
                      '<span class="craft-vinyl-label">' +
                        '<img class="craft-vinyl-cover" id="craft-vinyl-cover" src="' + renderVinylCoverPlaceholderSvg(CRAFT_PLAYLIST[0], 0) + '" alt="' + escapeHtml(CRAFT_PLAYLIST[0].title) + '" />' +
                      '</span>' +
                      '<span class="craft-vinyl-hole" aria-hidden="true"></span>' +
                    '</span>' +
                  '</button>' +
                  '<span class="craft-vinyl-arm" id="craft-vinyl-arm" aria-hidden="true">' +
                    '<span class="craft-vinyl-arm-pivot"></span>' +
                    '<span class="craft-vinyl-arm-rod"></span>' +
                    '<span class="craft-vinyl-arm-head"></span>' +
                  '</span>' +
                '</div>' +
                '<div class="craft-vinyl-meta">' +
                  '<strong class="craft-vinyl-title" id="craft-vinyl-title">' + escapeHtml(CRAFT_PLAYLIST[0].title) + '</strong>' +
                  '<span class="craft-vinyl-artist" id="craft-vinyl-artist">' + escapeHtml(CRAFT_PLAYLIST[0].artist) + '</span>' +
                '</div>' +
                '<input type="range" class="craft-vinyl-progress" id="craft-vinyl-progress" min="0" max="100" value="0" step="0.5" aria-label="Track progress" />' +
                '<div class="craft-vinyl-controls">' +
                  '<button type="button" class="craft-vinyl-btn craft-vinyl-btn--play" id="craft-vinyl-play" aria-label="Play">▶</button>' +
                  '<button type="button" class="craft-vinyl-btn" id="craft-vinyl-next" aria-label="Next track">Next →</button>' +
                '</div>' +
              '</div>' +
              '<div class="craft-yt-hidden" id="craft-yt-player" aria-hidden="true"></div>' +
            '</section>' +
          '</div>' +

          '<!-- 3. Bottom Right: The Toolkit Tile -->' +
          '<section class="craft-tile craft-tile--toolkit" id="craft-toolkit-tile" aria-labelledby="craft-toolkit-heading">' +
            '<header class="craft-toolkit-head">' +
              '<h2 class="craft-toolkit-title" id="craft-toolkit-heading">The <span style="color:var(--color-primary);">toolkit</span> <span class="bts-events-star" aria-hidden="true">✸</span></h2>' +
            '</header>' +
            '<div class="craft-tk-tabs" role="tablist" aria-label="Toolkit categories" id="craft-tk-tabs">' + toolkitTabsHtml + '</div>' +
            '<div class="craft-tk-panel" role="tabpanel" id="craft-tk-panel" aria-labelledby="craft-tk-tab-0"></div>' +
            '<div class="craft-tk-caption-bar" id="craft-tk-caption-bar" aria-live="polite">' +
              '<span class="craft-tk-cap-name" id="craft-tk-cap-name"></span>' +
              '<span class="craft-tk-cap-text" id="craft-tk-cap-text"></span>' +
            '</div>' +
          '</section>' +
        '</div>' +
      '</section>';

    
    function drawMindmapLines() {
      var card = document.getElementById("craft-mindmap-tile");
      var svg = document.getElementById("craft-mindmap-svg");
      var person = document.getElementById("craft-mindmap-person");
      if (!card || !svg || !person) return;
      var cr = card.getBoundingClientRect();
      if (!cr.width || !cr.height) return;
      var pr = person.getBoundingClientRect();
      var hx = pr.left - cr.left + pr.width * 0.5;
      var hy = pr.top - cr.top + pr.height * 0.14;
      var thumbs = card.querySelectorAll(".craft-mm-thumb");
      var paths = "";
      thumbs.forEach(function (t) {
        var tr = t.getBoundingClientRect();
        var tx = tr.left - cr.left + tr.width * 0.5;
        var ty = tr.top - cr.top + tr.height * 0.5;
        var c1x = hx;
        var c1y = hy - Math.max(40, (hy - ty) * 0.65);
        var c2x = tx + (hx - tx) * 0.35;
        var c2y = ty + Math.max(24, (hy - ty) * 0.35);
        paths += '<path d="M ' + hx.toFixed(1) + ' ' + hy.toFixed(1) + ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' + tx.toFixed(1) + ' ' + ty.toFixed(1) + '"/>';
      });
      svg.innerHTML = paths;
    }
    window.requestAnimationFrame(drawMindmapLines);
    setTimeout(drawMindmapLines, 180);
    window.addEventListener("resize", drawMindmapLines);
    (function initArcShowcase() {
      var stage = document.getElementById("craft-arc-stage");
      if (!stage) return;
      var cards = Array.prototype.slice.call(stage.querySelectorAll(".craft-arc-card"));
      if (!cards.length) return;
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var pos = 0;
      var targetPos = 0;
      var paused = false;
      var dragX = null;
      var dragMoved = 0;
      var n = cards.length;

      function layout() {
        var w = stage.clientWidth || 560;
        var spacing = Math.max(96, Math.min(138, w * 0.21));
        for (var i = 0; i < n; i++) {
          var raw = ((i - pos) % n + n) % n;
          if (raw > n / 2) raw -= n;
          var abs = Math.abs(raw);
          var x = raw * spacing;
          var y = raw * raw * 15;
          var rot = raw * 9.5;
          var scale = Math.max(0.82, 1 - abs * 0.045);
          var z = Math.round(20 - abs * 2);
          var op = abs > 3.1 ? 0 : 1;
          cards[i].style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) translate(-50%,-50%) rotate(" + rot.toFixed(2) + "deg) scale(" + scale.toFixed(3) + ")";
          cards[i].style.zIndex = String(z);
          cards[i].style.opacity = String(op);
          cards[i].classList.toggle("is-center", abs < 0.45);
        }
      }

      var last = performance.now();
      function tick(now) {
        var dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (!paused && dragX === null && !reduceMotion) {
          targetPos += dt * 0.28;
        }
        pos += (targetPos - pos) * 0.12;
        layout();
        if (!document.hidden) window.requestAnimationFrame(tick);
      }

      stage.addEventListener("pointerenter", function () { paused = true; });
      stage.addEventListener("pointerleave", function () { paused = false; dragX = null; });
      stage.addEventListener("pointerdown", function (e) {
        dragX = e.clientX;
        dragMoved = 0;
      });
      window.addEventListener("pointermove", function (e) {
        if (dragX === null) return;
        var dx = e.clientX - dragX;
        dragX = e.clientX;
        dragMoved += Math.abs(dx);
        targetPos -= dx / 120;
      });
      window.addEventListener("pointerup", function () { dragX = null; });
      stage.addEventListener("wheel", function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          targetPos += e.deltaX / 180;
        }
      }, { passive: false });

      cards.forEach(function (card, idx) {
        card.addEventListener("click", function (e) {
          if (dragMoved > 8) { e.preventDefault(); return; }
          var raw = ((idx - pos) % n + n) % n;
          if (raw > n / 2) raw -= n;
          if (Math.abs(raw) > 0.45) {
            e.preventDefault();
            targetPos += raw;
          }
        });
      });

      layout();
      window.requestAnimationFrame(tick);
    })();
    var clockEl = document.getElementById("craft-clock-time");
    var dateEl = document.getElementById("craft-clock-date");
    var clockTimer = window.setInterval(function () {
      var d = new Date();
      if (clockEl) clockEl.textContent = formatClock(d);
      if (dateEl) dateEl.textContent = d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
    }, 15000);

    var favTile = document.getElementById("craft-favs-tile");
    var favStack = document.getElementById("craft-fav-stack");
    var favNextBtn = document.getElementById("craft-fav-next");
    var favNameEl = document.getElementById("craft-fav-name");
    var favCapEl = document.getElementById("craft-fav-caption");
    var favDotsEl = document.getElementById("craft-fav-dots");
    var favTimer = null;
    var favSwipeTimer = null;

    if (favTile && favStack && favNameEl && favCapEl) {
      var reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      var favCards = Array.prototype.slice.call(favStack.querySelectorAll(".craft-fav-card"));
      var favDots = favDotsEl ? Array.prototype.slice.call(favDotsEl.querySelectorAll(".craft-fav-dot")) : [];
      var favIdx = 0;
      var favTotal = CRAFT_FAVOURITES.length;
      var isFavPaused = false;
      var isFavSwiping = false;

      function syncFavState() {
        var cur = CRAFT_FAVOURITES[favIdx];
        favNameEl.textContent = cur.name;
        favCapEl.textContent = cur.caption;
        favCards.forEach(function (card, i) {
          var relPos = (i - favIdx + favTotal) % favTotal;
          card.setAttribute("data-pos", String(relPos));
        });
        favDots.forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === favIdx);
        });
      }

      function stepFavourite(delta) {
        if (isFavSwiping) return;
        var nextIdx = (favIdx + delta + favTotal) % favTotal;
        if (reduceMotionQuery.matches) {
          favIdx = nextIdx;
          syncFavState();
          return;
        }
        var topCard = favCards[favIdx];
        if (!topCard) {
          favIdx = nextIdx;
          syncFavState();
          return;
        }
        isFavSwiping = true;
        topCard.classList.add("is-swiping");
        favSwipeTimer = window.setTimeout(function () {
          topCard.classList.remove("is-swiping");
          favIdx = nextIdx;
          syncFavState();
          isFavSwiping = false;
        }, 210);
      }

      function resetFavAutoCycle() {
        if (favTimer) {
          window.clearInterval(favTimer);
          favTimer = null;
        }
        if (reduceMotionQuery.matches || isFavPaused) return;
        favTimer = window.setInterval(function () {
          stepFavourite(1);
        }, 4000);
      }

      favStack.addEventListener("click", function () {
        stepFavourite(1);
        resetFavAutoCycle();
      });

      if (favNextBtn) {
        favNextBtn.addEventListener("click", function () {
          stepFavourite(1);
          resetFavAutoCycle();
        });
      }

      favTile.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          stepFavourite(1);
          resetFavAutoCycle();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepFavourite(-1);
          resetFavAutoCycle();
        }
      });

      favTile.addEventListener("mouseenter", function () {
        isFavPaused = true;
        resetFavAutoCycle();
      });
      favTile.addEventListener("mouseleave", function () {
        isFavPaused = false;
        resetFavAutoCycle();
      });
      favTile.addEventListener("focusin", function () {
        isFavPaused = true;
        resetFavAutoCycle();
      });
      favTile.addEventListener("focusout", function (e) {
        if (!favTile.contains(e.relatedTarget)) {
          isFavPaused = false;
          resetFavAutoCycle();
        }
      });

      resetFavAutoCycle();
    }

    var teaserBtn = document.getElementById("craft-daily-teaser");
    var toolkitTile = document.getElementById("craft-toolkit-tile");
    if (teaserBtn && toolkitTile) {
      teaserBtn.addEventListener("click", function () {
        toolkitTile.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    var tkTile = document.getElementById("craft-toolkit-tile");
    var tkTabsWrap = document.getElementById("craft-tk-tabs");
    var tkPanel = document.getElementById("craft-tk-panel");
    var tkCapName = document.getElementById("craft-tk-cap-name");
    var tkCapText = document.getElementById("craft-tk-cap-text");
    var tkAutoTimer = null;

    if (tkTile && tkTabsWrap && tkPanel && tkCapName && tkCapText) {
      var tkReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      var tkTabs = Array.prototype.slice.call(tkTabsWrap.querySelectorAll(".craft-tk-tab"));
      var tkCatIdx = 0;
      var tkAutoStopped = false;
      var tkAutoPaused = false;

      function setTkCaption(tool) {
        if (!tool) return;
        tkCapName.textContent = tool.name.toUpperCase();
        tkCapText.textContent = tool.caption;
      }

      function renderTkCategory(catIdx, animate) {
        tkCatIdx = catIdx;
        var catObj = toolkitCats[catIdx];
        if (!catObj) return;
        tkTabs.forEach(function (t, i) {
          var active = i === catIdx;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        tkPanel.setAttribute("aria-labelledby", "craft-tk-tab-" + catIdx);
        var items = CRAFT_TOOLKIT.filter(function (item) { return item.category === catObj.key; });

        function applyItems() {
          tkPanel.innerHTML = items
            .map(function (item, idx) {
              return (
                '<button type="button" class="craft-tk-item" data-tk-item="' + idx + '" aria-label="' + escapeHtml(item.name) + ': ' + escapeHtml(item.caption) + '">' +
                  '<span class="craft-tk-name">' + escapeHtml(item.name) + '</span>' +
                '</button>'
              );
            })
            .join("");
          setTkCaption(items[0]);
          Array.prototype.slice.call(tkPanel.querySelectorAll(".craft-tk-item")).forEach(function (btn, idx) {
            var tool = items[idx];
            btn.addEventListener("mouseenter", function () { setTkCaption(tool); });
            btn.addEventListener("focus", function () { setTkCaption(tool); });
            btn.addEventListener("click", function () { setTkCaption(tool); });
          });
        }

        if (animate && !tkReduceMotion.matches) {
          tkPanel.classList.add("is-fading");
          window.setTimeout(function () {
            applyItems();
            tkPanel.classList.remove("is-fading");
          }, 120);
        } else {
          applyItems();
        }
      }

      function restartTkAuto() {
        if (tkAutoTimer) {
          window.clearInterval(tkAutoTimer);
          tkAutoTimer = null;
        }
        if (tkAutoStopped || tkAutoPaused || tkReduceMotion.matches) return;
        tkAutoTimer = window.setInterval(function () {
          renderTkCategory((tkCatIdx + 1) % toolkitCats.length, true);
        }, 6000);
      }

      tkTabs.forEach(function (tab, i) {
        tab.addEventListener("click", function () {
          tkAutoStopped = true;
          restartTkAuto();
          renderTkCategory(i, true);
        });
      });

      tkTile.addEventListener("mouseenter", function () { tkAutoPaused = true; restartTkAuto(); });
      tkTile.addEventListener("mouseleave", function () { tkAutoPaused = false; restartTkAuto(); });
      tkTile.addEventListener("focusin", function () { tkAutoPaused = true; restartTkAuto(); });
      tkTile.addEventListener("focusout", function (e) {
        if (!tkTile.contains(e.relatedTarget)) {
          tkAutoPaused = false;
          restartTkAuto();
        }
      });

      renderTkCategory(0, false);
      restartTkAuto();
    }

    var matchGrid = document.getElementById("craft-match-grid");
    var matchMovesEl = document.getElementById("craft-match-moves");
    var matchBestEl = document.getElementById("craft-match-best");
    var matchCapEl = document.getElementById("craft-match-caption");
    var matchWinEl = document.getElementById("craft-match-win");
    var matchWinText = document.getElementById("craft-match-win-text");
    var matchAgainBtn = document.getElementById("craft-match-again");
    var matchFlipTimer = null;
    var matchCapTimer = null;

    if (matchGrid && matchMovesEl && matchBestEl) {
      var BEST_KEY = "kanika-studio-match-best";
      function readBest() {
        try {
          var v = window.localStorage.getItem(BEST_KEY);
          var n = v ? parseInt(v, 10) : NaN;
          return isFinite(n) && n > 0 ? n : null;
        } catch (err) {
          return null;
        }
      }
      function writeBest(val) {
        try {
          window.localStorage.setItem(BEST_KEY, String(val));
        } catch (err) {
          /* ignore storage errors */
        }
      }

      var bestMoves = readBest();
      var moves = 0;
      var matchedCount = 0;
      var firstCard = null;
      var secondCard = null;
      var isLocked = false;
      var deck = [];

      function updateBestLabel() {
        matchBestEl.textContent = "Best: " + (bestMoves !== null ? bestMoves : "–");
      }

      function shuffle(arr) {
        var copy = arr.slice();
        for (var i = copy.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        return copy;
      }

      function showMatchCaption(text) {
        if (!matchCapEl) return;
        if (matchCapTimer) window.clearTimeout(matchCapTimer);
        matchCapEl.textContent = text;
        matchCapEl.classList.add("is-visible");
        matchCapTimer = window.setTimeout(function () {
          matchCapEl.textContent = "";
          matchCapEl.classList.remove("is-visible");
        }, 2000);
      }

      function resetMatchGame() {
        if (matchFlipTimer) window.clearTimeout(matchFlipTimer);
        if (matchCapTimer) window.clearTimeout(matchCapTimer);
        moves = 0;
        matchedCount = 0;
        firstCard = null;
        secondCard = null;
        isLocked = false;
        matchMovesEl.textContent = "Moves: 0";
        updateBestLabel();
        if (matchCapEl) {
          matchCapEl.textContent = "";
          matchCapEl.classList.remove("is-visible");
        }
        if (matchWinEl) matchWinEl.classList.add("hidden");

        deck = shuffle(CRAFT_MATCH_TOOLS.concat(CRAFT_MATCH_TOOLS));
        matchGrid.innerHTML = deck
          .map(function (tool, idx) {
            var delay = ((idx * 0.27) % 2.4).toFixed(2);
            return (
              '<button type="button" class="craft-match-card" data-card-idx="' + idx + '" data-tool-name="' + escapeHtml(tool.name) + '" style="--jiggle-delay:-' + delay + 's" aria-label="Card, face down">' +
                '<span class="craft-match-card-inner">' +
                  '<span class="craft-match-face craft-match-face--back" aria-hidden="true">✸</span>' +
                  '<span class="craft-match-face craft-match-face--front" aria-hidden="true">' +
                    '<span class="craft-match-icon">' + tool.icon + '</span>' +
                    '<span class="craft-match-name">' + escapeHtml(tool.name) + '</span>' +
                  '</span>' +
                '</span>' +
              '</button>'
            );
          })
          .join("");

        var cardBtns = Array.prototype.slice.call(matchGrid.querySelectorAll(".craft-match-card"));
        cardBtns.forEach(function (btn) {
          btn.addEventListener("click", function () {
            if (isLocked) return;
            if (btn.classList.contains("is-flipped") || btn.classList.contains("is-matched")) return;

            var idx = Number(btn.getAttribute("data-card-idx"));
            var tool = deck[idx];
            btn.classList.add("is-flipped");
            btn.setAttribute("aria-label", tool.name + ", face up");

            if (!firstCard) {
              firstCard = { btn: btn, tool: tool };
              return;
            }

            secondCard = { btn: btn, tool: tool };
            isLocked = true;
            moves += 1;
            matchMovesEl.textContent = "Moves: " + moves;

            if (firstCard.tool.name === secondCard.tool.name) {
              firstCard.btn.classList.add("is-matched");
              secondCard.btn.classList.add("is-matched");
              firstCard.btn.setAttribute("aria-label", firstCard.tool.name + ", matched");
              secondCard.btn.setAttribute("aria-label", secondCard.tool.name + ", matched");
              showMatchCaption(firstCard.tool.caption);
              matchedCount += 1;
              firstCard = null;
              secondCard = null;
              isLocked = false;

              if (matchedCount === CRAFT_MATCH_TOOLS.length) {
                if (bestMoves === null || moves < bestMoves) {
                  bestMoves = moves;
                  writeBest(bestMoves);
                  updateBestLabel();
                }
                if (matchWinText) {
                  matchWinText.innerHTML = 'Done in ' + moves + ' moves <span class="craft-match-star" aria-hidden="true">✸</span>';
                }
                if (matchWinEl) matchWinEl.classList.remove("hidden");
              }
            } else {
              var c1 = firstCard.btn;
              var c2 = secondCard.btn;
              matchFlipTimer = window.setTimeout(function () {
                c1.classList.remove("is-flipped");
                c2.classList.remove("is-flipped");
                c1.setAttribute("aria-label", "Card, face down");
                c2.setAttribute("aria-label", "Card, face down");
                firstCard = null;
                secondCard = null;
                isLocked = false;
              }, 800);
            }
          });
        });
      }

      if (matchAgainBtn) {
        matchAgainBtn.addEventListener("click", resetMatchGame);
      }

      resetMatchGame();
    }

    var chdTile = document.getElementById("craft-chd-tile");
    var chdClockEl = document.getElementById("craft-chd-clock");
    var chdDateEl = document.getElementById("craft-chd-date");
    var chdGreetingEl = document.getElementById("craft-chd-greeting");
    var chdWeatherEl = document.getElementById("craft-chd-weather");
    var chdUnitBtn = document.getElementById("craft-chd-unit");
    var chdFlipBtn = document.getElementById("craft-chd-flip");
    var chdUnflipBtn = document.getElementById("craft-chd-unflip");
    var chdBackFace = document.getElementById("craft-chd-back");
    var chdNextBtn = document.getElementById("craft-chd-next");
    var chdSpotImg = document.getElementById("craft-chd-spot-img");
    var chdSpotName = document.getElementById("craft-chd-spot-name");
    var chdSpotCap = document.getElementById("craft-chd-spot-cap");
    var chdDotsEl = document.getElementById("craft-chd-dots");
    var chdBackName = document.getElementById("craft-chd-back-name");
    var chdBackArea = document.getElementById("craft-chd-back-area");
    var chdBackWhy = document.getElementById("craft-chd-back-why");
    var chdBackOrder = document.getElementById("craft-chd-back-order");
    var chdMapsLink = document.getElementById("craft-chd-maps");
    var chdClockTimer = null;
    var chdWeatherTimer = null;
    var chdSwipeTimer = null;

    if (chdTile && chdClockEl && chdDateEl) {
      var UNIT_KEY = "kanika-chd-temp-unit";
      var tempUnit = "C";
      try {
        var savedUnit = window.localStorage.getItem(UNIT_KEY);
        if (savedUnit === "F" || savedUnit === "C") tempUnit = savedUnit;
      } catch (err) { /* ignore storage errors */ }

      var lastTempC = null;
      var lastWmoCode = null;
      var weatherFailed = false;
      var spotIdx = 0;
      var chdReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

      var timeFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
      var dateFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        day: "numeric",
        month: "short"
      });
      var hourFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        hour12: false
      });

      function updateChdClock() {
        var dNow = new Date();
        chdClockEl.textContent = timeFmt.format(dNow);
        chdDateEl.textContent = dateFmt.format(dNow);
        var hr = parseInt(hourFmt.format(dNow), 10);
        var mood = "mood-night";
        var greet = "Raat ka design shift.";
        if (hr >= 5 && hr < 11) {
          mood = "mood-morning";
          greet = "Subah ho gayi. Coffee time.";
        } else if (hr >= 11 && hr < 17) {
          mood = "mood-afternoon";
          greet = "Dopahar hai. Keep designing.";
        } else if (hr >= 17 && hr < 21) {
          mood = "mood-evening";
          greet = "Shaam ki chai, ya coffee?";
        }
        chdTile.classList.remove("mood-morning", "mood-afternoon", "mood-evening", "mood-night");
        chdTile.classList.add(mood);
        if (chdGreetingEl) chdGreetingEl.textContent = greet;
      }

      function renderChdWeather() {
        if (!chdWeatherEl) return;
        if (chdUnitBtn) {
          chdUnitBtn.textContent = tempUnit === "C" ? "°C / °F" : "°F / °C";
          chdUnitBtn.setAttribute("aria-pressed", tempUnit === "F" ? "true" : "false");
        }
        if (weatherFailed) {
          chdWeatherEl.textContent = "Weather unavailable";
          return;
        }
        if (lastTempC === null) {
          chdWeatherEl.textContent = "Loading…";
          return;
        }
        var shownTemp = tempUnit === "F"
          ? Math.round((lastTempC * 9) / 5 + 32) + "°F"
          : Math.round(lastTempC) + "°C";
        var info = mapWmoWeather(lastWmoCode);
        chdWeatherEl.innerHTML =
          '<span class="craft-chd-w-icon" aria-hidden="true">' + info.icon + '</span>' +
          '<strong>' + shownTemp + '</strong> ' +
          '<span>' + escapeHtml(info.label) + '</span>';
      }

      function fetchChdWeather() {
        if (typeof window.fetch !== "function") {
          weatherFailed = true;
          renderChdWeather();
          return;
        }
        window.fetch("https://api.open-meteo.com/v1/forecast?latitude=30.7333&longitude=76.7794&current_weather=true")
          .then(function (res) {
            if (!res.ok) throw new Error("Weather fetch failed");
            return res.json();
          })
          .then(function (data) {
            if (!data || !data.current_weather || typeof data.current_weather.temperature !== "number") {
              throw new Error("Invalid weather payload");
            }
            weatherFailed = false;
            lastTempC = data.current_weather.temperature;
            lastWmoCode = data.current_weather.weathercode;
            renderChdWeather();
          })
          .catch(function () {
            weatherFailed = true;
            renderChdWeather();
          });
      }

      function renderSpot(idx, animate) {
        var spot = CRAFT_COFFEE_SPOTS[idx];
        if (!spot) return;
        var src = spot.image && spot.image.trim() ? spot.image.trim() : renderChdSpotPlaceholderSvg(spot, idx);
        function applySpot() {
          if (chdSpotImg) {
            chdSpotImg.src = src;
            chdSpotImg.alt = spot.name;
          }
          if (chdSpotName) chdSpotName.textContent = spot.name;
          if (chdSpotCap) chdSpotCap.textContent = spot.caption;
          if (chdBackName) chdBackName.textContent = spot.name;
          if (chdBackArea) chdBackArea.textContent = spot.area;
          if (chdBackWhy) chdBackWhy.textContent = spot.why;
          if (chdBackOrder) chdBackOrder.textContent = spot.order;
          if (chdMapsLink) {
            chdMapsLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(spot.mapsQuery || (spot.name + " " + spot.area));
          }
          if (chdDotsEl) {
            Array.prototype.slice.call(chdDotsEl.querySelectorAll(".craft-chd-dot")).forEach(function (d, i) {
              d.classList.toggle("is-active", i === idx);
            });
          }
        }
        if (animate && !chdReduceMotion.matches && chdFlipBtn) {
          chdFlipBtn.classList.add("is-swiping");
          if (chdSwipeTimer) window.clearTimeout(chdSwipeTimer);
          chdSwipeTimer = window.setTimeout(function () {
            applySpot();
            chdFlipBtn.classList.remove("is-swiping");
          }, 160);
        } else {
          applySpot();
        }
      }

      if (chdUnitBtn) {
        chdUnitBtn.addEventListener("click", function () {
          tempUnit = tempUnit === "C" ? "F" : "C";
          try {
            window.localStorage.setItem(UNIT_KEY, tempUnit);
          } catch (err) { /* ignore storage errors */ }
          renderChdWeather();
        });
      }

      if (chdFlipBtn) {
        chdFlipBtn.addEventListener("click", function () {
          chdTile.classList.add("is-flipped");
          if (chdBackFace) chdBackFace.setAttribute("aria-hidden", "false");
          if (chdUnflipBtn) chdUnflipBtn.focus();
        });
      }

      if (chdUnflipBtn) {
        chdUnflipBtn.addEventListener("click", function () {
          chdTile.classList.remove("is-flipped");
          if (chdBackFace) chdBackFace.setAttribute("aria-hidden", "true");
          if (chdFlipBtn) chdFlipBtn.focus();
        });
      }

      if (chdNextBtn) {
        chdNextBtn.addEventListener("click", function () {
          spotIdx = (spotIdx + 1) % CRAFT_COFFEE_SPOTS.length;
          renderSpot(spotIdx, true);
        });
      }

      updateChdClock();
      renderChdWeather();
      fetchChdWeather();
      chdClockTimer = window.setInterval(updateChdClock, 1000);
      chdWeatherTimer = window.setInterval(fetchChdWeather, 900000);
    }

    var vinylTile = document.getElementById("craft-vinyl-tile");
    var vinylDiscBtn = document.getElementById("craft-vinyl-disc-btn");
    var vinylCountEl = document.getElementById("craft-vinyl-count");
    var vinylCoverEl = document.getElementById("craft-vinyl-cover");
    var vinylTitleEl = document.getElementById("craft-vinyl-title");
    var vinylArtistEl = document.getElementById("craft-vinyl-artist");
    var vinylProgressEl = document.getElementById("craft-vinyl-progress");
    var vinylPrevBtn = document.getElementById("craft-vinyl-prev");
    var vinylPlayBtn = document.getElementById("craft-vinyl-play");
    var vinylNextBtn = document.getElementById("craft-vinyl-next");
    var vinylThumbsEl = document.getElementById("craft-vinyl-thumbs");
    var vinylProgTimer = null;

    if (vinylTile && vinylPlayBtn && vinylCoverEl && vinylTitleEl && vinylArtistEl) {
      var vIdx = 0;
      var vPlaying = false;
      var ytPlayer = null;
      var ytLoading = false;
      var ytReady = false;
      var vErrorStreak = 0;
      var htmlAudio = new Audio();
      htmlAudio.preload = "none";
      htmlAudio.addEventListener("timeupdate", function () {
        if (htmlAudio.duration && isFinite(htmlAudio.duration)) {
          updateProgressVisual((htmlAudio.currentTime / htmlAudio.duration) * 100);
        }
      });
      htmlAudio.addEventListener("ended", function () {
        vIdx = (vIdx + 1) % CRAFT_PLAYLIST.length;
        updateProgressVisual(0);
        syncVinylUI();
        playCurrentYouTube();
      });

      function getTrackCover(track, i) {
        return track.cover && track.cover.trim() ? track.cover.trim() : renderVinylCoverPlaceholderSvg(track, i);
      }

      function syncVinylUI() {
        var tr = CRAFT_PLAYLIST[vIdx];
        if (vinylCountEl) {
          vinylCountEl.textContent = String(vIdx + 1).padStart(2, "0") + " / " + String(CRAFT_PLAYLIST.length).padStart(2, "0");
        }
        vinylCoverEl.classList.add("is-fading");
        window.setTimeout(function () {
          vinylCoverEl.src = getTrackCover(tr, vIdx);
          vinylCoverEl.alt = tr.title;
          vinylCoverEl.classList.remove("is-fading");
        }, 90);
        vinylTitleEl.textContent = tr.title;
        vinylArtistEl.textContent = tr.artist;
        vinylTile.classList.toggle("is-playing", vPlaying);
        vinylPlayBtn.textContent = vPlaying ? "⏸" : "▶";
        vinylPlayBtn.setAttribute("aria-label", vPlaying ? "Pause" : "Play");
        if (vinylThumbsEl) {
          Array.prototype.slice.call(vinylThumbsEl.querySelectorAll(".craft-vinyl-thumb")).forEach(function (b, i) {
            b.classList.toggle("is-active", i === vIdx);
          });
        }
      }

      function updateProgressVisual(pct) {
        if (!vinylProgressEl) return;
        var clamped = Math.max(0, Math.min(100, pct));
        vinylProgressEl.value = String(clamped);
        vinylProgressEl.style.setProperty("--prog", clamped + "%");
      }

      function loadYouTubeApi(onReady) {
        if (window.YT && window.YT.Player) {
          onReady();
          return;
        }
        if (ytLoading) return;
        ytLoading = true;
        var prevCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = function () {
          if (typeof prevCallback === "function") prevCallback();
          onReady();
        };
        var tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.head.appendChild(tag);
      }

      function playCurrentYouTube() {
        var tr = CRAFT_PLAYLIST[vIdx];
        if (!tr) return;
        if (tr.previewUrl) {
          if (htmlAudio.src !== tr.previewUrl) htmlAudio.src = tr.previewUrl;
          htmlAudio.play().catch(function () {});
          return;
        }
        if (!tr.youtubeId) {
          return;
        }
        if (!ytReady) {
          loadYouTubeApi(function () {
            if (ytPlayer) return;
            var host = document.getElementById("craft-yt-player");
            if (!host) return;
            ytPlayer = new window.YT.Player(host, {
              height: "1",
              width: "1",
              videoId: tr.youtubeId,
              playerVars: { autoplay: 1, controls: 0, modestbranding: 1, rel: 0 },
              events: {
                onReady: function () {
                  ytReady = true;
                  if (vPlaying && typeof ytPlayer.playVideo === "function") ytPlayer.playVideo();
                },
                onStateChange: function (e) {
                  if (e.data === 0) {
                    vErrorStreak = 0;
                    stepTrack(1, true);
                  } else if (e.data === 1) {
                    vErrorStreak = 0;
                  }
                },
                onError: function () {
                  vErrorStreak += 1;
                  if (vErrorStreak < CRAFT_PLAYLIST.length) {
                    stepTrack(1, vPlaying);
                  }
                }
              }
            });
          });
          return;
        }
        if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
          ytPlayer.loadVideoById(tr.youtubeId);
          if (vPlaying && typeof ytPlayer.playVideo === "function") ytPlayer.playVideo();
        }
      }

      function togglePlay() {
        vPlaying = !vPlaying;
        syncVinylUI();
        if (vPlaying) {
          if (ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
            ytPlayer.playVideo();
          } else {
            playCurrentYouTube();
          }
        } else {
          htmlAudio.pause();
          if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
        }
      }

      function stepTrack(delta, forcePlay) {
        vIdx = (vIdx + delta + CRAFT_PLAYLIST.length) % CRAFT_PLAYLIST.length;
        updateProgressVisual(0);
        if (typeof forcePlay === "boolean") vPlaying = forcePlay;
        syncVinylUI();
        if (vPlaying) {
          playCurrentYouTube();
        }
      }

      vinylPlayBtn.addEventListener("click", togglePlay);
      if (vinylDiscBtn) vinylDiscBtn.addEventListener("click", togglePlay);
      if (vinylPrevBtn) vinylPrevBtn.addEventListener("click", function () { stepTrack(-1); });
      if (vinylNextBtn) vinylNextBtn.addEventListener("click", function () { stepTrack(1); });

      if (vinylThumbsEl) {
        Array.prototype.slice.call(vinylThumbsEl.querySelectorAll(".craft-vinyl-thumb")).forEach(function (thumb) {
          thumb.addEventListener("click", function () {
            vIdx = Number(thumb.getAttribute("data-track-idx"));
            updateProgressVisual(0);
            vPlaying = true;
            syncVinylUI();
            playCurrentYouTube();
          });
        });
      }

      if (vinylProgressEl) {
        vinylProgressEl.addEventListener("input", function () {
          var pct = parseFloat(vinylProgressEl.value) || 0;
          updateProgressVisual(pct);
          if (htmlAudio.duration && isFinite(htmlAudio.duration)) {
            htmlAudio.currentTime = (pct / 100) * htmlAudio.duration;
          }
          if (ytReady && ytPlayer && typeof ytPlayer.getDuration === "function") {
            var dur = ytPlayer.getDuration();
            if (dur > 0) ytPlayer.seekTo((pct / 100) * dur, true);
          }
        });
      }

      vinylTile.addEventListener("keydown", function (e) {
        if (e.code === "Space" && e.target === vinylTile) {
          e.preventDefault();
          togglePlay();
        }
      });

      vinylProgTimer = window.setInterval(function () {
        if (!vPlaying || !ytReady || !ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
        var dur = ytPlayer.getDuration();
        if (dur > 0) {
          updateProgressVisual((ytPlayer.getCurrentTime() / dur) * 100);
        }
      }, 500);

      syncVinylUI();
    }

    activeCraftCleanup = function () {
      if (typeof htmlAudio !== "undefined" && htmlAudio) htmlAudio.pause();
      window.clearInterval(clockTimer);
      if (favTimer) window.clearInterval(favTimer);
      if (favSwipeTimer) window.clearTimeout(favSwipeTimer);
      if (matchFlipTimer) window.clearTimeout(matchFlipTimer);
      if (matchCapTimer) window.clearTimeout(matchCapTimer);
      if (chdClockTimer) window.clearInterval(chdClockTimer);
      if (chdWeatherTimer) window.clearInterval(chdWeatherTimer);
      if (chdSwipeTimer) window.clearTimeout(chdSwipeTimer);
      if (vinylProgTimer) window.clearInterval(vinylProgTimer);
      if (tkAutoTimer) window.clearInterval(tkAutoTimer);
    };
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
  function renderBtsPage() {
    // Story chapters (newest/future at top, earliest at bottom).
    // To add your own photograph for any chapter, replace image: "" with a file path (e.g. "assets/bts/now-next.jpg").
    var events = [
      {
        label: "Now → Next",
        pinned: true,
        tag: "Now",
        t: "Design Engineer, AI-driven",
        role: "Designer who codes",
        y: "2026 → 2027",
        tilt: -2.4,
        pal: ["#15171c", "#ff583b", "#f4f4f6", "#ff7e67"],
        images: ["assets/bts-now-next.jpg", "assets/bts-now-next-ipad.jpg", "assets/bts-now-next-book.jpg"],
        imgPos: ["50% 58%", "50% 72%", "50% 52%"],
        s: [
          "I design, I code, and I'm building AI into how I work. I started as a designer, became a UX/UI designer, then an AI-aware designer, and in 2026 I began coding and grew into a design engineer. In 2027 I'm focusing on integrating AI into my workflows and my design practice. This is where my story is heading."
        ]
      },
      {
        label: "04",
        t: "Field Research",
        role: "UX researcher",
        y: "2026",
        tilt: 2.4,
        pal: ["#1b1e26", "#ff7e67", "#fdfdfd", "#ff583b"],
        images: [
          "assets/bts-field-1.jpg",
          "assets/bts-field-2.jpg",
          "assets/bts-field-3.jpg",
          "assets/bts-field-video.mp4"
        ],
        imgPos: [
          "68% 45%",
          "42% 45%",
          "45% 65%",
          "50% 50%"
        ],
        s: [
          "I worked on many projects, ran primary and field research, and spoke with real users. I also completed multiple design and AI certifications to keep evolving as a designer.",
          "I worked on many projects, ran primary and field research, and spoke with real users. I also completed multiple design and AI certifications to keep evolving as a designer.",
          "I worked on many projects, ran primary and field research, and spoke with real users. I also completed multiple design and AI certifications to keep evolving as a designer.",
          "I worked on many projects, ran primary and field research, and spoke with real users. I also completed multiple design and AI certifications to keep evolving as a designer."
        ]
      },
      {
        label: "03",
        t: "Learning the Craft",
        role: "Designer",
        y: "2025",
        tilt: -2.2,
        pal: ["#2A3B2E", "#F0A04B", "#fdfdfd", "#ff7e67"],
        images: [
          "assets/bts-learning-video.mp4",
          "assets/bts-learning-1.jpg",
          "assets/bts-learning-2.jpg"
        ],
        imgPos: [
          "50% 50%",
          "55% 42%",
          "62% 38%"
        ],
        s: [
          "I learned Figma and Adobe tools, started working with a proper design process, and built my first projects.",
          "I learned Figma and Adobe tools, started working with a proper design process, and built my first projects.",
          "I learned Figma and Adobe tools, started working with a proper design process, and built my first projects."
        ]
      },
      {
        label: "02",
        t: "Discovering UX/UI",
        role: "Curious beginner",
        y: "2024",
        tilt: 2.8,
        pal: ["#15171c", "#ff7e67", "#ffe3dc", "#ff583b"],
        images: [
          "assets/bts-discovering-1.jpg",
          "assets/bts-discovering-2.jpg",
          "assets/bts-discovering-3.jpg"
        ],
        imgPos: [
          "50% 45%",
          "50% 8%",
          "36% 42%"
        ],
        s: [
          "In 12th, I discovered UX/UI design. In 2024, I joined Chitkara University for a B.Des in UX/UI design and learned design principles and fundamentals.",
          "In 12th, I discovered UX/UI design. In 2024, I joined Chitkara University for a B.Des in UX/UI design and learned design principles and fundamentals.",
          "In 12th, I discovered UX/UI design. In 2024, I joined Chitkara University for a B.Des in UX/UI design and learned design principles and fundamentals."
        ]
      },
      {
        label: "01",
        t: "Drawing to Canva",
        role: "Self-taught designer",
        y: "10th to 12th",
        tilt: -1.8,
        pal: ["#3A2540", "#ff7e67", "#fdfdfd", "#FFB347"],
        image: "assets/bts-drawing-to-canva.jpg",
        imgPos: ["50% 82%"],
        s: [
          "I loved drawing and drew constantly. I chose non-medical in 11th despite disliking maths, because I wanted to keep creating. On Canva, I started building templates. This is where my design journey began."
        ]
      }
    ];

    events.forEach(function (ev) {
      if (Array.isArray(ev.images) && ev.images.length) {
        ev.imgs = ev.images.slice();
      } else {
        var imgSrc = ev.image && ev.image.trim() ? ev.image.trim() : renderBtsArtSvg(ev);
        ev.imgs = ev.s.map(function () { return imgSrc; });
      }
    });

    var SCROLL_TRAVELS_BACK = true;
    var stops = events.slice().reverse(); // oldest first: 01, 02, 03, 04, Now → Next
    var stopCount = stops.length;
    var AUTO_PLAY_MS = 5000;

    function formatDisplayYear(ev) {
      if (ev.pinned) return "2026\u20132027";
      return String(ev.y);
    }

    function formatNavYear(ev) {
      if (ev.pinned) return "2026\u201327";
      return String(ev.y);
    }

    function formatNavShortTitle(ev) {
      if (ev.pinned) return "Design Engineer";
      return ev.t;
    }

    function getMediaItems(ev) {
      var list = ev.imgs.map(function (src, idx) {
        var pos = (ev.imgPos && ev.imgPos[idx]) || "50% 50%";
        var isVideo = /\.(mp4|webm|ogg)$/i.test(src);
        return { src: src, pos: pos, isVideo: isVideo, cap: ev.t };
      });
      var nonVideo = list.filter(function (m) { return !m.isVideo; });
      var thumbFallback = nonVideo.length ? nonVideo[0].src : renderBtsArtSvg(ev);
      var result = list.slice(0, 3);
      return result.map(function (item) {
        return {
          src: item.src,
          pos: item.pos,
          isVideo: item.isVideo,
          thumbSrc: item.isVideo ? thumbFallback : item.src,
          cap: item.cap
        };
      });
    }

    var segmentsHtml = stops.map(function (ev, sIdx) {
      var starHtml = ev.pinned ? '<span class="bts-st-nav-star" aria-hidden="true">&#10035;</span>' : "";
      return (
        '<button type="button" role="tab" class="bts-st-seg" id="bts-st-tab-' + sIdx + '" data-stop-idx="' + sIdx + '" aria-selected="false" aria-controls="bts-st-stage">' +
          '<span class="bts-st-seg-yr">' + starHtml + escapeHtml(formatNavYear(ev)) + '</span>' +
          '<span class="bts-st-seg-ttl">' + escapeHtml(formatNavShortTitle(ev)) + '</span>' +
          '<span class="bts-st-seg-bar" aria-hidden="true"><i></i></span>' +
        '</button>'
      );
    }).join("");

    appRoot.innerHTML =
      '<section class="bts-st-page" aria-label="My personal story time machine">' +
        '<div class="bts-st-scroll" id="bts-st-scroll">' +
          '<div class="bts-st-sticky">' +
            '<div class="bts-st-head-wrap">' +
              '<a class="case-back-link" href="#/">&#8592; Back to Portfolio</a>' +
              '<header class="bts-events-head">' +
                '<h1 class="bts-events-title">My story, <span style="color:var(--color-primary);">so far</span> <span class="bts-events-star" aria-hidden="true">&#10035;</span></h1>' +
                '<p class="bts-events-sub">Scroll or drag the handle to travel through time.</p>' +
              '</header>' +
            '</div>' +
            '<div class="bts-st-frame" id="bts-st-stage" role="tabpanel" aria-live="polite">' +
              '<div class="bts-st-top">' +
                '<div class="bts-st-text-tile">' +
                  '<div class="bts-st-year-wrap">' +
                    '<div class="bts-st-year" id="bts-st-year"></div>' +
                  '</div>' +
                  '<div class="bts-st-text-bottom">' +
                    '<h2 class="bts-st-title" id="bts-st-title"></h2>' +
                    '<div class="bts-st-role" id="bts-st-role"></div>' +
                    '<p class="bts-st-story" id="bts-st-story"></p>' +
                  '</div>' +
                '</div>' +
                '<div class="bts-st-photo-tile" id="bts-st-photo-tile">' +
                  '<img class="bts-st-photo-main" id="bts-st-photo-main" alt="" />' +
                  '<video class="bts-st-video-main" id="bts-st-video-main" controls muted loop playsinline preload="metadata" style="display:none;"></video>' +
                  '<span class="bts-st-cap-pill" id="bts-st-cap-pill"></span>' +
                  '<div class="bts-st-rail" id="bts-st-rail" role="listbox" aria-label="Chapter photos"></div>' +
                '</div>' +
              '</div>' +
              '<div class="bts-st-nav-tile">' +
                '<div class="bts-st-controls">' +
                  '<button type="button" class="bts-st-ctl bts-st-ctl--rewind" id="bts-st-rewind" aria-label="Rewind to earliest chapter">' +
                    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="11 19 2 12 11 5 11 19"/><polygon points="22 19 13 12 22 5 22 19"/></svg>' +
                  '</button>' +
                  '<button type="button" class="bts-st-ctl bts-st-ctl--play" id="bts-st-play" aria-label="Play story">' +
                    '<svg class="bts-st-ico-play" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5"/></svg>' +
                    '<svg class="bts-st-ico-pause" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" style="display:none;"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>' +
                  '</button>' +
                '</div>' +
                '<div class="bts-st-segs" id="bts-st-segs" role="tablist" aria-label="Story chapters">' + segmentsHtml + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="bts-story-modal" id="bts-story-modal" role="dialog" aria-modal="true" aria-label="Story chapter">' +
          '<div class="bts-story-panel">' +
            '<div class="bts-story-bars" id="bts-story-bars"></div>' +
            '<div class="bts-story-meta">' +
              '<span id="bts-story-title"></span>' +
              '<button type="button" id="bts-story-close" aria-label="Close story">Close</button>' +
            '</div>' +
            '<div class="bts-story-shot" id="bts-story-shot">' +
              '<img id="bts-story-img" alt="" />' +
              '<video id="bts-story-video" muted loop playsinline autoplay preload="metadata" style="display:none;width:100%;height:100%;object-fit:cover;"></video>' +
              '<button type="button" class="bts-story-nav bts-story-nav--prev" id="bts-story-prev" aria-label="Previous chapter"></button>' +
              '<button type="button" class="bts-story-nav bts-story-nav--next" id="bts-story-next" aria-label="Next chapter"></button>' +
            '</div>' +
            '<p class="bts-story-cap" id="bts-story-cap" aria-live="polite"></p>' +
          '</div>' +
        '</div>' +
      '</section>';

    var scrollArea = document.getElementById("bts-st-scroll");
    var stageEl = document.getElementById("bts-st-stage");
    var yearEl = document.getElementById("bts-st-year");
    var titleEl = document.getElementById("bts-st-title");
    var roleEl = document.getElementById("bts-st-role");
    var storyEl = document.getElementById("bts-st-story");
    var readBtn = document.getElementById("bts-st-read-btn");
    var photoMain = document.getElementById("bts-st-photo-main");
    var videoMain = document.getElementById("bts-st-video-main");
    var capPill = document.getElementById("bts-st-cap-pill");
    var railEl = document.getElementById("bts-st-rail");
    var rewindBtn = document.getElementById("bts-st-rewind");
    var playBtn = document.getElementById("bts-st-play");
    var icoPlay = playBtn ? playBtn.querySelector(".bts-st-ico-play") : null;
    var icoPause = playBtn ? playBtn.querySelector(".bts-st-ico-pause") : null;
    var segsEl = document.getElementById("bts-st-segs");
    var segBtns = Array.prototype.slice.call(document.querySelectorAll(".bts-st-seg"));
    var modal = document.getElementById("bts-story-modal");
    var barsEl = document.getElementById("bts-story-bars");
    var mt = document.getElementById("bts-story-title");
    var mi = document.getElementById("bts-story-img");
    var mv = document.getElementById("bts-story-video");
    var mc = document.getElementById("bts-story-cap");
    var closeBtn = document.getElementById("bts-story-close");
    var prevBtn = document.getElementById("bts-story-prev");
    var nextBtn = document.getElementById("bts-story-next");
    var shotEl = document.getElementById("bts-story-shot");
    if (!scrollArea || !stageEl || !modal) return;

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var curStopIdx = SCROLL_TRAVELS_BACK ? stopCount - 1 : 0;
    var curMediaIdx = 0;
    var curMediaList = [];
    var isPlaying = false;
    var playTimer = null;
    var scrollRaf = null;
    var curEvent = -1;
    var curSlide = 0;
    var openerBtn = null;

    function stopIdxToEventIdx(sIdx) {
      return events.indexOf(stops[sIdx]);
    }

    function setMediaView(mIdx, animate) {
      var item = curMediaList[mIdx];
      if (!item) return;
      curMediaIdx = mIdx;
      var thumbs = railEl.querySelectorAll(".bts-st-thumb");
      thumbs.forEach(function (t, i) {
        t.classList.toggle("is-active", i === mIdx);
        t.setAttribute("aria-selected", i === mIdx ? "true" : "false");
      });
      capPill.textContent = item.cap;

      if (item.isVideo) {
        photoMain.style.display = "none";
        videoMain.style.display = "block";
        videoMain.style.objectPosition = item.pos;
        if (videoMain.getAttribute("src") !== item.src) {
          videoMain.setAttribute("src", item.src);
        }
      } else {
        videoMain.pause();
        videoMain.style.display = "none";
        photoMain.style.display = "block";
        if (animate && !reduceMotion.matches) {
          photoMain.classList.add("is-fading");
          setTimeout(function () {
            photoMain.src = item.src;
            photoMain.style.objectPosition = item.pos;
            photoMain.alt = item.cap;
            photoMain.classList.remove("is-fading");
          }, 120);
        } else {
          photoMain.src = item.src;
          photoMain.style.objectPosition = item.pos;
          photoMain.alt = item.cap;
        }
      }
    }

    function renderChapter(sIdx, isInitial) {
      var ev = stops[sIdx];
      if (!ev) return;
      curStopIdx = sIdx;
      var displayYr = formatDisplayYear(ev);
      var isLong = displayYr.length > 5;
      yearEl.classList.toggle("is-long", isLong);

      if (!reduceMotion.matches) {
        yearEl.classList.remove("is-rolling");
        void yearEl.offsetWidth;
        yearEl.classList.add("is-rolling");
      }
      yearEl.textContent = displayYr;

      titleEl.innerHTML = (ev.pinned ? '<span class="bts-st-title-star" aria-hidden="true">&#10035;</span>' : "") + escapeHtml(ev.t);
      roleEl.textContent = ev.role;
      storyEl.textContent = ev.s[0] || "";

      curMediaList = getMediaItems(ev);
      if (curMediaList.length <= 1) {
        railEl.innerHTML = "";
        railEl.style.display = "none";
      } else {
        railEl.style.display = "";
        railEl.innerHTML = curMediaList.map(function (m, idx) {
          return (
            '<button type="button" role="option" class="bts-st-thumb' + (idx === 0 ? " is-active" : "") + '" data-media-idx="' + idx + '" aria-selected="' + (idx === 0 ? "true" : "false") + '" aria-label="View photo ' + (idx + 1) + '">' +
              '<img src="' + escapeHtml(m.thumbSrc) + '" alt="" style="object-position:' + escapeHtml(m.pos) + ';" />' +
              (m.isVideo ? '<span class="bts-st-thumb-play" aria-hidden="true">&#9654;</span>' : '') +
            '</button>'
          );
        }).join("");
      }

      Array.prototype.slice.call(railEl.querySelectorAll(".bts-st-thumb")).forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          setMediaView(idx, true);
        });
        btn.addEventListener("keydown", function (e) {
          if (e.key === "ArrowDown" || e.key === "ArrowRight") {
            e.preventDefault();
            var next = (idx + 1) % curMediaList.length;
            setMediaView(next, true);
            railEl.querySelectorAll(".bts-st-thumb")[next].focus();
          } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
            e.preventDefault();
            var prev = (idx - 1 + curMediaList.length) % curMediaList.length;
            setMediaView(prev, true);
            railEl.querySelectorAll(".bts-st-thumb")[prev].focus();
          }
        });
      });

      setMediaView(0, !isInitial);

      segBtns.forEach(function (btn, idx) {
        var active = idx === sIdx;
        btn.classList.toggle("is-active", active);
        btn.classList.toggle("is-playing", active && isPlaying);
        btn.setAttribute("aria-selected", active ? "true" : "false");
        btn.setAttribute("tabindex", active ? "0" : "-1");
        if (active && window.innerWidth <= 640 && typeof btn.scrollIntoView === "function") {
          btn.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", inline: "center", block: "nearest" });
        }
      });
    }

    function getScrollProgress() {
      var rect = scrollArea.getBoundingClientRect();
      var total = scrollArea.offsetHeight - window.innerHeight;
      if (total <= 0) return 0;
      return Math.max(0, Math.min(1, -rect.top / total));
    }

    function scrollToStop(sIdx, instant) {
      var total = scrollArea.offsetHeight - window.innerHeight;
      var scrollFrac = stopCount > 1 ? sIdx / (stopCount - 1) : 0;
      var mapped = SCROLL_TRAVELS_BACK ? 1 - scrollFrac : scrollFrac;
      var targetTop = scrollArea.offsetTop + mapped * Math.max(0, total);
      window.scrollTo({
        top: targetTop,
        behavior: (instant || reduceMotion.matches) ? "auto" : "smooth"
      });
    }

    function stopAutoPlay() {
      isPlaying = false;
      if (playTimer) { clearTimeout(playTimer); playTimer = null; }
      if (icoPlay) icoPlay.style.display = "block";
      if (icoPause) icoPause.style.display = "none";
      if (playBtn) playBtn.setAttribute("aria-label", "Play story");
      segBtns.forEach(function (btn) { btn.classList.remove("is-playing"); });
    }

    function scheduleNextPlay() {
      if (!isPlaying) return;
      if (playTimer) clearTimeout(playTimer);
      playTimer = setTimeout(function () {
        if (!isPlaying) return;
        var nextIdx = (curStopIdx + 1) % stopCount;
        scrollToStop(nextIdx, false);
        renderChapter(nextIdx, false);
        scheduleNextPlay();
      }, AUTO_PLAY_MS);
    }

    function togglePlay() {
      if (isPlaying) {
        stopAutoPlay();
      } else {
        isPlaying = true;
        if (icoPlay) icoPlay.style.display = "none";
        if (icoPause) icoPause.style.display = "block";
        if (playBtn) playBtn.setAttribute("aria-label", "Pause story");
        if (segBtns[curStopIdx]) segBtns[curStopIdx].classList.add("is-playing");
        scheduleNextPlay();
      }
    }

    function onScrollTick() {
      scrollRaf = null;
      var p = getScrollProgress();
      var timelineFrac = SCROLL_TRAVELS_BACK ? 1 - p : p;
      var nextStop = Math.max(0, Math.min(stopCount - 1, Math.round(timelineFrac * (stopCount - 1))));
      if (nextStop !== curStopIdx) {
        renderChapter(nextStop, false);
      }
    }

    window.addEventListener("scroll", function () {
      if (!scrollRaf) scrollRaf = window.requestAnimationFrame(onScrollTick);
    }, { passive: true });

    var wheelLock = false;
    stageEl.addEventListener("wheel", function (e) {
      if (modal && modal.classList.contains("open")) return;
      var dy = e.deltaY;
      if (Math.abs(dy) < 12) return;
      var step = dy > 0 ? (SCROLL_TRAVELS_BACK ? -1 : 1) : (SCROLL_TRAVELS_BACK ? 1 : -1);
      var targetIdx = curStopIdx + step;
      if (targetIdx < 0 || targetIdx >= stopCount) return; // let page scroll normally past ends
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      stopAutoPlay();
      renderChapter(targetIdx, false);
      scrollToStop(targetIdx, false);
      setTimeout(function () { wheelLock = false; }, 380);
    }, { passive: false });

    if (rewindBtn) {
      rewindBtn.addEventListener("click", function () {
        stopAutoPlay();
        scrollToStop(0, false);
        renderChapter(0, false);
      });
    }

    if (playBtn) {
      playBtn.addEventListener("click", togglePlay);
    }

    segBtns.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        stopAutoPlay();
        scrollToStop(idx, false);
        renderChapter(idx, false);
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          var next = Math.min(stopCount - 1, idx + 1);
          stopAutoPlay();
          scrollToStop(next, false);
          renderChapter(next, false);
          segBtns[next].focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          var prev = Math.max(0, idx - 1);
          stopAutoPlay();
          scrollToStop(prev, false);
          renderChapter(prev, false);
          segBtns[prev].focus();
        } else if (e.key === "Home") {
          e.preventDefault();
          stopAutoPlay();
          scrollToStop(0, false);
          renderChapter(0, false);
          segBtns[0].focus();
        } else if (e.key === "End") {
          e.preventDefault();
          stopAutoPlay();
          scrollToStop(stopCount - 1, false);
          renderChapter(stopCount - 1, false);
          segBtns[stopCount - 1].focus();
        }
      });
    });

    if (readBtn) {
      readBtn.addEventListener("click", function () {
        stopAutoPlay();
        openStory(stopIdxToEventIdx(curStopIdx), readBtn);
      });
    }

    renderChapter(curStopIdx, true);

    function renderSlide(idx, animate) {
      var ev = events[curEvent];
      if (!ev) return;
      curSlide = idx;

      barsEl.innerHTML = "";
      ev.s.forEach(function (_, j) {
        var b = document.createElement("div");
        b.className = "bts-story-bar";
        if (j < curSlide) b.classList.add("done");
        if (j === curSlide) b.classList.add("cur");
        if (j === curSlide && (reduceMotion.matches || ev.s.length === 1)) b.classList.add("still");
        var fill = document.createElement("i");
        if (j === curSlide && !reduceMotion.matches && ev.s.length > 1) {
          fill.addEventListener("animationend", function () { stepStory(1); });
        }
        b.appendChild(fill);
        barsEl.appendChild(b);
      });

      mt.textContent = ev.s.length > 1
        ? ev.label + " · " + ev.t + " (" + (curSlide + 1) + "/" + ev.s.length + ")"
        : ev.label + " · " + ev.t;

      var pos = (ev.imgPos && ev.imgPos[curSlide]) || "center center";
      var mediaSrc = ev.imgs[curSlide] || "";
      var isVideo = /\.(mp4|webm|ogg)$/i.test(mediaSrc);

      if (isVideo && mv) {
        mi.style.display = "none";
        mv.style.display = "block";
        mv.style.objectPosition = pos;
        mv.muted = true;
        if (mv.getAttribute("src") !== mediaSrc) {
          mv.setAttribute("src", mediaSrc);
        }
        mv.currentTime = 0;
        var p = mv.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      } else {
        if (mv) {
          mv.pause();
          mv.style.display = "none";
        }
        mi.style.display = "block";
        if (animate && !reduceMotion.matches) {
          mi.classList.add("swap");
          setTimeout(function () {
            mi.src = mediaSrc;
            mi.style.objectPosition = pos;
            mi.alt = ev.t + " — frame " + (curSlide + 1);
            window.requestAnimationFrame(function () { mi.classList.remove("swap"); });
          }, 120);
        } else {
          mi.src = mediaSrc;
          mi.style.objectPosition = pos;
          mi.alt = ev.t + " — frame " + (curSlide + 1);
        }
      }

      mc.innerHTML = "<small>" + escapeHtml(ev.role.toUpperCase()) + " · " + escapeHtml(String(ev.y)) + "</small>" + escapeHtml(ev.s[curSlide]);
    }

    function closeStory() {
      if (mv) {
        mv.pause();
        mv.style.display = "none";
      }
      modal.classList.remove("open");
      curEvent = -1;
      if (openerBtn && typeof openerBtn.focus === "function") openerBtn.focus();
    }

    function stepStory(delta) {
      if (curEvent < 0) return;
      var ev = events[curEvent];
      var next = curSlide + delta;
      if (next < 0) {
        if (curEvent > 0) {
          curEvent -= 1;
          renderSlide(events[curEvent].s.length - 1, true);
        } else {
          renderSlide(0, true);
        }
      } else if (next >= ev.s.length) {
        if (curEvent + 1 < events.length) {
          curEvent += 1;
          renderSlide(0, true);
        } else {
          closeStory();
        }
      } else {
        renderSlide(next, true);
      }
    }

    function openStory(idx, triggerEl) {
      if (idx < 0) return;
      openerBtn = triggerEl || null;
      curEvent = idx;
      renderSlide(0, false);
      modal.classList.add("open");
      closeBtn.focus();
    }

    function onMouseMove(e) {
      tx = e.clientX;
      ty = e.clientY;
    }
    function setPaused(paused) {
      var curBar = barsEl.querySelector(".bts-story-bar.cur");
      if (curBar) curBar.classList.toggle("paused", paused);
    }
    function onPointerUp() { setPaused(false); }
    function onKeyDown(e) {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") closeStory();
      else if (e.key === "ArrowRight") stepStory(1);
      else if (e.key === "ArrowLeft") stepStory(-1);
    }

        shotEl.addEventListener("pointerdown", function () { setPaused(true); });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("keydown", onKeyDown);

    closeBtn.addEventListener("click", closeStory);
    prevBtn.addEventListener("click", function () { stepStory(-1); });
    nextBtn.addEventListener("click", function () { stepStory(1); });
    modal.addEventListener("click", function (e) { if (e.target === modal) closeStory(); });

    activeBtsCleanup = function () {
      stopAutoPlay();
      if (scrollRaf) {
        window.cancelAnimationFrame(scrollRaf);
        scrollRaf = null;
      }
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
    };
  }

  var CRAFT_TOOLKIT = [
    {
      name: "Figma",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6Z" fill="#F24E1E"/><path d="M12 3h3.5a3 3 0 1 1 0 6H12V3Z" fill="#FF7262"/><path d="M12 9h3.5a3 3 0 1 1 0 6H12V9Z" fill="#1ABCFE"/><path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6Z" fill="#A259FF"/><path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83"/></svg>',
      caption: "I design and prototype every interface here."
    },
    {
      name: "Photoshop",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#001E36"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#31A8FF">Ps</text></svg>',
      caption: "I edit images and polish visuals."
    },
    {
      name: "Illustrator",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#330000"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#FF9A00">Ai</text></svg>',
      caption: "I make vector graphics, icons and brand marks."
    },
    {
      name: "Canva",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#00C4CC"/><path d="M15.4 14.3a4.1 4.1 0 0 1-3.2 1.5c-2.3 0-3.9-1.7-3.9-3.9 0-2.3 1.7-4 3.9-4 1.3 0 2.3.5 3 1.3l-1.3 1.2a2.1 2.1 0 0 0-1.7-.8c-1.2 0-2 .9-2 2.3s.8 2.2 2 2.2c.8 0 1.4-.3 1.9-.9l1.3 1.1Z" fill="#ffffff"/></svg>',
      caption: "Where I started. I still use it for quick visuals."
    },
    {
      name: "After Effects",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#00005B"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#9999FF">Ae</text></svg>',
      caption: "I animate interfaces and create motion design."
    },
    {
      name: "HTML",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26"/><path d="M12 4.6v14.8l5-1.4L18.2 4.6H12Z" fill="#EF652A"/><path d="M7.8 8h8.4l-.3 2.3H10.1l.2 2.2h5.3l-.5 4.5L12 18l-3.1-1-.2-2.3h2.1l.1 1 1.1.3 1.2-.3.2-1.7H8.4L7.8 8Z" fill="#ffffff"/></svg>',
      caption: "I write the structure of my pages."
    },
    {
      name: "CSS",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6"/><path d="M12 4.6v14.8l5-1.4L18.2 4.6H12Z" fill="#33A9DC"/><path d="M7.9 8h8.2l-.2 2.2H12l-.1 1.8h3.8l-.4 4.8-3.3 1-3.3-1-.2-2.2h2.1l.1 1 1.3.4 1.3-.4.2-1.7H8.6L7.9 8Z" fill="#ffffff"/></svg>',
      caption: "I style layouts and make them responsive."
    },
    {
      name: "JavaScript",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E"/><text x="12.5" y="16.5" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="800" fill="#111111">JS</text></svg>',
      caption: "I add interactions and make designs behave."
    },
    {
      name: "GitHub",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.47.09.65-.2.65-.45v-1.6c-2.64.57-3.2-1.12-3.2-1.12-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.46.98 1.46.98.85 1.45 2.22 1.03 2.76.79.09-.62.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.88.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.62.97a9.1 9.1 0 0 1 4.76 0c1.82-1.23 2.62-.97 2.62-.97.51 1.31.19 2.28.09 2.52.61.67.98 1.51.98 2.55 0 3.65-2.22 4.45-4.34 4.68.34.29.65.87.65 1.76v2.61c0 .25.18.55.66.45A9.5 9.5 0 0 0 12 2.5Z"/></svg>',
      caption: "I version my code and host my projects."
    },
    {
      name: "Vercel",
      category: "CODE",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 21 19.5H3L12 4Z" fill="currentColor"/></svg>',
      caption: "I deploy my websites with it."
    },
    {
      name: "Lovable",
      category: "BUILD WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="cg-lov" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF583B"/><stop offset="55%" stop-color="#FF4D8D"/><stop offset="100%" stop-color="#4F6DFF"/></linearGradient></defs><path d="M12 20.3s-7.2-4.5-8.9-9.2C1.9 7.8 4 4.5 7.4 4.5c1.9 0 3.6 1 4.6 2.6 1-1.6 2.7-2.6 4.6-2.6 3.4 0 5.5 3.3 4.3 6.6-1.7 4.7-8.9 9.2-8.9 9.2Z" fill="url(#cg-lov)"/></svg>',
      caption: "I turn ideas into working prototypes fast."
    },
    {
      name: "Replit",
      category: "BUILD WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h6.5v5H5a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 5 4.5Zm6.5 5H18A1.5 1.5 0 0 1 19.5 11v2A1.5 1.5 0 0 1 18 14.5h-6.5v-5ZM5 14.5h6.5v5H5A1.5 1.5 0 0 1 3.5 18v-2A1.5 1.5 0 0 1 5 14.5Z" fill="#F26207"/></svg>',
      caption: "I build and test ideas in the browser."
    },
    {
      name: "Antigravity",
      category: "BUILD WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 14.3 9l6.2-2.7-4 5.5 6 2.2-6 2.2 4 5.5-6.2-2.7L12 21.5l-2.3-6.5-6.2 2.7 4-5.5-6-2.2 6-2.2-4-5.5L9.7 9 12 2.5Z" fill="#FF583B"/></svg>',
      caption: "I build and edit my portfolio with it."
    },
    {
      name: "Claude",
      category: "THINK WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v19M4.2 7l15.6 10M19.8 7 4.2 17M6.5 4l11 16M17.5 4l-11 16" stroke="#D97757" stroke-width="2" stroke-linecap="round"/></svg>',
      caption: "I think through ideas and write code with it."
    },
    {
      name: "ChatGPT",
      category: "THINK WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><circle cx="12" cy="8.5" r="4.2"/><circle cx="15" cy="10.2" r="4.2"/><circle cx="15" cy="13.8" r="4.2"/><circle cx="12" cy="15.5" r="4.2"/><circle cx="9" cy="13.8" r="4.2"/><circle cx="9" cy="10.2" r="4.2"/></g></svg>',
      caption: "I use it to visualise my concepts."
    },
    {
      name: "Gemini",
      category: "THINK WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="cg-gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4E82EE"/><stop offset="100%" stop-color="#FF583B"/></linearGradient></defs><path d="M12 2.5c.6 5.2 4.3 8.9 9.5 9.5-5.2.6-8.9 4.3-9.5 9.5-.6-5.2-4.3-8.9-9.5-9.5 5.2-.6 8.9-4.3 9.5-9.5Z" fill="url(#cg-gem)"/></svg>',
      caption: "I use it to visualise and explore concepts."
    },
    {
      name: "Perplexity",
      category: "THINK WITH AI",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M5.5 6.5 12 12l6.5-5.5M5.5 6.5v6.5l6.5 5M18.5 6.5v6.5l-6.5 5M4 12h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      caption: "I use it to understand the market."
    }
  ];

  // Memory match game pairs — edit or add entries here ({ name, icon, caption })
  var CRAFT_MATCH_TOOLS = [
    {
      name: "Figma",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6Z" fill="#F24E1E"/><path d="M12 3h3.5a3 3 0 1 1 0 6H12V3Z" fill="#FF7262"/><path d="M12 9h3.5a3 3 0 1 1 0 6H12V9Z" fill="#1ABCFE"/><path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6Z" fill="#A259FF"/><path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83"/></svg>',
      caption: "I design and prototype every interface here."
    },
    {
      name: "Photoshop",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#001E36"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#31A8FF">Ps</text></svg>',
      caption: "I edit images and polish visuals."
    },
    {
      name: "Illustrator",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#330000"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#FF9A00">Ai</text></svg>',
      caption: "I make vector graphics, icons and brand marks."
    },
    {
      name: "Canva",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#00C4CC"/><path d="M15.4 14.3a4.1 4.1 0 0 1-3.2 1.5c-2.3 0-3.9-1.7-3.9-3.9 0-2.3 1.7-4 3.9-4 1.3 0 2.3.5 3 1.3l-1.3 1.2a2.1 2.1 0 0 0-1.7-.8c-1.2 0-2 .9-2 2.3s.8 2.2 2 2.2c.8 0 1.4-.3 1.9-.9l1.3 1.1Z" fill="#ffffff"/></svg>',
      caption: "Where I started. I still use it for quick visuals."
    },
    {
      name: "After Effects",
      category: "DESIGN",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#00005B"/><text x="12" y="15.5" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="800" fill="#9999FF">Ae</text></svg>',
      caption: "I animate interfaces and create motion design."
    },
    {
      name: "Claude",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v19M4.2 7l15.6 10M19.8 7 4.2 17M6.5 4l11 16M17.5 4l-11 16" stroke="#D97757" stroke-width="2" stroke-linecap="round"/></svg>',
      caption: "I think through ideas and write code with it."
    },
    {
      name: "GitHub",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.47.09.65-.2.65-.45v-1.6c-2.64.57-3.2-1.12-3.2-1.12-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.46.98 1.46.98.85 1.45 2.22 1.03 2.76.79.09-.62.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.88.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.62.97a9.1 9.1 0 0 1 4.76 0c1.82-1.23 2.62-.97 2.62-.97.51 1.31.19 2.28.09 2.52.61.67.98 1.51.98 2.55 0 3.65-2.22 4.45-4.34 4.68.34.29.65.87.65 1.76v2.61c0 .25.18.55.66.45A9.5 9.5 0 0 0 12 2.5Z"/></svg>',
      caption: "I version my code and host my projects."
    }
  ];

  // On repeat vinyl player — edit URL, titles, artists, local cover paths, and YouTube IDs
  var APPLE_MUSIC_PLAYLIST_URL = "https://music.apple.com/in/playlist/pl.u-leyl0Y6tPLGEdMJ";
  var CRAFT_PLAYLIST = [
    { title: "Moonroof", artist: "Jass Manak", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6c/51/90/6c5190fd-4a2c-6197-114c-392e30bb3a7f/3615937368016.jpg/400x400bb.jpg", youtubeId: "", previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/af/40/ba/af40baf9-e8d0-4543-8929-fa881f3a6a5e/mzaf_2051242409440404566.plus.aac.p.m4a" },
    { title: "Straight Up", artist: "Karan Aujla & MXRCI", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f7/6d/78/f76d78c5-cc9c-f2d6-8603-ba690eaa5c7d/5064089826918_cover.jpg/400x400bb.jpg", youtubeId: "", previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/29/ab/17/29ab1762-e621-dcd1-45f9-cfea31d346e7/mzaf_6277928135385171838.plus.aac.p.m4a" },
    { title: "Star Girl", artist: "Navaan Sandhu, JayB Singh & Mickey Singh", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/dc/ae/b7/dcaeb77a-0d81-2ca6-941a-f6a9ac7b1197/26UMGIM64188.rgb.jpg/400x400bb.jpg", youtubeId: "", previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/3e/24/b9/3e24b9f0-15d3-1e10-7963-51b609e79f37/mzaf_17179767877204596916.plus.aac.p.m4a" },
    { title: "Itz A Hustle", artist: "Karan Aujla", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/5e/72/19/5e721924-43dc-4362-3fcf-6d664c1eb0c7/8902633324657.jpg/400x400bb.jpg", youtubeId: "", previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/61/02/37/61023758-7c42-0aac-59f9-a45993e9ce5e/mzaf_15225870501082820495.plus.aac.p.m4a" }
  ];

  function renderVinylCoverPlaceholderSvg(track, idx) {
    var palettes = [
      ["#15171c", "#FF583B", "#ffe3dc"],
      ["#2a1814", "#ff7e67", "#f5ebe0"],
      ["#1b1e26", "#FF583B", "#d6dce8"],
      ["#241c18", "#ff9a62", "#fff1ed"],
      ["#17151c", "#FF583B", "#e8e4ee"],
      ["#18201e", "#ff7e67", "#edf2f0"]
    ];
    var p = palettes[idx % palettes.length];
    var num = String(idx + 1).padStart(2, "0");
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
        '<rect width="200" height="200" fill="' + p[0] + '"/>' +
        '<circle cx="145" cy="55" r="72" fill="' + p[1] + '" opacity="0.24"/>' +
        '<circle cx="58" cy="150" r="50" fill="' + p[2] + '" opacity="0.14"/>' +
        '<text x="100" y="108" text-anchor="middle" font-family="monospace" font-size="38" font-weight="700" fill="' + p[2] + '">' + num + '</text>' +
      '</svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  // Chandigarh coffee spots — replace names, photos, and text with your real spots
  var CRAFT_COFFEE_SPOTS = [
    {
      name: "My coffee spot",
      area: "Chandigarh",
      caption: "Black coffee, no sugar.",
      why: "Quiet corner where I think best.",
      order: "Black coffee",
      image: "",
      mapsQuery: "coffee shop Chandigarh"
    },
    {
      name: "Sector 10 Café",
      area: "Sector 10, Chandigarh",
      caption: "Warm light and calm playlists.",
      why: "Great spot to sketch ideas offline.",
      order: "Iced Americano",
      image: "",
      mapsQuery: "cafe Sector 10 Chandigarh"
    },
    {
      name: "Weekend Roast",
      area: "Sector 17, Chandigarh",
      caption: "Slow mornings after a long week.",
      why: "Easy pace and strong pour-over.",
      order: "Pour-over, black",
      image: "",
      mapsQuery: "coffee Sector 17 Chandigarh"
    }
  ];

  function renderChdSpotPlaceholderSvg(spot, idx) {
    var palettes = [
      ["#1c1714", "#ff583b", "#f5ebe0"],
      ["#1b1d24", "#ff7e67", "#eceef2"],
      ["#241915", "#ff583b", "#ffe3dc"]
    ];
    var pal = palettes[idx % palettes.length];
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240">' +
        '<rect width="320" height="240" fill="' + pal[0] + '"/>' +
        '<circle cx="245" cy="55" r="70" fill="' + pal[1] + '" opacity="0.16"/>' +
        '<g fill="none" stroke="' + pal[2] + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M112 96h78v48a30 30 0 0 1-30 30h-18a30 30 0 0 1-30-30V96Z" fill="' + pal[1] + '" fill-opacity="0.18"/>' +
          '<path d="M190 108h16a14 14 0 0 1 0 28h-16"/>' +
          '<path d="M135 66c0-10 8-12 8-22M160 66c0-10 8-12 8-22" stroke="' + pal[1] + '"/>' +
        '</g>' +
        '<text x="160" y="210" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" letter-spacing="2" fill="' + pal[1] + '">' + escapeHtml(spot.name.toUpperCase()) + '</text>' +
      '</svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function mapWmoWeather(code) {
    if (code === 0) return { label: "Clear", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#FF583B"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" stroke="#FF583B" stroke-width="2" stroke-linecap="round"/></svg>' };
    if (code >= 1 && code <= 3) return { label: "Cloudy", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.2 9 3.8 3.8 0 0 0 7 18Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>' };
    if (code === 45 || code === 48) return { label: "Fog", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16M3 13h18M6 17h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' };
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { label: "Rain", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a3.5 3.5 0 0 0 .7-6.9A5 5 0 0 0 7.9 6 3.5 3.5 0 0 0 7 14Z" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9 17l-1 3M13 17l-1 3M17 17l-1 3" stroke="#FF583B" stroke-width="2" stroke-linecap="round"/></svg>' };
    if (code >= 71 && code <= 77) return { label: "Snow", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' };
    if (code >= 95) return { label: "Storm", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 6 13h5l-1 8 8-11h-5l0-7Z" fill="#FF583B"/></svg>' };
    return { label: "Clear", icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#FF583B"/></svg>' };
  }

  // Replace image: "" with your own 4:5 photo path (e.g. "assets/fav-coffee.jpg")
  var CRAFT_FAVOURITES = [
    {
      name: "Black coffee",
      caption: "Strong, no sugar. My design fuel.",
      image: "assets/fav-coffee.jpg"
    },
    {
      name: "Pizza",
      caption: "Always a yes.",
      image: "assets/fav-pizza.jpg"
    },
    {
      name: "Driving",
      caption: "Where I think best.",
      image: "assets/fav-driving.jpg"
    }
  ];

  function renderCraftFavPlaceholderSvg(fav, idx) {
    var palettes = [
      ["#1c1714", "#ff7e67", "#f5ebe0"],
      ["#2a1814", "#ff583b", "#ffe3dc"],
      ["#141820", "#ff583b", "#d6dce8"]
    ];
    var pal = palettes[idx % palettes.length];
    var art = "";
    if (idx === 0) {
      art =
        '<g fill="none" stroke="' + pal[2] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M136 228h110v68a44 44 0 0 1-44 44h-22a44 44 0 0 1-44-44v-68Z" fill="' + pal[1] + '" fill-opacity="0.16"/>' +
          '<path d="M246 244h22a22 22 0 0 1 0 44h-22"/>' +
          '<path d="M168 184c0-18 14-20 14-36M198 184c0-18 14-20 14-36M228 184c0-18 14-20 14-36" stroke="' + pal[1] + '"/>' +
        '</g>';
    } else if (idx === 1) {
      art =
        '<g fill="none" stroke="' + pal[2] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M200 144 294 336c-60 22-128 22-188 0L200 144Z" fill="' + pal[1] + '" fill-opacity="0.18"/>' +
          '<path d="M118 312c54 18 110 18 164 0" stroke="' + pal[1] + '"/>' +
          '<circle cx="190" cy="248" r="13" fill="' + pal[1] + '" stroke="none"/>' +
          '<circle cx="222" cy="276" r="11" fill="' + pal[1] + '" stroke="none"/>' +
          '<circle cx="176" cy="288" r="10" fill="' + pal[2] + '" fill-opacity="0.85" stroke="none"/>' +
        '</g>';
    } else {
      art =
        '<g fill="none" stroke="' + pal[2] + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="200" cy="252" r="76" fill="' + pal[1] + '" fill-opacity="0.12"/>' +
          '<circle cx="200" cy="252" r="18" stroke="' + pal[1] + '"/>' +
          '<path d="M126 244h56M218 244h56M200 270v58"/>' +
          '<path d="M96 156c54-22 154-22 208 0" stroke="' + pal[1] + '" stroke-opacity="0.7"/>' +
        '</g>';
    }
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
        '<rect width="400" height="500" fill="' + pal[0] + '"/>' +
        '<circle cx="315" cy="95" r="110" fill="' + pal[1] + '" opacity="0.14"/>' +
        art +
        '<text x="200" y="424" text-anchor="middle" font-family="monospace" font-size="20" font-weight="700" letter-spacing="3" fill="' + pal[1] + '">' + escapeHtml(fav.name.toUpperCase()) + '</text>' +
      '</svg>';
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  function renderToolkitItemHtml(tool, globalIdx) {
    return (
      '<button type="button" class="craft-tool-link" data-tool-idx="' + globalIdx + '" data-tool-cat="' + escapeHtml(tool.category) + '" aria-pressed="false">' +
        '<span class="craft-tool-name">' + escapeHtml(tool.name) + '</span>' +
      '</button>'
    );
  }

  function renderCraftPage() {
    var now = new Date();
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var dateStr = now.getDate() + " " + months[now.getMonth()] + " " + now.getFullYear();
    function formatClock(d) {
      return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    }

    var dailyTools = ["Figma", "Photoshop", "Illustrator", "Canva"]
      .map(function (n) {
        return CRAFT_TOOLKIT.find(function (t) { return t.name === n; });
      })
      .filter(Boolean);

    var dailyChipsHtml = dailyTools
      .map(function (t, i) {
        return (
          '<span class="craft-daily-item">' +
            '<span class="craft-daily-num">' + String(i + 1).padStart(2, "0") + '</span>' +
            '<span class="craft-daily-name">' + escapeHtml(t.name) + '</span>' +
          '</span>'
        );
      })
      .join("");

    var categories = ["DESIGN", "CODE", "BUILD WITH AI", "THINK WITH AI"];
    var toolkitColsHtml = categories
      .map(function (cat, colIdx) {
        var catNum = String(colIdx + 1).padStart(2, "0");
        var itemsHtml = CRAFT_TOOLKIT
          .map(function (t, idx) {
            return t.category === cat ? renderToolkitItemHtml(t, idx) : "";
          })
          .join("");
        return (
          '<div class="craft-toolkit-col" data-cat-col="' + colIdx + '" data-cat-name="' + escapeHtml(cat) + '">' +
            '<span class="craft-toolkit-cat-label" tabindex="0"><span class="craft-toolkit-cat-num">' + catNum + ' /</span> ' + escapeHtml(cat) + '</span>' +
            '<div class="craft-toolkit-list">' + itemsHtml + '</div>' +
            '<p class="craft-toolkit-caption" id="craft-cat-cap-' + colIdx + '" aria-live="polite"></p>' +
          '</div>'
        );
      })
      .join("");

    var favCardsHtml = CRAFT_FAVOURITES
      .map(function (fav, idx) {
        var imgSrc = fav.image && fav.image.trim() ? fav.image.trim() : renderCraftFavPlaceholderSvg(fav, idx);
        return (
          '<div class="craft-fav-card" data-fav-idx="' + idx + '" data-pos="' + idx + '">' +
            '<div class="craft-fav-polaroid craft-fav-polaroid--' + idx + '">' +
              '<img class="craft-fav-img" src="' + imgSrc + '" alt="' + escapeHtml(fav.name) + '" decoding="async" />' +
            '</div>' +
          '</div>'
        );
      })
      .join("");

    var favDotsHtml = CRAFT_FAVOURITES
      .map(function (fav, idx) {
        return '<span class="craft-fav-dot' + (idx === 0 ? " is-active" : "") + '" data-dot-idx="' + idx + '"></span>';
      })
      .join("");

    var toolkitCats = [
      { key: "DESIGN", label: "Design" },
      { key: "CODE", label: "Code" },
      { key: "BUILD WITH AI", label: "Build with AI" },
      { key: "THINK WITH AI", label: "Think with AI" }
    ];

    var toolkitTabsHtml = toolkitCats
      .map(function (c, i) {
        return (
          '<button type="button" role="tab" class="craft-tk-tab' + (i === 0 ? " is-active" : "") + '" id="craft-tk-tab-' + i + '" data-tk-cat="' + escapeHtml(c.key) + '" aria-selected="' + (i === 0 ? "true" : "false") + '" aria-controls="craft-tk-panel">' +
            escapeHtml(c.label) +
          '</button>'
        );
      })
      .join("");

    appRoot.innerHTML =
      '<section class="craft-bento-wrap" aria-label="Kanika Studio Bento">' +
        '<a class="case-back-link craft-back-link" href="#/">← Back to Portfolio</a>' +
        '<div class="craft-bento-board craft-bento-redesign">' +
          '<!-- 1. Left Full-Height Interactive Drops Deck (~60% width) -->' +
          '<section class="craft-tile craft-tile--drops" id="craft-mindmap-tile" aria-label="Interactive creative collection">' +
            '<div class="craft-drops-head">' +
              '<span class="craft-drops-eyebrow"><span style="color:var(--color-primary);" aria-hidden="true">✸</span> Studio</span>' +
              '<h2 class="craft-drops-title">Behind the work.<br/>Moments in progress.</h2>' +
              '<div class="craft-drops-actions">' +
                '<a class="craft-drops-btn craft-drops-btn--primary" href="#sec-projects" data-anchor="sec-projects">Explore work</a>' +
              '</div>' +
            '</div>' +
            '<div class="craft-arc-stage" id="craft-arc-stage" aria-label="Interactive arched project showcase">' +
              '<div class="craft-arc-track" id="craft-arc-track">' +
                [
                  { video: "assets/craft-linkedin-error.mp4", label: "LinkedIn Error Page", tag: "Motion", href: "#/bts" },
                  { video: "assets/craft-blue-swirl.mp4", label: "Blue Swirl", tag: "Motion", href: "#/bts" },
                  { src: "assets/bts-drawing-to-canva.jpg", label: "Drawing to Canva", tag: "2024", href: "#/bts" },
                  { src: "assets/bts-learning-1.jpg", label: "Learning the Craft", tag: "2025", href: "#/bts" },
                  { src: "assets/bts-field-2.jpg", label: "User Research", tag: "2026", href: "#/bts" },
                  { src: "assets/bts-now-next-book.jpg", label: "Design Decisions", tag: "Ongoing", href: "#/bts" },
                  { src: "assets/bts-now-next-ipad.jpg", label: "AI Exploration", tag: "Ongoing", href: "#/bts" }
                ].map(function (it, idx) {
                  var mediaHtml = it.video
                    ? '<video src="' + escapeHtml(it.video) + '" autoplay loop muted playsinline preload="metadata"></video>'
                    : '<img src="' + escapeHtml(it.src) + '" alt="' + escapeHtml(it.label) + '" draggable="false" />';
                  return (
                    '<a class="craft-arc-card" href="' + escapeHtml(it.href) + '" data-arc-idx="' + idx + '">' +
                      mediaHtml +
                      '<span class="craft-arc-pill"><span class="craft-pan-tag">' + escapeHtml(it.tag) + '</span> ' + escapeHtml(it.label) + '</span>' +
                    '</a>'
                  );
                }).join("") +
              '</div>' +
            '</div>' +
          '</section>' +

          '<!-- 2. Top Right Row: Favourite Things + On Repeat -->' +
          '<div class="craft-right-top">' +
            '<section class="craft-tile craft-tile--favs" id="craft-favs-tile" aria-label="Favourite things">' +
              '<div class="craft-fav-head">' +
                '<span class="craft-fav-heading">Favourite things <span class="craft-fav-star" aria-hidden="true">✸</span></span>' +
                '<button type="button" class="craft-fav-next" id="craft-fav-next" aria-label="Next favourite">Next →</button>' +
              '</div>' +
              '<button type="button" class="craft-fav-stack" id="craft-fav-stack" aria-label="Favourite things photo stack, click for next">' +
                favCardsHtml +
              '</button>' +
              '<div class="craft-fav-meta">' +
                '<strong class="craft-fav-name" id="craft-fav-name">' + escapeHtml(CRAFT_FAVOURITES[0].name) + '</strong>' +
                '<p class="craft-fav-caption" id="craft-fav-caption" aria-live="polite">' + escapeHtml(CRAFT_FAVOURITES[0].caption) + '</p>' +
                '<div class="craft-fav-dots" id="craft-fav-dots" aria-hidden="true">' + favDotsHtml + '</div>' +
              '</div>' +
            '</section>' +

            '<section class="craft-tile craft-tile--vinyl" id="craft-vinyl-tile" tabindex="0" aria-label="On repeat vinyl music player">' +
              '<div class="craft-vinyl-head">' +
                '<span class="craft-vinyl-heading">On repeat <span class="craft-vinyl-star" aria-hidden="true">✸</span></span>' +
                '<span class="craft-vinyl-head-right">' +
                  '<span class="craft-vinyl-count" id="craft-vinyl-count">01 / ' + String(CRAFT_PLAYLIST.length).padStart(2, "0") + '</span>' +
                  '<a class="craft-vinyl-apple-icon" href="' + escapeHtml(APPLE_MUSIC_PLAYLIST_URL) + '" target="_blank" rel="noopener" aria-label="Open full playlist on Apple Music" title="Apple Music">↗</a>' +
                '</span>' +
              '</div>' +
              '<div class="craft-vinyl-tall-body">' +
                '<div class="craft-vinyl-stage">' +
                  '<button type="button" class="craft-vinyl-disc-btn" id="craft-vinyl-disc-btn" aria-label="Play or pause current track">' +
                    '<span class="craft-vinyl-disc" id="craft-vinyl-disc">' +
                      '<span class="craft-vinyl-sheen" aria-hidden="true"></span>' +
                      '<span class="craft-vinyl-label">' +
                        '<img class="craft-vinyl-cover" id="craft-vinyl-cover" src="' + renderVinylCoverPlaceholderSvg(CRAFT_PLAYLIST[0], 0) + '" alt="' + escapeHtml(CRAFT_PLAYLIST[0].title) + '" />' +
                      '</span>' +
                      '<span class="craft-vinyl-hole" aria-hidden="true"></span>' +
                    '</span>' +
                  '</button>' +
                  '<span class="craft-vinyl-arm" id="craft-vinyl-arm" aria-hidden="true">' +
                    '<span class="craft-vinyl-arm-pivot"></span>' +
                    '<span class="craft-vinyl-arm-rod"></span>' +
                    '<span class="craft-vinyl-arm-head"></span>' +
                  '</span>' +
                '</div>' +
                '<div class="craft-vinyl-meta">' +
                  '<strong class="craft-vinyl-title" id="craft-vinyl-title">' + escapeHtml(CRAFT_PLAYLIST[0].title) + '</strong>' +
                  '<span class="craft-vinyl-artist" id="craft-vinyl-artist">' + escapeHtml(CRAFT_PLAYLIST[0].artist) + '</span>' +
                '</div>' +
                '<input type="range" class="craft-vinyl-progress" id="craft-vinyl-progress" min="0" max="100" value="0" step="0.5" aria-label="Track progress" />' +
                '<div class="craft-vinyl-controls">' +
                  '<button type="button" class="craft-vinyl-btn craft-vinyl-btn--play" id="craft-vinyl-play" aria-label="Play">▶</button>' +
                  '<button type="button" class="craft-vinyl-btn" id="craft-vinyl-next" aria-label="Next track">Next →</button>' +
                '</div>' +
              '</div>' +
              '<div class="craft-yt-hidden" id="craft-yt-player" aria-hidden="true"></div>' +
            '</section>' +
          '</div>' +

          '<!-- 3. Bottom Right: The Toolkit Tile -->' +
          '<section class="craft-tile craft-tile--toolkit" id="craft-toolkit-tile" aria-labelledby="craft-toolkit-heading">' +
            '<header class="craft-toolkit-head">' +
              '<h2 class="craft-toolkit-title" id="craft-toolkit-heading">The <span style="color:var(--color-primary);">toolkit</span> <span class="bts-events-star" aria-hidden="true">✸</span></h2>' +
            '</header>' +
            '<div class="craft-tk-tabs" role="tablist" aria-label="Toolkit categories" id="craft-tk-tabs">' + toolkitTabsHtml + '</div>' +
            '<div class="craft-tk-panel" role="tabpanel" id="craft-tk-panel" aria-labelledby="craft-tk-tab-0"></div>' +
            '<div class="craft-tk-caption-bar" id="craft-tk-caption-bar" aria-live="polite">' +
              '<span class="craft-tk-cap-name" id="craft-tk-cap-name"></span>' +
              '<span class="craft-tk-cap-text" id="craft-tk-cap-text"></span>' +
            '</div>' +
          '</section>' +
        '</div>' +
      '</section>';

    
    function drawMindmapLines() {
      var card = document.getElementById("craft-mindmap-tile");
      var svg = document.getElementById("craft-mindmap-svg");
      var person = document.getElementById("craft-mindmap-person");
      if (!card || !svg || !person) return;
      var cr = card.getBoundingClientRect();
      if (!cr.width || !cr.height) return;
      var pr = person.getBoundingClientRect();
      var hx = pr.left - cr.left + pr.width * 0.5;
      var hy = pr.top - cr.top + pr.height * 0.14;
      var thumbs = card.querySelectorAll(".craft-mm-thumb");
      var paths = "";
      thumbs.forEach(function (t) {
        var tr = t.getBoundingClientRect();
        var tx = tr.left - cr.left + tr.width * 0.5;
        var ty = tr.top - cr.top + tr.height * 0.5;
        var c1x = hx;
        var c1y = hy - Math.max(40, (hy - ty) * 0.65);
        var c2x = tx + (hx - tx) * 0.35;
        var c2y = ty + Math.max(24, (hy - ty) * 0.35);
        paths += '<path d="M ' + hx.toFixed(1) + ' ' + hy.toFixed(1) + ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' + tx.toFixed(1) + ' ' + ty.toFixed(1) + '"/>';
      });
      svg.innerHTML = paths;
    }
    window.requestAnimationFrame(drawMindmapLines);
    setTimeout(drawMindmapLines, 180);
    window.addEventListener("resize", drawMindmapLines);
    (function initArcShowcase() {
      var stage = document.getElementById("craft-arc-stage");
      if (!stage) return;
      var cards = Array.prototype.slice.call(stage.querySelectorAll(".craft-arc-card"));
      if (!cards.length) return;
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var pos = 0;
      var targetPos = 0;
      var paused = false;
      var dragX = null;
      var dragMoved = 0;
      var n = cards.length;

      function layout() {
        var w = stage.clientWidth || 560;
        var spacing = Math.max(96, Math.min(138, w * 0.21));
        for (var i = 0; i < n; i++) {
          var raw = ((i - pos) % n + n) % n;
          if (raw > n / 2) raw -= n;
          var abs = Math.abs(raw);
          var x = raw * spacing;
          var y = raw * raw * 15;
          var rot = raw * 9.5;
          var scale = Math.max(0.82, 1 - abs * 0.045);
          var z = Math.round(20 - abs * 2);
          var op = abs > 3.1 ? 0 : 1;
          cards[i].style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) translate(-50%,-50%) rotate(" + rot.toFixed(2) + "deg) scale(" + scale.toFixed(3) + ")";
          cards[i].style.zIndex = String(z);
          cards[i].style.opacity = String(op);
          cards[i].classList.toggle("is-center", abs < 0.45);
        }
      }

      var last = performance.now();
      function tick(now) {
        var dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (!paused && dragX === null && !reduceMotion) {
          targetPos += dt * 0.28;
        }
        pos += (targetPos - pos) * 0.12;
        layout();
        if (!document.hidden) window.requestAnimationFrame(tick);
      }

      stage.addEventListener("pointerenter", function () { paused = true; });
      stage.addEventListener("pointerleave", function () { paused = false; dragX = null; });
      stage.addEventListener("pointerdown", function (e) {
        dragX = e.clientX;
        dragMoved = 0;
      });
      window.addEventListener("pointermove", function (e) {
        if (dragX === null) return;
        var dx = e.clientX - dragX;
        dragX = e.clientX;
        dragMoved += Math.abs(dx);
        targetPos -= dx / 120;
      });
      window.addEventListener("pointerup", function () { dragX = null; });
      stage.addEventListener("wheel", function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          targetPos += e.deltaX / 180;
        }
      }, { passive: false });

      cards.forEach(function (card, idx) {
        card.addEventListener("click", function (e) {
          if (dragMoved > 8) { e.preventDefault(); return; }
          var raw = ((idx - pos) % n + n) % n;
          if (raw > n / 2) raw -= n;
          if (Math.abs(raw) > 0.45) {
            e.preventDefault();
            targetPos += raw;
          }
        });
      });

      layout();
      window.requestAnimationFrame(tick);
    })();
    var clockEl = document.getElementById("craft-clock-time");
    var dateEl = document.getElementById("craft-clock-date");
    var clockTimer = window.setInterval(function () {
      var d = new Date();
      if (clockEl) clockEl.textContent = formatClock(d);
      if (dateEl) dateEl.textContent = d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
    }, 15000);

    var favTile = document.getElementById("craft-favs-tile");
    var favStack = document.getElementById("craft-fav-stack");
    var favNextBtn = document.getElementById("craft-fav-next");
    var favNameEl = document.getElementById("craft-fav-name");
    var favCapEl = document.getElementById("craft-fav-caption");
    var favDotsEl = document.getElementById("craft-fav-dots");
    var favTimer = null;
    var favSwipeTimer = null;

    if (favTile && favStack && favNameEl && favCapEl) {
      var reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      var favCards = Array.prototype.slice.call(favStack.querySelectorAll(".craft-fav-card"));
      var favDots = favDotsEl ? Array.prototype.slice.call(favDotsEl.querySelectorAll(".craft-fav-dot")) : [];
      var favIdx = 0;
      var favTotal = CRAFT_FAVOURITES.length;
      var isFavPaused = false;
      var isFavSwiping = false;

      function syncFavState() {
        var cur = CRAFT_FAVOURITES[favIdx];
        favNameEl.textContent = cur.name;
        favCapEl.textContent = cur.caption;
        favCards.forEach(function (card, i) {
          var relPos = (i - favIdx + favTotal) % favTotal;
          card.setAttribute("data-pos", String(relPos));
        });
        favDots.forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === favIdx);
        });
      }

      function stepFavourite(delta) {
        if (isFavSwiping) return;
        var nextIdx = (favIdx + delta + favTotal) % favTotal;
        if (reduceMotionQuery.matches) {
          favIdx = nextIdx;
          syncFavState();
          return;
        }
        var topCard = favCards[favIdx];
        if (!topCard) {
          favIdx = nextIdx;
          syncFavState();
          return;
        }
        isFavSwiping = true;
        topCard.classList.add("is-swiping");
        favSwipeTimer = window.setTimeout(function () {
          topCard.classList.remove("is-swiping");
          favIdx = nextIdx;
          syncFavState();
          isFavSwiping = false;
        }, 210);
      }

      function resetFavAutoCycle() {
        if (favTimer) {
          window.clearInterval(favTimer);
          favTimer = null;
        }
        if (reduceMotionQuery.matches || isFavPaused) return;
        favTimer = window.setInterval(function () {
          stepFavourite(1);
        }, 4000);
      }

      favStack.addEventListener("click", function () {
        stepFavourite(1);
        resetFavAutoCycle();
      });

      if (favNextBtn) {
        favNextBtn.addEventListener("click", function () {
          stepFavourite(1);
          resetFavAutoCycle();
        });
      }

      favTile.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          stepFavourite(1);
          resetFavAutoCycle();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepFavourite(-1);
          resetFavAutoCycle();
        }
      });

      favTile.addEventListener("mouseenter", function () {
        isFavPaused = true;
        resetFavAutoCycle();
      });
      favTile.addEventListener("mouseleave", function () {
        isFavPaused = false;
        resetFavAutoCycle();
      });
      favTile.addEventListener("focusin", function () {
        isFavPaused = true;
        resetFavAutoCycle();
      });
      favTile.addEventListener("focusout", function (e) {
        if (!favTile.contains(e.relatedTarget)) {
          isFavPaused = false;
          resetFavAutoCycle();
        }
      });

      resetFavAutoCycle();
    }

    var teaserBtn = document.getElementById("craft-daily-teaser");
    var toolkitTile = document.getElementById("craft-toolkit-tile");
    if (teaserBtn && toolkitTile) {
      teaserBtn.addEventListener("click", function () {
        toolkitTile.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    var tkTile = document.getElementById("craft-toolkit-tile");
    var tkTabsWrap = document.getElementById("craft-tk-tabs");
    var tkPanel = document.getElementById("craft-tk-panel");
    var tkCapName = document.getElementById("craft-tk-cap-name");
    var tkCapText = document.getElementById("craft-tk-cap-text");
    var tkAutoTimer = null;

    if (tkTile && tkTabsWrap && tkPanel && tkCapName && tkCapText) {
      var tkReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      var tkTabs = Array.prototype.slice.call(tkTabsWrap.querySelectorAll(".craft-tk-tab"));
      var tkCatIdx = 0;
      var tkAutoStopped = false;
      var tkAutoPaused = false;

      function setTkCaption(tool) {
        if (!tool) return;
        tkCapName.textContent = tool.name.toUpperCase();
        tkCapText.textContent = tool.caption;
      }

      function renderTkCategory(catIdx, animate) {
        tkCatIdx = catIdx;
        var catObj = toolkitCats[catIdx];
        if (!catObj) return;
        tkTabs.forEach(function (t, i) {
          var active = i === catIdx;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        tkPanel.setAttribute("aria-labelledby", "craft-tk-tab-" + catIdx);
        var items = CRAFT_TOOLKIT.filter(function (item) { return item.category === catObj.key; });

        function applyItems() {
          tkPanel.innerHTML = items
            .map(function (item, idx) {
              return (
                '<button type="button" class="craft-tk-item" data-tk-item="' + idx + '" aria-label="' + escapeHtml(item.name) + ': ' + escapeHtml(item.caption) + '">' +
                  '<span class="craft-tk-name">' + escapeHtml(item.name) + '</span>' +
                '</button>'
              );
            })
            .join("");
          setTkCaption(items[0]);
          Array.prototype.slice.call(tkPanel.querySelectorAll(".craft-tk-item")).forEach(function (btn, idx) {
            var tool = items[idx];
            btn.addEventListener("mouseenter", function () { setTkCaption(tool); });
            btn.addEventListener("focus", function () { setTkCaption(tool); });
            btn.addEventListener("click", function () { setTkCaption(tool); });
          });
        }

        if (animate && !tkReduceMotion.matches) {
          tkPanel.classList.add("is-fading");
          window.setTimeout(function () {
            applyItems();
            tkPanel.classList.remove("is-fading");
          }, 120);
        } else {
          applyItems();
        }
      }

      function restartTkAuto() {
        if (tkAutoTimer) {
          window.clearInterval(tkAutoTimer);
          tkAutoTimer = null;
        }
        if (tkAutoStopped || tkAutoPaused || tkReduceMotion.matches) return;
        tkAutoTimer = window.setInterval(function () {
          renderTkCategory((tkCatIdx + 1) % toolkitCats.length, true);
        }, 6000);
      }

      tkTabs.forEach(function (tab, i) {
        tab.addEventListener("click", function () {
          tkAutoStopped = true;
          restartTkAuto();
          renderTkCategory(i, true);
        });
      });

      tkTile.addEventListener("mouseenter", function () { tkAutoPaused = true; restartTkAuto(); });
      tkTile.addEventListener("mouseleave", function () { tkAutoPaused = false; restartTkAuto(); });
      tkTile.addEventListener("focusin", function () { tkAutoPaused = true; restartTkAuto(); });
      tkTile.addEventListener("focusout", function (e) {
        if (!tkTile.contains(e.relatedTarget)) {
          tkAutoPaused = false;
          restartTkAuto();
        }
      });

      renderTkCategory(0, false);
      restartTkAuto();
    }

    var matchGrid = document.getElementById("craft-match-grid");
    var matchMovesEl = document.getElementById("craft-match-moves");
    var matchBestEl = document.getElementById("craft-match-best");
    var matchCapEl = document.getElementById("craft-match-caption");
    var matchWinEl = document.getElementById("craft-match-win");
    var matchWinText = document.getElementById("craft-match-win-text");
    var matchAgainBtn = document.getElementById("craft-match-again");
    var matchFlipTimer = null;
    var matchCapTimer = null;

    if (matchGrid && matchMovesEl && matchBestEl) {
      var BEST_KEY = "kanika-studio-match-best";
      function readBest() {
        try {
          var v = window.localStorage.getItem(BEST_KEY);
          var n = v ? parseInt(v, 10) : NaN;
          return isFinite(n) && n > 0 ? n : null;
        } catch (err) {
          return null;
        }
      }
      function writeBest(val) {
        try {
          window.localStorage.setItem(BEST_KEY, String(val));
        } catch (err) {
          /* ignore storage errors */
        }
      }

      var bestMoves = readBest();
      var moves = 0;
      var matchedCount = 0;
      var firstCard = null;
      var secondCard = null;
      var isLocked = false;
      var deck = [];

      function updateBestLabel() {
        matchBestEl.textContent = "Best: " + (bestMoves !== null ? bestMoves : "–");
      }

      function shuffle(arr) {
        var copy = arr.slice();
        for (var i = copy.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        return copy;
      }

      function showMatchCaption(text) {
        if (!matchCapEl) return;
        if (matchCapTimer) window.clearTimeout(matchCapTimer);
        matchCapEl.textContent = text;
        matchCapEl.classList.add("is-visible");
        matchCapTimer = window.setTimeout(function () {
          matchCapEl.textContent = "";
          matchCapEl.classList.remove("is-visible");
        }, 2000);
      }

      function resetMatchGame() {
        if (matchFlipTimer) window.clearTimeout(matchFlipTimer);
        if (matchCapTimer) window.clearTimeout(matchCapTimer);
        moves = 0;
        matchedCount = 0;
        firstCard = null;
        secondCard = null;
        isLocked = false;
        matchMovesEl.textContent = "Moves: 0";
        updateBestLabel();
        if (matchCapEl) {
          matchCapEl.textContent = "";
          matchCapEl.classList.remove("is-visible");
        }
        if (matchWinEl) matchWinEl.classList.add("hidden");

        deck = shuffle(CRAFT_MATCH_TOOLS.concat(CRAFT_MATCH_TOOLS));
        matchGrid.innerHTML = deck
          .map(function (tool, idx) {
            var delay = ((idx * 0.27) % 2.4).toFixed(2);
            return (
              '<button type="button" class="craft-match-card" data-card-idx="' + idx + '" data-tool-name="' + escapeHtml(tool.name) + '" style="--jiggle-delay:-' + delay + 's" aria-label="Card, face down">' +
                '<span class="craft-match-card-inner">' +
                  '<span class="craft-match-face craft-match-face--back" aria-hidden="true">✸</span>' +
                  '<span class="craft-match-face craft-match-face--front" aria-hidden="true">' +
                    '<span class="craft-match-icon">' + tool.icon + '</span>' +
                    '<span class="craft-match-name">' + escapeHtml(tool.name) + '</span>' +
                  '</span>' +
                '</span>' +
              '</button>'
            );
          })
          .join("");

        var cardBtns = Array.prototype.slice.call(matchGrid.querySelectorAll(".craft-match-card"));
        cardBtns.forEach(function (btn) {
          btn.addEventListener("click", function () {
            if (isLocked) return;
            if (btn.classList.contains("is-flipped") || btn.classList.contains("is-matched")) return;

            var idx = Number(btn.getAttribute("data-card-idx"));
            var tool = deck[idx];
            btn.classList.add("is-flipped");
            btn.setAttribute("aria-label", tool.name + ", face up");

            if (!firstCard) {
              firstCard = { btn: btn, tool: tool };
              return;
            }

            secondCard = { btn: btn, tool: tool };
            isLocked = true;
            moves += 1;
            matchMovesEl.textContent = "Moves: " + moves;

            if (firstCard.tool.name === secondCard.tool.name) {
              firstCard.btn.classList.add("is-matched");
              secondCard.btn.classList.add("is-matched");
              firstCard.btn.setAttribute("aria-label", firstCard.tool.name + ", matched");
              secondCard.btn.setAttribute("aria-label", secondCard.tool.name + ", matched");
              showMatchCaption(firstCard.tool.caption);
              matchedCount += 1;
              firstCard = null;
              secondCard = null;
              isLocked = false;

              if (matchedCount === CRAFT_MATCH_TOOLS.length) {
                if (bestMoves === null || moves < bestMoves) {
                  bestMoves = moves;
                  writeBest(bestMoves);
                  updateBestLabel();
                }
                if (matchWinText) {
                  matchWinText.innerHTML = 'Done in ' + moves + ' moves <span class="craft-match-star" aria-hidden="true">✸</span>';
                }
                if (matchWinEl) matchWinEl.classList.remove("hidden");
              }
            } else {
              var c1 = firstCard.btn;
              var c2 = secondCard.btn;
              matchFlipTimer = window.setTimeout(function () {
                c1.classList.remove("is-flipped");
                c2.classList.remove("is-flipped");
                c1.setAttribute("aria-label", "Card, face down");
                c2.setAttribute("aria-label", "Card, face down");
                firstCard = null;
                secondCard = null;
                isLocked = false;
              }, 800);
            }
          });
        });
      }

      if (matchAgainBtn) {
        matchAgainBtn.addEventListener("click", resetMatchGame);
      }

      resetMatchGame();
    }

    var chdTile = document.getElementById("craft-chd-tile");
    var chdClockEl = document.getElementById("craft-chd-clock");
    var chdDateEl = document.getElementById("craft-chd-date");
    var chdGreetingEl = document.getElementById("craft-chd-greeting");
    var chdWeatherEl = document.getElementById("craft-chd-weather");
    var chdUnitBtn = document.getElementById("craft-chd-unit");
    var chdFlipBtn = document.getElementById("craft-chd-flip");
    var chdUnflipBtn = document.getElementById("craft-chd-unflip");
    var chdBackFace = document.getElementById("craft-chd-back");
    var chdNextBtn = document.getElementById("craft-chd-next");
    var chdSpotImg = document.getElementById("craft-chd-spot-img");
    var chdSpotName = document.getElementById("craft-chd-spot-name");
    var chdSpotCap = document.getElementById("craft-chd-spot-cap");
    var chdDotsEl = document.getElementById("craft-chd-dots");
    var chdBackName = document.getElementById("craft-chd-back-name");
    var chdBackArea = document.getElementById("craft-chd-back-area");
    var chdBackWhy = document.getElementById("craft-chd-back-why");
    var chdBackOrder = document.getElementById("craft-chd-back-order");
    var chdMapsLink = document.getElementById("craft-chd-maps");
    var chdClockTimer = null;
    var chdWeatherTimer = null;
    var chdSwipeTimer = null;

    if (chdTile && chdClockEl && chdDateEl) {
      var UNIT_KEY = "kanika-chd-temp-unit";
      var tempUnit = "C";
      try {
        var savedUnit = window.localStorage.getItem(UNIT_KEY);
        if (savedUnit === "F" || savedUnit === "C") tempUnit = savedUnit;
      } catch (err) { /* ignore storage errors */ }

      var lastTempC = null;
      var lastWmoCode = null;
      var weatherFailed = false;
      var spotIdx = 0;
      var chdReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

      var timeFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
      var dateFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
        day: "numeric",
        month: "short"
      });
      var hourFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        hour12: false
      });

      function updateChdClock() {
        var dNow = new Date();
        chdClockEl.textContent = timeFmt.format(dNow);
        chdDateEl.textContent = dateFmt.format(dNow);
        var hr = parseInt(hourFmt.format(dNow), 10);
        var mood = "mood-night";
        var greet = "Raat ka design shift.";
        if (hr >= 5 && hr < 11) {
          mood = "mood-morning";
          greet = "Subah ho gayi. Coffee time.";
        } else if (hr >= 11 && hr < 17) {
          mood = "mood-afternoon";
          greet = "Dopahar hai. Keep designing.";
        } else if (hr >= 17 && hr < 21) {
          mood = "mood-evening";
          greet = "Shaam ki chai, ya coffee?";
        }
        chdTile.classList.remove("mood-morning", "mood-afternoon", "mood-evening", "mood-night");
        chdTile.classList.add(mood);
        if (chdGreetingEl) chdGreetingEl.textContent = greet;
      }

      function renderChdWeather() {
        if (!chdWeatherEl) return;
        if (chdUnitBtn) {
          chdUnitBtn.textContent = tempUnit === "C" ? "°C / °F" : "°F / °C";
          chdUnitBtn.setAttribute("aria-pressed", tempUnit === "F" ? "true" : "false");
        }
        if (weatherFailed) {
          chdWeatherEl.textContent = "Weather unavailable";
          return;
        }
        if (lastTempC === null) {
          chdWeatherEl.textContent = "Loading…";
          return;
        }
        var shownTemp = tempUnit === "F"
          ? Math.round((lastTempC * 9) / 5 + 32) + "°F"
          : Math.round(lastTempC) + "°C";
        var info = mapWmoWeather(lastWmoCode);
        chdWeatherEl.innerHTML =
          '<span class="craft-chd-w-icon" aria-hidden="true">' + info.icon + '</span>' +
          '<strong>' + shownTemp + '</strong> ' +
          '<span>' + escapeHtml(info.label) + '</span>';
      }

      function fetchChdWeather() {
        if (typeof window.fetch !== "function") {
          weatherFailed = true;
          renderChdWeather();
          return;
        }
        window.fetch("https://api.open-meteo.com/v1/forecast?latitude=30.7333&longitude=76.7794&current_weather=true")
          .then(function (res) {
            if (!res.ok) throw new Error("Weather fetch failed");
            return res.json();
          })
          .then(function (data) {
            if (!data || !data.current_weather || typeof data.current_weather.temperature !== "number") {
              throw new Error("Invalid weather payload");
            }
            weatherFailed = false;
            lastTempC = data.current_weather.temperature;
            lastWmoCode = data.current_weather.weathercode;
            renderChdWeather();
          })
          .catch(function () {
            weatherFailed = true;
            renderChdWeather();
          });
      }

      function renderSpot(idx, animate) {
        var spot = CRAFT_COFFEE_SPOTS[idx];
        if (!spot) return;
        var src = spot.image && spot.image.trim() ? spot.image.trim() : renderChdSpotPlaceholderSvg(spot, idx);
        function applySpot() {
          if (chdSpotImg) {
            chdSpotImg.src = src;
            chdSpotImg.alt = spot.name;
          }
          if (chdSpotName) chdSpotName.textContent = spot.name;
          if (chdSpotCap) chdSpotCap.textContent = spot.caption;
          if (chdBackName) chdBackName.textContent = spot.name;
          if (chdBackArea) chdBackArea.textContent = spot.area;
          if (chdBackWhy) chdBackWhy.textContent = spot.why;
          if (chdBackOrder) chdBackOrder.textContent = spot.order;
          if (chdMapsLink) {
            chdMapsLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(spot.mapsQuery || (spot.name + " " + spot.area));
          }
          if (chdDotsEl) {
            Array.prototype.slice.call(chdDotsEl.querySelectorAll(".craft-chd-dot")).forEach(function (d, i) {
              d.classList.toggle("is-active", i === idx);
            });
          }
        }
        if (animate && !chdReduceMotion.matches && chdFlipBtn) {
          chdFlipBtn.classList.add("is-swiping");
          if (chdSwipeTimer) window.clearTimeout(chdSwipeTimer);
          chdSwipeTimer = window.setTimeout(function () {
            applySpot();
            chdFlipBtn.classList.remove("is-swiping");
          }, 160);
        } else {
          applySpot();
        }
      }

      if (chdUnitBtn) {
        chdUnitBtn.addEventListener("click", function () {
          tempUnit = tempUnit === "C" ? "F" : "C";
          try {
            window.localStorage.setItem(UNIT_KEY, tempUnit);
          } catch (err) { /* ignore storage errors */ }
          renderChdWeather();
        });
      }

      if (chdFlipBtn) {
        chdFlipBtn.addEventListener("click", function () {
          chdTile.classList.add("is-flipped");
          if (chdBackFace) chdBackFace.setAttribute("aria-hidden", "false");
          if (chdUnflipBtn) chdUnflipBtn.focus();
        });
      }

      if (chdUnflipBtn) {
        chdUnflipBtn.addEventListener("click", function () {
          chdTile.classList.remove("is-flipped");
          if (chdBackFace) chdBackFace.setAttribute("aria-hidden", "true");
          if (chdFlipBtn) chdFlipBtn.focus();
        });
      }

      if (chdNextBtn) {
        chdNextBtn.addEventListener("click", function () {
          spotIdx = (spotIdx + 1) % CRAFT_COFFEE_SPOTS.length;
          renderSpot(spotIdx, true);
        });
      }

      updateChdClock();
      renderChdWeather();
      fetchChdWeather();
      chdClockTimer = window.setInterval(updateChdClock, 1000);
      chdWeatherTimer = window.setInterval(fetchChdWeather, 900000);
    }

    var vinylTile = document.getElementById("craft-vinyl-tile");
    var vinylDiscBtn = document.getElementById("craft-vinyl-disc-btn");
    var vinylCountEl = document.getElementById("craft-vinyl-count");
    var vinylCoverEl = document.getElementById("craft-vinyl-cover");
    var vinylTitleEl = document.getElementById("craft-vinyl-title");
    var vinylArtistEl = document.getElementById("craft-vinyl-artist");
    var vinylProgressEl = document.getElementById("craft-vinyl-progress");
    var vinylPrevBtn = document.getElementById("craft-vinyl-prev");
    var vinylPlayBtn = document.getElementById("craft-vinyl-play");
    var vinylNextBtn = document.getElementById("craft-vinyl-next");
    var vinylThumbsEl = document.getElementById("craft-vinyl-thumbs");
    var vinylProgTimer = null;

    if (vinylTile && vinylPlayBtn && vinylCoverEl && vinylTitleEl && vinylArtistEl) {
      var vIdx = 0;
      var vPlaying = false;
      var ytPlayer = null;
      var ytLoading = false;
      var ytReady = false;
      var vErrorStreak = 0;
      var htmlAudio = new Audio();
      htmlAudio.preload = "none";
      htmlAudio.addEventListener("timeupdate", function () {
        if (htmlAudio.duration && isFinite(htmlAudio.duration)) {
          updateProgressVisual((htmlAudio.currentTime / htmlAudio.duration) * 100);
        }
      });
      htmlAudio.addEventListener("ended", function () {
        vIdx = (vIdx + 1) % CRAFT_PLAYLIST.length;
        updateProgressVisual(0);
        syncVinylUI();
        playCurrentYouTube();
      });

      function getTrackCover(track, i) {
        return track.cover && track.cover.trim() ? track.cover.trim() : renderVinylCoverPlaceholderSvg(track, i);
      }

      function syncVinylUI() {
        var tr = CRAFT_PLAYLIST[vIdx];
        if (vinylCountEl) {
          vinylCountEl.textContent = String(vIdx + 1).padStart(2, "0") + " / " + String(CRAFT_PLAYLIST.length).padStart(2, "0");
        }
        vinylCoverEl.classList.add("is-fading");
        window.setTimeout(function () {
          vinylCoverEl.src = getTrackCover(tr, vIdx);
          vinylCoverEl.alt = tr.title;
          vinylCoverEl.classList.remove("is-fading");
        }, 90);
        vinylTitleEl.textContent = tr.title;
        vinylArtistEl.textContent = tr.artist;
        vinylTile.classList.toggle("is-playing", vPlaying);
        vinylPlayBtn.textContent = vPlaying ? "⏸" : "▶";
        vinylPlayBtn.setAttribute("aria-label", vPlaying ? "Pause" : "Play");
        if (vinylThumbsEl) {
          Array.prototype.slice.call(vinylThumbsEl.querySelectorAll(".craft-vinyl-thumb")).forEach(function (b, i) {
            b.classList.toggle("is-active", i === vIdx);
          });
        }
      }

      function updateProgressVisual(pct) {
        if (!vinylProgressEl) return;
        var clamped = Math.max(0, Math.min(100, pct));
        vinylProgressEl.value = String(clamped);
        vinylProgressEl.style.setProperty("--prog", clamped + "%");
      }

      function loadYouTubeApi(onReady) {
        if (window.YT && window.YT.Player) {
          onReady();
          return;
        }
        if (ytLoading) return;
        ytLoading = true;
        var prevCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = function () {
          if (typeof prevCallback === "function") prevCallback();
          onReady();
        };
        var tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.head.appendChild(tag);
      }

      function playCurrentYouTube() {
        var tr = CRAFT_PLAYLIST[vIdx];
        if (!tr) return;
        if (tr.previewUrl) {
          if (htmlAudio.src !== tr.previewUrl) htmlAudio.src = tr.previewUrl;
          htmlAudio.play().catch(function () {});
          return;
        }
        if (!tr.youtubeId) {
          return;
        }
        if (!ytReady) {
          loadYouTubeApi(function () {
            if (ytPlayer) return;
            var host = document.getElementById("craft-yt-player");
            if (!host) return;
            ytPlayer = new window.YT.Player(host, {
              height: "1",
              width: "1",
              videoId: tr.youtubeId,
              playerVars: { autoplay: 1, controls: 0, modestbranding: 1, rel: 0 },
              events: {
                onReady: function () {
                  ytReady = true;
                  if (vPlaying && typeof ytPlayer.playVideo === "function") ytPlayer.playVideo();
                },
                onStateChange: function (e) {
                  if (e.data === 0) {
                    vErrorStreak = 0;
                    stepTrack(1, true);
                  } else if (e.data === 1) {
                    vErrorStreak = 0;
                  }
                },
                onError: function () {
                  vErrorStreak += 1;
                  if (vErrorStreak < CRAFT_PLAYLIST.length) {
                    stepTrack(1, vPlaying);
                  }
                }
              }
            });
          });
          return;
        }
        if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
          ytPlayer.loadVideoById(tr.youtubeId);
          if (vPlaying && typeof ytPlayer.playVideo === "function") ytPlayer.playVideo();
        }
      }

      function togglePlay() {
        vPlaying = !vPlaying;
        syncVinylUI();
        if (vPlaying) {
          if (ytReady && ytPlayer && typeof ytPlayer.playVideo === "function") {
            ytPlayer.playVideo();
          } else {
            playCurrentYouTube();
          }
        } else {
          htmlAudio.pause();
          if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === "function") ytPlayer.pauseVideo();
        }
      }

      function stepTrack(delta, forcePlay) {
        vIdx = (vIdx + delta + CRAFT_PLAYLIST.length) % CRAFT_PLAYLIST.length;
        updateProgressVisual(0);
        if (typeof forcePlay === "boolean") vPlaying = forcePlay;
        syncVinylUI();
        if (vPlaying) {
          playCurrentYouTube();
        }
      }

      vinylPlayBtn.addEventListener("click", togglePlay);
      if (vinylDiscBtn) vinylDiscBtn.addEventListener("click", togglePlay);
      if (vinylPrevBtn) vinylPrevBtn.addEventListener("click", function () { stepTrack(-1); });
      if (vinylNextBtn) vinylNextBtn.addEventListener("click", function () { stepTrack(1); });

      if (vinylThumbsEl) {
        Array.prototype.slice.call(vinylThumbsEl.querySelectorAll(".craft-vinyl-thumb")).forEach(function (thumb) {
          thumb.addEventListener("click", function () {
            vIdx = Number(thumb.getAttribute("data-track-idx"));
            updateProgressVisual(0);
            vPlaying = true;
            syncVinylUI();
            playCurrentYouTube();
          });
        });
      }

      if (vinylProgressEl) {
        vinylProgressEl.addEventListener("input", function () {
          var pct = parseFloat(vinylProgressEl.value) || 0;
          updateProgressVisual(pct);
          if (htmlAudio.duration && isFinite(htmlAudio.duration)) {
            htmlAudio.currentTime = (pct / 100) * htmlAudio.duration;
          }
          if (ytReady && ytPlayer && typeof ytPlayer.getDuration === "function") {
            var dur = ytPlayer.getDuration();
            if (dur > 0) ytPlayer.seekTo((pct / 100) * dur, true);
          }
        });
      }

      vinylTile.addEventListener("keydown", function (e) {
        if (e.code === "Space" && e.target === vinylTile) {
          e.preventDefault();
          togglePlay();
        }
      });

      vinylProgTimer = window.setInterval(function () {
        if (!vPlaying || !ytReady || !ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
        var dur = ytPlayer.getDuration();
        if (dur > 0) {
          updateProgressVisual((ytPlayer.getCurrentTime() / dur) * 100);
        }
      }, 500);

      syncVinylUI();
    }

    activeCraftCleanup = function () {
      if (typeof htmlAudio !== "undefined" && htmlAudio) htmlAudio.pause();
      window.clearInterval(clockTimer);
      if (favTimer) window.clearInterval(favTimer);
      if (favSwipeTimer) window.clearTimeout(favSwipeTimer);
      if (matchFlipTimer) window.clearTimeout(matchFlipTimer);
      if (matchCapTimer) window.clearTimeout(matchCapTimer);
      if (chdClockTimer) window.clearInterval(chdClockTimer);
      if (chdWeatherTimer) window.clearInterval(chdWeatherTimer);
      if (chdSwipeTimer) window.clearTimeout(chdSwipeTimer);
      if (vinylProgTimer) window.clearInterval(vinylProgTimer);
      if (tkAutoTimer) window.clearInterval(tkAutoTimer);
    };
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

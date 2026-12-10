/* ==========================================================================
   Kanika's Portfolio 2026 — Apple/Google Minimal + Pixel-Playful App
   ========================================================================== */

(function () {
  var DATA = window.PORTFOLIO_DATA;
  var STORAGE_PASSES_KEY = "kanika_guestbook_v2";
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

  function renderFooter() {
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
      '</footer>'
    );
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

    var soundtrackHtml = "";
    if (DATA.soundtrack && DATA.soundtrack.tracks && DATA.soundtrack.tracks.length) {
      var firstTrack = DATA.soundtrack.tracks[0];
      var trackPillsHtml = DATA.soundtrack.tracks
        .map(function (t, tIdx) {
          return (
            '<button type="button" class="soundtrack-chip' + (tIdx === 0 ? ' is-active' : '') + '" data-ipod-pick="' + tIdx + '">' +
              '<span class="soundtrack-chip__num">0' + (tIdx + 1) + '</span>' +
              '<span>' + escapeHtml(t.title) + '</span>' +
            '</button>'
          );
        })
        .join("");

      var playlistActionHtml = DATA.soundtrack.playlistUrl
        ? '<a class="ipod-playlist-btn" href="' + escapeHtml(DATA.soundtrack.playlistUrl) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">STEAL MY PLAYLIST ♫</a>'
        : '<button type="button" class="ipod-playlist-btn" id="ipod-steal-btn">STEAL MY PLAYLIST ♫</button>';

      soundtrackHtml =
        '<div class="soundtrack-bento" id="soundtrack-bento">' +
          '<div class="ipod-stage">' +
            '<div class="ipod-device" id="ipod-device" data-playing="false">' +
              '<div class="ipod-screen is-backlit" id="ipod-screen">' +
                '<div class="ipod-status-bar">' +
                  '<span class="ipod-status-play" id="ipod-status-play">▶</span>' +
                  '<span class="ipod-status-title" id="ipod-status-title">All Songs</span>' +
                  '<span class="ipod-battery" aria-hidden="true"><span class="ipod-battery__fill"></span></span>' +
                '</div>' +
                '<div class="ipod-lcd-body" id="ipod-lcd-body"></div>' +
              '</div>' +
              '<div class="ipod-wheel" id="ipod-wheel" aria-label="iPod Click Wheel">' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--top" id="ipod-btn-menu" aria-label="iPod Menu">MENU</button>' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--left" id="ipod-btn-prev" aria-label="Previous track or scroll up">⏮</button>' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--right" id="ipod-btn-next" aria-label="Next track or scroll down">⏭</button>' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--bottom" id="ipod-btn-play" aria-label="Play or pause">▶⏸</button>' +
                '<button type="button" class="ipod-center-btn" id="ipod-btn-select" aria-label="Select item"></button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="soundtrack-copy">' +
            '<div class="soundtrack-eyebrow">' + escapeHtml(DATA.soundtrack.eyebrow) + '</div>' +
            '<h3 class="soundtrack-title">' + escapeHtml(DATA.soundtrack.heading) + '</h3>' +
            '<p class="soundtrack-desc">' + escapeHtml(DATA.soundtrack.note) + '</p>' +
            '<div class="soundtrack-now-pill">' +
              '<span class="soundtrack-eq" id="soundtrack-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
              '<span id="soundtrack-now-label">' + escapeHtml(firstTrack.title + ' — ' + firstTrack.artist) + '</span>' +
            '</div>' +
            '<div class="soundtrack-chips" id="soundtrack-chips">' + trackPillsHtml + '</div>' +
            '<div class="soundtrack-actions">' +
              playlistActionHtml +
              '<button type="button" class="btn-apple-ghost" id="ipod-shuffle-btn">↻ Shuffle</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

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
          soundtrackHtml +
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
    initIpodPlayer();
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

  var cleanupIpod = null;

  function initIpodPlayer() {
    if (cleanupIpod) {
      cleanupIpod();
      cleanupIpod = null;
    }

    var deviceEl = document.getElementById("ipod-device");
    var screenEl = document.getElementById("ipod-screen");
    var titleEl = document.getElementById("ipod-status-title");
    var statusPlayEl = document.getElementById("ipod-status-play");
    var lcdBody = document.getElementById("ipod-lcd-body");
    var wheelEl = document.getElementById("ipod-wheel");
    var nowLabel = document.getElementById("soundtrack-now-label");
    var chipsWrap = document.getElementById("soundtrack-chips");
    if (!deviceEl || !screenEl || !lcdBody || !DATA.soundtrack || !DATA.soundtrack.tracks) return;

    var tracks = DATA.soundtrack.tracks;
    var view = "songs"; // "home" | "songs" | "nowPlaying"
    var homeItems = ["Music", "Now Playing", "Shuffle Songs", "Backlight"];
    var homeIdx = 0;
    var songIdx = 0;
    var playing = false;
    var backlit = true;
    var elapsedSec = 0;
    var tickTimer = null;
    var audioCtx = null;
    var audioPulseTimer = null;
    var copyTimer = null;

    function formatTime(sec) {
      var s = Math.max(0, Math.floor(sec));
      var m = Math.floor(s / 60);
      var r = s % 60;
      return m + ":" + (r < 10 ? "0" : "") + r;
    }

    function stopAudioLoop() {
      if (audioPulseTimer) {
        clearInterval(audioPulseTimer);
        audioPulseTimer = null;
      }
    }

    function playAmbientChord(freqs) {
      try {
        var AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtx) audioCtx = new AudioCtor();
        if (audioCtx.state === "suspended") audioCtx.resume();
        var now = audioCtx.currentTime;
        freqs.forEach(function (hz, idx) {
          var osc = audioCtx.createOscillator();
          var gain = audioCtx.createGain();
          osc.type = idx === 0 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(hz, now);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.028 / freqs.length, now + 0.14);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + idx * 0.04);
          osc.stop(now + 1.55);
        });
      } catch (e) {}
    }

    function syncCompanionUi() {
      var t = tracks[songIdx];
      deviceEl.setAttribute("data-playing", playing ? "true" : "false");
      if (statusPlayEl) statusPlayEl.textContent = playing ? "▶" : "❚❚";
      if (nowLabel) nowLabel.textContent = t.title + " — " + t.artist;
      if (chipsWrap) {
        chipsWrap.querySelectorAll(".soundtrack-chip").forEach(function (chip, idx) {
          chip.classList.toggle("is-active", idx === songIdx);
        });
      }
    }

    function renderLcd() {
      screenEl.classList.toggle("is-backlit", backlit);
      syncCompanionUi();

      if (view === "home") {
        titleEl.textContent = "iPod";
        lcdBody.innerHTML =
          '<div class="ipod-menu-list">' +
            homeItems
              .map(function (label, i) {
                var extra = label === "Backlight" ? (backlit ? "On" : "Off") : "›";
                return (
                  '<button type="button" class="ipod-menu-row' + (i === homeIdx ? ' is-selected' : '') + '" data-home-row="' + i + '">' +
                    '<span>' + escapeHtml(label) + '</span><span>' + extra + '</span>' +
                  '</button>'
                );
              })
              .join("") +
          '</div>';
      } else if (view === "songs") {
        titleEl.textContent = "All Songs";
        lcdBody.innerHTML =
          '<div class="ipod-menu-list">' +
            tracks
              .map(function (tr, i) {
                return (
                  '<button type="button" class="ipod-menu-row' + (i === songIdx ? ' is-selected' : '') + '" data-song-row="' + i + '">' +
                    '<span class="ipod-menu-row__text">' + escapeHtml(tr.title + ' — ' + tr.artist) + '</span>' +
                    '<span>' + (i === songIdx && playing ? '♫' : '›') + '</span>' +
                  '</button>'
                );
              })
              .join("") +
          '</div>';
      } else {
        var cur = tracks[songIdx];
        var pct = Math.min(100, Math.round((elapsedSec / cur.durationSec) * 100));
        var rem = Math.max(0, cur.durationSec - elapsedSec);
        titleEl.textContent = "Now Playing";
        lcdBody.innerHTML =
          '<div class="ipod-now-view">' +
            '<div class="ipod-now-count">' + (songIdx + 1) + ' of ' + tracks.length + ' · ' + escapeHtml(cur.mood) + '</div>' +
            '<div class="ipod-now-main">' +
              '<div class="ipod-now-cover" style="background:' + escapeHtml(cur.coverBg) + ';"><span>✸</span></div>' +
              '<div class="ipod-now-meta">' +
                '<div class="ipod-now-song">' + escapeHtml(cur.title) + '</div>' +
                '<div class="ipod-now-artist">' + escapeHtml(cur.artist) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="ipod-scrub-track"><div class="ipod-scrub-fill" style="width:' + pct + '%;"></div></div>' +
            '<div class="ipod-scrub-times"><span>' + formatTime(elapsedSec) + '</span><span>-' + formatTime(rem) + '</span></div>' +
          '</div>';
      }
    }

    function setPlaying(nextState) {
      playing = nextState;
      if (tickTimer) {
        clearInterval(tickTimer);
        tickTimer = null;
      }
      stopAudioLoop();
      if (playing) {
        playAmbientChord(tracks[songIdx].chordHz);
        audioPulseTimer = setInterval(function () {
          if (playing) playAmbientChord(tracks[songIdx].chordHz);
        }, 2800);
        tickTimer = setInterval(function () {
          elapsedSec += 1;
          if (elapsedSec >= tracks[songIdx].durationSec) {
            elapsedSec = 0;
            songIdx = (songIdx + 1) % tracks.length;
          }
          renderLcd();
        }, 1000);
      }
      renderLcd();
    }

    function selectTrack(idx, autoOpen) {
      songIdx = (idx + tracks.length) % tracks.length;
      elapsedSec = 0;
      if (autoOpen) view = "nowPlaying";
      setPlaying(true);
    }

    function stepList(dir) {
      if (view === "home") {
        homeIdx = (homeIdx + dir + homeItems.length) % homeItems.length;
        renderLcd();
      } else if (view === "songs") {
        songIdx = (songIdx + dir + tracks.length) % tracks.length;
        elapsedSec = 0;
        renderLcd();
      } else {
        selectTrack(songIdx + dir, false);
      }
    }

    function activateCurrent() {
      if (view === "home") {
        if (homeIdx === 0) {
          view = "songs";
          renderLcd();
        } else if (homeIdx === 1) {
          view = "nowPlaying";
          renderLcd();
        } else if (homeIdx === 2) {
          selectTrack(Math.floor(Math.random() * tracks.length), true);
        } else if (homeIdx === 3) {
          backlit = !backlit;
          renderLcd();
        }
      } else if (view === "songs") {
        selectTrack(songIdx, true);
      } else {
        setPlaying(!playing);
      }
    }

    var menuBtn = document.getElementById("ipod-btn-menu");
    var prevBtn = document.getElementById("ipod-btn-prev");
    var nextBtn = document.getElementById("ipod-btn-next");
    var playBtn = document.getElementById("ipod-btn-play");
    var selectBtn = document.getElementById("ipod-btn-select");
    var shuffleBtn = document.getElementById("ipod-shuffle-btn");
    var stealBtn = document.getElementById("ipod-steal-btn");

    if (menuBtn) {
      menuBtn.addEventListener("click", function () {
        if (view === "nowPlaying") view = "songs";
        else if (view === "songs") view = "home";
        else view = "songs";
        renderLcd();
      });
    }
    if (prevBtn) prevBtn.addEventListener("click", function () { stepList(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepList(1); });
    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (view === "home") view = "nowPlaying";
        setPlaying(!playing);
      });
    }
    if (selectBtn) selectBtn.addEventListener("click", activateCurrent);

    lcdBody.addEventListener("click", function (e) {
      var homeRow = e.target.closest("[data-home-row]");
      if (homeRow) {
        homeIdx = Number(homeRow.getAttribute("data-home-row")) || 0;
        activateCurrent();
        return;
      }
      var songRow = e.target.closest("[data-song-row]");
      if (songRow) {
        selectTrack(Number(songRow.getAttribute("data-song-row")) || 0, true);
      }
    });

    if (chipsWrap) {
      chipsWrap.addEventListener("click", function (e) {
        var chip = e.target.closest("[data-ipod-pick]");
        if (!chip) return;
        selectTrack(Number(chip.getAttribute("data-ipod-pick")) || 0, true);
      });
    }

    if (shuffleBtn) {
      shuffleBtn.addEventListener("click", function () {
        var next = tracks.length > 1 ? (songIdx + 1 + Math.floor(Math.random() * (tracks.length - 1))) % tracks.length : 0;
        selectTrack(next, true);
      });
    }

    if (stealBtn) {
      stealBtn.addEventListener("click", function () {
        var summary = tracks.map(function (t, i) { return (i + 1) + ". " + t.title + " — " + t.artist; }).join("\n");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).catch(function () {});
        }
        stealBtn.textContent = "✓ TRACKLIST COPIED!";
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          stealBtn.textContent = "STEAL MY PLAYLIST ♫";
        }, 2000);
      });
    }

    var lastAngle = null;
    var accumAngle = 0;
    if (wheelEl) {
      wheelEl.addEventListener("pointerdown", function (e) {
        if (e.target.closest(".ipod-center-btn")) return;
        var rect = wheelEl.getBoundingClientRect();
        lastAngle = Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2));
        accumAngle = 0;
      });
      wheelEl.addEventListener("pointermove", function (e) {
        if (lastAngle === null) return;
        var rect = wheelEl.getBoundingClientRect();
        var angle = Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2));
        var delta = angle - lastAngle;
        if (delta > Math.PI) delta -= Math.PI * 2;
        if (delta < -Math.PI) delta += Math.PI * 2;
        lastAngle = angle;
        accumAngle += delta;
        if (Math.abs(accumAngle) > 0.55) {
          stepList(accumAngle > 0 ? 1 : -1);
          accumAngle = 0;
        }
      });
      var resetWheel = function () { lastAngle = null; accumAngle = 0; };
      window.addEventListener("pointerup", resetWheel);
      cleanupIpod = function () {
        window.removeEventListener("pointerup", resetWheel);
        if (tickTimer) clearInterval(tickTimer);
        stopAudioLoop();
        if (audioCtx && audioCtx.close) {
          audioCtx.close().catch(function () {});
        }
      };
    }

    renderLcd();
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

    var soundtrackHtml = "";
    if (DATA.soundtrack && DATA.soundtrack.tracks && DATA.soundtrack.tracks.length) {
      var firstTrack = DATA.soundtrack.tracks[0];
      var trackPillsHtml = DATA.soundtrack.tracks
        .map(function (t, tIdx) {
          return (
            '<button type="button" class="soundtrack-chip' + (tIdx === 0 ? ' is-active' : '') + '" data-ipod-pick="' + tIdx + '">' +
              '<span class="soundtrack-chip__num">0' + (tIdx + 1) + '</span>' +
              '<span>' + escapeHtml(t.title) + '</span>' +
            '</button>'
          );
        })
        .join("");

      var playlistActionHtml = DATA.soundtrack.playlistUrl
        ? '<a class="ipod-playlist-btn" href="' + escapeHtml(DATA.soundtrack.playlistUrl) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">STEAL MY PLAYLIST ♫</a>'
        : '<button type="button" class="ipod-playlist-btn" id="ipod-steal-btn">STEAL MY PLAYLIST ♫</button>';

      soundtrackHtml =
        '<div class="soundtrack-bento" id="soundtrack-bento">' +
          '<div class="ipod-stage">' +
            '<div class="ipod-device" id="ipod-device" data-playing="false">' +
              '<div class="ipod-screen is-backlit" id="ipod-screen">' +
                '<div class="ipod-status-bar">' +
                  '<span class="ipod-status-play" id="ipod-status-play">▶</span>' +
                  '<span class="ipod-status-title" id="ipod-status-title">All Songs</span>' +
                  '<span class="ipod-battery" aria-hidden="true"><span class="ipod-battery__fill"></span></span>' +
                '</div>' +
                '<div class="ipod-lcd-body" id="ipod-lcd-body"></div>' +
              '</div>' +
              '<div class="ipod-wheel" id="ipod-wheel" aria-label="iPod Click Wheel">' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--top" id="ipod-btn-menu" aria-label="iPod Menu">MENU</button>' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--left" id="ipod-btn-prev" aria-label="Previous track or scroll up">⏮</button>' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--right" id="ipod-btn-next" aria-label="Next track or scroll down">⏭</button>' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--bottom" id="ipod-btn-play" aria-label="Play or pause">▶⏸</button>' +
                '<button type="button" class="ipod-center-btn" id="ipod-btn-select" aria-label="Select item"></button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="soundtrack-copy">' +
            '<div class="soundtrack-eyebrow">' + escapeHtml(DATA.soundtrack.eyebrow) + '</div>' +
            '<h3 class="soundtrack-title">' + escapeHtml(DATA.soundtrack.heading) + '</h3>' +
            '<p class="soundtrack-desc">' + escapeHtml(DATA.soundtrack.note) + '</p>' +
            '<div class="soundtrack-now-pill">' +
              '<span class="soundtrack-eq" id="soundtrack-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
              '<span id="soundtrack-now-label">' + escapeHtml(firstTrack.title + ' — ' + firstTrack.artist) + '</span>' +
            '</div>' +
            '<div class="soundtrack-chips" id="soundtrack-chips">' + trackPillsHtml + '</div>' +
            '<div class="soundtrack-actions">' +
              playlistActionHtml +
              '<button type="button" class="btn-apple-ghost" id="ipod-shuffle-btn">↻ Shuffle</button>' +
            '</div>' +
          '</div>' +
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

  /* ---------- Minimal Guestbook (#/guestbook) ---------- */
  function getSavedVisitors() {
    try {
      var raw = localStorage.getItem(STORAGE_PASSES_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return DATA.seededVisitors.slice();
  }

  function randomAlias() {
    var a = DATA.aliasAdjectives[Math.floor(Math.random() * DATA.aliasAdjectives.length)];
    var n = DATA.aliasNouns[Math.floor(Math.random() * DATA.aliasNouns.length)];
    return a + " " + n;
  }

  function renderGuestbook() {
    var alias = randomAlias();
    var visitors = getSavedVisitors();
    var drawing = false;
    var hasDrawn = false;

    var cardsHtml = visitors
      .map(function (v) {
        var sig = v.imageData
          ? '<img src="' + escapeHtml(v.imageData) + '" alt="Signature" style="max-height:60px;" />'
          : '<svg viewBox="0 0 220 70" style="width:100%;height:56px;"><path d="' + escapeHtml(v.signature) + '" fill="none" stroke="#FF583B" stroke-width="2.5" stroke-linecap="round"/></svg>';

        return (
          '<div class="guest-card">' +
            '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--color-ink-muted);">' +
              '<span>★ ' + escapeHtml(v.alias) + '</span><span>' + escapeHtml(v.date) + '</span>' +
            '</div>' +
            '<div style="margin-top:8px;">' + sig + '</div>' +
          '</div>'
        );
      })
      .join("");

    var soundtrackHtml = "";
    if (DATA.soundtrack && DATA.soundtrack.tracks && DATA.soundtrack.tracks.length) {
      var firstTrack = DATA.soundtrack.tracks[0];
      var trackPillsHtml = DATA.soundtrack.tracks
        .map(function (t, tIdx) {
          return (
            '<button type="button" class="soundtrack-chip' + (tIdx === 0 ? ' is-active' : '') + '" data-ipod-pick="' + tIdx + '">' +
              '<span class="soundtrack-chip__num">0' + (tIdx + 1) + '</span>' +
              '<span>' + escapeHtml(t.title) + '</span>' +
            '</button>'
          );
        })
        .join("");

      var playlistActionHtml = DATA.soundtrack.playlistUrl
        ? '<a class="ipod-playlist-btn" href="' + escapeHtml(DATA.soundtrack.playlistUrl) + '" target="_blank" rel="noopener noreferrer" data-cursor="external">STEAL MY PLAYLIST ♫</a>'
        : '<button type="button" class="ipod-playlist-btn" id="ipod-steal-btn">STEAL MY PLAYLIST ♫</button>';

      soundtrackHtml =
        '<div class="soundtrack-bento" id="soundtrack-bento">' +
          '<div class="ipod-stage">' +
            '<div class="ipod-device" id="ipod-device" data-playing="false">' +
              '<div class="ipod-screen is-backlit" id="ipod-screen">' +
                '<div class="ipod-status-bar">' +
                  '<span class="ipod-status-play" id="ipod-status-play">▶</span>' +
                  '<span class="ipod-status-title" id="ipod-status-title">All Songs</span>' +
                  '<span class="ipod-battery" aria-hidden="true"><span class="ipod-battery__fill"></span></span>' +
                '</div>' +
                '<div class="ipod-lcd-body" id="ipod-lcd-body"></div>' +
              '</div>' +
              '<div class="ipod-wheel" id="ipod-wheel" aria-label="iPod Click Wheel">' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--top" id="ipod-btn-menu" aria-label="iPod Menu">MENU</button>' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--left" id="ipod-btn-prev" aria-label="Previous track or scroll up">⏮</button>' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--right" id="ipod-btn-next" aria-label="Next track or scroll down">⏭</button>' +
                '<button type="button" class="ipod-wheel-btn ipod-wheel-btn--bottom" id="ipod-btn-play" aria-label="Play or pause">▶⏸</button>' +
                '<button type="button" class="ipod-center-btn" id="ipod-btn-select" aria-label="Select item"></button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="soundtrack-copy">' +
            '<div class="soundtrack-eyebrow">' + escapeHtml(DATA.soundtrack.eyebrow) + '</div>' +
            '<h3 class="soundtrack-title">' + escapeHtml(DATA.soundtrack.heading) + '</h3>' +
            '<p class="soundtrack-desc">' + escapeHtml(DATA.soundtrack.note) + '</p>' +
            '<div class="soundtrack-now-pill">' +
              '<span class="soundtrack-eq" id="soundtrack-eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
              '<span id="soundtrack-now-label">' + escapeHtml(firstTrack.title + ' — ' + firstTrack.artist) + '</span>' +
            '</div>' +
            '<div class="soundtrack-chips" id="soundtrack-chips">' + trackPillsHtml + '</div>' +
            '<div class="soundtrack-actions">' +
              playlistActionHtml +
              '<button type="button" class="btn-apple-ghost" id="ipod-shuffle-btn">↻ Shuffle</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    appRoot.innerHTML =
      '<div class="guestbook-shell">' +
        '<a class="case-back-link" href="#/">← Back to Portfolio</a>' +
        '<h1 class="section-heading-apple" style="margin-bottom:8px;">Sign Kanika’s Guestbook</h1>' +
        '<p style="color:var(--color-ink-secondary);margin:0 0 24px;">Leave a quick doodle or signature below.</p>' +
        '<div class="pass-creator-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">' +
            '<strong id="gb-alias" style="font-size:18px;">' + escapeHtml(alias) + '</strong>' +
            '<button type="button" class="btn-apple-ghost" id="gb-shuffle">↻ Shuffle name</button>' +
          '</div>' +
          '<div class="sig-canvas-box"><canvas id="gb-canvas" width="520" height="120"></canvas></div>' +
          '<div style="display:flex;justify-content:space-between;gap:12px;">' +
            '<button type="button" class="btn-apple-ghost" id="gb-clear">Clear</button>' +
            '<button type="button" class="btn-apple-primary" id="gb-save">Sign &amp; Post ★</button>' +
          '</div>' +
        '</div>' +
        '<div class="guestbook-grid">' + cardsHtml + '</div>' +
      '</div>' +
      renderFooter();

    var canvas = document.getElementById("gb-canvas");
    var ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = "#FF583B";

    function pos(e) {
      var r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
    }

    canvas.addEventListener("pointerdown", function (e) {
      drawing = true;
      hasDrawn = true;
      canvas.setPointerCapture(e.pointerId);
      var p = pos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!drawing) return;
      var p = pos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    canvas.addEventListener("pointerup", function () { drawing = false; });

    document.getElementById("gb-shuffle").addEventListener("click", function () {
      alias = randomAlias();
      document.getElementById("gb-alias").textContent = alias;
    });
    document.getElementById("gb-clear").addEventListener("click", function () {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasDrawn = false;
    });
    document.getElementById("gb-save").addEventListener("click", function () {
      var next = getSavedVisitors();
      next.unshift({
        id: "g-" + Date.now(),
        alias: alias,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        imageData: hasDrawn ? canvas.toDataURL("image/png") : "",
        signature: hasDrawn ? "" : "M 22 44 Q 75 18 135 44 T 205 38"
      });
      try { localStorage.setItem(STORAGE_PASSES_KEY, JSON.stringify(next.slice(0, 20))); } catch (e) {}
      renderGuestbook();
    });
  }

  /* ---------- Router ---------- */
  function renderRoute() {
    if (cleanupIpod) {
      cleanupIpod();
      cleanupIpod = null;
    }
    var hash = window.location.hash || "#/";
    if (hash.indexOf("#/work/") === 0) {
      renderCaseStudy(hash.replace("#/work/", ""));
      window.scrollTo(0, 0);
    } else if (hash === "#/guestbook") {
      renderGuestbook();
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
      if (hash.indexOf("#/work/") === 0 || hash === "#/guestbook") {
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

  window.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    if (window.initCustomCursor) window.initCustomCursor();
    window.addEventListener("hashchange", renderRoute);
    renderRoute();
  });
})();

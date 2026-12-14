(function () {
  "use strict";
  const D = window.LUCAS_DATA;
  const U = window.LUCAS_UTILS;

  // Dynamic counts & Bento Stat Tile from site-data.js
  const schedAllChip = document.getElementById("schedAllChip");
  const teamAllChip = document.getElementById("teamAllChip");
  const overlaySchedLink = document.getElementById("overlaySchedLink");
  const overlayTeamsLink = document.getElementById("overlayTeamsLink");
  const teamsKicker = document.getElementById("teamsKicker");
  if (schedAllChip) schedAllChip.textContent = "All (" + D.schedule.length + ")";
  if (teamAllChip) teamAllChip.textContent = "All (" + D.teams.length + ")";
  if (overlaySchedLink) overlaySchedLink.textContent = "Game Schedule (" + D.schedule.length + ")";
  if (overlayTeamsLink) overlayTeamsLink.textContent = "Teams Played For (" + D.teams.length + ")";
  if (teamsKicker) teamsKicker.textContent = D.teams.length + " CLUBS · ICE & ROLLER";

  const findStat = function (shortLbl) {
    const match = D.stats.items.find(function (it) { return it.shortLabel === shortLbl; });
    return match ? match.value : "";
  };
  const bentoStatClub = document.getElementById("bentoStatClub");
  const bentoStatVal = document.getElementById("bentoStatVal");
  const bentoStatMeta = document.getElementById("bentoStatMeta");
  if (bentoStatClub) bentoStatClub.textContent = D.stats.club.toUpperCase() + " · YTD";
  if (bentoStatVal) bentoStatVal.textContent = findStat("SAVE %") || ".900";
  if (bentoStatMeta) {
    bentoStatMeta.textContent =
      "Save Percentage · " +
      (findStat("SHOTS") || "93") +
      " Shots Faced · " +
      (findStat("PIM") || "0:00") +
      " PIM";
  }

  // Mobile Fullscreen Overlay
  const openOverlay = document.getElementById("openOverlay");
  const closeOverlay = document.getElementById("closeOverlay");
  const mobileOverlay = document.getElementById("mobileOverlay");

  function setOverlay(open) {
    mobileOverlay.classList.toggle("open", open);
    mobileOverlay.setAttribute("aria-hidden", String(!open));
    openOverlay.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  openOverlay.addEventListener("click", function () { setOverlay(true); });
  closeOverlay.addEventListener("click", function () { setOverlay(false); });
  mobileOverlay.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setOverlay(false); });
  });

  // Bento Next Game
  const ng = D.schedule[0];
  document.getElementById("bentoNextGame").innerHTML =
    '<div>' +
      '<span class="next-kicker">NEXT GAME · ' + U.escapeHTML(ng.team.toUpperCase()) + '</span>' +
      '<h3>' + U.escapeHTML(ng.opponent) + '</h3>' +
      '<p>' + U.escapeHTML(ng.dateLabel + " · " + ng.timeLabel) + '</p>' +
      '<p>' + U.escapeHTML(ng.rink) + '</p>' +
    '</div>' +
    '<div class="gc-actions">' +
      '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer" href="' + U.mapsUrl(ng.address) + '">Rink Map</a>' +
      '<button type="button" class="btn btn-navy btn-sm" data-ics="' + U.escapeHTML(ng.id) + '">+ Calendar</button>' +
    '</div>';

  // Mini Socials in Bento
  document.getElementById("miniSocialRow").innerHTML = D.socials
    .map(function (s) {
      return '<a class="mini-social-pill" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(s.url) + '">' + U.escapeHTML(s.platform) + ' ↗</a>';
    })
    .join("");

  // Schedule Search + Filter
  let teamFilter = "all";
  let searchText = "";
  let showAll = false;
  const gamesGrid = document.getElementById("gamesGrid");
  const expandBtn = document.getElementById("schedExpandBtn");

  function renderGames() {
    const q = searchText.trim().toLowerCase();
    const list = D.schedule.filter(function (g) {
      const teamOk = teamFilter === "all" || g.teamKey === teamFilter;
      const textOk =
        !q ||
        g.opponent.toLowerCase().includes(q) ||
        g.rink.toLowerCase().includes(q) ||
        g.team.toLowerCase().includes(q);
      return teamOk && textOk;
    });

    const visible = showAll ? list : list.slice(0, 6);
    if (!visible.length) {
      gamesGrid.innerHTML = '<p style="color:#526071;">No matching games found. Try clearing your search.</p>';
      expandBtn.style.display = "none";
      return;
    }

    gamesGrid.innerHTML = visible
      .map(function (g) {
        return (
          '<article class="game-card ' + U.escapeHTML(g.teamKey) + '">' +
            '<div class="gc-top">' +
              '<span class="gc-team">' + U.escapeHTML(g.team) + '</span>' +
              '<span>' + U.escapeHTML(g.dateLabel) + '</span>' +
            '</div>' +
            '<h3>' + U.escapeHTML(g.opponent) + '</h3>' +
            '<div class="gc-rink">' + U.escapeHTML(g.timeLabel + " · " + g.rink) + '</div>' +
            '<div class="gc-actions">' +
              '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer" href="' + U.mapsUrl(g.address) + '">Map</a>' +
              '<button type="button" class="btn btn-navy btn-sm" data-ics="' + U.escapeHTML(g.id) + '">+ .ICS</button>' +
            '</div>' +
          '</article>'
        );
      })
      .join("");

    if (list.length <= 6) {
      expandBtn.style.display = "none";
    } else {
      expandBtn.style.display = "inline-flex";
      expandBtn.textContent = showAll ? "Show Fewer Games" : "Show All " + list.length + " Games";
    }
  }

  document.getElementById("schedChips").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-key]");
    if (!btn) return;
    teamFilter = btn.getAttribute("data-key");
    showAll = false;
    document.querySelectorAll("#schedChips .chip").forEach(function (c) {
      c.classList.toggle("active", c === btn);
    });
    renderGames();
  });

  document.getElementById("schedSearch").addEventListener("input", function (e) {
    searchText = e.target.value;
    showAll = false;
    renderGames();
  });

  expandBtn.addEventListener("click", function () {
    showAll = !showAll;
    renderGames();
  });

  renderGames();

  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-ics]");
    if (!btn) return;
    const g = U.findGame(btn.getAttribute("data-ics"));
    if (g) U.downloadICS(g);
  });

  // Stats Ribbon & Trading Cards
  document.getElementById("statsRibbon").innerHTML =
    '<div class="ribbon-title">CURRENT CLUB STATS · ' + U.escapeHTML(D.stats.club.toUpperCase()) + '</div>' +
    '<div class="ribbon-grid">' +
      D.stats.items
        .map(function (st) {
          return '<div class="ribbon-cell"><strong>' + U.escapeHTML(st.value) + '</strong><span>' + U.escapeHTML(st.label) + '</span></div>';
        })
        .join("") +
    '</div>';

  document.getElementById("tradingGrid").innerHTML = D.awards
    .map(function (aw) {
      return (
        '<article class="trade-card">' +
          '<img src="' + U.escapeHTML(aw.image) + '" alt="' + U.escapeHTML(aw.title) + '">' +
          '<div class="trade-body">' +
            '<span class="trade-year">' + U.escapeHTML(aw.badge) + '</span>' +
            '<h3>' + U.escapeHTML(aw.title) + '</h3>' +
            '<p>' + U.escapeHTML(aw.description) + '</p>' +
          '</div>' +
        '</article>'
      );
    })
    .join("");

  // Gear Bag + Modal
  document.getElementById("gearIntroText").textContent = D.gear.intro;
  document.getElementById("pillarsInline").innerHTML = D.gear.pillars
    .map(function (pl) {
      return '<div class="pillar-chip"><strong>' + U.escapeHTML(pl.title) + '</strong><span>' + U.escapeHTML(pl.text) + '</span></div>';
    })
    .join("");

  document.getElementById("bagGrid").innerHTML = D.gear.items
    .map(function (it) {
      return (
        '<button type="button" class="bag-card" data-bag="' + U.escapeHTML(it.id) + '">' +
          '<span class="bag-cat">' + U.escapeHTML(it.category) + '</span>' +
          '<h3>' + U.escapeHTML(it.product) + '</h3>' +
          '<span class="bag-brand">' + U.escapeHTML(it.brand) + '</span>' +
          '<span class="bag-open">Inspect Specs →</span>' +
        '</button>'
      );
    })
    .join("");

  document.getElementById("careStrip").innerHTML = D.gear.maintenance
    .map(function (m) {
      return '<div class="care-item"><strong>' + U.escapeHTML(m.title) + '</strong><p>' + U.escapeHTML(m.text) + '</p></div>';
    })
    .join("");

  const gearModal = document.getElementById("gearModal");
  const gearModalBackdrop = document.getElementById("gearModalBackdrop");
  const gearModalClose = document.getElementById("gearModalClose");

  function closeGearModal() {
    gearModal.hidden = true;
    gearModalBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("bagGrid").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-bag]");
    if (!btn) return;
    const item = D.gear.items.find(function (it) { return it.id === btn.getAttribute("data-bag"); });
    if (!item) return;

    document.getElementById("gearModalCat").textContent = item.category + " · " + item.brand;
    document.getElementById("gearModalTitle").textContent = item.product;
    document.getElementById("gearModalBody").innerHTML =
      '<p><strong>Recommended Product Review:</strong> ' + U.escapeHTML(item.recommendation) + '</p>' +
      '<p><strong>Buying Guide:</strong> ' + U.escapeHTML(item.summary) + '</p>' +
      '<ul>' +
        item.considerations
          .map(function (c) { return '<li><strong>' + U.escapeHTML(c.label) + ':</strong> ' + U.escapeHTML(c.text) + '</li>'; })
          .join("") +
      '</ul>' +
      '<div class="dawg-actions" style="margin-top:1rem;">' +
        item.links
          .map(function (l) {
            return '<a class="btn btn-navy btn-sm" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(l.url) + '">' + U.escapeHTML(l.label) + ' ↗</a>';
          })
          .join("") +
      '</div>';

    gearModal.hidden = false;
    gearModalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  });

  gearModalClose.addEventListener("click", closeGearModal);
  gearModalBackdrop.addEventListener("click", closeGearModal);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !gearModal.hidden) closeGearModal();
  });

  // Teams Filter
  let teamCat = "all";
  const jerseyGrid = document.getElementById("jerseyGrid");

  function renderTeams() {
    const filtered = D.teams.filter(function (t) {
      if (teamCat === "all") return true;
      if (teamCat === "current") return t.current;
      return t.category === teamCat;
    });

    jerseyGrid.innerHTML = filtered
      .map(function (t) {
        return (
          '<article class="jersey-card ' + (t.current ? "current" : "") + '">' +
            '<div class="jersey-head">' +
              '<div class="jersey-logo"><img src="' + U.escapeHTML(t.logo) + '" alt="' + U.escapeHTML(t.name) + '"></div>' +
              '<div>' +
                '<span class="jersey-season">' + U.escapeHTML(t.season) + '</span>' +
                '<h3>' + U.escapeHTML(t.name) + '</h3>' +
              '</div>' +
            '</div>' +
            '<p>' + U.escapeHTML(t.story) + '</p>' +
          '</article>'
        );
      })
      .join("");
  }

  document.getElementById("teamFilterChips").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-tcat]");
    if (!btn) return;
    teamCat = btn.getAttribute("data-tcat");
    document.querySelectorAll("#teamFilterChips .chip").forEach(function (c) {
      c.classList.toggle("active", c === btn);
    });
    renderTeams();
  });

  renderTeams();

  // About Bio + Story
  const p = D.profile;
  document.getElementById("aboutBioBox").innerHTML =
    '<div class="bio-line"><span>Player</span><strong>' + U.escapeHTML(p.name + " " + p.jersey) + '</strong></div>' +
    '<div class="bio-line"><span>Age / Size</span><strong>' + U.escapeHTML(p.age + " · " + p.height + " · " + p.weight) + '</strong></div>' +
    '<div class="bio-line"><span>Hometown</span><strong>' + U.escapeHTML(p.hometown) + '</strong></div>' +
    '<div class="bio-line"><span>Current Clubs</span><strong style="text-align:right">' + p.currentTeams.map(U.escapeHTML).join("<br>") + '</strong></div>';

  document.getElementById("aboutBody").innerHTML = p.paragraphs
    .map(function (txt) { return '<p>' + U.escapeHTML(txt) + '</p>'; })
    .join("");

  // DAWG Nation
  document.getElementById("dawgCard").innerHTML =
    '<img src="' + U.escapeHTML(D.donate.image) + '" alt="DAWG Nation Hockey Foundation">' +
    '<div class="dawg-copy">' +
      '<span class="mono-kicker">COMMUNITY SUPPORT</span>' +
      '<h2>' + U.escapeHTML(D.donate.subtitle) + '</h2>' +
      '<p>' + U.escapeHTML(D.donate.description) + '</p>' +
      '<div class="dawg-actions">' +
        '<a class="btn btn-crimson" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(D.donate.donateUrl) + '">Donate via PayPal ↗</a>' +
        '<a class="btn btn-outline" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(D.donate.learnMoreUrl) + '">Learn More at DAWGNation.org ↗</a>' +
      '</div>' +
    '</div>';

  // Footer
  document.getElementById("footerCols").innerHTML =
    '<div><h3>LUCAS SAVES! · #95</h3><p>' + U.escapeHTML(D.brand.intro) + '</p></div>' +
    '<div><h3>Contact Us</h3><a target="_top" href="mailto:' + U.escapeHTML(D.contact.email) + '">' + U.escapeHTML(D.contact.email) + '</a><a target="_top" href="' + U.escapeHTML(D.contact.phoneHref) + '">' + U.escapeHTML(D.contact.phone) + '</a><p>' + U.escapeHTML(D.contact.address) + '</p></div>' +
    '<div><h3>Follow &amp; Watch</h3>' + D.socials.map(function (s) { return '<a target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(s.url) + '">' + U.escapeHTML(s.platform + " (" + s.handle + ")") + '</a>'; }).join("") + '</div>';
})();

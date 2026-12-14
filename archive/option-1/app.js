(function () {
  "use strict";
  const D = window.LUCAS_DATA;
  const U = window.LUCAS_UTILS;

  // Concept preview bar dismiss
  const previewBar = document.getElementById("previewBar");
  const closePreviewBar = document.getElementById("closePreviewBar");
  if (closePreviewBar && previewBar) {
    closePreviewBar.addEventListener("click", function () {
      previewBar.style.display = "none";
    });
  }

  // Mobile Drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");

  function setDrawer(open) {
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    drawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle.addEventListener("click", function () { setDrawer(true); });
  drawerClose.addEventListener("click", function () { setDrawer(false); });
  drawerBackdrop.addEventListener("click", function () { setDrawer(false); });
  mobileDrawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setDrawer(false); });
  });

  // Next Game Spotlight
  const nextGame = D.schedule[0];
  document.getElementById("nextGameCard").innerHTML =
    '<div>' +
      '<div class="ng-label">NEXT SCHEDULED DROP · ' + U.escapeHTML(nextGame.team) + '</div>' +
      '<div class="ng-title">' + U.escapeHTML(nextGame.opponent) + ' · ' + U.escapeHTML(nextGame.dateLabel) + '</div>' +
      '<div class="ng-meta">' + U.escapeHTML(nextGame.timeLabel) + ' · ' + U.escapeHTML(nextGame.rink) + '</div>' +
    '</div>' +
    '<div class="ng-actions">' +
      '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer" href="' + U.mapsUrl(nextGame.address) + '">📍 Rink Map</a>' +
      '<button type="button" class="btn btn-primary btn-sm" data-ics="' + U.escapeHTML(nextGame.id) + '">+ Calendar</button>' +
    '</div>';

  // Scoreboard Strip
  const stripMetrics = [
    { val: ".900", lbl: "Affton 16U Save %" },
    { val: ".905", lbl: "FZS MO State High" },
    { val: "93", lbl: "YTD Shots Faced" },
    { val: "4", lbl: "Major Honors" },
    { val: "9", lbl: "Teams Played" },
  ];
  document.getElementById("scoreStrip").innerHTML = stripMetrics
    .map(function (m) {
      return '<div class="score-cell"><div class="score-val">' + U.escapeHTML(m.val) + '</div><div class="score-lbl">' + U.escapeHTML(m.lbl) + '</div></div>';
    })
    .join("");

  // Socials
  document.getElementById("socialsGrid").innerHTML = D.socials
    .map(function (s) {
      return (
        '<a class="social-card" href="' + U.escapeHTML(s.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="social-plat">' + U.escapeHTML(s.platform) + '</span>' +
          '<h3>' + U.escapeHTML(s.cta) + '</h3>' +
          '<p>' + U.escapeHTML(s.description) + '</p>' +
          '<span class="social-handle">' + U.escapeHTML(s.handle) + ' ↗</span>' +
        '</a>'
      );
    })
    .join("");

  // Schedule Filter + Show All
  let activeFilter = "all";
  let showAllGames = false;
  const scheduleList = document.getElementById("scheduleList");
  const toggleBtn = document.getElementById("toggleScheduleBtn");

  function renderSchedule() {
    const filtered = D.schedule.filter(function (g) {
      return activeFilter === "all" || g.teamKey === activeFilter;
    });
    const visible = showAllGames ? filtered : filtered.slice(0, 8);

    scheduleList.innerHTML = visible
      .map(function (g) {
        return (
          '<article class="game-row ' + U.escapeHTML(g.teamKey) + '">' +
            '<div>' +
              '<div class="game-date">' + U.escapeHTML(g.dateLabel) + '</div>' +
              '<div class="game-time">' + U.escapeHTML(g.timeLabel) + '</div>' +
            '</div>' +
            '<div>' +
              '<span class="team-pill">' + U.escapeHTML(g.team) + '</span>' +
              '<div class="game-opp">' + U.escapeHTML(g.opponent) + '</div>' +
              '<div class="game-rink">' + U.escapeHTML(g.rink) + ' · ' + U.escapeHTML(g.address) + '</div>' +
            '</div>' +
            '<div class="game-actions">' +
              '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer" href="' + U.mapsUrl(g.address) + '">Directions</a>' +
              '<button type="button" class="btn btn-primary btn-sm" data-ics="' + U.escapeHTML(g.id) + '">+ .ICS</button>' +
            '</div>' +
          '</article>'
        );
      })
      .join("");

    if (filtered.length <= 8) {
      toggleBtn.style.display = "none";
    } else {
      toggleBtn.style.display = "inline-flex";
      toggleBtn.textContent = showAllGames
        ? "Show Fewer Games"
        : "Show All " + filtered.length + " Games";
    }
  }

  document.getElementById("scheduleFilters").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    activeFilter = btn.getAttribute("data-filter");
    showAllGames = false;
    document.querySelectorAll("#scheduleFilters .filter-btn").forEach(function (b) {
      b.classList.toggle("active", b === btn);
    });
    renderSchedule();
  });

  toggleBtn.addEventListener("click", function () {
    showAllGames = !showAllGames;
    renderSchedule();
  });

  renderSchedule();

  // Global .ics click handler
  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-ics]");
    if (!btn) return;
    const game = U.findGame(btn.getAttribute("data-ics"));
    if (game) U.downloadICS(game);
  });

  // Club Stats
  document.getElementById("clubStatsPanel").innerHTML =
    '<div class="club-stats-head">' +
      '<h3>Current Club Stats · ' + U.escapeHTML(D.stats.club) + '</h3>' +
      '<span class="eyebrow">2026–2027 SEASON SNAPSHOT</span>' +
    '</div>' +
    '<div class="club-stats-grid">' +
      D.stats.items
        .map(function (st) {
          return '<div class="stat-box"><strong>' + U.escapeHTML(st.value) + '</strong><span>' + U.escapeHTML(st.label) + '</span></div>';
        })
        .join("") +
    '</div>';

  // Awards
  document.getElementById("awardsGrid").innerHTML = D.awards
    .map(function (aw) {
      return (
        '<article class="award-card">' +
          '<img src="' + U.escapeHTML(aw.image) + '" alt="' + U.escapeHTML(aw.title) + '">' +
          '<div class="award-body">' +
            '<span class="award-badge">' + U.escapeHTML(aw.badge) + '</span>' +
            '<h3>' + U.escapeHTML(aw.title) + '</h3>' +
            '<p>' + U.escapeHTML(aw.description) + '</p>' +
          '</div>' +
        '</article>'
      );
    })
    .join("");

  // About & Vitals
  const p = D.profile;
  document.getElementById("vitalsCard").innerHTML =
    '<div class="vital-row"><span>Name</span><strong>' + U.escapeHTML(p.name) + '</strong></div>' +
    '<div class="vital-row"><span>Jersey / Pos</span><strong>' + U.escapeHTML(p.jersey + " · " + p.position) + '</strong></div>' +
    '<div class="vital-row"><span>Age</span><strong>' + U.escapeHTML(p.age) + '</strong></div>' +
    '<div class="vital-row"><span>Height / Weight</span><strong>' + U.escapeHTML(p.height + " · " + p.weight) + '</strong></div>' +
    '<div class="vital-row"><span>Hometown</span><strong>' + U.escapeHTML(p.hometown) + '</strong></div>' +
    '<div class="vital-row"><span>Current Teams</span><strong>' + p.currentTeams.map(U.escapeHTML).join("<br>") + '</strong></div>';

  document.getElementById("aboutParagraphs").innerHTML = p.paragraphs
    .map(function (txt) {
      return "<p>" + U.escapeHTML(txt) + "</p>";
    })
    .join("");

  // Teams
  document.getElementById("teamsGrid").innerHTML = D.teams
    .map(function (t) {
      return (
        '<article class="team-card ' + (t.current ? "is-current" : "") + '">' +
          '<div class="team-top">' +
            '<div class="team-logo-wrap"><img src="' + U.escapeHTML(t.logo) + '" alt="' + U.escapeHTML(t.name) + ' logo"></div>' +
            '<div>' +
              '<span class="team-season">' + U.escapeHTML(t.season) + '</span>' +
              '<h3>' + U.escapeHTML(t.name) + '</h3>' +
            '</div>' +
          '</div>' +
          '<p>' + U.escapeHTML(t.story) + '</p>' +
        '</article>'
      );
    })
    .join("");

  // Gear Pillars + Interactive Locker
  document.getElementById("gearPillars").innerHTML = D.gear.pillars
    .map(function (pl) {
      return '<div class="pillar-card"><h3>' + U.escapeHTML(pl.title) + '</h3><p>' + U.escapeHTML(pl.text) + '</p></div>';
    })
    .join("");

  const gearTabs = document.getElementById("gearTabs");
  const gearPanel = document.getElementById("gearPanel");
  const tabKeys = D.gear.items.map(function (it) {
    return { id: it.id, label: it.category };
  });
  tabKeys.push({ id: "care", label: "6. Maintenance & Care" });

  let activeGearId = tabKeys[0].id;

  function renderGear() {
    gearTabs.innerHTML = tabKeys
      .map(function (tab) {
        return (
          '<button type="button" class="gear-tab ' + (tab.id === activeGearId ? "active" : "") + '" data-gear="' + U.escapeHTML(tab.id) + '">' +
            U.escapeHTML(tab.label) +
          '</button>'
        );
      })
      .join("");

    if (activeGearId === "care") {
      gearPanel.innerHTML =
        '<h3>Maintenance Tips for Goalie Equipment</h3>' +
        '<p style="color:#cbd5e1;margin-bottom:1rem;">' + U.escapeHTML(D.gear.intro) + '</p>' +
        '<ul class="gear-spec-list">' +
          D.gear.maintenance
            .map(function (m) {
              return '<li><strong>' + U.escapeHTML(m.title) + ':</strong> ' + U.escapeHTML(m.text) + '</li>';
            })
            .join("") +
        '</ul>';
      return;
    }

    const item = D.gear.items.find(function (it) { return it.id === activeGearId; });
    gearPanel.innerHTML =
      '<div class="gear-detail-grid">' +
        '<div>' +
          '<span class="gear-brand">LUCAS RECOMMENDS · ' + U.escapeHTML(item.brand) + '</span>' +
          '<h3>' + U.escapeHTML(item.product) + '</h3>' +
          '<p style="color:#cbd5e1">' + U.escapeHTML(item.recommendation) + '</p>' +
          '<div class="gear-links">' +
            item.links
              .map(function (l) {
                return '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(l.url) + '">' + U.escapeHTML(l.label) + ' ↗</a>';
              })
              .join("") +
          '</div>' +
        '</div>' +
        '<div>' +
          '<span class="gear-brand">WHAT TO LOOK FOR</span>' +
          '<p style="color:#94a3b8;margin-top:0.25rem;">' + U.escapeHTML(item.summary) + '</p>' +
          '<ul class="gear-spec-list">' +
            item.considerations
              .map(function (c) {
                return '<li><strong>' + U.escapeHTML(c.label) + ':</strong> ' + U.escapeHTML(c.text) + '</li>';
              })
              .join("") +
          '</ul>' +
        '</div>' +
      '</div>';
  }

  gearTabs.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-gear]");
    if (!btn) return;
    activeGearId = btn.getAttribute("data-gear");
    renderGear();
  });

  renderGear();

  // Donate
  document.getElementById("donateBanner").innerHTML =
    '<img src="' + U.escapeHTML(D.donate.image) + '" alt="DAWG Nation Hockey Foundation">' +
    '<div class="donate-copy">' +
      '<span class="eyebrow">COMMUNITY &amp; CHARITY</span>' +
      '<h2>' + U.escapeHTML(D.donate.subtitle) + '</h2>' +
      '<p>' + U.escapeHTML(D.donate.description) + '</p>' +
      '<div class="donate-actions">' +
        '<a class="btn btn-gold" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(D.donate.donateUrl) + '">Donate via PayPal ↗</a>' +
        '<a class="btn btn-outline" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(D.donate.learnMoreUrl) + '">Learn About DAWG Nation ↗</a>' +
      '</div>' +
    '</div>';

  // Footer
  document.getElementById("footerGrid").innerHTML =
    '<div>' +
      '<h3>LUCAS SAVES! · #95</h3>' +
      '<p>' + U.escapeHTML(D.brand.intro) + '</p>' +
    '</div>' +
    '<div>' +
      '<h3>Contact Us</h3>' +
      '<a href="mailto:' + U.escapeHTML(D.contact.email) + '">' + U.escapeHTML(D.contact.email) + '</a>' +
      '<a href="' + U.escapeHTML(D.contact.phoneHref) + '">' + U.escapeHTML(D.contact.phone) + '</a>' +
      '<p>' + U.escapeHTML(D.contact.address) + '</p>' +
    '</div>' +
    '<div>' +
      '<h3>Channels &amp; Links</h3>' +
      D.socials
        .map(function (s) {
          return '<a target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(s.url) + '">' + U.escapeHTML(s.platform + " (" + s.handle + ")") + '</a>';
        })
        .join("") +
    '</div>';
})();

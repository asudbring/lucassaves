(function () {
  "use strict";
  const D = window.LUCAS_DATA;
  const U = window.LUCAS_UTILS;

  const previewStrip = document.getElementById("previewStrip");
  const hidePreview = document.getElementById("hidePreview");
  if (hidePreview && previewStrip) {
    hidePreview.addEventListener("click", function () {
      previewStrip.style.display = "none";
    });
  }

  // Mobile Bottom Sheet ("More")
  const moreBtn = document.getElementById("moreSheetBtn");
  const moreSheet = document.getElementById("moreSheet");
  const sheetBackdrop = document.getElementById("sheetBackdrop");
  const closeSheetBtn = document.getElementById("closeSheetBtn");

  function setSheet(open) {
    moreSheet.classList.toggle("open", open);
    moreSheet.setAttribute("aria-hidden", String(!open));
    moreBtn.setAttribute("aria-expanded", String(open));
    sheetBackdrop.hidden = !open;
  }

  moreBtn.addEventListener("click", function () { setSheet(true); });
  closeSheetBtn.addEventListener("click", function () { setSheet(false); });
  sheetBackdrop.addEventListener("click", function () { setSheet(false); });
  moreSheet.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setSheet(false); });
  });

  // Recruiting Vitals Strip
  const p = D.profile;
  document.getElementById("vitalsStrip").innerHTML =
    '<div class="vital-cell"><span>PLAYER</span><strong>' + U.escapeHTML(p.name) + '</strong></div>' +
    '<div class="vital-cell"><span>AGE / HT / WT</span><strong>' + U.escapeHTML(p.age + " · " + p.height + " · " + p.weight) + '</strong></div>' +
    '<div class="vital-cell"><span>HOMETOWN</span><strong>' + U.escapeHTML(p.hometown) + '</strong></div>' +
    '<div class="vital-cell"><span>AFFTON 16U SV%</span><strong>.900</strong></div>';

  // Next Up Game
  const ng = D.schedule[0];
  document.getElementById("nextUpBox").innerHTML =
    '<div>' +
      '<div class="label">NEXT GAME · ' + U.escapeHTML(ng.team.toUpperCase()) + '</div>' +
      '<h3>' + U.escapeHTML(ng.opponent + " · " + ng.dateLabel) + '</h3>' +
      '<p>' + U.escapeHTML(ng.timeLabel + " · " + ng.rink) + '</p>' +
    '</div>' +
    '<div class="sched-btns">' +
      '<a class="btn btn-ghost btn-xs" target="_blank" rel="noopener noreferrer" href="' + U.mapsUrl(ng.address) + '">Map</a>' +
      '<button type="button" class="btn btn-red btn-xs" data-ics="' + U.escapeHTML(ng.id) + '">+ Calendar</button>' +
    '</div>';

  // Socials / Media
  document.getElementById("mediaGrid").innerHTML = D.socials
    .map(function (s) {
      return (
        '<a class="media-card" href="' + U.escapeHTML(s.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="media-plat">' + U.escapeHTML(s.platform) + '</span>' +
          '<h3>' + U.escapeHTML(s.cta) + '</h3>' +
          '<p>' + U.escapeHTML(s.description) + '</p>' +
          '<span class="media-handle">' + U.escapeHTML(s.handle) + ' ↗</span>' +
        '</a>'
      );
    })
    .join("");

  // Month-Grouped Schedule
  let selectedTeam = "all";
  const monthsWrap = document.getElementById("monthsWrap");

  function renderSchedule() {
    const games = D.schedule.filter(function (g) {
      return selectedTeam === "all" || g.teamKey === selectedTeam;
    });

    const groups = {};
    const order = [];
    games.forEach(function (g) {
      if (!groups[g.monthKey]) {
        groups[g.monthKey] = { label: g.monthLabel, items: [] };
        order.push(g.monthKey);
      }
      groups[g.monthKey].items.push(g);
    });

    monthsWrap.innerHTML = order
      .map(function (k) {
        const grp = groups[k];
        const rowsHtml = grp.items
          .map(function (g) {
            return (
              '<div class="sched-row">' +
                '<div>' +
                  '<div class="sched-date">' + U.escapeHTML(g.dateLabel) + '</div>' +
                  '<div class="sched-time">' + U.escapeHTML(g.timeLabel) + '</div>' +
                '</div>' +
                '<div>' +
                  '<span class="sched-team ' + U.escapeHTML(g.teamKey) + '">' + U.escapeHTML(g.team) + '</span>' +
                  '<div class="sched-opp">' + U.escapeHTML(g.opponent) + '</div>' +
                  '<div class="sched-loc">' + U.escapeHTML(g.rink + " · " + g.address) + '</div>' +
                '</div>' +
                '<div class="sched-btns">' +
                  '<a class="btn btn-ghost btn-xs" target="_blank" rel="noopener noreferrer" href="' + U.mapsUrl(g.address) + '">Directions</a>' +
                  '<button type="button" class="btn btn-navy btn-xs" data-ics="' + U.escapeHTML(g.id) + '">+ .ICS</button>' +
                '</div>' +
              '</div>'
            );
          })
          .join("");

        return (
          '<section class="month-group">' +
            '<div class="month-heading">' +
              '<span>' + U.escapeHTML(grp.label) + '</span>' +
              '<span class="month-count">' + grp.items.length + ' GAMES</span>' +
            '</div>' +
            '<div class="sched-table">' + rowsHtml + '</div>' +
          '</section>'
        );
      })
      .join("");
  }

  document.getElementById("monthFilters").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-team]");
    if (!btn) return;
    selectedTeam = btn.getAttribute("data-team");
    document.querySelectorAll("#monthFilters .pill").forEach(function (b) {
      b.classList.toggle("active", b === btn);
    });
    renderSchedule();
  });

  renderSchedule();

  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-ics]");
    if (!btn) return;
    const g = U.findGame(btn.getAttribute("data-ics"));
    if (g) U.downloadICS(g);
  });

  // Stat Ledger & Honors
  document.getElementById("statLedger").innerHTML =
    '<div class="ledger-head">' +
      '<h3>Current Club Stats · ' + U.escapeHTML(D.stats.club) + '</h3>' +
      '<span class="sec-kicker">VERIFIED CLUB METRICS</span>' +
    '</div>' +
    '<div class="ledger-grid">' +
      D.stats.items
        .map(function (st) {
          return '<div class="ledger-cell"><strong>' + U.escapeHTML(st.value) + '</strong><span>' + U.escapeHTML(st.label) + '</span></div>';
        })
        .join("") +
    '</div>';

  document.getElementById("honorsGrid").innerHTML = D.awards
    .map(function (aw) {
      return (
        '<article class="honor-card">' +
          '<img src="' + U.escapeHTML(aw.image) + '" alt="' + U.escapeHTML(aw.title) + '">' +
          '<div class="honor-body">' +
            '<span class="honor-tag">' + U.escapeHTML(aw.badge) + '</span>' +
            '<h3>' + U.escapeHTML(aw.title) + '</h3>' +
            '<p>' + U.escapeHTML(aw.description) + '</p>' +
          '</div>' +
        '</article>'
      );
    })
    .join("");

  // Story Text
  document.getElementById("storyText").innerHTML =
    '<p><strong>Current Teams:</strong> ' + p.currentTeams.map(U.escapeHTML).join(" · ") + '</p>' +
    p.paragraphs.map(function (t) { return '<p>' + U.escapeHTML(t) + '</p>'; }).join("");

  // Timeline
  document.getElementById("teamTimeline").innerHTML = D.teams
    .map(function (t) {
      return (
        '<article class="tl-item ' + (t.current ? "current" : "") + '">' +
          '<div class="tl-logo"><img src="' + U.escapeHTML(t.logo) + '" alt="' + U.escapeHTML(t.name) + '"></div>' +
          '<div>' +
            '<span class="tl-meta">' + U.escapeHTML(t.season) + (t.current ? " · ACTIVE" : "") + '</span>' +
            '<h3>' + U.escapeHTML(t.name) + '</h3>' +
            '<p>' + U.escapeHTML(t.story) + '</p>' +
          '</div>' +
        '</article>'
      );
    })
    .join("");

  // Gear Summary + Accordion + Maintenance
  document.getElementById("gearSummaryBox").innerHTML =
    '<p>' + U.escapeHTML(D.gear.intro) + '</p>' +
    '<div class="pillar-row">' +
      D.gear.pillars
        .map(function (pl) {
          return '<div class="pillar-mini"><strong>' + U.escapeHTML(pl.title) + '</strong><span>' + U.escapeHTML(pl.text) + '</span></div>';
        })
        .join("") +
    '</div>';

  const gearAccordion = document.getElementById("gearAccordion");
  gearAccordion.innerHTML = D.gear.items
    .map(function (it, idx) {
      return (
        '<div class="acc-item ' + (idx === 0 ? "open" : "") + '">' +
          '<button type="button" class="acc-btn" aria-expanded="' + (idx === 0 ? "true" : "false") + '">' +
            '<div>' +
              '<span class="acc-cat">' + U.escapeHTML(it.category + " · " + it.brand) + '</span>' +
              '<span class="acc-prod">' + U.escapeHTML(it.product) + '</span>' +
            '</div>' +
            '<span class="acc-plus">' + (idx === 0 ? "−" : "+") + '</span>' +
          '</button>' +
          '<div class="acc-body">' +
            '<div class="acc-grid">' +
              '<div>' +
                '<strong>Recommended Setup</strong>' +
                '<p>' + U.escapeHTML(it.recommendation) + '</p>' +
                '<div class="sched-btns">' +
                  it.links
                    .map(function (l) {
                      return '<a class="btn btn-royal btn-xs" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(l.url) + '">' + U.escapeHTML(l.label) + ' ↗</a>';
                    })
                    .join("") +
                '</div>' +
              '</div>' +
              '<div>' +
                '<strong>Buying Considerations</strong>' +
                '<p style="margin-bottom:0.35rem;color:#475569;">' + U.escapeHTML(it.summary) + '</p>' +
                '<ul>' +
                  it.considerations
                    .map(function (c) {
                      return '<li><strong>' + U.escapeHTML(c.label) + ':</strong> ' + U.escapeHTML(c.text) + '</li>';
                    })
                    .join("") +
                '</ul>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    })
    .join("");

  gearAccordion.addEventListener("click", function (e) {
    const btn = e.target.closest(".acc-btn");
    if (!btn) return;
    const item = btn.closest(".acc-item");
    const isOpen = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    btn.querySelector(".acc-plus").textContent = isOpen ? "−" : "+";
  });

  document.getElementById("careBox").innerHTML =
    '<h3>Maintenance Tips for Goalie Equipment</h3>' +
    '<div class="care-grid">' +
      D.gear.maintenance
        .map(function (m) {
          return '<div class="care-tip"><strong>' + U.escapeHTML(m.title) + '</strong><p>' + U.escapeHTML(m.text) + '</p></div>';
        })
        .join("") +
    '</div>';

  // Charity
  document.getElementById("charityCard").innerHTML =
    '<img src="' + U.escapeHTML(D.donate.image) + '" alt="DAWG Nation Hockey Foundation">' +
    '<div class="charity-copy">' +
      '<span class="sec-kicker">GIVING BACK TO HOCKEY</span>' +
      '<h2>' + U.escapeHTML(D.donate.subtitle) + '</h2>' +
      '<p>' + U.escapeHTML(D.donate.description) + '</p>' +
      '<div class="charity-btns">' +
        '<a class="btn btn-red" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(D.donate.donateUrl) + '">Donate via PayPal ↗</a>' +
        '<a class="btn btn-ghost" target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(D.donate.learnMoreUrl) + '">Visit DAWGNation.org ↗</a>' +
      '</div>' +
    '</div>';

  // Footer
  document.getElementById("footerRow").innerHTML =
    '<div><h3>LUCAS SAVES! · #95</h3><p>' + U.escapeHTML(D.brand.intro) + '</p></div>' +
    '<div><h3>Contact</h3><a href="mailto:' + U.escapeHTML(D.contact.email) + '">' + U.escapeHTML(D.contact.email) + '</a><a href="' + U.escapeHTML(D.contact.phoneHref) + '">' + U.escapeHTML(D.contact.phone) + '</a><p>' + U.escapeHTML(D.contact.address) + '</p></div>' +
    '<div><h3>Social Channels</h3>' + D.socials.map(function (s) { return '<a target="_blank" rel="noopener noreferrer" href="' + U.escapeHTML(s.url) + '">' + U.escapeHTML(s.platform + " · " + s.handle) + '</a>'; }).join("") + '</div>';
})();

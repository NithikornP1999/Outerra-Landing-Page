/* =========================================================================
   OUTERRA TRAVEL — SITE BEHAVIOUR
   Loads trips (Google Sheet or backup data), renders whichever page is
   open, and handles language, filters and the inquiry form.
   ========================================================================= */
(function () {
  "use strict";

  var D = window.OUTERRA;
  var YEAR = 2027;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);

  var state = { lang: "en", dest: "all", style: "all", month: "all" };
  var TRIPS = [];       // normalised trips
  var DEPARTURES = [];  // flattened, sorted departures

  /* ---------- small helpers ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function t(key, vars) {
    var str = (window.I18N[state.lang] && window.I18N[state.lang][key]) || window.I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { str = str.replace("{" + k + "}", vars[k]); });
    return str;
  }
  function L(obj) { return obj ? (obj[state.lang] || obj.en || "") : ""; }
  function locale() { return state.lang === "th" ? "th-TH" : "en-GB"; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function addDays(d, n) { var r = new Date(d); r.setDate(r.getDate() + n); return r; }
  function price(n) { return "฿" + new Intl.NumberFormat("en-US").format(n); }
  function monthName(i, style) { return new Intl.DateTimeFormat(locale(), { month: style || "long" }).format(new Date(YEAR, i, 1)); }
  function dayMonth(d) { return new Intl.DateTimeFormat(locale(), { day: "numeric", month: "short" }).format(d); }
  function isoOf(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function styleById(id) { return D.styles.filter(function (s) { return s.id === id; })[0]; }
  function hasLine() { return !!(D.contact.lineId && D.contact.lineUrl); }

  /* Accepts 2027-01-14, 2027/01/14, 14/01/2027 (day first) and Thai years (2570). */
  function parseDate(raw) {
    var s = String(raw || "").trim(), m, y, mo, d;
    if ((m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))) { y = +m[1]; mo = +m[2]; d = +m[3]; }
    else if ((m = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/))) { d = +m[1]; mo = +m[2]; y = +m[3]; }
    else return null;
    if (y > 2400) y -= 543; // Buddhist era
    var date = new Date(y, mo - 1, d);
    return isNaN(date) ? null : date;
  }
  function num(v) { var n = parseInt(String(v == null ? "" : v).replace(/[^\d]/g, ""), 10); return isNaN(n) ? null : n; }

  /* ---------- language ---------- */
  var savedLang = store("outerra-lang");
  if (savedLang === "th" || savedLang === "en") state.lang = savedLang;
  if (params.get("lang") === "th" || params.get("lang") === "en") state.lang = params.get("lang");

  /* ---------- trips: Google Sheet or backup ---------- */
  function parseCSV(text) {
    var rows = [], row = [], cell = "", q = false;
    text = text.replace(/^﻿/, "");
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += c;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    var head = (rows.shift() || []).map(function (h) { return h.trim().toLowerCase(); });
    return rows.filter(function (r) { return r.some(function (x) { return x.trim() !== ""; }); }).map(function (r) {
      var o = {}; head.forEach(function (h, k) { o[h] = (r[k] || "").trim(); }); return o;
    });
  }

  function tripsFromSheet(tripRows, depRows) {
    return tripRows.filter(function (r) { return r.id && !/^(no|n|false|0|hide)$/i.test(r.show || ""); }).map(function (r) {
      var id = r.id.toLowerCase();
      // Program-page settings (page, flightsIncluded, minGroup) come from js/data.js for the same id
      var backup = D.trips.filter(function (b) { return b.id === id; })[0] || {};
      return {
        id: id,
        days: num(r.days) || 0, nights: num(r.nights) || 0, price: num(r.price_thb) || 0,
        img: r.image_url || "assets/logo/mark.png",
        styles: (r.styles || "").split(/[,;]/).map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean),
        country: { en: r.country_en, th: r.country_th }, region: { en: r.region_en, th: r.region_th },
        name: { en: r.name_en, th: r.name_th }, blurb: { en: r.blurb_en, th: r.blurb_th },
        page: backup.page, flightsIncluded: backup.flightsIncluded, minGroup: backup.minGroup,
        departures: depRows.filter(function (d) { return (d.trip_id || "").toLowerCase() === id; }).map(function (d) {
          return { start: d.start_date, end: d.end_date, group: d.group, seats: d.seats_left === "" ? null : num(d.seats_left), price: num(d.price_thb), note: { en: d.note_en, th: d.note_th } };
        })
      };
    });
  }

  function setTrips(trips) {
    TRIPS = trips;
    DEPARTURES = [];
    trips.forEach(function (trip) {
      (trip.departures || []).forEach(function (dep) {
        var start = parseDate(dep.start);
        if (!start) return;
        var end = parseDate(dep.end) || addDays(start, Math.max(trip.days, 1) - 1);
        DEPARTURES.push({
          trip: trip, iso: isoOf(start), start: start, end: end, group: dep.group || "",
          seats: dep.seats === undefined ? null : dep.seats, price: dep.price || trip.price, note: dep.note || null, img: dep.img || trip.img
        });
      });
    });
    DEPARTURES.sort(function (a, b) { return a.start - b.start; });
  }

  function fetchText(url) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 8000);
    return fetch(url, { cache: "no-store", signal: ctrl && ctrl.signal }).then(function (r) {
      clearTimeout(timer);
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    });
  }

  function loadTrips(onReady) {
    var cfg = D.googleSheet || {};
    if (!cfg.tripsCsv || !cfg.departuresCsv) { setTrips(D.trips); onReady(); return; }

    // Show the last copy of the sheet straight away, then refresh it.
    var cached = null;
    try { cached = JSON.parse(store("outerra-sheet") || "null"); } catch (e) { cached = null; }
    if (cached && cached.src === cfg.tripsCsv) { setTrips(tripsFromSheet(cached.trips, cached.deps)); onReady(); }

    Promise.all([fetchText(cfg.tripsCsv), fetchText(cfg.departuresCsv)]).then(function (res) {
      var tr = parseCSV(res[0]), dp = parseCSV(res[1]);
      if (!tr.length) throw new Error("Trips sheet is empty");
      store("outerra-sheet", JSON.stringify({ src: cfg.tripsCsv, trips: tr, deps: dp }));
      setTrips(tripsFromSheet(tr, dp));
      onReady();
    }).catch(function (err) {
      console.warn("Outerra: could not load Google Sheet, using backup data.", err);
      if (!cached) { setTrips(D.trips); onReady(); }
    });
  }

  /* ---------- static text + contact ---------- */
  function applyStatic() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    // Dictionary strings are our own (only <em> markup), so innerHTML is safe.
    $$("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    $$("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    var titleKey = document.body.getAttribute("data-title");
    if (titleKey) document.title = t(titleKey);
    $("#langCode").textContent = state.lang.toUpperCase();
  }

  function applyContact() {
    var c = D.contact;
    document.body.classList.toggle("has-line", hasLine());
    $$("a.js-line, a.js-line-only").forEach(function (a) { if (hasLine()) a.href = c.lineUrl; });
    $$(".js-line-id").forEach(function (el) { el.textContent = c.lineId; });
    $$(".js-ig").forEach(function (a) { a.href = c.instagramUrl; });
    $$(".js-ig-handle").forEach(function (el) { el.textContent = c.instagramHandle; });
    // Thai local number (089-…) becomes +6689… for tap-to-call
    var tel = c.phone.replace(/[^\d+]/g, "").replace(/^0/, "+66");
    $$(".js-phone").forEach(function (a) { a.href = "tel:" + tel; a.textContent = c.phone; });
    $$(".js-email").forEach(function (a) { a.href = "mailto:" + c.email; a.textContent = c.email; });
    $$(".js-tat").forEach(function (el) { el.textContent = c.tatLicence; });
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------- selects ---------- */
  function option(value, label, selected) {
    return '<option value="' + esc(value) + '"' + (selected ? " selected" : "") + ">" + esc(label) + "</option>";
  }
  function guestOptions(selected) {
    var out = "";
    for (var i = 1; i <= 8; i++) out += option(i, i === 1 ? t("guests.one") : t("guests.many", { n: i }), String(i) === String(selected));
    return out + option("9+", t("guests.more"), selected === "9+");
  }
  /* Trips with announced details (not TBC) */
  function openTrips() { return TRIPS.filter(function (tr) { return !tr.tbc; }); }
  function destOptions(selected) {
    return openTrips().map(function (tr) { return option(tr.id, L(tr.country), selected === tr.id); }).join("");
  }
  /* Price block: regular price crossed out, main price, 8+ price */
  function priceHtml(trip, amount) {
    var main = amount || trip.price;
    return (trip.priceRegular && trip.priceRegular > main ? '<s class="price-was" aria-label="' + esc(t("pkg.regular") + " " + price(trip.priceRegular)) + '">' + price(trip.priceRegular) + "</s> " : "") +
      '<span class="price-now">' + price(main) + "</span>";
  }
  function priceExtraHtml(trip) {
    return (trip.priceGroup8 ? '<span class="price-note">' + esc(t("pkg.group8", { p: price(trip.priceGroup8) })) + "</span>" : "") +
      (trip.flightsIncluded === false ? '<span class="price-note">' + esc(t("pkg.exFlights")) + "</span>" : "");
  }

  /* ---------- HOME ---------- */
  function renderHome() {
    var form = $("#tripSearch");
    if (!form) return;
    var g = $("#tsGuests").value || store("outerra-guests") || "2";
    $("#tsDest").innerHTML = option("all", t("search.anyDest")) + destOptions($("#tsDest").value);
    var months = option("all", t("search.anyMonth"));
    for (var m = 0; m < 12; m++) months += option(m, monthName(m));
    var mv = $("#tsMonth").value; $("#tsMonth").innerHTML = months; if (mv) $("#tsMonth").value = mv;
    $("#tsGuests").innerHTML = guestOptions(g);
    $$(".js-trip-count").forEach(function (el) { el.textContent = String(TRIPS.length).padStart(2, "0"); });
    // Open programs on the home page
    var hp = $("#homePrograms");
    if (hp) {
      hp.innerHTML = openTrips().map(tripCardHtml).join("");
    }
  }

  /* ---------- DESTINATIONS ---------- */
  function renderDestinations() {
    var grid = $("#pkgGrid");
    if (!grid) return;
    var today = new Date();
    grid.innerHTML = TRIPS.map(function (trip) {
      if (trip.tbc) {
        // Not announced yet: everything shows TBC
        return (
          '<article class="pkg-card pkg-tbc reveal">' +
            '<div class="pkg-media"><img src="' + esc(trip.img) + '" alt="" loading="lazy" width="800" height="600"><span class="tbc-badge">TBC</span></div>' +
            '<div class="pkg-body">' +
              '<p class="pkg-meta">' + esc(t("pkg.tbcMeta")) + "</p>" +
              '<h2 class="pkg-name">' + esc(L(trip.country)) + "</h2>" +
              '<p class="pkg-blurb">' + esc(t("pkg.tbcText")) + "</p>" +
              '<dl class="pkg-facts">' +
                "<div><dt>" + esc(t("pkg.next")) + "</dt><dd>TBC</dd></div>" +
                "<div><dt>" + esc(t("pkg.from")) + '</dt><dd class="pkg-price">TBC</dd></div>' +
              "</dl>" +
              '<div class="pkg-actions"><a class="link-arrow" href="contact.html?trip=' + encodeURIComponent(trip.id + "|") + '">' + esc(t("pkg.tbcAsk")) +
                '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a></div>' +
            "</div>" +
          "</article>"
        );
      }
      var deps = DEPARTURES.filter(function (d) { return d.trip === trip; });
      var next = deps.filter(function (d) { return d.start >= today && d.seats !== 0; })[0];
      var tags = trip.styles.slice(0, 3).map(function (id) { var s = styleById(id); return s ? "<li>" + esc(L(s)) + "</li>" : ""; }).join("");
      var datesUrl = "calendar.html?dest=" + encodeURIComponent(trip.id);
      var mainUrl = trip.page || datesUrl;
      var blurb = L(trip.blurb);
      return (
        '<article class="pkg-card reveal">' +
          '<a class="pkg-media" href="' + esc(mainUrl) + '" tabindex="-1" aria-hidden="true">' +
            '<img src="' + esc(trip.img) + '" alt="" loading="lazy" width="800" height="600">' +
          "</a>" +
          '<div class="pkg-body">' +
            '<p class="pkg-meta">' + esc(L(trip.country)) + ' <span aria-hidden="true">·</span> ' + esc(t("pkg.days", { d: trip.days, n: trip.nights })) + "</p>" +
            '<h2 class="pkg-name"><a href="' + esc(mainUrl) + '">' + esc(L(trip.name)) + "</a></h2>" +
            (blurb ? '<p class="pkg-blurb">' + esc(blurb) + "</p>" : "") +
            '<ul class="tag-list">' + tags + "</ul>" +
            '<dl class="pkg-facts">' +
              "<div><dt>" + esc(t("pkg.next")) + "</dt><dd>" + (next ? esc(dayMonth(next.start)) : esc(t("pkg.none"))) +
                (deps.length ? ' <span class="pkg-deps">· ' + esc(deps.length === 1 ? t("pkg.count1") : t("pkg.count", { n: deps.length })) + "</span>" : "") + "</dd></div>" +
              "<div><dt>" + esc(t("pkg.from")) + '</dt><dd class="pkg-price">' + priceHtml(trip) + priceExtraHtml(trip) + "</dd></div>" +
            "</dl>" +
            '<div class="pkg-actions">' +
              (trip.page ? '<a class="btn btn-dark btn-sm" href="' + esc(trip.page) + '">' + esc(t("pkg.program")) + "</a>" : "") +
              '<a class="link-arrow" href="' + datesUrl + '">' + esc(t("pkg.dates")) + '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></a>' +
              (trip.pdf ? '<a class="link-arrow" href="' + esc(trip.pdf) + '" target="_blank" rel="noopener">PDF<svg class="icon" aria-hidden="true"><use href="#i-download"/></svg></a>' : "") +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- TRAVEL STYLES ---------- */
  function renderStyles() {
    var grid = $("#styleGrid");
    if (!grid) return;
    grid.innerHTML = D.styles.map(function (s) {
      var n = TRIPS.filter(function (tr) { return tr.styles.indexOf(s.id) !== -1; }).length;
      var label = n === 0 ? t("styles.count0") : n === 1 ? t("styles.count1") : t("styles.count", { n: n });
      return (
        '<li class="reveal"><a class="style-card" href="calendar.html?style=' + s.id + '">' +
          '<span class="style-icon"><img src="assets/icons/' + s.icon + '" alt="" width="64" height="64" loading="lazy"></span>' +
          '<span class="style-name">' + esc(L(s)) + "</span>" +
          '<span class="style-count">' + esc(label) + "</span>" +
          '<span class="style-go" aria-hidden="true"><svg class="icon"><use href="#i-arrow"/></svg></span>' +
        "</a></li>"
      );
    }).join("");
  }

  /* ---------- CALENDAR ---------- */
  function matches(dep, ignoreMonth) {
    if (state.dest !== "all" && dep.trip.id !== state.dest) return false;
    if (state.style !== "all" && dep.trip.styles.indexOf(state.style) === -1) return false;
    if (!ignoreMonth && state.month !== "all" && dep.start.getMonth() !== state.month) return false;
    return dep.start.getFullYear() === YEAR;
  }

  function syncUrl() {
    var p = new URLSearchParams();
    if (state.dest !== "all") p.set("dest", state.dest);
    if (state.style !== "all") p.set("style", state.style);
    if (state.month !== "all") p.set("month", state.month + 1);
    history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
  }

  function renderCalendarFilters() {
    if (!$("#calDest")) return;
    $("#calDest").innerHTML = option("all", t("cal.allDest")) + destOptions(state.dest);
    $("#calDest").value = state.dest;
    $("#calStyle").innerHTML = option("all", t("cal.allStyle")) + D.styles.map(function (s) { return option(s.id, L(s), state.style === s.id); }).join("");
    $("#calStyle").value = state.style;
  }

  function renderCalendar() {
    if (!$("#calList")) return;
    var inYear = DEPARTURES.filter(function (d) { return matches(d, true); });
    var counts = new Array(12).fill(0);
    inYear.forEach(function (d) { counts[d.start.getMonth()]++; });

    var chips = '<button type="button" class="month-chip month-all" data-month="all" aria-pressed="' + (state.month === "all") + '">' +
      '<span class="mc-name">' + esc(t("cal.allYear")) + '</span><span class="mc-count">' + inYear.length + "</span></button>";
    for (var m = 0; m < 12; m++) {
      var n = counts[m];
      var countLabel = n === 0 ? t("cal.monthDep0") : n === 1 ? t("cal.monthDep1") : t("cal.monthDeps", { n: n });
      chips += '<button type="button" class="month-chip' + (n === 0 ? " is-empty" : "") + '" data-month="' + m + '" aria-pressed="' + (state.month === m) + '"' +
        ' aria-label="' + esc(monthName(m) + ", " + countLabel) + '">' +
        '<span class="mc-name">' + esc(monthName(m, "short")) + "</span>" +
        '<span class="mc-dots" aria-hidden="true">' + new Array(Math.min(n, 4) + 1).join("<i></i>") + "</span>" +
        '<span class="mc-count" aria-hidden="true">' + n + "</span></button>";
    }
    $("#calMonths").innerHTML = chips;

    var list = inYear.filter(function (d) { return matches(d, false); });
    var total = list.length;
    var key = state.month === "all" ? (total === 1 ? "cal.summary1All" : "cal.summaryAll") : (total === 1 ? "cal.summary1Month" : "cal.summaryMonth");
    $("#calSummary").textContent = t(key, { n: total, m: state.month === "all" ? "" : monthName(state.month) });

    if (!total) {
      $("#calList").innerHTML = '<li class="cal-empty"><svg class="icon" aria-hidden="true"><use href="#i-cal"/></svg><p>' + esc(t("cal.empty")) +
        '</p><button class="btn btn-ghost btn-sm" type="button" data-action="reset">' + esc(t("cal.emptyBtn")) + "</button></li>";
      return;
    }

    var lastMonth = -1;
    $("#calList").innerHTML = list.map(function (d) {
      var trip = d.trip, group = "";
      if (state.month === "all" && d.start.getMonth() !== lastMonth) {
        lastMonth = d.start.getMonth();
        group = '<li class="cal-group" aria-hidden="true">' + esc(monthName(lastMonth) + " " + (state.lang === "th" ? YEAR + 543 : YEAR)) + "</li>";
      }
      return group + depRow(d, true);
    }).join("");
  }

  /* One departure row — used by the calendar and the program pages */
  function depStatus(d) {
    if (d.seats === 0) return { text: t("cal.full"), cls: "is-full" };
    if (d.seats !== null && d.seats <= 4) return { text: t("cal.few", { n: d.seats }), cls: "is-few" };
    return { text: d.seats === null ? t("cal.open") : t("cal.available", { n: d.seats }), cls: "is-open" };
  }
  function depRow(d, showTrip) {
    var trip = d.trip, st = depStatus(d);
    var tags = trip.styles.map(function (id) { var s = styleById(id); return s ? "<li>" + esc(L(s)) + "</li>" : ""; }).join("");
    var note = d.note && L(d.note) ? '<p class="dep-note">' + esc(L(d.note)) + "</p>" : "";
    var inquire = "contact.html?trip=" + encodeURIComponent(trip.id + "|" + d.iso);
    var groupLabel = d.group ? '<span class="dep-group">' + esc(t("cal.group", { g: d.group })) + "</span>" : "";
    var title = showTrip
      ? '<h2 class="dep-name">' + (trip.page ? '<a href="' + esc(trip.page) + '">' + esc(L(trip.name)) + "</a>" : esc(L(trip.name))) + "</h2>"
      : '<h3 class="dep-name">' + esc(dayMonth(d.start) + " – " + dayMonth(d.end)) + "</h3>";
    return (
      '<li class="dep' + (d.seats === 0 ? " is-soldout" : "") + '">' +
        '<div class="dep-date"><span class="dep-day">' + d.start.getDate() + '</span><span class="dep-mon">' + esc(monthName(d.start.getMonth(), "short")) + "</span></div>" +
        (showTrip ? '<img class="dep-thumb" src="' + esc(d.img) + '" alt="" loading="lazy" width="96" height="96">' : "") +
        '<div class="dep-info">' +
          groupLabel + title +
          '<p class="dep-range">' + (showTrip ? esc(dayMonth(d.start) + " – " + dayMonth(d.end)) + " · " : "") +
            esc(t("pkg.days", { d: trip.days, n: trip.nights })) + "</p>" +
          note +
          (showTrip ? '<ul class="tag-list">' + tags + "</ul>" : "") +
        "</div>" +
        '<div class="dep-side">' +
          '<span class="status ' + st.cls + '">' + esc(st.text) + "</span>" +
          '<span class="dep-price"><small>' + esc(t("pkg.from")) + "</small> " + priceHtml(trip, d.price) + priceExtraHtml(trip) + "</span>" +
          '<a class="btn ' + (d.seats === 0 ? "btn-ghost" : "btn-dark") + ' btn-sm" href="' + inquire + '">' +
            esc(d.seats === 0 ? t("cal.waitlist") : t("cal.inquire")) + "</a>" +
        "</div>" +
      "</li>"
    );
  }

  /* ---------- PROGRAM PAGES (oman.html, jordan.html, saudi-arabia.html) ----------
     Content comes from js/programs/<id>.js; dates and prices from js/data.js.
     Layout: hero with booking card, highlights, itinerary tabs (overview + one tab per day), price, comparison, Q&A, other trips. */
  function tripCardHtml(trip) {
    var deps = DEPARTURES.filter(function (d) { return d.trip === trip; });
    var dates = deps.map(function (d) {
      return '<li class="' + (d.seats === 0 ? "is-full" : "") + '">' + esc(dayMonth(d.start) + " – " + dayMonth(d.end)) +
        (d.seats === 0 ? ' <span class="hp-full">' + esc(t("cal.full")) + "</span>" : "") + "</li>";
    }).join("");
    return '<li class="hp-card reveal"><a href="' + esc(trip.page || "calendar.html?dest=" + trip.id) + '">' +
      '<span class="hp-media"><img src="' + esc(trip.img) + '" alt="" loading="lazy" width="800" height="600"></span>' +
      '<span class="hp-body"><span class="pkg-meta">' + esc(t("pkg.days", { d: trip.days, n: trip.nights })) + "</span>" +
      '<span class="hp-name">' + esc(L(trip.country)) + "</span>" +
      '<ul class="hp-dates">' + dates + "</ul>" +
      '<span class="hp-price"><small>' + esc(t("pkg.from")) + "</small> " + priceHtml(trip) + "</span>" +
      '<span class="link-arrow">' + esc(t("pkg.program")) + '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></span></span>' +
    "</a></li>";
  }

  function renderProgram() {
    var root = $("#program");
    if (!root) return;
    var P = (window.OUTERRA_PROGRAMS || {})[root.getAttribute("data-program")];
    if (!P) return;
    var trip = TRIPS.filter(function (x) { return x.id === P.tripId; })[0];
    var li = function (arr) { return (arr || []).map(function (x) { return "<li>" + esc(L(x)) + "</li>"; }).join(""); };
    var set = function (sel, html) { var el = $(sel); if (el) el.innerHTML = html; };
    var H = P.headings || {};
    var deps = trip ? DEPARTURES.filter(function (d) { return d.trip === trip; }) : [];
    var range = function (d) { return dayMonth(d.start) + " – " + dayMonth(d.end); };

    // Hero
    set("#pgCrumb", esc(trip ? L(trip.country) : L(P.title)));
    set("#pgKicker", esc(L(P.kicker)));
    set("#pgTitle", esc(L(P.title)));
    set("#pgTagline", esc(L(P.tagline)));
    var chip = function (icon, text) { return '<li><svg class="icon" aria-hidden="true"><use href="#' + icon + '"/></svg>' + esc(text) + "</li>"; };
    if (trip) {
      set("#pgFacts",
        chip("i-cal", deps.map(range).join(" · ")) +
        chip("i-clock", t("pkg.days", { d: trip.days, n: trip.nights })) +
        chip("i-users", t("pg.smallGroup")));
    }
    $$(".js-pdf").forEach(function (a) {
      if (trip && trip.pdf) { a.href = trip.pdf; a.hidden = false; } else { a.hidden = true; }
    });

    // Booking card
    var inquireFor = function (d) { return "contact.html?trip=" + encodeURIComponent(P.tripId + "|" + (d ? d.iso : "")); };
    var firstOpen = deps.filter(function (d) { return d.seats !== 0; })[0] || deps[0];
    var setInquire = function (d) { $$(".js-inquire").forEach(function (a) { a.href = inquireFor(d); }); };
    setInquire(firstOpen);
    if (trip) {
      set("#bookRegular", trip.priceRegular ? "<s>" + price(trip.priceRegular) + "</s>" : "");
      set("#bookPrice", price(trip.price));
      set("#bookGroup8", (trip.priceGroup8 ? esc(t("pkg.group8", { p: price(trip.priceGroup8) })) + " · " : "") +
        esc(t("pg.priceMin", { n: trip.minGroup || 4 })) + (trip.flightsIncluded === false ? " · " + esc(t("pkg.exFlights")) : ""));
      var fact = function (icon, k, v) {
        return '<div><dt><svg class="icon" aria-hidden="true"><use href="#' + icon + '"/></svg>' + esc(t(k)) + "</dt><dd>" + esc(v) + "</dd></div>";
      };
      set("#bookFacts",
        fact("i-clock", "pg.factLength", t("pkg.days", { d: trip.days, n: trip.nights })) +
        fact("i-users", "pg.factType", t("pg.factTypeVal")) +
        ((P.flights && P.flights[0]) ? fact("i-plane", "pg.factFlight", L(P.flights[0].airline)) : ""));
      set("#bookDeps", deps.map(function (d) {
        var full = d.seats === 0;
        return '<label class="book-dep' + (full ? " is-full" : "") + '">' +
          '<input type="radio" name="bookDep" value="' + esc(d.iso) + '"' + (d === firstOpen ? " checked" : "") + ">" +
          '<span class="book-dep-main">' + (d.group ? '<small>' + esc(t("cal.group", { g: d.group })) + "</small>" : "") + esc(range(d)) + "</span>" +
          '<span class="book-dep-status">' + esc(full ? t("cal.full") : t("cal.open")) + "</span></label>";
      }).join(""));
      $$("#bookDeps input").forEach(function (r) {
        r.addEventListener("change", function () {
          setInquire(deps.filter(function (d) { return d.iso === r.value; })[0]);
        });
      });
    }

    // Special (e.g. F1)
    var sp = $("#pgSpecial");
    if (sp) {
      sp.hidden = !P.special;
      if (P.special) {
        set("#pgSpecialEyebrow", esc(L(P.special.eyebrow)));
        set("#specialTitle", L(P.special.title));
        set("#pgSpecialText", esc(L(P.special.text)));
        set("#pgSpecialList", li(P.special.items));
      }
    }

    // Highlights: photo cards with the name over the image
    set("#pgHighlights", P.highlights.map(function (h) {
      return '<li class="tp-hl-card reveal"><img src="' + esc(h.img) + '" alt="" loading="lazy" width="900" height="1200">' +
        '<div class="tp-hl-body"><h3>' + esc(L(h.name)) + "</h3><p>" + esc(L(h.text)) + "</p></div></li>";
    }).join(""));

    // Route map (used in the overview tab)
    var stops = P.route;
    var path = stops.map(function (s, i) { return (i ? "L" : "M") + s.x + " " + s.y; }).join(" ");
    var dots = stops.filter(function (s) { return s.code !== "E"; }).map(function (s) {
      var label = s.code === "S" ? s.name + " · " + t("pg.startEnd") : s.name;
      var anchorEnd = s.side ? s.side === "left" : s.x > 62;
      return '<g class="rt-stop"><circle cx="' + s.x + '" cy="' + s.y + '" r="2.4"/><text x="' + s.x + '" y="' + (s.y + 0.9) + '">' + esc(s.code) + "</text>" +
        '<text class="rt-label" x="' + (anchorEnd ? s.x - 3.6 : s.x + 3.6) + '" y="' + (s.y + 0.9) + '"' + (anchorEnd ? ' text-anchor="end"' : "") + ">" + esc(label) + "</text></g>";
    }).join("");
    var seas = (P.seas || []).map(function (m) { return '<text class="rt-sea" x="' + m.x + '" y="' + m.y + '">' + esc(m.text) + "</text>"; }).join("");
    var mapSvg = '<svg viewBox="0 0 100 80" role="img" aria-label="' + esc(t("pg.mapLabel", { r: stops.map(function (s) { return s.name; }).join(", ") })) + '">' +
      seas + '<path class="rt-line" d="' + path + '"/>' + dots + "</svg>";
    // A map image from the PDF (routeMap in js/programs/<id>.js) replaces the drawn map
    var RM = P.routeMap;
    if (RM) {
      var sz = RM.size, c = RM.crop || [0, 0, sz[0], sz[1]];
      mapSvg = '<div class="rt-crop" style="aspect-ratio:' + c[2] + "/" + c[3] + '"><img src="' + esc(RM.src) + '" alt="' +
        esc(t("pg.mapLabel", { r: stops.map(function (s) { return s.name; }).join(", ") })) + '" width="' + sz[0] + '" height="' + sz[1] + '" decoding="async" style="width:' +
        (sz[0] / c[2] * 100).toFixed(3) + "%;left:" + (-c[0] / c[2] * 100).toFixed(3) + "%;top:" + (-c[1] / c[3] * 100).toFixed(3) + '%">' +
        // patch = [x, y, w, h, colour]: paints over the PDF page number
        (RM.patch ? '<span aria-hidden="true" style="position:absolute;background:' + RM.patch[4] + ";left:" + ((RM.patch[0] - c[0]) / c[2] * 100).toFixed(3) + "%;top:" +
          ((RM.patch[1] - c[1]) / c[3] * 100).toFixed(3) + "%;width:" + (RM.patch[2] / c[2] * 100).toFixed(3) + "%;height:" + (RM.patch[3] / c[3] * 100).toFixed(3) + '%"></span>' : "") +
        "</div>";
    }
    var stopsHtml = stops.filter(function (s) { return !(RM && RM.hideEnd && s.code === "E"); }).map(function (s) {
      return '<li><span class="rt-code">' + esc(s.code) + "</span><div><h4>" + esc(s.name) + "</h4>" +
        (s.drive ? '<p class="rt-drive">' + esc(t("pg.drive", { h: L(s.drive) })) + "</p>" : "") +
        "<p>" + esc(L(s.text)) + "</p></div></li>";
    }).join("");

    // Photos (and an optional YouTube video) at the top of each day.
    // In js/programs/<id>.js: photos: ["assets/img/..jpg", ...], video: "YouTube video id"
    function dayMedia(d, place) {
      var ph = d.photos || [], html = "";
      if (d.video) {
        html += '<div class="day-video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(d.video) + '?rel=0" title="' + esc(place) + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
      }
      if (ph.length) {
        html += '<div class="day-gallery n' + Math.min(ph.length, 3) + '">' + ph.slice(0, 3).map(function (src, k) {
          return '<figure><img src="' + esc(src) + '" alt="' + (k ? "" : esc(place)) + '" loading="lazy" width="1200" height="800"></figure>';
        }).join("") + "</div>";
      }
      return html;
    }

    // Itinerary tabs: overview + days
    var tabs = [{ id: "ov", small: t("pg.overviewSmall"), label: t("pg.overview") }].concat(P.days.map(function (d) {
      return { id: "d" + d.day, small: t("pg.day", { n: d.day }), label: L(d.place), day: d };
    }));
    set("#pgTabs", tabs.map(function (tb, i) {
      return '<button type="button" role="tab" class="tp-tab" id="tab-' + tb.id + '" aria-controls="panel-' + tb.id + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' +
        '<span class="tp-tab-num" aria-hidden="true">' + (tb.day ? tb.day.day : '<svg class="icon"><use href="#i-compass"/></svg>') + "</span>" +
        '<span class="tp-tab-text"><small>' + esc(tb.small) + "</small>" + esc(tb.label) + "</span></button>";
    }).join(""));
    var overview =
      '<h3 class="tp-panel-title">' + esc(L(P.whyTitle) || t("pg.overview")) + "</h3>" +
      '<ul class="tp-why">' + li(P.why) + "</ul>" +
      ((P.flights || []).length ? '<h4 class="tp-sub">' + esc(t("pg.flightsTitle")) + '</h4><ul class="pg-flights">' + P.flights.map(function (f) {
        return '<li><svg class="icon" aria-hidden="true"><use href="#i-plane"/></svg><span>' + esc(L(f.airline)) +
          (f.times ? "<small>" + esc(L(f.times)) + "</small>" : "") + "</span></li>";
      }).join("") + "</ul>" : "") +
      (P.privateNote ? '<p class="pg-private">' + esc(L(P.privateNote)) + "</p>" : "") +
      ((P.activities || []).length ? '<h4 class="tp-sub">' + esc(t("pg.actTitle")) + '</h4><ul class="tick-list">' + li(P.activities) + "</ul>" +
        (P.activitiesNote ? '<p class="tp-note">' + esc(L(P.activitiesNote)) + "</p>" : "") : "") +
      '<h4 class="tp-sub">' + (L(H.route) ? L(H.route).replace(/<[^>]+>/g, "") : esc(t("pg.routeEyebrow"))) + "</h4>" +
      '<div class="tp-route' + (P.routeMap ? " has-img" : "") + '"><div class="rt-map">' + mapSvg + '</div><ol class="rt-stops">' + stopsHtml + "</ol></div>" +
      (P.routeTotal ? '<p class="tp-note">' + esc(L(P.routeTotal)) + "</p>" : "");
    set("#pgPanels", tabs.map(function (tb, i) {
      var body;
      if (!tb.day) body = overview;
      else {
        var d = tb.day;
        body = dayMedia(d, L(d.place)) +
          '<p class="tp-panel-kicker">' + esc(t("pg.day", { n: d.day })) + "</p>" +
          '<h3 class="tp-panel-title">' + esc(L(d.place)) + "</h3>" +
          '<ol class="day-items">' + d.items.map(function (it) {
            var time = it.time ? (typeof it.time === "string" ? it.time : L(it.time)) : "";
            var txt = esc(it[state.lang] || it.en).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
            var sub = (it.sub || []).length ? '<ul class="day-sub">' + it.sub.map(function (x) { return "<li>" + esc(L(x)) + "</li>"; }).join("") + "</ul>" : "";
            return '<li class="' + (time ? "has-time" : "is-bullet") + '"><span class="day-time">' + esc(time) + "</span><div><p>" + txt + "</p>" + sub + "</div></li>";
          }).join("") + "</ol>" +
          (d.stay ? '<p class="day-stay"><svg class="icon" aria-hidden="true"><use href="#i-bed"/></svg><span>' + esc(t("pg.stay")) + "</span> " + esc(L(d.stay)) + "</p>" : "") +
          '<div class="tp-panel-nav">' +
            '<button type="button" class="btn btn-outline btn-sm" data-go="' + (i - 1) + '">' + esc(t("pg.prevDay")) + "</button>" +
            (i < tabs.length - 1 ? '<button type="button" class="btn btn-dark btn-sm" data-go="' + (i + 1) + '">' + esc(t("pg.nextDay")) + "</button>" : "") +
          "</div>";
      }
      return '<div class="tp-panel" role="tabpanel" id="panel-' + tb.id + '" aria-labelledby="tab-' + tb.id + '"' + (i ? " hidden" : "") + ">" + body + "</div>";
    }).join(""));
    var tabEls = $$("#pgTabs .tp-tab"), panelEls = $$("#pgPanels .tp-panel");
    var show = function (n, focus) {
      n = Math.max(0, Math.min(tabEls.length - 1, n));
      tabEls.forEach(function (b, j) { b.setAttribute("aria-selected", j === n); b.tabIndex = j === n ? 0 : -1; });
      panelEls.forEach(function (p, j) { p.hidden = j !== n; });
      if (focus) tabEls[n].focus();
      return n;
    };
    tabEls.forEach(function (b, j) {
      b.addEventListener("click", function () {
        show(j);
        if (window.matchMedia("(max-width: 860px)").matches) panelEls[j].scrollIntoView({ behavior: "smooth", block: "start" });
      });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); show(j + 1, true); }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); show(j - 1, true); }
      });
    });
    $$("#pgPanels [data-go]").forEach(function (b) {
      b.addEventListener("click", function () {
        var n = show(+b.getAttribute("data-go"));
        var top = $("#itinerary").getBoundingClientRect().top + window.scrollY - 70;
        if (window.scrollY > top) window.scrollTo({ top: top, behavior: "smooth" });
        tabEls[n].scrollIntoView({ block: "nearest", inline: "nearest" });
      });
    });

    // Price
    if (trip) {
      set("#pgPriceRegular", trip.priceRegular ? esc(t("pkg.regular")) + " <s>" + price(trip.priceRegular) + "</s>" : "");
      set("#pgPriceLabel", esc(t("pg.priceMin", { n: trip.minGroup || 4 })));
      set("#pgPrice", price(trip.price));
      set("#pgPriceGroup8", trip.priceGroup8 ? esc(t("pg.price8")) + " <strong>" + price(trip.priceGroup8) + "</strong>" : "");
      set("#ctaPrice", price(trip.price));
    }
    set("#pgPriceNote", esc(L(P.priceNote)));
    set("#pgIncluded", li(P.included));
    set("#pgExcluded", li(P.excluded));

    // Difference
    set("#pgDiff", P.difference.map(function (r) {
      return "<tr><th scope=\"row\">" + esc(L(r.topic)) + "</th><td>" + esc(L(r.us)) + "</td><td>" + esc(L(r.them)) + "</td></tr>";
    }).join(""));

    // Before you book
    set("#pgSuits", li(P.suits));
    set("#pgPacking", li(P.packing));
    set("#pgKnow", li(P.goodToKnow));

    // Other trips
    set("#pgMore", openTrips().filter(function (x) { return x !== trip; }).map(tripCardHtml).join(""));

    // CTA
    set("#ctaTitle", L(H.cta) || esc(t("cta.inquire")));
  }

  function setFilters(patch) {
    Object.keys(patch).forEach(function (k) { state[k] = patch[k]; });
    renderCalendarFilters();
    renderCalendar();
    syncUrl();
  }

  /* ---------- ABOUT ---------- */
  function renderAbout() {
    if (!$("#testiGrid")) return;
    $("#testiGrid").innerHTML = D.testimonials.map(function (q) {
      return (
        '<li class="testi reveal">' +
          '<svg class="icon testi-quote" aria-hidden="true"><use href="#i-quote"/></svg>' +
          '<p class="sr-only">5 / 5</p>' +
          '<div class="testi-stars" aria-hidden="true">' + new Array(6).join('<svg class="icon"><use href="#i-star"/></svg>') + "</div>" +
          "<blockquote><p>" + esc(L(q.quote)) + "</p></blockquote>" +
          '<p class="testi-who"><span class="testi-avatar" aria-hidden="true">' + esc(q.name.charAt(0)) + "</span>" +
            "<span><strong>" + esc(q.name) + "</strong><span>" + esc(L(q.trip)) + "</span></span></p>" +
        "</li>"
      );
    }).join("");
    $("#partnerRow").innerHTML = D.partners.map(function (p) { return '<li class="partner">' + esc(p) + "</li>"; }).join("");
  }

  /* ---------- CONTACT (trip list) ---------- */
  function renderContactSelects() {
    var fTrip = $("#fTrip");
    if (!fTrip) return;
    var current = fTrip.value || params.get("trip") || "";
    var html = option("", t("form.notSure"));
    TRIPS.forEach(function (trip) {
      var deps = DEPARTURES.filter(function (d) { return d.trip === trip; });
      html += '<optgroup label="' + esc(L(trip.name)) + '">';
      if (!deps.length) html += option(trip.id + "|", L(trip.country) + " · " + (trip.tbc ? "TBC" : t("pkg.none")));
      deps.forEach(function (d) {
        html += option(trip.id + "|" + d.iso, L(trip.country) + (d.group ? " · " + t("cal.group", { g: d.group }) : "") + " · " + dayMonth(d.start) + " – " + dayMonth(d.end) + (d.seats === 0 ? " (" + t("cal.full") + ")" : ""));
      });
      html += "</optgroup>";
    });
    fTrip.innerHTML = html;
    fTrip.value = current;
    if (fTrip.value !== current) fTrip.value = "";
    var fGuests = $("#fGuests");
    fGuests.innerHTML = guestOptions(fGuests.value || store("outerra-guests") || "2");
  }

  /* ---------- PRIVATE TOUR (program list) ---------- */
  // Programs come from the join-group trips in data.js; ?trip=<id> preselects one.
  function renderPrivateSelects() {
    var fProgram = $("#fProgram");
    if (!fProgram) return;
    var current = fProgram.value || (params.get("trip") || "").split("|")[0];
    var open = TRIPS.filter(function (tr) { return !tr.tbc; });
    var soon = TRIPS.filter(function (tr) { return tr.tbc; });
    var group = function (label, list) {
      return list.length ? '<optgroup label="' + esc(label) + '">' + list.map(function (tr) {
        return option(tr.id, L(tr.name) + (tr.days ? " · " + t("pkg.days", { d: tr.days, n: tr.nights }) : ""));
      }).join("") + "</optgroup>" : "";
    };
    fProgram.innerHTML = option("", t("pv.programPick")) + group(t("pv.groupJoin"), open) + group(t("pv.groupSoon"), soon) +
      option("other", t("pv.programOther"));
    fProgram.value = current;
    if (fProgram.value !== current) fProgram.value = "";
    var fGuests = $("#fGuests");
    fGuests.innerHTML = guestOptions(fGuests.value || "4");
    var from = $("#fFrom"), to = $("#fTo");
    var today = new Date().toISOString().slice(0, 10);
    from.min = today; to.min = from.value || today;
    from.onchange = function () { to.min = from.value || today; if (to.value && to.value < from.value) to.value = ""; };
  }

  /* ---------- render everything for this page ---------- */
  function renderData() {
    renderHome();
    renderDestinations();
    renderStyles();
    renderCalendarFilters();
    renderCalendar();
    renderContactSelects();
    renderPrivateSelects();
    renderProgram();
    $$(".js-loading").forEach(function (el) { el.hidden = true; });
    observeReveals();
  }
  function renderAll() {
    applyStatic();
    renderAbout();
    if (TRIPS.length) renderData();
    observeReveals();
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var el;
    if ((el = e.target.closest(".month-chip"))) {
      var m = el.getAttribute("data-month");
      setFilters({ month: m === "all" ? "all" : +m });
      var again = $('.month-chip[data-month="' + m + '"]');
      if (again) again.focus();
    } else if (e.target.closest('[data-action="reset"]') || e.target.closest("#calReset")) {
      setFilters({ dest: "all", style: "all", month: "all" });
    }
  });

  if ($("#calDest")) {
    $("#calDest").addEventListener("change", function () { setFilters({ dest: this.value }); });
    $("#calStyle").addEventListener("change", function () { setFilters({ style: this.value }); });
    if (params.get("dest")) state.dest = params.get("dest");
    if (params.get("style")) state.style = params.get("style");
    var pm = parseInt(params.get("month"), 10);
    if (pm >= 1 && pm <= 12) state.month = pm - 1;
  }

  if ($("#tripSearch")) {
    $("#tripSearch").addEventListener("submit", function (e) {
      e.preventDefault();
      store("outerra-guests", $("#tsGuests").value);
      var p = new URLSearchParams();
      if ($("#tsDest").value !== "all") p.set("dest", $("#tsDest").value);
      if ($("#tsMonth").value !== "all") p.set("month", +$("#tsMonth").value + 1);
      location.href = "calendar.html" + (p.toString() ? "?" + p : "");
    });
  }

  $("#langToggle").addEventListener("click", function () {
    state.lang = state.lang === "en" ? "th" : "en";
    store("outerra-lang", state.lang);
    if (params.has("lang")) { params.delete("lang"); history.replaceState(null, "", location.pathname + (params.toString() ? "?" + params : "")); }
    renderAll();
    $$(".field.has-error input").forEach(validateField);
  });

  /* header + mobile menu */
  var header = $(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var menuBtn = $("#menuToggle"), mobileNav = $("#mobileNav");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    mobileNav.hidden = !open;
    header.classList.toggle("menu-open", open);
    menuBtn.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
  window.matchMedia("(min-width: 1100px)").addEventListener("change", function (mq) { if (mq.matches) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
  });

  /* "How we're different": show both columns, Outerra only, or the typical tour only */
  var vsBox = $("#vsCompare");
  if (vsBox) $$(".vs-btn", vsBox).forEach(function (b) {
    b.addEventListener("click", function () {
      vsBox.setAttribute("data-view", b.getAttribute("data-view"));
      $$(".vs-btn", vsBox).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    });
  });

  /* scroll reveal */
  var io = ("IntersectionObserver" in window && !reduceMotion) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function observeReveals() {
    $$(".reveal:not(.in):not([data-observed])").forEach(function (el, i) {
      if (!io) { el.classList.add("in"); return; }
      el.setAttribute("data-observed", "");
      el.style.transitionDelay = (i % 6) * 40 + "ms";
      io.observe(el);
    });
  }

  /* ---------- inquiry form ---------- */
  var form = $("#inquiryForm");
  var rules = {
    fName:  { key: "form.errName",  test: function (v) { return v.trim().length >= 2; } },
    fEmail: { key: "form.errEmail", test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } },
    fPhone: { key: "form.errPhone", test: function (v) { return v.replace(/\D/g, "").length >= 9; } }
  };
  function validateField(input) {
    var rule = rules[input.id];
    if (!rule) return true;
    var ok = rule.test(input.value);
    input.closest(".field").classList.toggle("has-error", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    $("#" + input.id + "Err").textContent = ok ? "" : t(rule.key);
    return ok;
  }

  if (form) {
    Object.keys(rules).forEach(function (id) {
      var input = document.getElementById(id);
      input.addEventListener("blur", function () { if (input.value) validateField(input); });
      input.addEventListener("input", function () { if (input.closest(".field").classList.contains("has-error")) validateField(input); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var invalid = Object.keys(rules).map(function (id) { return document.getElementById(id); }).filter(function (inp) { return !validateField(inp); });
      var box = $("#formErrors");
      if (invalid.length) {
        $("#formErrorList").innerHTML = invalid.map(function (inp) {
          return '<li><a href="#' + inp.id + '">' + esc(t(rules[inp.id].key)) + "</a></li>";
        }).join("");
        box.hidden = false;
        box.focus();
        return;
      }
      box.hidden = true;
      var btn = $("#formSubmit");
      btn.disabled = true;
      btn.classList.add("is-loading");
      btn.querySelector(".btn-label").textContent = t("form.sending");

      var done = function (ok) {
        btn.disabled = false;
        btn.classList.remove("is-loading");
        btn.querySelector(".btn-label").textContent = t("form.submit");
        if (ok) { form.hidden = true; $("#formSuccess").hidden = false; $("#formSuccess").focus(); }
        else { $("#formErrorList").innerHTML = "<li>" + esc(t("form.errSend")) + "</li>"; box.hidden = false; box.focus(); }
      };
      if (!D.formEndpoint) { setTimeout(function () { done(true); }, 700); return; } // not connected yet
      fetch(D.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) { done(r.ok); }).catch(function () { done(false); });
    });

    $("#formErrors").addEventListener("click", function (e) {
      var a = e.target.closest("a[href^='#f']");
      if (a) { e.preventDefault(); document.getElementById(a.getAttribute("href").slice(1)).focus(); }
    });
    $("#formAgain").addEventListener("click", function () {
      form.reset();
      $$(".field.has-error", form).forEach(function (f) { f.classList.remove("has-error"); });
      $("#formSuccess").hidden = true;
      form.hidden = false;
      $("#fName").focus();
    });
  }

  /* ---------- go ---------- */
  applyContact();
  renderAll();
  loadTrips(renderData);
})();

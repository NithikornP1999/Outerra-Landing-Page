/* =========================================================================
   OUTERRA TRAVEL — SHARED LAYOUT
   Injects the icon sprite, header, footer and floating LINE button into
   every page, so the menu only needs editing here.
   ========================================================================= */
(function () {
  "use strict";

  /* Menu: [file, translation key]. The current page is highlighted. */
  var NAV = [
    ["destinations.html", "nav.destinations"],
    ["calendar.html", "nav.calendar"],
    ["styles.html", "nav.styles"],
    ["about.html", "nav.about"],
    ["faq.html", "nav.faq"],
    ["contact.html", "nav.contact"],
    ["payment.html", "nav.payment"]
  ];

  var SPRITE =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' +
    '<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></symbol>' +
    '<symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.8-.8L3 20.5l1.4-4.3A8 8 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/></symbol>' +
    '<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>' +
    '<symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></symbol>' +
    '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></symbol>' +
    '<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>' +
    '<symbol id="i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></symbol>' +
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>' +
    '<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>' +
    '<symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/></symbol>' +
    '<symbol id="i-card" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></symbol>' +
    '<symbol id="i-plane" viewBox="0 0 24 24"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></symbol>' +
    '<symbol id="i-flag" viewBox="0 0 24 24"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/></symbol>' +
    '<symbol id="i-group" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><circle cx="5" cy="10" r="2.5"/><circle cx="19" cy="10" r="2.5"/><path d="M6 20a6 6 0 0 1 12 0M1.5 19a4 4 0 0 1 5-3.8M22.5 19a4 4 0 0 0-5-3.8"/></symbol>' +
    '<symbol id="i-tag" viewBox="0 0 24 24"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/></symbol>' +
    '<symbol id="i-phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></symbol>' +
    '<symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></symbol>' +
    '<symbol id="i-quote" viewBox="0 0 24 24"><path d="M3 21c3 0 7-1 7-8V5c0-1.3-.8-2-2-2H4c-1.3 0-2 .7-2 2v6c0 1.3.8 2 2 2h3c0 4-2 6-4 6zM15 21c3 0 7-1 7-8V5c0-1.3-.8-2-2-2h-4c-1.3 0-2 .7-2 2v6c0 1.3.8 2 2 2h3c0 4-2 6-4 6z"/></symbol>' +
    '<symbol id="i-star" viewBox="0 0 24 24"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></symbol>' +
    '<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>' +
    '<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></symbol>' +
    '<symbol id="i-alert" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></symbol>' +
    '<symbol id="i-ig" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r=".6"/></symbol>' +
    '<symbol id="i-qr" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></symbol>' +
    '<symbol id="i-bank" viewBox="0 0 24 24"><path d="M3 21h18M4 10h16M5 10v8M9 10v8M15 10v8M19 10v8M12 3l9 5H3z"/></symbol>' +
    '<symbol id="i-lock" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></symbol>' +
    '<symbol id="i-bed" viewBox="0 0 24 24"><path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="1.8"/></symbol><symbol id="i-download" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 19h16"/></symbol>' +
    '<symbol id="i-receipt" viewBox="0 0 24 24"><path d="M5 2v20l3-2 2 2 2-2 2 2 2-2 3 2V2l-3 2-2-2-2 2-2-2-2 2z"/><path d="M9 8h6M9 12h6M9 16h4"/></symbol>' +
    "</svg>";

  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function navLinks() {
    return NAV.map(function (n) {
      var cur = n[0] === here ? ' aria-current="page"' : "";
      return '<li><a href="' + n[0] + '"' + cur + ' data-i18n="' + n[1] + '"></a></li>';
    }).join("");
  }

  var header =
    '<a class="skip-link" href="#main" data-i18n="skip"></a>' +
    '<header class="site-header" id="top">' +
      '<div class="header-inner">' +
        '<a href="index.html" class="brand" data-i18n-aria="aria.brand">' +
          '<span class="brand-lockup"><img class="brand-mark brand-light" src="assets/logo/mark-white.png" alt="" width="886" height="254"><img class="brand-mark brand-dark" src="assets/logo/mark.png" alt="" width="886" height="254"><span class="brand-name">Outerra</span><span class="brand-sub">Travels</span></span>' +
        "</a>" +
        '<nav class="main-nav" aria-label="Main"><ul><li><a href="index.html"' + (here === "index.html" ? ' aria-current="page"' : "") + ' data-i18n="nav.home"></a></li>' + navLinks() + "</ul></nav>" +
        '<div class="header-actions">' +
          '<button class="lang-toggle" type="button" id="langToggle" data-i18n-aria="aria.lang">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-globe"/></svg><span class="lang-code" id="langCode">EN</span>' +
          "</button>" +
          '<a class="btn btn-light btn-sm header-cta js-line-only" href="#" target="_blank" rel="noopener">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg><span data-i18n="cta.line"></span></a>' +
          '<a class="btn btn-light btn-sm header-cta js-no-line" href="contact.html">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-mail"/></svg><span data-i18n="cta.inquire"></span></a>' +
          '<button class="menu-toggle" type="button" id="menuToggle" aria-expanded="false" aria-controls="mobileNav">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-menu"/></svg><span class="sr-only" data-i18n="nav.menu"></span>' +
          "</button>" +
        "</div>" +
      "</div>" +
      '<div class="mobile-nav" id="mobileNav" hidden>' +
        '<ul><li><a href="index.html"' + (here === "index.html" ? ' aria-current="page"' : "") + ' data-i18n="nav.home"></a></li>' + navLinks() + "</ul>" +
        '<a class="btn btn-gold btn-block js-line-only" href="#" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg><span data-i18n="cta.line"></span></a>' +
        '<a class="btn btn-gold btn-block js-no-line" href="contact.html"><svg class="icon" aria-hidden="true"><use href="#i-mail"/></svg><span data-i18n="cta.inquire"></span></a>' +
      "</div>" +
    "</header>";

  var footer =
    '<footer class="site-footer">' +
      '<div class="container footer-grid">' +
        '<div class="footer-brand">' +
          '<p class="footer-logo"><span class="brand-lockup"><img src="assets/logo/mark-white.png" alt="" width="886" height="254" loading="lazy"><span class="brand-name">Outerra</span><span class="brand-sub">Travels</span></span></p>' +
          '<p data-i18n="footer.tag"></p>' +
        "</div>" +
        '<nav aria-label="Explore"><h2 data-i18n="footer.explore"></h2><ul>' +
          '<li><a href="destinations.html" data-i18n="nav.destinations"></a></li>' +
          '<li><a href="calendar.html" data-i18n="nav.calendar"></a></li>' +
          '<li><a href="styles.html" data-i18n="nav.styles"></a></li>' +
        "</ul></nav>" +
        '<nav aria-label="Company"><h2 data-i18n="footer.company"></h2><ul>' +
          '<li><a href="about.html" data-i18n="nav.about"></a></li>' +
          '<li><a href="faq.html" data-i18n="nav.faq"></a></li>' +
          '<li><a href="contact.html" data-i18n="nav.contact"></a></li>' +
          '<li><a href="payment.html" data-i18n="nav.payment"></a></li>' +
        "</ul></nav>" +
        '<div><h2 data-i18n="footer.follow"></h2><ul>' +
          '<li><a class="js-ig footer-social" href="#" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-ig"/></svg><span class="js-ig-handle"></span></a></li>' +
          '<li class="js-line-only"><a class="js-line footer-social" href="#" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg>LINE</a></li>' +
        "</ul></div>" +
      "</div>" +
      '<div class="container footer-bottom">' +
        '<p>© <span id="year"></span> Outerra Travel Co., Ltd. <span data-i18n="footer.rights"></span></p>' +
        '<p><span data-i18n="footer.tat"></span> <span class="js-tat"></span></p>' +
      "</div>" +
    "</footer>" +
    '<a class="line-fab js-line js-line-only" href="#" target="_blank" rel="noopener" data-i18n-aria="aria.line">' +
      '<svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg><span>LINE</span></a>';

  document.body.insertAdjacentHTML("afterbegin", SPRITE + header);
  document.body.insertAdjacentHTML("beforeend", footer);
})();

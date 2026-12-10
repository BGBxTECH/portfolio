/* BGB×TECH Portfolio — Brent Bingil
   Theme, navigation, scroll-spy, reveal, counters, filters, contact. */
(function () {
  "use strict";
  var root = document.documentElement;

  /* Theme: respect saved choice, else dark (brand default). */
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("bgbxtech-theme"); } catch (e) {}
  if (savedTheme === "light" || savedTheme === "dark") root.setAttribute("data-theme", savedTheme);
  var themeBtn = document.getElementById("theme-toggle");
  function paintThemeBtn() {
    var dark = root.getAttribute("data-theme") !== "light";
    themeBtn.textContent = dark ? "☾" : "☀";
    themeBtn.setAttribute("aria-pressed", String(!dark));
  }
  paintThemeBtn();
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("bgbxtech-theme", next); } catch (e) {}
    paintThemeBtn();
  });

  /* Mobile menu */
  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("site-nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "✕" : "☰";
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    });
  });

  /* Scroll-spy + back-to-top */
  var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
  var backTop = document.getElementById("back-top");
  function onScroll() {
    var y = window.scrollY;
    backTop.classList.toggle("show", y > 600);
    var current = sections[0];
    sections.forEach(function (s) { if (s.offsetTop - 140 <= y) current = s; });
    links.forEach(function (a) { a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".section h2, .section-intro, .about-grid, .principles article, .skill-group, .project-card, .timeline li, .services-grid article, .contact-grid, .more-builds");
  revealEls.forEach(function (el) { el.classList.add("reveal"); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { io.observe(el); });

  /* Animated counters */
  var counters = document.querySelectorAll("[data-count]");
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      cio.unobserve(en.target);
      var target = parseInt(en.target.getAttribute("data-count"), 10);
      var start = null, dur = 1100;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        en.target.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  counters.forEach(function (el) { cio.observe(el); });

  /* Project filters */
  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      document.querySelectorAll(".project-card").forEach(function (card) {
        card.classList.toggle("hidden", f !== "all" && card.getAttribute("data-category") !== f);
      });
    });
  });

  /* Copy email */
  var copyBtn = document.getElementById("copy-email");
  var copyLabel = document.getElementById("copy-email-label");
  copyBtn.addEventListener("click", function () {
    var done = function () { copyLabel.textContent = "Copied — bgbxtech@gmail.com ✓"; setTimeout(function () { copyLabel.textContent = "Tap to copy bgbxtech@gmail.com"; }, 2500); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("bgbxtech@gmail.com").then(done, done);
    } else { done(); }
  });

  /* Contact form -> opens the visitor's email app (no data stored here). */
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var message = form.message.value.trim();
    if (!name || !email || !message || email.indexOf("@") < 1) {
      note.textContent = "Please fill in your name, a valid email, and a message.";
      note.classList.add("error");
      return;
    }
    note.classList.remove("error");
    note.textContent = "Opening your email app…";
    var subject = encodeURIComponent("Portfolio contact — " + name);
    var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
    window.location.href = "mailto:bgbxtech@gmail.com?subject=" + subject + "&body=" + body;
    setTimeout(function () { note.textContent = "If your email app did not open, write directly to bgbxtech@gmail.com."; }, 1200);
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();

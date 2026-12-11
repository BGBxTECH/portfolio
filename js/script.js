// Brent Bingil | BGB×TECH — original vanilla JS. No libraries needed.
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Intro name animation */
  var intro = document.getElementById("intro");
  var nameEl = document.getElementById("introName");
  if (intro && nameEl && !reduced) {
    "BRENT BINGIL".split("").forEach(function (ch, i) {
      var s = document.createElement("span");
      s.textContent = ch === " " ? "\u00A0" : ch;
      s.style.animationDelay = (i * 45) + "ms";
      nameEl.appendChild(s);
    });
    setTimeout(function () { intro.classList.add("gone"); }, 1250);
    setTimeout(function () { intro.remove(); }, 2100);
  } else if (intro) { intro.remove(); }

  /* Mobile menu */
  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("siteNav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Scroll reveal */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* Particle cloud: sphere -> ring -> grid as you scroll, follows mouse.
     Plain 2D canvas, so it works even where WebGL is unavailable. */
  var canvas = document.getElementById("particles");
  if (!canvas || reduced) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var mouse = { x: -9999, y: -9999 };
  var points = [];

  function build() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = W < 640 ? 260 : 520;
    points = [];
    var cols = Math.ceil(Math.sqrt(count * (W / Math.max(H, 1))));
    for (var i = 0; i < count; i++) {
      // sphere (fibonacci distribution, projected)
      var t = i / count, phi = Math.acos(1 - 2 * t), theta = Math.PI * (1 + Math.sqrt(5)) * i;
      // ring
      var a = (i / count) * Math.PI * 2, rr = 0.72 + (i % 7) * 0.045;
      // grid
      var gx = (i % cols) / Math.max(cols - 1, 1), gy = Math.floor(i / cols) / Math.max(Math.ceil(count / cols) - 1, 1);
      points.push({
        sphere: [Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)],
        ring: [Math.cos(a) * rr, Math.sin(a) * rr * 0.42, Math.sin(a)],
        grid: [(gx - 0.5) * 2.1, (gy - 0.5) * 1.5, 0],
        seed: Math.random() * Math.PI * 2,
        x: W / 2, y: H / 2
      });
    }
  }

  function mix(a, b, t) { return a + (b - a) * t; }

  function frame(now) {
    var doc = document.documentElement;
    var max = Math.max(doc.scrollHeight - H, 1);
    var progress = Math.min(window.scrollY / max, 1);      // 0..1 down the page
    var stage = progress * 2;                                // 0 sphere, 1 ring, 2 grid
    var cx = W * (W < 900 ? 0.5 : 0.72), cy = H * 0.46;
    var scale = Math.min(W, H) * 0.34;
    var rot = now * 0.00008;
    var cosR = Math.cos(rot), sinR = Math.sin(rot);

    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < points.length; i++) {
      var p = points[i], from, to, local;
      if (stage < 1) { from = p.sphere; to = p.ring; local = stage; }
      else { from = p.ring; to = p.grid; local = stage - 1; }
      var x3 = mix(from[0], to[0], local);
      var y3 = mix(from[1], to[1], local);
      var z3 = mix(from[2], to[2], local);
      var xr = x3 * cosR - z3 * sinR;
      var zr = x3 * sinR + z3 * cosR;
      var depth = 1 / (1.9 - zr * 0.45);
      var tx = cx + xr * scale * depth * 1.6 + Math.sin(now * 0.001 + p.seed) * 3;
      var ty = cy + y3 * scale * depth * 1.6 + Math.cos(now * 0.0009 + p.seed) * 3;

      // gentle push away from the mouse
      var dx = tx - mouse.x, dy = ty - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 14400) { var d = Math.sqrt(d2) || 1, f = (120 - d) / 120 * 26; tx += dx / d * f; ty += dy / d * f; }

      p.x += (tx - p.x) * 0.07; p.y += (ty - p.y) * 0.07;
      var alpha = 0.14 + depth * 0.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 0.7 + depth * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255," + alpha.toFixed(3) + ")";
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", build);
  window.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  window.addEventListener("pointerleave", function () { mouse.x = -9999; mouse.y = -9999; });
  build();
  requestAnimationFrame(frame);
})();

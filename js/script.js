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
        btn.setAttribute("aria-label", "Open menu");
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

  /* Typewriter: "I am a ___" */
  var typed = document.getElementById("typed");
  if (typed && !reduced) {
    var words = ["Android Developer", "Web Builder", "App Creator", "Bot Developer"];
    var wi = 0, ci = words[0].length, deleting = false;
    (function tick() {
      var word = words[wi];
      if (!deleting) {
        if (ci < word.length) { ci++; typed.textContent = word.slice(0, ci); setTimeout(tick, 65); }
        else { deleting = true; setTimeout(tick, 1700); }
      } else {
        if (ci > 0) { ci--; typed.textContent = word.slice(0, ci); setTimeout(tick, 34); }
        else { deleting = false; wi = (wi + 1) % words.length; setTimeout(tick, 320); }
      }
    })();
  }

  /* Dense dotted sphere + faint geometric line network.
     Plain 2D canvas projection of a fibonacci sphere: thousands of dots,
     slowly rotating, tilting toward the mouse, fading back after the hero. */
  var canvas = document.getElementById("particles");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var W = 0, H = 0, dpr = 1;
  var mouse = { x: -9999, y: -9999, tx: 0, ty: 0, rx: 0, ry: 0 };
  var dots = [], nodes = [], edges = [];
  var running = true, rafId = 0;

  function build() {
    W = window.innerWidth; H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, W < 640 ? 1.25 : 1.5);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var count = W < 640 ? 1700 : 3600;
    dots = [];
    var golden = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < count; i++) {
      var y = 1 - (i / (count - 1)) * 2;
      var r = Math.sqrt(Math.max(0, 1 - y * y));
      var th = golden * i;
      dots.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }

    // geometric network nodes (seeded so layout is stable across resizes)
    nodes = []; edges = [];
    var seed = 42;
    function rand() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    var nCount = W < 640 ? 18 : 30;
    for (var n = 0; n < nCount; n++) {
      nodes.push({ x: rand(), y: rand(), p: rand() * Math.PI * 2, s: 0.4 + rand() * 0.8 });
    }
    for (var a = 0; a < nCount; a++) {
      for (var b = a + 1; b < nCount; b++) {
        var dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y;
        if (dx * dx + dy * dy < 0.09) edges.push([a, b]);
      }
    }
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);

    // fade the sphere back once past the hero so sections stay readable
    var past = Math.min(Math.max(window.scrollY / Math.max(H, 1), 0), 1);
    var fade = 1 - past * 0.72;

    // line network
    ctx.lineWidth = 1;
    for (var e = 0; e < edges.length; e++) {
      var A = nodes[edges[e][0]], B = nodes[edges[e][1]];
      var ax = (A.x + Math.sin(now * 0.00008 * A.s + A.p) * 0.012) * W;
      var ay = (A.y + Math.cos(now * 0.00007 * A.s + A.p) * 0.012) * H;
      var bx = (B.x + Math.sin(now * 0.00008 * B.s + B.p) * 0.012) * W;
      var by = (B.y + Math.cos(now * 0.00007 * B.s + B.p) * 0.012) * H;
      ctx.strokeStyle = "rgba(255,255,255," + (0.10 * fade + 0.03).toFixed(3) + ")";
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    }

    // sphere geometry: huge, right of centre, bleeding off the edge
    var mobile = W < 900;
    var cx = W * (mobile ? 0.82 : 0.71);
    var cy = H * (mobile ? 0.40 : 0.50);
    var R = mobile ? W * 0.78 : Math.min(W * 0.44, H * 0.72);

    mouse.rx += (mouse.tx - mouse.rx) * 0.04;
    mouse.ry += (mouse.ty - mouse.ry) * 0.04;
    var rotY = now * 0.000055 + mouse.rx;
    var rotX = 0.42 + mouse.ry;
    var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    var cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      var x = d[0] * cosY - d[2] * sinY;
      var z = d[0] * sinY + d[2] * cosY;
      var y = d[1] * cosX - z * sinX;
      z = d[1] * sinX + z * cosX;
      var depth = (z + 1) / 2;                    // 0 back, 1 front
      var px = cx + x * R;
      var py = cy + y * R;

      // gentle push away from the mouse
      var mdx = px - mouse.x, mdy = py - mouse.y, md2 = mdx * mdx + mdy * mdy;
      if (md2 < 16900) {
        var md = Math.sqrt(md2) || 1, f = (130 - md) / 130 * 22;
        px += mdx / md * f; py += mdy / md * f;
      }
      if (px < -4 || px > W + 4 || py < -4 || py > H + 4) continue;

      var size = 0.55 + depth * 1.35;
      var alpha = (0.10 + depth * 0.82) * fade;
      ctx.fillStyle = "rgba(255,255,255," + alpha.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(px, py, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame(now) {
    if (!running) return;
    draw(now);
    rafId = requestAnimationFrame(frame);
  }

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { build(); if (reduced) draw(0); }, 150);
  });
  window.addEventListener("pointermove", function (e) {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.tx = (e.clientX / Math.max(W, 1) - 0.5) * 0.55;
    mouse.ty = (e.clientY / Math.max(H, 1) - 0.5) * 0.35;
  }, { passive: true });
  document.addEventListener("pointerleave", function () { mouse.x = -9999; mouse.y = -9999; });
  document.addEventListener("visibilitychange", function () {
    if (reduced) return;
    if (document.hidden) { running = false; cancelAnimationFrame(rafId); }
    else if (!running) { running = true; rafId = requestAnimationFrame(frame); }
  });

  build();
  if (reduced) { draw(0); }
  else { rafId = requestAnimationFrame(frame); }
})();

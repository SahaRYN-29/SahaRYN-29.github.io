/*
 * Interactive landing animation for Daffa Alfarizy's personal website.
 * - Mouse/touch parallax on floating hero shapes
 * - Click/tap soft bubble burst on a canvas overlay
 * Pure vanilla JS, no dependencies, no network calls.
 * Honours prefers-reduced-motion.
 */
(function () {
  "use strict";

  var hero = document.getElementById("home");
  if (!hero) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Parallax layers ---------- */
  var layers = hero.querySelectorAll("[data-depth]");
  var targetX = 0;
  var targetY = 0;
  var currentX = 0;
  var currentY = 0;
  var parallaxRaf = null;

  function parallaxLoop() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    for (var i = 0; i < layers.length; i++) {
      var depth = parseFloat(layers[i].getAttribute("data-depth")) || 0;
      layers[i].style.translate =
        (currentX * depth).toFixed(2) + "px " + (currentY * depth).toFixed(2) + "px";
    }
    if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
      parallaxRaf = requestAnimationFrame(parallaxLoop);
    } else {
      parallaxRaf = null;
    }
  }

  function queueParallax() {
    if (!parallaxRaf) parallaxRaf = requestAnimationFrame(parallaxLoop);
  }

  if (!reduceMotion) {
    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;   /* -1..1 */
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;   /* -1..1 */
      queueParallax();
    });
    hero.addEventListener("pointerleave", function () {
      targetX = 0;
      targetY = 0;
      queueParallax();
    });
  }

  /* ---------- Bubble burst on click / tap ---------- */
  var canvas = document.getElementById("burstCanvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var COLORS = ["#0284c7", "#38bdf8", "#22d3ee", "#7dd3fc", "#0369a1", "#e0f2fe"];
  var particles = [];
  var rafId = null;

  function resizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = hero.clientWidth * dpr;
    canvas.height = hero.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function burst(x, y) {
    var count = reduceMotion ? 0 : 26;
    for (var i = 0; i < count; i++) {
      /* Bubbles drift gently upward, like air in water. */
      var angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.7;
      var speed = 0.8 + Math.random() * 2.6;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 4 + Math.random() * 7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
        life: 1,
        decay: 0.007 + Math.random() * 0.009,
        circle: true
      });
    }
    if (!rafId) burstLoop();
  }

  function burstLoop() {
    ctx.clearRect(0, 0, hero.clientWidth, hero.clientHeight);
    var alive = [];
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.vy -= 0.02;                       /* buoyancy: float upward */
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      p.life -= p.decay;
      if (p.life <= 0 || p.y > hero.clientHeight + 30) continue;
      alive.push(p);
      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.circle) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.62);
      }
      ctx.restore();
    }
    particles = alive;
    if (particles.length > 0) {
      rafId = requestAnimationFrame(burstLoop);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, hero.clientWidth, hero.clientHeight);
    }
  }

  /* Burst on pointer down, but ignore clicks on links/buttons inside the hero
     so navigation still feels normal. */
  hero.addEventListener("pointerdown", function (event) {
    if (event.target.closest("a, button")) return;
    var rect = hero.getBoundingClientRect();
    burst(event.clientX - rect.left, event.clientY - rect.top);
  });

  /* Welcome burst shortly after load (skipped for reduced motion). */
  if (!reduceMotion) {
    window.addEventListener("load", function () {
      window.setTimeout(function () {
        burst(hero.clientWidth * 0.5, hero.clientHeight * 0.38);
      }, 450);
    });
  }
})();

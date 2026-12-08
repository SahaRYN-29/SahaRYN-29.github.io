/*
 * Main interactions for Daffa Alfarizy's personal website.
 * Vanilla JS only — no frameworks, no analytics, no third-party requests.
 */
(function () {
  "use strict";

  /* ==========================================================
     EDIT ME (site owner): put your contact email here.
     The contact form opens the visitor's email app addressed
     to this email. Leave the quotes as-is if unsure.
     Example: var CONTACT_EMAIL = "you@example.com";
     ========================================================== */
  var CONTACT_EMAIL = "";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Toast helper (safe: textContent only) ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.hidden = true; }, 4200);
  }

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("click", function (event) {
      if (navMenu.classList.contains("is-open") &&
          !event.target.closest(".site-header")) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Typing effect in the hero ---------- */
  var typedEl = document.getElementById("typedWord");
  var WORDS = ["cloud computing", "web development", "server monitoring", "new technologies"];
  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = WORDS[0];
    } else {
      var wordIndex = 0;
      var charIndex = WORDS[0].length;
      var deleting = false;
      (function tick() {
        var word = WORDS[wordIndex];
        if (!deleting) {
          charIndex++;
          typedEl.textContent = word.slice(0, charIndex);
          if (charIndex === word.length) {
            deleting = true;
            window.setTimeout(tick, 1700);
            return;
          }
          window.setTimeout(tick, 65);
        } else {
          charIndex--;
          typedEl.textContent = word.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % WORDS.length;
            window.setTimeout(tick, 350);
            return;
          }
          window.setTimeout(tick, 32);
        }
      })();
    }
  }

  /* ---------- Scroll reveal + skill bars + counters ---------- */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    if (reduceMotion) { el.textContent = String(target); return; }
    var duration = 1100;
    var start = null;
    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var revealObserver = null;
  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("is-visible");

        el.querySelectorAll(".skill-fill").forEach(function (fill) {
          fill.style.width = (fill.getAttribute("data-level") || "0") + "%";
        });
        el.querySelectorAll("[data-count]").forEach(animateCounter);

        revealObserver.unobserve(el);
      });
    }, { threshold: 0.15 });
  }

  document.querySelectorAll(".reveal").forEach(function (el) {
    if (revealObserver && !reduceMotion) {
      revealObserver.observe(el);
    } else {
      el.classList.add("is-visible");
      el.querySelectorAll(".skill-fill").forEach(function (fill) {
        fill.style.width = (fill.getAttribute("data-level") || "0") + "%";
      });
      el.querySelectorAll("[data-count]").forEach(animateCounter);
    }
  });

  /* ---------- Project filter ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card");
  var projectsEmpty = document.getElementById("projectsEmpty");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var filter = btn.getAttribute("data-filter");
      var visibleCount = 0;
      projectCards.forEach(function (card) {
        var categories = (card.getAttribute("data-category") || "").split(/\s+/);
        var show = filter === "all" || categories.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !show);
        if (show) visibleCount++;
      });
      if (projectsEmpty) projectsEmpty.hidden = visibleCount !== 0;
    });
  });

  /* ---------- Photo lightbox ---------- */
  var galleryBtns = Array.prototype.slice.call(document.querySelectorAll(".gallery-btn"));
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var currentPhoto = 0;
  var lastFocused = null;

  function openLightbox(index) {
    if (!lightbox || !lightboxImg) return;
    currentPhoto = ((index % galleryBtns.length) + galleryBtns.length) % galleryBtns.length;
    var btn = galleryBtns[currentPhoto];
    var img = btn.querySelector("img");
    lightboxImg.src = btn.getAttribute("data-full") || (img ? img.getAttribute("src") : "");
    lightboxImg.alt = img ? (img.getAttribute("alt") || "") : "";
    if (lightboxCaption) {
      lightboxCaption.textContent = btn.getAttribute("data-caption") || "";
    }
    lastFocused = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  if (lightbox) {
    galleryBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function () { openLightbox(i); });
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]")) closeLightbox();
    });
    document.getElementById("lightboxPrev").addEventListener("click", function () {
      openLightbox(currentPhoto - 1);
    });
    document.getElementById("lightboxNext").addEventListener("click", function () {
      openLightbox(currentPhoto + 1);
    });
    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") openLightbox(currentPhoto - 1);
      if (event.key === "ArrowRight") openLightbox(currentPhoto + 1);
    });
  }

  /* ---------- Contact form ----------
     Static-site safe: nothing is sent to a server by this page.
     The form validates input, then opens the visitor's own mail
     app (mailto:) so no credentials or database are involved. */
  var form = document.getElementById("contactForm");
  var formError = document.getElementById("formError");
  var messageField = document.getElementById("fieldMessage");
  var charCount = document.getElementById("charCount");

  if (messageField && charCount) {
    messageField.addEventListener("input", function () {
      charCount.textContent = String(messageField.value.length);
    });
  }

  function setInvalid(field, invalid) {
    field.setAttribute("aria-invalid", invalid ? "true" : "false");
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameField = document.getElementById("fieldName");
      var emailField = document.getElementById("fieldEmail");
      var subjectField = document.getElementById("fieldSubject");

      var name = nameField.value.trim();
      var email = emailField.value.trim();
      var subject = subjectField.value.trim();
      var message = messageField.value.trim();

      var errors = [];
      setInvalid(nameField, name.length === 0);
      setInvalid(emailField, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
      setInvalid(messageField, message.length === 0);
      if (name.length === 0) errors.push("please add your name");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("please add a valid email");
      if (message.length === 0) errors.push("please write a message");

      if (errors.length > 0) {
        if (formError) {
          formError.textContent = "Almost there — " + errors.join(", ") + ".";
          formError.hidden = false;
        }
        showToast("Please fill in the highlighted fields.");
        return;
      }
      if (formError) formError.hidden = true;

      var mailSubject = subject || "Hello from your website!";
      var bodyLines = [
        message,
        "",
        "— " + name + " (" + email + ")"
      ];
      var mailto = "mailto:" + encodeURIComponent(CONTACT_EMAIL) +
        "?subject=" + encodeURIComponent(mailSubject) +
        "&body=" + encodeURIComponent(bodyLines.join("\n"));

      window.location.href = mailto;
      showToast("Opening your email app — just press send. Thanks, " + name + "!");
      form.reset();
      if (charCount) charCount.textContent = "0";
    });

    /* Clear invalid styling as the visitor fixes a field. */
    ["fieldName", "fieldEmail", "fieldMessage"].forEach(function (id) {
      var f = document.getElementById(id);
      if (f) f.addEventListener("input", function () { setInvalid(f, false); });
    });
  }

  /* ---------- Placeholder social links (owner: replace hrefs in index.html) ---------- */
  document.querySelectorAll("[data-social]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        showToast("This social link is a placeholder — the site owner will add the real profile soon.");
      }
    });
  });
})();

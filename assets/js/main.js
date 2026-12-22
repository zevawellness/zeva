/* ==========================================================================
   ZEVA — site interactions
   Vanilla JS, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Header shadow on scroll ------------------------------------------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 2. Mobile navigation ------------------------------------------------- */
  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("is-open")) return;
      if (e.target.closest(".site-header")) return;
      closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeNav();
    });
  }

  /* 3. Reveal on scroll -------------------------------------------------- */
  var revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach(function (el) { observer.observe(el); });
  }

  /* 3b. Scroll-driven FX: progress bar + hero parallax ------------------------ */
  /* A slim rose progress hairline tracks page scroll, and the hero copy /
     art drift up and out of the viewport as the page scrolls (scroll parallax).
     All scroll work is rAF-throttled; motion settles to zero under reduced motion. */
  var scrollProgressHost = document.querySelector(".scroll-progress");
  var scrollProgressBar = scrollProgressHost
    ? scrollProgressHost.querySelector(".scroll-progress__bar")
    : null;
  var heroEl = document.querySelector(".hero");
  var scrollTicking = false;

  function ensureScrollFx() {
    if (document.querySelector(".scroll-progress")) return;
    var host = document.createElement("div");
    host.className = "scroll-progress";
    var bar = document.createElement("div");
    bar.className = "scroll-progress__bar";
    host.appendChild(bar);
    document.body.appendChild(host);
    scrollProgressBar = bar;
  }

  function updateScrollFx() {
    scrollTicking = false;
    if (reduceMotion) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (scrollProgressBar) scrollProgressBar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    if (heroEl) {
      var r = heroEl.getBoundingClientRect();
      var hp = heroEl.offsetHeight > 0 ? Math.min(1, Math.max(0, -r.top / heroEl.offsetHeight)) : 0;
      heroEl.style.setProperty("--hero-p", hp.toFixed(4));
    }
  }

  function onScrollTick() { updateScrollFx(); }

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(onScrollTick);
  }

  ensureScrollFx();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateScrollFx();

  /* 4. FAQ — keep one answer open at a time ------------------------------ */
  var faqs = document.querySelectorAll(".faq details");
  faqs.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqs.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* 5. Lead forms → WhatsApp -------------------------------------------- */
  /* Any <form data-whatsapp-form> opens WhatsApp pre-filled. Multiple forms
     (homepage quick form + contact page) share this one handler. */
  var STUDIO_WHATSAPP = "919981845253";
  var leadForms = document.querySelectorAll("form[data-whatsapp-form]");
  document.querySelectorAll('input[name="slot-date"]').forEach(function (elem) {
    var now = new Date();
    var iso = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    elem.min = iso;
  });

  leadForms.forEach(function (leadForm) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var data = new FormData(leadForm);
      var name = String(data.get("name") || "").trim();
      var phone = String(data.get("phone") || "").trim();
      var interest = String(data.get("interest") || "").trim();
      var message = String(data.get("message") || "").trim();

      if (!name || !phone) {
        leadForm.reportValidity();
        return;
      }

      var phoneDigits = phone.replace(/\D/g, "");
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        var phoneInput = leadForm.querySelector('input[name="phone"]');
        if (phoneInput) {
          phoneInput.setCustomValidity("Please enter a valid phone number (at least 10 digits).");
          phoneInput.reportValidity();
          phoneInput.setCustomValidity("");
          phoneInput.focus();
        } else {
          leadForm.reportValidity();
        }
        return;
      }

      var lines = [
        "Hi ZEVA! I'd like to book a trial session (₹500, adjusted against membership if I join).",
        "",
        "Name: " + name,
        "Phone: " + phone
      ];

      if (interest) lines.push("Interested in: " + interest);
      if (message) lines.push("Message: " + message);
      var slot = String(data.get("slot") || "").trim();
      var slotDate = String(data.get("slot-date") || "").trim();
      if (slotDate) {
        var sd = new Date(slotDate + "T12:00:00");
        if (!isNaN(sd.getTime()) && sd.getDay() === 0) {
          var dateInput = leadForm.querySelector('input[name="slot-date"]');
          if (dateInput) {
            dateInput.setCustomValidity("We are closed on Sundays \u2014 please pick Monday to Saturday.");
            dateInput.reportValidity();
            dateInput.setCustomValidity("");
            dateInput.focus();
          }
          return;
        }
      }
      if (slotDate) lines.push("Preferred date: " + slotDate);
      if (slot) lines.push("Preferred slot: " + slot);

      var url = "https://wa.me/" + STUDIO_WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");

      /* Ads conversion — a completed enquiry form is the strongest lead signal
         on the site, so it must reach Google Ads, not just GA4. */
      var formLabel = (window.ZEVA_TRACK || {}).form;
      if (typeof window.gtag === "function" && formLabel) {
        window.gtag("event", "conversion", { send_to: formLabel, event_category: "contact", event_label: "enquiry_form" });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", "trial_form_submit", { event_category: "lead", event_label: "enquiry_form" });
      }
      if (typeof window.dataLayer === "object" && window.dataLayer.push) {
        window.dataLayer.push({ event: "trial_form_submit" });
      }
    });
  });

  /* 6. Footer year ------------------------------------------------------- */
  var yearEls = document.querySelectorAll("[data-year]");
  var year = new Date().getFullYear();
  yearEls.forEach(function (el) { el.textContent = year; });

  /* 7. Sticky mobile call / WhatsApp / directions bar -------------------- */
  /* Google Ads traffic is overwhelmingly mobile. Keep one-tap calling,
     messaging and directions in reach at every scroll depth. */
  if (!document.querySelector(".call-bar")) {
    var bar = document.createElement("div");
    bar.className = "call-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Quick contact");
    bar.innerHTML =
      '<a class="call-bar__call" href="tel:+919981845253" onclick="return gtag_report_conversion(\'tel:+919981845253\')" data-track="call">' +
        '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.6 3.5h2.2c.5 0 .9.3 1 .8l.8 3c.1.4 0 .8-.4 1l-1.5 1a12 12 0 0 0 5 5l1-1.5c.2-.3.6-.5 1-.4l3 .8c.5.1.8.5.8 1v2.2c0 1.1-.9 2-2 2A16.5 16.5 0 0 1 4.6 5.5c0-1.1.9-2 2-2z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>' +
        "Call</a>" +
      '<a class="call-bar__wa" href="https://wa.me/919981845253?text=Hi%20ZEVA!%20I%27d%20like%20to%20know%20more%20about%20the%20studio." target="_blank" rel="noopener" data-track="whatsapp">' +
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.5 7.5 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5v-.5l-.8-1.8c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 3.9 3.4 2.3.9 2.3.6 2.7.6.4 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.1-.4-.2z"/></svg>' +
        "WhatsApp</a>" +
      '<a class="call-bar__dir" href="https://www.google.com/maps/dir/?api=1&destination=22.6953898,75.8598368" target="_blank" rel="noopener" data-track="directions">' +
        '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-5.1 7-11a7 7 0 10-14 0c0 5.9 7 11 7 11z" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="10" r="2.4" stroke="currentColor" stroke-width="1.9"/></svg>' +
        "Directions</a>";
    document.body.appendChild(bar);
  }

  /* 8. 3D tilt (pointer-driven) ------------------------------------------ */
  /* Surfaces marked [data-tilt] get a true 3D tilt: rotateX/rotateY around
     the pointer axis plus a translateZ lift, with preserve-3d. Motion is
     transform-only and skipped entirely under prefers-reduced-motion. */
  var TILT_MAX = 7;
  var TILT_LIFT = 12;

  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    var tiltEls = document.querySelectorAll("[data-tilt]");
    tiltEls.forEach(function (el) {
      el.style.transformStyle = "preserve-3d";

      function resetTilt() { el.style.transform = ""; el.style.transition = ""; }

      function applyTilt(x, y) {
        var r = el.getBoundingClientRect();
        var px = (x - r.left) / (r.width || 1);
        var py = (y - r.top) / (r.height || 1);
        var rx = (0.5 - py) * TILT_MAX;
        var ry = (px - 0.5) * TILT_MAX;
        el.style.transform =
          "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateZ(" + TILT_LIFT + "px)";
      }

      el.addEventListener("pointerenter", function () {
        el.style.transition = "transform .18s ease-out";
      });
      el.addEventListener("pointermove", function (e) {
        cancelAnimationFrame(el._zevaTiltRaf || 0);
        el._zevaTiltRaf = requestAnimationFrame(function () { applyTilt(e.clientX, e.clientY); });
      });
      el.addEventListener("pointerleave", resetTilt);
    });
  }

  /* 9. Conversion event hooks -------------------------------------------- */
  /* Every Call / WhatsApp / Directions CTA carries data-track="...".
     The Google Ads tag (gtag.js) is loaded in <head>; this fires the right
     conversion label per action. Labels are set in ZEVA_TRACK below.

     IMPORTANT: tel: links ALSO fire gtag_report_conversion() from their inline
     onclick. That inline call is the Ads conversion. This listener must NOT
     fire a second conversion for "call", or every phone click counts twice and
     the account's conversion numbers become meaningless (and Smart Bidding
     optimises for inflated volume instead of real leads).

     Directions clicks are NOT a conversion: getting directions is a weak-intent
     signal (often a local resident checking distance) and counting it would
     teach Smart Bidding to buy cheap, low-intent traffic. It stays GA4-only. */
  var ZEVA_TRACK = window.ZEVA_TRACK || {};
  var ADS_CONVERSION_ACTIONS = { whatsapp: 1 };
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-track]") : null;
    if (!el) return;
    var action = el.getAttribute("data-track");
    var sendTo = ZEVA_TRACK[action];

    // Tel: fires inline (gtag_report_conversion). Everything except WhatsApp
    // is deliberately excluded from Ads conversions here.
    if (ADS_CONVERSION_ACTIONS[action] && typeof window.gtag === "function" && sendTo) {
      window.gtag("event", "conversion", { send_to: sendTo, event_category: "contact", event_label: action });
    }

    /* GA4 events (G-DRYV3XCVF6) — also pushed to dataLayer for GTM */
    if (typeof window.gtag === "function") {
      if (action === "whatsapp") window.gtag("event", "whatsapp_click", { event_category: "contact", event_label: "whatsapp" });
      if (action === "call") window.gtag("event", "call_click", { event_category: "contact", event_label: "call" });
      if (action === "directions") window.gtag("event", "directions_click", { event_category: "contact", event_label: "directions" });
    }
    if (typeof window.dataLayer === "object" && window.dataLayer.push) {
      window.dataLayer.push({ event: "zeva_" + action });
    }
  });
  /* 10. Christmas offer countdown ---------------------------------------- */
  /* Percentage-only offer (no ₹ prices shown). Ends 25 Dec 23:59 IST.
     After the deadline the [data-xmas] blocks are removed, so pages fall
     back to the normal trial strip / enquiry CTAs — no manual cleanup. */
  var XMAS_END = Date.UTC(2026, 11, 25, 18, 29, 0); /* 25 Dec 2026 23:59 IST = 18:29 UTC */
  var xmasEls = document.querySelectorAll("[data-xmas]");
  function xmasTick() {
    var left = XMAS_END - Date.now();
    if (left <= 0) {
      xmasEls.forEach(function (el) { el.remove(); });
      return;
    }
    var s = Math.floor(left / 1000);
    var d = Math.floor(s / 86400);
    var h = Math.floor((s % 86400) / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = s % 60;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    var txt = d + "d " + pad(h) + "h " + pad(m) + "m " + pad(sec) + "s";
    document.querySelectorAll("[data-xmas-timer]").forEach(function (el) {
      el.textContent = txt;
    });
  }
  if (xmasEls.length) {
    xmasTick();
    window.setInterval(xmasTick, 1000);
  }

})();


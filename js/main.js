/* ============================================================
   ACE BEAR SECURITY: front-end behaviour
   Progressive enhancement only: the page works fully without JS.

   OWNER: before launch, set these two values:
     1. CONTACT_EMAIL below (must match the address in index.html)
     2. FORM_ENDPOINT (optional). Leave blank and the form opens the
        visitor's email app addressed to CONTACT_EMAIL. To receive
        submissions silently instead, create a free endpoint at
        formspree.io (or similar), paste its URL here, and the form
        will POST to it. See README.md, "Enquiry form".
   ============================================================ */

(function () {
  "use strict";

  var CONTACT_EMAIL = "enquiries@absecurity.co.za";
  var FORM_ENDPOINT = ""; // e.g. "https://formspree.io/f/xxxxxxxx"

  document.documentElement.classList.add("js");

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Theme: light / eye-friendly dark (choice remembered) ---------- */
  var themeToggle = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function syncThemeToggle() {
    var isDark = document.documentElement.dataset.theme === "dark";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.title = isDark ? "Light mode" : "Dark mode";
    }
    if (themeMeta) themeMeta.setAttribute("content", isDark ? "#101010" : "#141414");
  }
  syncThemeToggle();
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("acebear-theme", next); } catch (e) { /* private mode */ }
      syncThemeToggle();
    });
  }
  // Follow the visitor's OS setting until they make their own choice.
  var schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  function onSchemeChange(event) {
    var saved = null;
    try { saved = localStorage.getItem("acebear-theme"); } catch (e) { /* ignore */ }
    if (!saved) {
      document.documentElement.dataset.theme = event.matches ? "dark" : "light";
      syncThemeToggle();
    }
  }
  if (schemeQuery.addEventListener) schemeQuery.addEventListener("change", onSchemeChange);
  else if (schemeQuery.addListener) schemeQuery.addListener(onSchemeChange);
  // Enable smooth colour transitions only after the first paint, so the
  // initial theme never flashes or animates on page load.
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.classList.add("theme-ready");
    });
  });

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------- Header state + reading progress (rAF-throttled) ---------- */
  var siteHeader = document.querySelector(".site-header");
  var progressBar = document.getElementById("scroll-progress-bar");
  var scrollTicking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (siteHeader) siteHeader.classList.toggle("scrolled", y > 60);
    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = "scaleX(" + ratio + ")";
    }
    scrollTicking = false;
  }
  window.addEventListener("scroll", function () {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll (subtle, respects reduced motion) ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- FAQ accordion ---------- */
  var faqButtons = document.querySelectorAll(".faq-item__button");
  faqButtons.forEach(function (button) {
    var panelId = button.getAttribute("aria-controls");
    var panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    button.addEventListener("click", function () {
      var isOpen = button.getAttribute("aria-expanded") === "true";
      // Close the others: one answer at a time reads better and is calmer.
      faqButtons.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
        if (otherPanel) otherPanel.classList.remove("is-open");
      });
      button.setAttribute("aria-expanded", String(!isOpen));
      panel.classList.toggle("is-open", !isOpen);
    });
  });

  // Open the first answer by default so visitors see what lives here.
  if (faqButtons.length) {
    faqButtons[0].setAttribute("aria-expanded", "true");
    var firstPanel = document.getElementById(faqButtons[0].getAttribute("aria-controls"));
    if (firstPanel) firstPanel.classList.add("is-open");
  }

  /* ---------- Mobile action bar: tuck away over the form & footer ---------- */
  var actionBar = document.getElementById("mobile-action-bar");
  if (actionBar && "IntersectionObserver" in window) {
    var barZones = [document.getElementById("contact"), document.querySelector(".site-footer")]
      .filter(Boolean)
      .map(function (el, i) { return { el: el, key: el.id || ("zone-" + i), visible: false }; });
    var barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        barZones.forEach(function (zone) {
          if (zone.el === entry.target) zone.visible = entry.isIntersecting;
        });
      });
      var anyVisible = barZones.some(function (zone) { return zone.visible; });
      actionBar.classList.toggle("is-hidden", anyVisible);
    }, { threshold: 0.08 });
    barZones.forEach(function (zone) { barObserver.observe(zone.el); });
  }

  /* ---------- Pre-select a service when an "Enquire" link is clicked ---------- */
  var serviceSelect = document.getElementById("field-service");
  document.querySelectorAll("[data-enquire]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (!serviceSelect) return;
      var wanted = link.getAttribute("data-enquire");
      for (var i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].text.replace(/\s+/g, " ").trim() ===
            wanted.replace(/\s+/g, " ").trim()) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    });
  });

  /* ---------- Random link transitions ----------
     In-page links play a randomly chosen wipe (never the same twice in a
     row), cover, hold briefly with the destination name, then reveal at
     the new section. Deliberate pace (~1.9s). Skipped entirely for
     reduced-motion visitors, who keep the native anchor behaviour. */
  var wipeEl = document.getElementById("pageWipe");
  if (wipeEl && !reduceMotion) {
    var wipePanels = wipeEl.querySelectorAll(".wp");
    var wipeLabelEl = document.getElementById("wipeLabel");
    var wipeModeEl = document.getElementById("wipeMode");
    var WIPE_MODES = [
      { id: "bars", name: "Bear Bars", stagger: [0, 70, 140, 210, 280] },
      { id: "slash", name: "Claw Slash", stagger: [0, 90, 180, 270, 360] },
      { id: "blinds", name: "Shutter Blinds", stagger: [0, 60, 120, 180, 240] },
      { id: "iris", name: "Bear Iris", stagger: [0, 0, 0, 0, 0] },
      { id: "bar", name: "Power Bar", stagger: [0, 0, 0, 0, 90] },
      { id: "stack", name: "Shuffle Stack", stagger: null }
    ];
    var lastWipeMode = -1;
    var wiping = false;
    function pickWipeMode() {
      var i;
      do { i = Math.floor(Math.random() * WIPE_MODES.length); } while (i === lastWipeMode);
      lastWipeMode = i;
      return WIPE_MODES[i];
    }
    function shuffledStagger() {
      var a = [0, 80, 160, 240, 320];
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    function setWipeDelays(arr) {
      wipePanels.forEach(function (p, idx) { p.style.transitionDelay = (arr[idx] || 0) + "ms"; });
    }
    function playWipe(label, clientX, clientY, land) {
      if (wiping) return;
      wiping = true;
      var mode = pickWipeMode();
      wipeEl.className = "page-wipe mode-" + mode.id;
      wipeEl.style.setProperty("--ix", (clientX || window.innerWidth / 2) + "px");
      wipeEl.style.setProperty("--iy", (clientY || window.innerHeight / 2) + "px");
      if (wipeLabelEl) wipeLabelEl.textContent = label || "Ace Bear";
      if (wipeModeEl) wipeModeEl.textContent = "Transition · " + mode.name;
      void wipeEl.offsetWidth;
      wipeEl.classList.add("on");
      setWipeDelays(mode.stagger || shuffledStagger());
      requestAnimationFrame(function () { wipeEl.classList.add("cover"); });
      setTimeout(function () { land(); }, 820);
      setTimeout(function () {
        wipeEl.classList.remove("cover");
        setWipeDelays((mode.stagger || shuffledStagger()).slice().reverse());
        wipeEl.classList.add("leave");
      }, 980);
      setTimeout(function () {
        wipeEl.classList.remove("on", "leave", "cover");
        wipePanels.forEach(function (p) { p.style.transitionDelay = "0ms"; });
        wiping = false;
      }, 1950);
    }
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      if (link.classList.contains("skip-link")) return;
      link.addEventListener("click", function (event) {
        var hash = link.getAttribute("href");
        if (!hash || hash === "#") return;
        var target = document.querySelector(hash);
        if (!target) return;
        event.preventDefault();
        var mobileNav = document.getElementById("site-nav");
        if (mobileNav) mobileNav.classList.remove("is-open");
        var navToggleBtn = document.querySelector(".nav-toggle");
        if (navToggleBtn) navToggleBtn.setAttribute("aria-expanded", "false");
        var label = (link.textContent || "").replace(/\s+/g, " ").trim().slice(0, 26);
        playWipe(label, event.clientX, event.clientY, function () {
          var root = document.documentElement;
          root.classList.add("wipe-jump");
          target.scrollIntoView({ behavior: "auto", block: "start" });
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
          requestAnimationFrame(function () { root.classList.remove("wipe-jump"); });
        });
      });
    });
  }

  /* ---------- Enquiry form ---------- */
  var form = document.getElementById("enquiry-form");
  var status = document.getElementById("form-status");
  if (!form) return;

  function setStatus(message, kind) {
    if (!status) return;
    status.textContent = message;
    status.className = "form-status" + (kind ? " is-" + kind : "");
  }

  function fieldValue(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = fieldValue("field-name");
    var phone = fieldValue("field-phone");
    var email = fieldValue("field-email");
    var area = fieldValue("field-area");
    var service = serviceSelect ? serviceSelect.value : "";
    var date = fieldValue("field-date");
    var message = fieldValue("field-message");
    var contactMethod = fieldValue("field-contact-method");

    if (!name || !phone || !service || !message) {
      setStatus("Please complete the name, contact number, service and message fields.", "error");
      var firstMissing = !name ? "field-name" : !phone ? "field-phone" : !service ? "field-service" : "field-message";
      document.getElementById(firstMissing)?.focus();
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("That email address does not look complete. Please check it, or leave it blank.", "error");
      document.getElementById("field-email")?.focus();
      return;
    }

    var lines = [
      "Name: " + name,
      "Contact number: " + phone,
      email ? "Email: " + email : null,
      area ? "Area / suburb: " + area : null,
      "Service required: " + service.replace(/&amp;/g, "&"),
      date ? "Preferred start date: " + date : null,
      "Preferred reply by: " + contactMethod,
      "",
      "Enquiry:",
      message,
      "",
      "Sent from the Ace Bear Security website enquiry form."
    ].filter(Boolean);

    var subject = "Confidential enquiry: " + service.replace(/&amp;/g, "&") + " (" + name + ")";

    if (FORM_ENDPOINT) {
      setStatus("Sending…", "");
      var body = new FormData(form);
      fetch(FORM_ENDPOINT, {
        method: "POST",
        body: body,
        headers: { "Accept": "application/json" }
      }).then(function (response) {
        if (response.ok) {
          form.reset();
          setStatus("Thank you, " + name.split(" ")[0] + ". Your enquiry has been sent. The director will reply shortly.", "success");
        } else {
          throw new Error("Submission failed");
        }
      }).catch(function () {
        // Fall back to the visitor's email app rather than losing the enquiry.
        window.location.href = "mailto:" + CONTACT_EMAIL +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(lines.join("\n"));
        setStatus("Your email app should open with the enquiry ready to send.", "success");
      });
      return;
    }

    // Default: hand the enquiry to the visitor's email app, pre-addressed.
    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    setStatus("Your email app should open with the enquiry ready to send to " + CONTACT_EMAIL + ". If nothing opens, please email us directly.", "success");
  });
})();

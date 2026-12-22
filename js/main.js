/* ============================================================
   ACE BEAR SECURITY — front-end behaviour
   Progressive enhancement only: the page works fully without JS.

   OWNER — before launch, set these two values:
     1. CONTACT_EMAIL below (must match the address in index.html)
     2. FORM_ENDPOINT (optional). Leave blank and the form opens the
        visitor's email app addressed to CONTACT_EMAIL. To receive
        submissions silently instead, create a free endpoint at
        formspree.io (or similar), paste its URL here, and the form
        will POST to it. See README.md, "Enquiry form".
   ============================================================ */

(function () {
  "use strict";

  var CONTACT_EMAIL = "enquiries@acebearsecurity.co.za";
  var FORM_ENDPOINT = ""; // e.g. "https://formspree.io/f/xxxxxxxx"

  document.documentElement.classList.add("js");

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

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
      // Close the others — one answer at a time reads better and is calmer.
      faqButtons.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
        if (otherPanel) otherPanel.hidden = true;
      });
      button.setAttribute("aria-expanded", String(!isOpen));
      panel.hidden = isOpen;
    });
  });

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
      setStatus("That email address does not look complete — please check it, or leave it blank.", "error");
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
      "— Sent from the Ace Bear Security website enquiry form."
    ].filter(Boolean);

    var subject = "Confidential enquiry — " + service.replace(/&amp;/g, "&") + " (" + name + ")";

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
          setStatus("Thank you, " + name.split(" ")[0] + ". Your enquiry has been sent — the director will reply shortly.", "success");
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

/* Karen Gilmore Online Counselling & Therapy — site scripts (vanilla JS) */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  function setNavTop() {
    if (!header) return;
    var rect = header.getBoundingClientRect();
    document.documentElement.style.setProperty("--nav-top", Math.max(rect.bottom, 0) + "px");
  }

  function closeNav() {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) {
        closeNav();
      } else {
        setNavTop();
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
        nav.classList.add("is-open");
        document.body.classList.add("nav-open");
      }
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1024) closeNav();
      else setNavTop();
    });
  }

  /* ---------- Header shadow + back-to-top ---------- */
  var toTop = document.querySelector(".to-top");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Contact form ----------
     No backend is configured, so by default the form validates the
     enquiry and then opens the visitor's email app with the message
     pre-filled, addressed to Karen. To send submissions directly
     (e.g. Formspree, Netlify Forms, Basin), set the form's
     data-endpoint attribute to the service URL — see README.md.      */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var RECIPIENT = form.getAttribute("data-recipient") || "karengilmore.counselling@gmail.com";
  var ENDPOINT = (form.getAttribute("data-endpoint") || "").trim();
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^[+()\d\s-]{7,20}$/;

  function fieldWrap(el) { return el.closest(".form-field") || el.parentElement; }

  function setError(el, message) {
    var wrap = fieldWrap(el);
    var err = wrap.querySelector(".field-error");
    if (message) {
      wrap.classList.add("has-error");
      el.setAttribute("aria-invalid", "true");
      if (err) err.textContent = message;
    } else {
      wrap.classList.remove("has-error");
      el.removeAttribute("aria-invalid");
      if (err) err.textContent = "";
    }
  }

  function validateField(el) {
    var v = (el.value || "").trim();
    var label = el.getAttribute("data-label") || "This field";
    if (el.type === "checkbox") {
      if (el.required && !el.checked) return setError(el, "Please tick this box to continue."), false;
      return setError(el, ""), true;
    }
    if (el.required && !v) return setError(el, label + " is required."), false;
    if (v && el.type === "email" && !EMAIL_RE.test(v)) return setError(el, "Please enter a valid email address."), false;
    if (v && el.type === "tel" && !PHONE_RE.test(v)) return setError(el, "Please enter a valid phone number."), false;
    if (el.minLength > 0 && v && v.length < el.minLength) {
      return setError(el, label + " should be at least " + el.minLength + " characters."), false;
    }
    setError(el, "");
    return true;
  }

  var fields = form.querySelectorAll("input:not([type=radio]):not(.hp-input), select, textarea");
  fields.forEach(function (el) {
    el.addEventListener("blur", function () { if (el.value || el.type === "checkbox") validateField(el); });
    el.addEventListener("input", function () {
      if (fieldWrap(el).classList.contains("has-error")) validateField(el);
    });
  });

  function showStatus(type, html) {
    status.className = "form-status " + (type === "success" ? "is-success" : "is-error");
    status.innerHTML = html;
    status.setAttribute("tabindex", "-1");
    status.focus({ preventScroll: false });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "form-status";
    status.textContent = "";

    // Spam honeypot
    var hp = form.querySelector(".hp-input");
    if (hp && hp.value) return;

    var ok = true;
    var firstInvalid = null;
    fields.forEach(function (el) {
      if (!validateField(el)) {
        ok = false;
        if (!firstInvalid) firstInvalid = el;
      }
    });
    if (!ok) {
      showStatus("error", "Please check the highlighted fields and try again.");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var data = new FormData(form);
    var name = (data.get("name") || "").toString().trim();
    var email = (data.get("email") || "").toString().trim();
    var phone = (data.get("phone") || "").toString().trim();
    var topic = (data.get("topic") || "").toString().trim();
    var method = (data.get("contact_method") || "").toString().trim();
    var message = (data.get("message") || "").toString().trim();

    if (ENDPOINT) {
      var btn = form.querySelector("[type=submit]");
      btn.disabled = true;
      btn.textContent = "Sending…";
      fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed");
          form.reset();
          showStatus("success", "Thank you, " + escapeHtml(name.split(" ")[0]) + ". Your enquiry has been sent and Karen will be in touch.");
        })
        .catch(function () {
          showStatus("error", 'Sorry, your message could not be sent. Please email <a href="mailto:' + RECIPIENT + '">' + RECIPIENT + '</a> or call <a href="tel:+64274191986">027 419 1986</a>.');
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = "Send enquiry";
        });
      return;
    }

    // Fallback: open the visitor's email app with the enquiry pre-filled.
    var subject = "Counselling enquiry" + (topic ? " – " + topic : "") + " – " + name;
    var body =
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      (phone ? "Phone: " + phone + "\n" : "") +
      (method ? "Preferred contact: " + method + "\n" : "") +
      (topic ? "Enquiry about: " + topic + "\n" : "") +
      "\n" + message + "\n";
    var href = "mailto:" + RECIPIENT + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    window.location.href = href;

    showStatus(
      "success",
      "Your email app should now open with your message ready — just press <strong>Send</strong>. " +
      'If nothing opened, please email <a href="mailto:' + RECIPIENT + '">' + RECIPIENT + "</a> directly."
    );
  });

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
})();

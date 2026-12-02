(function () {
  "use strict";

  var EMAIL = "elim.elcinfo@gmail.com";

  // Fill these in to show the WhatsApp button and the social links.
  // WhatsApp: international format, digits only, e.g. "27831234567".
  var WHATSAPP_NUMBER = "";
  var FACEBOOK_URL = "";

  if (WHATSAPP_NUMBER) {
    var waText = encodeURIComponent("Hi Elim, I'd like to find out more about enrolment for 2027.");
    document.querySelectorAll("[data-whatsapp-link]").forEach(function (a) {
      a.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + waText;
    });
    document.querySelectorAll("[data-whatsapp]").forEach(function (el) { el.hidden = false; });
  }
  if (FACEBOOK_URL) {
    document.querySelectorAll("[data-facebook-link]").forEach(function (a) { a.href = FACEBOOK_URL; });
    document.querySelectorAll("[data-facebook]").forEach(function (el) { el.hidden = false; });
  }

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky header shadow
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function setNav(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }
  toggle.addEventListener("click", function () {
    setNav(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setNav(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });

  // Reveal on scroll
  var revealTargets = document.querySelectorAll(
    ".section-head, .card, .values li, .pillars > div, .timeline li, .form, .panel, details, .contact-list li, .fact"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  // Enrolment form
  var form = document.getElementById("enrol-form");
  var status = document.getElementById("enrol-status");
  var hint = document.getElementById("age-hint");
  var START = new Date(2027, 0, 15); // age reference: January 2027 intake

  // Programme index matching the <select> options (1-based; 0 = placeholder)
  function suggestProgramme(dob) {
    var months = (START.getFullYear() - dob.getFullYear()) * 12 + (START.getMonth() - dob.getMonth());
    if (START.getDate() < dob.getDate()) months -= 1;
    if (months < 4) return { idx: 0, text: "Our Nursery welcomes babies from 4 months. Do get in touch and we'll chat about timing." };
    if (months < 18) return { idx: 1, text: "In January 2027 your child will be about " + months + " months: Nursery." };
    if (months < 36) return { idx: 2, text: "In January 2027 your child will be about " + months + " months: Toddlers." };
    if (months < 48) return { idx: 3, text: "In January 2027 your child will be 3: Grade RRR." };
    if (months < 60) return { idx: 4, text: "In January 2027 your child will be 4: Grade RR." };
    return { idx: 5, text: "Our classes are for children up to 5 years. Send us a message and we'll help where we can." };
  }

  form.dob.addEventListener("change", function () {
    var v = form.dob.value;
    if (!v) { hint.textContent = ""; return; }
    var parts = v.split("-");
    var s = suggestProgramme(new Date(+parts[0], +parts[1] - 1, +parts[2]));
    hint.textContent = s.text;
    if (s.idx > 0 && !form.programme.value) form.programme.selectedIndex = s.idx;
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var required = ["parent", "phone", "email", "child", "dob", "programme"];
    var firstBad = null;
    required.forEach(function (name) {
      var el = form.elements[name];
      var ok = el.value.trim() !== "" && (el.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.classList.toggle("invalid", !ok);
      el.setAttribute("aria-invalid", String(!ok));
      if (!ok && !firstBad) firstBad = el;
    });
    if (firstBad) {
      status.textContent = "Please fill in the highlighted fields.";
      status.className = "form-note error";
      firstBad.focus();
      return;
    }

    var f = form.elements;
    var subject = "2027 Enrolment enquiry: " + f.child.value.trim() + " (" + f.programme.value + ")";
    var body = [
      "Hello Elim team,",
      "",
      "I'd like to register my interest for the January 2027 intake.",
      "",
      "Parent / guardian: " + f.parent.value.trim(),
      "Phone: " + f.phone.value.trim(),
      "Email: " + f.email.value.trim(),
      "Child's name: " + f.child.value.trim(),
      "Date of birth: " + f.dob.value,
      "Programme: " + f.programme.value,
      "",
      f.message.value.trim() ? "Notes: " + f.message.value.trim() : "",
      "",
      "Thank you!"
    ].join("\n");

    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "Your email app should open now. Just press send. If it doesn't, email us at " + EMAIL + ".";
    status.className = "form-note ok";
  });

  form.addEventListener("input", function (e) {
    if (e.target.classList.contains("invalid") && e.target.value.trim()) {
      e.target.classList.remove("invalid");
      e.target.removeAttribute("aria-invalid");
    }
  });
})();

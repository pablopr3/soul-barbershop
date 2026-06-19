/* ============================================================
   SOUL BARBER — JS (rediseño)
   Preloader · Marquees · Reveal · Contadores · Parallax
   Estado Abierto/Cerrado (hora de Canarias) · Menú · Navbar
   ============================================================ */

(function () {
  "use strict";

  /* ---------- HORARIO (0 Dom … 6 Sáb). Editar aquí. ---------- */
  var SCHEDULE = {
    0: [],                  // Domingo cerrado
    1: [[9 * 60, 20 * 60]], // Lunes
    2: [[9 * 60, 20 * 60]], // Martes
    3: [[9 * 60, 20 * 60]], // Miércoles
    4: [[9 * 60, 20 * 60]], // Jueves
    5: [],                  // Viernes cerrado
    6: [[9 * 60, 13 * 60]]  // Sábado
  };
  var DAY_NAMES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

  function nowInCanary() {
    var parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Atlantic/Canary",
      weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    var m = {}; parts.forEach(function (p) { m[p.type] = p.value; });
    var wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: wd[m.weekday], minutes: parseInt(m.hour, 10) * 60 + parseInt(m.minute, 10) };
  }
  function fmt(min) { var h = Math.floor(min / 60), m = min % 60; return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; }
  function nextOpenDay(from) {
    for (var i = 1; i <= 7; i++) { var d = (from + i) % 7; if (SCHEDULE[d].length) return { day: d, open: SCHEDULE[d][0][0], offset: i }; }
    return null;
  }
  function computeStatus() {
    var t = nowInCanary(), today = SCHEDULE[t.day], i;
    for (i = 0; i < today.length; i++) {
      if (t.minutes >= today[i][0] && t.minutes < today[i][1]) {
        var left = today[i][1] - t.minutes;
        return { open: true, text: left <= 60 ? "Abierto · cierra a las " + fmt(today[i][1]) : "Abierto ahora · hasta " + fmt(today[i][1]) };
      }
    }
    for (i = 0; i < today.length; i++) { if (t.minutes < today[i][0]) return { open: false, text: "Cerrado · abre hoy a las " + fmt(today[i][0]) }; }
    var nxt = nextOpenDay(t.day);
    if (nxt) { var when = nxt.offset === 1 ? "mañana" : "el " + DAY_NAMES[nxt.day]; return { open: false, text: "Cerrado · abre " + when + " a las " + fmt(nxt.open) }; }
    return { open: false, text: "Cerrado" };
  }
  function renderStatus() {
    var badge = document.getElementById("statusBadge"), label = document.getElementById("statusText");
    if (!badge || !label) return;
    var s = computeStatus(); label.textContent = s.text;
    badge.classList.remove("is-open", "is-closed"); badge.classList.add(s.open ? "is-open" : "is-closed");
  }
  function highlightToday() {
    var t = nowInCanary();
    document.querySelectorAll("#hoursList li").forEach(function (li) {
      li.classList.toggle("today", parseInt(li.getAttribute("data-day"), 10) === t.day);
    });
  }

  /* ---------- Marquee: duplicar contenido para bucle continuo ---------- */
  function initMarquees() {
    document.querySelectorAll("[data-marquee]").forEach(function (track) {
      var original = track.innerHTML;
      track.innerHTML = original + original; // dos copias → translateX(-50%) en bucle
    });
  }

  /* ---------- Navbar + menú móvil ---------- */
  function initNav() {
    var nav = document.getElementById("nav"), toggle = document.getElementById("navToggle"), links = document.getElementById("navLinks");
    function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 40); }
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = links.classList.toggle("open");
        toggle.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("open"); toggle.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false"); document.body.style.overflow = "";
        });
      });
    }
  }

  /* ---------- Reveal + contadores ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-target")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function initReveal() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      document.querySelectorAll(".count").forEach(animateCount);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          e.target.querySelectorAll && e.target.querySelectorAll(".count").forEach(animateCount);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -50px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Parallax sutil del hero ---------- */
  function initParallax() {
    var bg = document.getElementById("heroBg");
    if (!bg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < window.innerHeight) bg.style.transform = "scale(1.12) translateY(" + (y * 0.18) + "px)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Preloader ---------- */
  function hidePreloader() {
    var p = document.getElementById("preloader");
    if (p) setTimeout(function () { p.classList.add("hidden"); }, 350);
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initMarquees();
    renderStatus();
    highlightToday();
    initNav();
    initReveal();
    var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
    setInterval(renderStatus, 60 * 1000);
  });
  window.addEventListener("load", hidePreloader);
})();

/* Sincro Lab · JS mínimo: menú, acordeones, revelado y efectos de scroll. Sin dependencias. */
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  doc.classList.add("js");

  /* Menú */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  if (toggle && nav) {
    var close = function () { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); toggle.focus(); } });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 1088) close(); });
  }

  /* Acordeones: se abre uno cada vez dentro de cada grupo */
  document.querySelectorAll(".acc").forEach(function (group) {
    var items = group.querySelectorAll("details");
    items.forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (d.open) items.forEach(function (o) { if (o !== d) o.removeAttribute("open"); });
      });
    });
  });

  /* Revelado al entrar en pantalla */
  var targets = document.querySelectorAll("[data-reveal], .draw");
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }


  /* Formulario: la página de gracias se calcula según el dominio donde esté publicada la web */
  var next = document.getElementById("f-next");
  if (next && /^https?:$/.test(window.location.protocol)) {
    next.value = window.location.origin + (next.getAttribute("data-thanks-path") || "/gracias/");
  }

  /* Alternativa para navegadores sin scroll-timeline: progreso y paralaje con rAF */
  var native = window.CSS && CSS.supports && CSS.supports("animation-timeline", "scroll()");
  if (!native && !reduce) {
    var ticking = false;
    var update = function () {
      var max = doc.scrollHeight - window.innerHeight;
      doc.style.setProperty("--sy", String(window.scrollY));
      doc.style.setProperty("--p", max > 0 ? String(window.scrollY / max) : "0");
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
})();

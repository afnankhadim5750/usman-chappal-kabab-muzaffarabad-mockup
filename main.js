/* Mohammad Usman Chappal Kabab & Qeema House — interactions */
(function () {
  "use strict";

  /* Mobile menu */
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (toggle && menu) {
    var setOpen = function (open) {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(menu.hidden);
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) setOpen(false);
    });
  }

  /* Scroll-spy: highlight current nav section */
  var navLinks = document.querySelectorAll(".main-nav a");
  var sections = Array.prototype.slice.call(navLinks)
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(
    ".story, .chappal, .qeema, .grill, .prep, .naan-chai, .why, .visit, .cta-band"
  );
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          ro.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) {
      el.classList.add("reveal");
      ro.observe(el);
    });
  }

  /* Lightbox for grill + gallery images */
  var lightbox = document.getElementById("lightbox");
  var lbImg = lightbox ? lightbox.querySelector(".lightbox-img") : null;
  var lbCap = lightbox ? lightbox.querySelector(".lightbox-caption") : null;
  var closeBtn = lightbox ? lightbox.querySelector(".lightbox-close") : null;
  var openLb = function (img) {
    var full = img.getAttribute("src").replace("-800.webp", "-1600.webp");
    lbImg.src = full;
    lbImg.alt = img.alt || "";
    lbCap.textContent = img.closest("figure")
      ? (img.closest("figure").querySelector("figcaption") || {}).textContent || ""
      : "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };
  var closeLb = function () {
    lightbox.hidden = true;
    lbImg.src = "";
    document.body.style.overflow = "";
  };
  document.querySelectorAll(".grill-card img, .qeema-grid img, .naan-grid img").forEach(function (img) {
    img.addEventListener("click", function () { openLb(img); });
    img.setAttribute("tabindex", "0");
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLb(img); }
    });
  });
  if (closeBtn) closeBtn.addEventListener("click", closeLb);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLb();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLb();
  });

  /* Back to top */
  var topBtn = document.querySelector(".back-to-top");
  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();

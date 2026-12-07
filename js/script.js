/* ============================================================
   Portfolio - Manel Ben Rached | interactions
   ============================================================ */
(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var icon = toggle ? toggle.querySelector(".theme-toggle__icon") : null;

  var stored = null;
  try {
    stored = localStorage.getItem("mbr-theme");
  } catch (e) {}

  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = stored || (prefersDark ? "dark" : "light");
  applyTheme(theme);

  if (toggle) {
    toggle.addEventListener("click", function () {
      theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(theme);
      try {
        localStorage.setItem("mbr-theme", theme);
      } catch (e) {}
    });
  }

  function applyTheme(nextTheme) {
    root.setAttribute("data-theme", nextTheme);
    if (icon) icon.textContent = nextTheme === "dark" ? "☀" : "☾";
  }

  /* Language (EN / FR) */
  var META = {
    en: {
      title: "Manel Ben Rached | Full-Stack Web Developer (.NET · Symfony · Angular)",
      description: "Manel Ben Rached, computer engineer and full-stack web developer with 5+ years of experience in ASP.NET Core, C#, Symfony, PHP, Laravel, Spring Boot, Angular, REST APIs, ERP systems and DevOps. Open to international opportunities, relocation and remote work."
    },
    fr: {
      title: "Manel Ben Rached | Développeuse Web Full-Stack (.NET · Symfony · Angular)",
      description: "Manel Ben Rached, ingénieure informatique et développeuse web full-stack, 5+ ans d'expérience en ASP.NET Core, C#, Symfony, PHP, Laravel, Spring Boot, Angular, API REST, ERP et DevOps. Ouverte aux opportunités à l'international, à la relocalisation et au remote."
    }
  };
  var langToggle = document.getElementById("langToggle");
  var metaDesc = document.querySelector('meta[name="description"]');

  function applyLang(lang) {
    root.lang = lang;
    document.title = META[lang].title;
    if (metaDesc) metaDesc.setAttribute("content", META[lang].description);
  }

  applyLang(root.lang === "fr" ? "fr" : "en");

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      var next = root.lang === "fr" ? "en" : "fr";
      applyLang(next);
      try {
        localStorage.setItem("mbr-lang", next);
      } catch (e) {}
    });
  }

  var burger = document.getElementById("navBurger");
  var navLinks = document.getElementById("navLinks");

  function setMenu(open) {
    if (!burger || !navLinks) return;
    burger.classList.toggle("open", open);
    navLinks.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (burger && navLinks) {
    burger.setAttribute("aria-expanded", "false");
    burger.addEventListener("click", function () {
      setMenu(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
  }

  var nav = document.getElementById("nav");
  var progress = document.getElementById("scrollProgress");

  function onScroll() {
    var top = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("scrolled", top > 18);

    if (progress) {
      var scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      var width = scrollHeight > 0 ? (top / scrollHeight) * 100 : 0;
      progress.style.width = width + "%";
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var menuLinks = navLinks ? Array.prototype.slice.call(navLinks.querySelectorAll("a")) : [];

  if (sections.length && menuLinks.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var id = entry.target.getAttribute("id");
        menuLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  var reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry, index) {
        if (!entry.isIntersecting) return;

        var element = entry.target;
        setTimeout(function () {
          element.classList.add("visible");
        }, (index % 3) * 70);
        observer.unobserve(element);
      });
    }, { threshold: 0.12 });

    reveals.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    reveals.forEach(function (element) {
      element.classList.add("visible");
    });
  }

  var counters = document.querySelectorAll(".stat__num");

  if (counters.length && "IntersectionObserver" in window) {
    var counterObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  function animateCount(element) {
    var target = parseInt(element.getAttribute("data-count"), 10) || 0;
    var duration = 1100;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progressRatio = Math.min((timestamp - start) / duration, 1);
      var eased = progressRatio * (2 - progressRatio);
      element.textContent = Math.floor(eased * target);

      if (progressRatio < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  var langBars = document.querySelectorAll(".lang__bar");

  if (langBars.length && "IntersectionObserver" in window) {
    var langObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("animate");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.4 });

    langBars.forEach(function (bar) {
      langObserver.observe(bar);
    });
  } else {
    langBars.forEach(function (bar) {
      bar.classList.add("animate");
    });
  }

  var filterBar = document.getElementById("projFilter");
  var grid = document.getElementById("projGrid");

  if (filterBar && grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".proj"));

    filterBar.addEventListener("click", function (event) {
      var button = event.target.closest(".pf-btn");
      if (!button) return;

      filterBar.querySelectorAll(".pf-btn").forEach(function (item) {
        item.classList.remove("active");
      });
      button.classList.add("active");

      var filter = button.getAttribute("data-filter");
      cards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-cat") === filter;
        card.classList.toggle("is-hidden", !show);

        if (show) {
          card.classList.add("visible");
        }
      });
    });
  }
})();

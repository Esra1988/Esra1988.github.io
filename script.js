/* ============================================================
   ISRA'A ABU ZAID — PORTFOLIO SCRIPTS
   Language Toggle (AR/EN), Theme Toggle, Typewriter, Scroll FX
   ============================================================ */

(function () {
  'use strict';

  // ---- ELEMENTS ----
  const html       = document.documentElement;
  const body       = document.body;
  const navbar     = document.getElementById('navbar');
  const langToggle = document.getElementById('langToggle');
  const langLabel  = document.getElementById('langLabel');
  const themeToggle= document.getElementById('themeToggle');
  const themeIcon  = document.getElementById('themeIcon');
  const menuBtn    = document.getElementById('menuBtn');
  const navLinks   = document.getElementById('navLinks');
  const scrollProg = document.getElementById('scrollProgress');
  const backToTop  = document.getElementById('backToTop');
  const typeTarget = document.getElementById('typeTarget');

  // ---- STATE ----
  let currentLang  = localStorage.getItem('lang') || 'en';
  let currentTheme = localStorage.getItem('theme') || 'light';

  // ---- INIT ----
  function init() {
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    setupTypewriter();
    setupScrollEffects();
    setupIntersectionObserver();
    setupNavHighlight();
  }

  // ---- THEME ----
  function applyTheme(theme) {
    currentTheme = theme;
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-sun';
    } else {
      themeIcon.className = 'fa-solid fa-moon';
    }
  }

  themeToggle.addEventListener('click', function () {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  });

  // ---- LANGUAGE ----
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);

    const isAr = lang === 'ar';
    html.setAttribute('lang', lang);
    html.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    body.style.fontFamily = isAr ? "'Cairo', sans-serif" : "'Inter', sans-serif";
    langLabel.textContent = isAr ? 'EN' : 'AR';

    document.querySelectorAll('[data-en]').forEach(function (el) {
      var text = isAr ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (text) el.textContent = text;
    });

    setupTypewriter();
  }

  langToggle.addEventListener('click', function () {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  // ---- MOBILE MENU ----
  menuBtn.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    var icon = menuBtn.querySelector('i');
    if (navLinks.classList.contains('open')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      menuBtn.querySelector('i').className = 'fa-solid fa-bars';
    });
  });

  // ---- TYPEWRITER ----
  var typewriterTimeout;

  function setupTypewriter() {
    clearTimeout(typewriterTimeout);

    var phrases;
    if (currentLang === 'ar') {
      phrases = [
        'طالبة دكتوراه في علوم الحاسوب',
        'محاضرة في نظم المعلومات الحاسوبية',
        'مطورة برمجيات بخبرة 13+ عامًا',
        'باحثة في الذكاء الاصطناعي',
        'متخصصة في التنقيب في البيانات التعليمية'
      ];
    } else {
      phrases = [
        'PhD Researcher in Computer Science',
        'Lecturer in Computer Information Systems',
        'Software Developer with 13+ Years Experience',
        'AI & Machine Learning Enthusiast',
        'Educational Data Mining Specialist'
      ];
    }

    var phraseIndex = 0;
    var charIndex = 0;
    var isDeleting = false;

    function type() {
      var current = phrases[phraseIndex];

      if (isDeleting) {
        typeTarget.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typeTarget.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }

      var speed = isDeleting ? 30 : 60;

      if (!isDeleting && charIndex === current.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 400;
      }

      typewriterTimeout = setTimeout(type, speed);
    }

    typeTarget.textContent = '';
    type();
  }

  // ---- SCROLL EFFECTS ----
  function setupScrollEffects() {
    window.addEventListener('scroll', function () {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var progress  = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProg.style.width = progress + '%';

      if (scrollTop > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      if (scrollTop > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---- INTERSECTION OBSERVER (Fade-in) ----
  function setupIntersectionObserver() {
    var targets = document.querySelectorAll(
      '.about-card, .timeline-card, .exp-card, .pub-card, .project-card, ' +
      '.skill-category, .award-card, .contact-card, .training-category, ' +
      '.stat-card, .hero-tag, .hero-title, .hero-subtitle, .hero-bio, .hero-cta'
    );

    targets.forEach(function (el) {
      el.classList.add('fade-in');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ---- NAV ACTIVE HIGHLIGHT ----
  function setupNavHighlight() {
    var sections = document.querySelectorAll('section[id]');
    var links    = navLinks.querySelectorAll('a');

    window.addEventListener('scroll', function () {
      var scrollPos = window.scrollY + 120;

      sections.forEach(function (section) {
        var top    = section.offsetTop;
        var height = section.offsetHeight;
        var id     = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
          links.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('active');
            }
          });
        }
      });
    });
  }

  // ---- GO ----
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

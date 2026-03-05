/* ============================================
   KLASSIC HARDSCAPES — Main JavaScript
   ============================================ */

(function () {
  'use strict';

  // ---- Navigation scroll behavior ----
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function handleScroll() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ---- Mobile nav toggle ----
  function toggleMobileNav() {
    navLinks.classList.toggle('open');
    navOverlay.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileNav);
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', toggleMobileNav);
  }

  // Close mobile nav when a link is clicked
  var mobileLinks = navLinks ? navLinks.querySelectorAll('a') : [];
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navLinks.classList.contains('open')) {
        toggleMobileNav();
      }
    });
  });

  // ---- Scroll-triggered fade-in animations ----
  var animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  function checkVisibility() {
    var triggerBottom = window.innerHeight * 0.88;

    animatedElements.forEach(function (el) {
      var box = el.getBoundingClientRect();
      if (box.top < triggerBottom) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', checkVisibility, { passive: true });
  window.addEventListener('resize', checkVisibility, { passive: true });

  // Initial check on load
  checkVisibility();

  // Also check after images may have loaded and shifted layout
  window.addEventListener('load', checkVisibility);

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = nav ? nav.offsetHeight : 0;
        var position = target.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
          top: position,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- Image loading — graceful fallback ----
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      this.style.background = 'linear-gradient(135deg, #D4CBBF 0%, #A0785A 100%)';
      this.style.minHeight = '200px';
      this.alt = 'Image placeholder — ' + (this.alt || 'Klassic Hardscapes');
    });
  });

})();

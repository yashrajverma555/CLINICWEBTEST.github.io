/**
 * ============================================================
 * SCRIPT.JS — Premium Clinic Landing Page
 * All interactive features, DOM population from client-data.js,
 * animations, carousel, lightbox, and micro-interactions.
 * ============================================================
 */

(function () {
  'use strict';

  const D = clinicData;

  /* ─────────────────────────────────────────────────────────
     DOM POPULATION — Fill every text element from clinicData
     ───────────────────────────────────────────────────────── */
  function populateDOM() {
    // Navbar
    setText('nav-clinic-name', D.doctorName);
    setText('nav-cta', '📅 Book Appointment');

    // Hero
    setText('hero-badge', '✦ Trusted Healthcare Since 2010');
    setText('hero-clinic', D.clinicName);
    setText('hero-sub', D.tagline);
    setText('hero-doc-name', D.doctorName);
    setText('hero-qual', D.qualification);
    setText('hero-spec', D.speciality);
    setText('hero-exp', D.experience);
    setText('hero-rating', D.stats.rating);
    setAttr('hero-img', 'src', D.heroImage);
    setAttr('hero-call', 'href', 'tel:' + D.phone);

    // About
    setText('about-bio', D.about);
    setText('about-mission', D.mission);
    setText('about-badge', D.experience);
    setAttr('about-img', 'src', D.aboutImage);
    populateList('about-values', D.values, 'li');
    populateList('about-achievements', D.achievements, 'li');

    // Trust bar counters
    setAttr('.counter[data-target="10000"]', 'data-target', '10000');
    setAttr('.counter[data-target="15"]', 'data-target', D.stats.experience);
    setAttr('.counter-decimal', 'data-target', D.stats.rating);
    // The patients counter is already static "10,000+" — keep as-is

    // Services
    const svcGrid = byId('services-grid');
    D.services.forEach(function (s) {
      svcGrid.appendChild(createServiceCard(s));
    });

    // Features
    const featGrid = byId('features-grid');
    D.features.forEach(function (f) {
      featGrid.appendChild(createFeatureCard(f));
    });

    // Gallery
    const galGrid = byId('gallery-grid');
    D.gallery.forEach(function (img, i) {
      galGrid.appendChild(createGalleryItem(img, i));
    });

    // Testimonials
    const track = byId('testimonials-track');
    D.testimonials.forEach(function (t) {
      track.appendChild(createTestimonialCard(t));
    });

    // Appointment CTA
    setAttr('appt-book', 'href', D.appointmentLink);
    setAttr('appt-call', 'href', 'tel:' + D.phone);

    // Contact
    setText('contact-address', D.address);
    setText('contact-phone', D.phone);
    setText('contact-email', D.email);
    setText('contact-timings', D.timings);
    setAttr('contact-maps', 'href', D.googleMapsLink);
    setAttr('contact-call', 'href', 'tel:' + D.phone);
    setAttr('contact-mailto', 'href', 'mailto:' + D.email);
    setAttr('contact-whatsapp', 'href', 'https://wa.me/' + D.whatsapp.replace(/[^0-9]/g, ''));

    // Emergency badge
    var embadge = byId('contact-emergency');
    if (D.emergencyAvailable) {
      embadge.textContent = '🚨 Emergency Available';
      embadge.className = 'contact__badge contact__badge--available';
    } else {
      embadge.textContent = 'Emergency not available';
      embadge.className = 'contact__badge contact__badge--unavailable';
    }

    // Footer
    setText('footer-clinic', D.clinicName);
    setText('footer-tagline', D.tagline);
    setText('footer-addr', '📍 ' + D.address);
    setText('footer-phone', '📞 ' + D.phone);
    setText('footer-email', '✉️ ' + D.email);
    setText('footer-copy', D.footer.copyright);
    setAttr('social-fb', 'href', D.social.facebook);
    setAttr('social-ig', 'href', D.social.instagram);
    setAttr('social-tw', 'href', D.social.twitter);
    setAttr('social-yt', 'href', D.social.youtube);
  }

  /* ── Helper: create a service card element ───────────── */
  function createServiceCard(s) {
    var card = document.createElement('div');
    card.className = 'service-card reveal';
    card.innerHTML =
      '<span class="service-card__icon">' + esc(s.icon) + '</span>' +
      '<h3 class="service-card__title">' + esc(s.name) + '</h3>' +
      '<p class="service-card__desc">' + esc(s.description) + '</p>';
    return card;
  }

  /* ── Helper: create a feature card ───────────────────── */
  function createFeatureCard(f) {
    var card = document.createElement('div');
    card.className = 'feature-card reveal';
    card.innerHTML =
      '<span class="feature-card__icon">' + esc(f.icon) + '</span>' +
      '<h3 class="feature-card__title">' + esc(f.title) + '</h3>' +
      '<p class="feature-card__desc">' + esc(f.description) + '</p>';
    return card;
  }

  /* ── Helper: create a gallery item ───────────────────── */
  function createGalleryItem(img, index) {
    var item = document.createElement('div');
    item.className = 'gallery__item';
    item.setAttribute('data-index', index);
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', 'View ' + img.alt);
    item.innerHTML = '<img src="' + esc(img.src) + '" alt="' + esc(img.alt) + '" loading="lazy" />';
    return item;
  }

  /* ── Helper: create a testimonial card ───────────────── */
  function createTestimonialCard(t) {
    var stars = '';
    for (var i = 0; i < 5; i++) {
      stars += i < t.rating ? '★' : '☆';
    }
    var card = document.createElement('div');
    card.className = 'testimonial-card';
    card.innerHTML =
      '<div class="testimonial-card__inner">' +
      '<img class="testimonial-card__photo" src="' + esc(t.photo) + '" alt="' + esc(t.name) + '" loading="lazy" />' +
      '<div class="testimonial-card__stars">' + stars + '</div>' +
      '<p class="testimonial-card__review">' + esc(t.review) + '</p>' +
      '<p class="testimonial-card__name">' + esc(t.name) + '</p>' +
      '</div>';
    return card;
  }

  /* ── Helpers ─────────────────────────────────────────── */
  function byId(id) { return document.getElementById(id); }
  function qs(sel)  { return document.querySelector(sel); }
  function qsa(sel) { return document.querySelectorAll(sel); }
  function esc(s)   { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function setText(id, text) { var el = byId(id); if (el) el.textContent = text; }
  function setAttr(id, attr, val) { var el = byId(id); if (el) el.setAttribute(attr, val); }
  function populateList(id, items, tag) {
    var ul = byId(id);
    if (!ul) return;
    items.forEach(function (item) {
      var li = document.createElement(tag);
      li.textContent = item;
      ul.appendChild(li);
    });
  }

  /* ─────────────────────────────────────────────────────────
     NAVBAR — Scroll blur effect
     ───────────────────────────────────────────────────────── */
  function initNavbar() {
    var navbar = byId('navbar');
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('navbar--scrolled');
      } else {
        navbar.classList.remove('navbar--scrolled');
      }
    });

    // Mobile menu toggle
    var toggle = byId('menu-toggle');
    var nav = qs('.navbar__nav');
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('active');
      nav.classList.toggle('open');
      var expanded = toggle.classList.contains('active');
      toggle.setAttribute('aria-expanded', expanded);
    });

    // Close mobile menu on link click
    qsa('.navbar__link').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('active');
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ─────────────────────────────────────────────────────────
     BUTTON RIPPLE
     ───────────────────────────────────────────────────────── */
  function initRipple() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.btn');
      if (!btn) return;
      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      var size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top  = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', function () { ripple.remove(); });
    });
  }

  /* ─────────────────────────────────────────────────────────
     SCROLL REVEAL — Intersection Observer
     ───────────────────────────────────────────────────────── */
  function initScrollReveal() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    qsa('.reveal').forEach(function (el) { observer.observe(el); });

    // Also observe sections without .reveal for initial reveal
    qsa('.section__header, .about__image-wrap, .about__content > *').forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  /* ─────────────────────────────────────────────────────────
     COUNTER ANIMATION — Intersection Observer
     ───────────────────────────────────────────────────────── */
  function initCounters() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseFloat(el.getAttribute('data-target'));
        var isDecimal = el.classList.contains('counter-decimal');
        var duration = 2000;
        var startTime = null;

        function step(ts) {
          if (!startTime) startTime = ts;
          var progress = Math.min((ts - startTime) / duration, 1);
          // Ease-out quad
          var eased = 1 - (1 - progress) * (1 - progress);
          var current = target * eased;
          el.textContent = isDecimal
            ? current.toFixed(1)
            : Math.floor(current).toLocaleString();
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
          }
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    }, { threshold: 0.6 });

    qsa('.counter, .counter-decimal').forEach(function (el) { observer.observe(el); });
  }

  /* ─────────────────────────────────────────────────────────
     MOUSE PARALLAX — Hero section
     ───────────────────────────────────────────────────────── */
  function initParallax() {
    var hero = qs('.hero');
    if (!hero) return;
    var blobs = qsa('.hero__blob');
    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      blobs.forEach(function (blob, i) {
        var factor = (i + 1) * 15;
        blob.style.transform = 'translate(' + (x * factor) + 'px, ' + (y * factor) + 'px)';
      });
    });
  }

  /* ─────────────────────────────────────────────────────────
     HERO PARTICLES
     ───────────────────────────────────────────────────────── */
  function initParticles() {
    var container = byId('hero-particles');
    if (!container) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 30; i++) {
      var p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.top  = Math.random() * 100 + '%';
      p.style.animationDelay = Math.random() * 6 + 's';
      p.style.animationDuration = (4 + Math.random() * 6) + 's';
      frag.appendChild(p);
    }
    container.appendChild(frag);
  }

  /* ─────────────────────────────────────────────────────────
     FLOATING MEDICAL ICONS
     ───────────────────────────────────────────────────────── */
  function initFloatingIcons() {
    var container = byId('hero-icons');
    if (!container) return;
    var icons = ['🩺', '💊', '🫀', '🏥', '🧬', '🔬', '💉', '❤️', '🩻', '🧪'];
    var frag = document.createDocumentFragment();
    for (var i = 0; i < icons.length; i++) {
      var el = document.createElement('span');
      el.className = 'floating-icon';
      el.textContent = icons[i];
      el.style.left = (5 + Math.random() * 90) + '%';
      el.style.top  = (5 + Math.random() * 85) + '%';
      el.style.animationDelay = (i * 0.8) + 's';
      frag.appendChild(el);
    }
    container.appendChild(frag);
  }

  /* ─────────────────────────────────────────────────────────
     TESTIMONIAL CAROUSEL — Auto-sliding
     ───────────────────────────────────────────────────────── */
  function initTestimonials() {
    var track = byId('testimonials-track');
    var dotsContainer = byId('testimonials-dots');
    var cards = track.children;
    if (cards.length === 0) return;

    var current = 0;
    var total = cards.length;

    // Create dots
    for (var i = 0; i < total; i++) {
      var dot = document.createElement('button');
      dot.className = 'testimonials__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      dot.addEventListener('click', (function (idx) {
        return function () { goTo(idx); };
      })(i));
      dotsContainer.appendChild(dot);
    }

    function goTo(idx) {
      current = idx;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      qsa('.testimonials__dot').forEach(function (d, j) {
        d.classList.toggle('active', j === current);
      });
    }

    // Auto-slide every 5 seconds
    setInterval(function () {
      goTo((current + 1) % total);
    }, 5000);

    // Pause on hover
    var carousel = byId('testimonials-carousel');
    var interval = null; // not needed; we use setInterval above; but let's keep it simpler
  }

  /* ─────────────────────────────────────────────────────────
     GALLERY LIGHTBOX
     ───────────────────────────────────────────────────────── */
  function initLightbox() {
    var lightbox = byId('lightbox');
    var imgEl = byId('lightbox-img');
    var closeBtn = qs('.lightbox__close');
    var prevBtn = qs('.lightbox__prev');
    var nextBtn = qs('.lightbox__next');
    var currentIdx = 0;
    var images = D.gallery;

    // Open
    qsa('.gallery__item').forEach(function (item) {
      item.addEventListener('click', function () {
        currentIdx = parseInt(item.getAttribute('data-index'), 10);
        showImage(currentIdx);
        lightbox.classList.add('active');
        lightbox.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
      });
      // Keyboard
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      });
    });

    function showImage(idx) {
      imgEl.src = images[idx].src;
      imgEl.alt = images[idx].alt;
    }

    function close() {
      lightbox.classList.remove('active');
      lightbox.setAttribute('hidden', '');
      document.body.style.overflow = '';
    }

    function next() { currentIdx = (currentIdx + 1) % images.length; showImage(currentIdx); }
    function prev() { currentIdx = (currentIdx - 1 + images.length) % images.length; showImage(currentIdx); }

    closeBtn.addEventListener('click', close);
    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    // Click outside image to close
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });
  }

  /* ─────────────────────────────────────────────────────────
     SMOOTH SCROLL for all anchor links
     ───────────────────────────────────────────────────────── */
  function initSmoothScroll() {
    qsa('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href === '#') return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ─────────────────────────────────────────────────────────
     HOVER LIFT on cards — CSS handles this via :hover,
     but we add mousemove micro-tilt for service/feature cards
     ───────────────────────────────────────────────────────── */
  function initCardTilt() {
    qsa('.service-card, .feature-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          'perspective(800px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translateY(-8px)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ─────────────────────────────────────────────────────────
     INIT — Run everything on DOMContentLoaded
     ───────────────────────────────────────────────────────── */
  function init() {
    populateDOM();
    initNavbar();
    initRipple();
    initScrollReveal();
    initCounters();
    initParallax();
    initParticles();
    initFloatingIcons();
    initTestimonials();
    initLightbox();
    initSmoothScroll();
    initCardTilt();

    // Trigger initial scroll check for navbar
    window.dispatchEvent(new Event('scroll'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

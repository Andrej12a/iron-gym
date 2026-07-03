/* =========================================================
   IRON GYM — SCRIPT.JS  v3.0
   Vanilla JS, bez zavisnosti
========================================================= */
 
document.addEventListener('DOMContentLoaded', () => {
 
  /* ─────────────────────────────────────────────────────
     1. STICKY HEADER
  ───────────────────────────────────────────────────── */
  const header = document.getElementById('header');
 
  const onScrollHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();
 
  /* ─────────────────────────────────────────────────────
     2. HAMBURGER MENI
  ───────────────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const nav       = document.getElementById('nav');
 
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('active');
    hamburger.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
 
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
 
  /* ─────────────────────────────────────────────────────
     3. REVEAL ON SCROLL (Intersection Observer)
  ───────────────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -50px 0px' });
 
  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    revealObserver.observe(el);
  });
 
  /* ─────────────────────────────────────────────────────
     4. PARALLAX NA HERO POZADINI
  ───────────────────────────────────────────────────── */
  const heroBg = document.getElementById('heroBg');
 
  if (heroBg) {
    window.addEventListener('scroll', () => {
      if (window.scrollY < window.innerHeight) {
        heroBg.style.transform =
          `scale(1.1) translateY(${window.scrollY * 0.3}px)`;
      }
    }, { passive: true });
  }
 
  /* ─────────────────────────────────────────────────────
     5. SMOOTH SCROLL ZA ANCHOR LINKOVE
  ───────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const top = target.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });
 
  /* ─────────────────────────────────────────────────────
     6. COUNTER ANIMACIJA — rAF + easeOutExpo
     Trigeruje se kada hero__stats postane vidljiv
     (brzo na desktopu, scroll-driven na mobilnom)
  ───────────────────────────────────────────────────── */
 
  /**
   * Animira brojač od 0 do `target` u `duration` ms.
   * @param {HTMLElement} el       - span koji prikazuje broj
   * @param {number}      target   - krajnja vrednost
   * @param {string}      suffix   - npr. "+"
   * @param {number}      duration - trajanje u ms
   */
  function animateCount(el, target, suffix, duration) {
    const startTime = performance.now();
 
    // easeOutExpo — brz početak, lepo usporavanje na kraju
    function easeOutExpo(t) {
      return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }
 
    function step(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedVal = easeOutExpo(progress);
      const current  = Math.round(target * easedVal);
 
      // Formatiranje: 850 → "850"
      el.textContent = current.toLocaleString('sr-RS');
 
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // Finalna vrednost sa sufiksom
        el.textContent = target.toLocaleString('sr-RS') + suffix;
      }
    }
 
    requestAnimationFrame(step);
  }
 
  // Skupi sve countere
  const counterEls = document.querySelectorAll('[data-count]');
  let countersStarted = false;
 
  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
 
    counterEls.forEach((el, i) => {
      const target   = parseInt(el.dataset.count, 10);
      const suffix   = el.dataset.suffix || '';
      // Stagger: svaki counter počinje malo posle prethodnog
      const delay    = 300 + i * 120; // ms
      const duration = 1800;          // ms ukupno trajanje
 
      setTimeout(() => animateCount(el, target, suffix, duration), delay);
    });
  }
 
  // Observer za hero stats — čeka da sekcija bude vidljiva
  const statsSection = document.querySelector('.hero__stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounters();
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.4 });
 
    statsObserver.observe(statsSection);
  }
 
});
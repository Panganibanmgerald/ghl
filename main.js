/* ═══════════════════════════════════════════════════════
   MARK GERALD PANGANIBAN — PORTFOLIO
   Static Version — No GSAP, No animations
═══════════════════════════════════════════════════════ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. NAV SCROLL BEHAVIOR ─────────────────────────── */
  const header = document.getElementById('site-header');
  if (header) {
    let lastY = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 30);
      if (y > lastY + 10 && y > 200) {
        header.classList.add('nav-hidden');
      } else if (y < lastY) {
        header.classList.remove('nav-hidden');
      }
      lastY = y;
    }, { passive: true });
  }

  /* ─── 2. MOBILE MENU TOGGLE ──────────────────────────── */
  const menuBtn  = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      mobileMenu.classList.toggle('is-open');
      mobileMenu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('is-open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  /* ─── 3. WORK FILTER TABS ────────────────────────────── */
  const tabs  = document.querySelectorAll('.work-tab');
  const cards = document.querySelectorAll('.work-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      const filter = tab.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        if (match) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  /* ─── 4. LIGHTBOX ────────────────────────────────────── */
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lightbox-img');
  const lbCap    = document.getElementById('lightbox-caption');
  const lbClose  = document.getElementById('lightbox-close');

  if (lightbox && lbImg && lbClose) {
    document.querySelectorAll('.work-card-img').forEach(wrap => {
      // Only trigger lightbox on cards that have an image
      const img = wrap.querySelector('img');
      if (!img) return;

      wrap.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbCap.textContent = wrap.closest('.work-card')?.querySelector('h3')?.textContent || '';
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      lbImg.src = '';
    }

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }

  /* ─── 5. CONTACT FORM ────────────────────────────────── */
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name    = form.name.value.trim();
      const email   = form.email.value.trim();
      const service = form.service.value;
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        if (status) {
          status.textContent = 'Please fill in all required fields.';
          status.style.color = '#f87171';
        }
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name} — ${service || 'General'}`);
      const body    = encodeURIComponent(
        `Hi Mark Gerald,\n\nMy name is ${name} and I'm reaching out from your portfolio.\n\nService Needed: ${service || 'Not specified'}\n\nMessage:\n${message}\n\nBest regards,\n${name}\n${email}`
      );

      window.location.href = `mailto:panganibanmgerald@gmail.com?subject=${subject}&body=${body}`;

      if (status) {
        status.textContent = 'Opening your email app… ✓';
        status.style.color = 'var(--color-gold)';
      }
      form.reset();
      setTimeout(() => { if (status) status.textContent = ''; }, 4000);
    });
  }

  /* ─── 6. STATS COUNTER ───────────────────────────────── */
  function animateCounter(el, target, duration) {
    const start = performance.now();
    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    if (!isNaN(target)) {
      el.textContent = '0';
      animateCounter(el, target, 1500);
    }
  });

  /* ─── 7. SMOOTH SCROLL FOR NAV ANCHORS ──────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
      ) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });

      // Close mobile menu if open
      if (menuBtn && mobileMenu && mobileMenu.classList.contains('is-open')) {
        menuBtn.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('is-open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    });
  });

});

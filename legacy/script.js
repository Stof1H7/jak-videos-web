/**
 * JAK Videos v2 — interactions
 * - sticky header state
 * - mobile menu
 * - showreel modal (placeholder)
 * - reveal on scroll
 * - footer year
 */
(() => {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  const yearEl = document.getElementById('year');

  // Footer year
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Header scroll state
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  // Mobile menu
  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.classList.remove('active');
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Otevřít menu');
    document.body.classList.remove('nav-open');
  };

  const openMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.classList.add('active');
    nav.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Zavřít menu');
    document.body.classList.add('nav-open');
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');
      if (isOpen) closeMenu();
      else openMenu();
    });

    // Close menu on nav link click
    nav.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    // Reset menu state when resizing to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 900) {
          closeMenu();
        }
      }, 100);
    });
  }

  // Smooth-scroll with header offset (for browsers that jump oddly / consistent offset)
  const headerOffset = () => (header ? header.offsetHeight + 20 : 80);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(top, 0),
        behavior: prefersReduced ? 'auto' : 'smooth'
      });

      // Update hash without jump
      history.pushState(null, '', href);
    });
  });

  // Showreel modal (placeholder)
  const modal = document.getElementById('showreel-modal');
  const playTrigger = document.getElementById('play-trigger');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCta = document.getElementById('modal-cta');
  let lastFocus = null;

  const getFocusable = (container) => {
    return Array.from(
      container.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null);
  };

  const openModal = () => {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const focusables = getFocusable(modal);
    (focusables[0] || modalClose || modal).focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  };

  if (playTrigger) {
    playTrigger.addEventListener('click', openModal);
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalCta) modalCta.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }

    // Focus trap
    if (e.key === 'Tab') {
      const focusables = getFocusable(modal);
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Reveal on scroll
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach((el) => io.observe(el));
  }
})();

  // Dotted Waves hero background (static adaptation)
  // Inspired by React Bits Pro "Dotted Waves" (https://pro.reactbits.dev/docs/components/dotted-waves)
  // Reimplemented as canvas for this static project using JAK Videos colors.
  const dottedCanvas = document.getElementById('dotted-waves-canvas');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const initDottedWaves = () => {
    if (!dottedCanvas) return;
    const ctx = dottedCanvas.getContext('2d');
    if (!ctx) return;

    const parent = dottedCanvas.parentElement;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let t = 0;

    const colors = [
      { r: 57, g: 146, b: 255 },  // blue
      { r: 248, g: 176, b: 8 },   // yellow
      { r: 226, g: 55, b: 49 }    // red
    ];

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(320, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      dottedCanvas.width = Math.floor(width * dpr);
      dottedCanvas.height = Math.floor(height * dpr);
      dottedCanvas.style.width = width + 'px';
      dottedCanvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);

      const gap = width < 700 ? 22 : 28;
      const baseRadius = width < 700 ? 1.6 : 2.1;
      const amplitude = width < 700 ? 10 : 16;
      const cols = Math.ceil(width / gap) + 2;
      const rows = Math.ceil(height / gap) + 2;
      const offsetX = -gap;
      const offsetY = -gap;
      const speed = 0.0012;
      t = time * speed;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x0 = offsetX + col * gap;
          const y0 = offsetY + row * gap;

          const wave1 = Math.sin((col * 0.35) + t + (row * 0.12));
          const wave2 = Math.cos((row * 0.28) - (t * 0.85) + (col * 0.08));
          const wave = (wave1 + wave2) * 0.5; // -1..1
          const y = y0 + wave * amplitude;

          // color mix based on position/wave
          const mix = (Math.sin((col * 0.18) + t * 0.6) + 1) / 2;
          let c;
          if (mix < 0.72) {
            c = colors[0]; // blue dominant
          } else if (mix < 0.92) {
            c = colors[1]; // yellow accent
          } else {
            c = colors[2]; // red sparse accent
          }

          const depth = (wave + 1) / 2; // 0..1
          const alpha = 0.18 + depth * 0.55;
          const radius = baseRadius + depth * (width < 700 ? 0.8 : 1.2);

          ctx.beginPath();
          ctx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha.toFixed(3)})`;
          ctx.arc(x0, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const renderStatic = () => {
      t = 1.2;
      draw(1000);
    };

    const loop = (time) => {
      draw(time);
      raf = window.requestAnimationFrame(loop);
    };

    resize();
    if (prefersReducedMotion) {
      renderStatic();
    } else {
      raf = window.requestAnimationFrame(loop);
    }

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (prefersReducedMotion) renderStatic();
      }, 120);
    });

    document.addEventListener('visibilitychange', () => {
      if (prefersReducedMotion) return;
      if (document.hidden) {
        window.cancelAnimationFrame(raf);
      } else {
        window.cancelAnimationFrame(raf);
        raf = window.requestAnimationFrame(loop);
      }
    });
  };

  initDottedWaves();

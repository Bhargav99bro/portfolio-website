/**
 * BHARGAV.OS — Tactical Island Navigation Controller (Flow Reset V2)
 * Architecture: Pure Vanilla ES6+ (Zero External Dependencies)
 * Features:
 *   1. Single Shared Kinetic Sliding Background Indicator (Vertical on Desktop, Horizontal on Mobile)
 *   2. Natural Document Flow Smooth Scroll to Sections (#hero, #system, #exhibits, #contact)
 *   3. Native IntersectionObserver Section Tracking (Zero RAF Overhead)
 *   4. Sub-pixel Magnetic Cursor Attraction (Max 3.5px)
 *   5. Native Keyboard Focus Tracking (focusin / focusout / WCAG AA)
 *   6. Prefers-Reduced-Motion Respect
 */

(function initTacticalIsland() {
  'use strict';

  function boot() {
    const header = document.querySelector('.tactical-island-header');
    const navContainer = document.getElementById('tacticalNav');
    const linksModule = document.querySelector('.island-links-module');
    const indicator = document.getElementById('navIndicator');
    const navLinks = Array.from(document.querySelectorAll('.island-nav-link'));
    const magneticElements = Array.from(document.querySelectorAll('.island-nav-link, .island-action-btn, .island-brand-link, .island-cmd-btn'));

    if (!navContainer || !indicator || !linksModule || navLinks.length === 0) {
      return;
    }

    let activeLink = navLinks.find(l => l.classList.contains('active')) || navLinks[0];
    let isHovering = false;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    if (activeLink && !activeLink.hasAttribute('aria-current')) {
      activeLink.setAttribute('aria-current', 'location');
    }

    // Precise integer pixel alignment for Tactical Island Header
    function alignNavHeader() {
      if (window.innerWidth > 1024 && header) {
        const navH = header.offsetHeight || 300;
        const integerTop = Math.round((window.innerHeight - navH) / 2);
        header.style.top = `${integerTop}px`;
        header.style.transform = 'none';
      } else if (header) {
        header.style.top = '';
        header.style.transform = '';
      }
    }
    alignNavHeader();

    // ==========================================================================
    // 1. KINETIC SLIDING INDICATOR LOGIC (ZERO REFLOW VIA OFFSET CACHING)
    // ==========================================================================
    let metricsCache = new WeakMap();

    function invalidateMetrics() {
      metricsCache = new WeakMap();
    }

    function getLinkMetrics(targetEl) {
      if (!metricsCache.has(targetEl)) {
        const moduleRect = linksModule.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();
        metricsCache.set(targetEl, {
          x: targetRect.left - moduleRect.left,
          y: targetRect.top - moduleRect.top,
          width: targetRect.width,
          height: targetRect.height
        });
      }
      return metricsCache.get(targetEl);
    }

    function positionIndicator(targetEl, immediate = false) {
      if (!targetEl || !linksModule || !indicator) return;

      const m = getLinkMetrics(targetEl);
      if (!m) return;

      if (immediate || isReducedMotion) {
        indicator.style.transition = 'none';
      } else {
        indicator.style.transition = '';
      }

      indicator.style.transform = `translate3d(${Math.round(m.x)}px, ${Math.round(m.y)}px, 0)`;
      indicator.style.width = `${Math.round(m.width)}px`;
      indicator.style.height = `${Math.round(m.height)}px`;
      indicator.classList.add('active-visible');
    }

    function setActiveLink(link, updateIndicatorNow = true) {
      if (!link) return;
      if (link === activeLink && link.getAttribute('aria-current') === 'location') {
        if (updateIndicatorNow && !isHovering) positionIndicator(link);
        return;
      }

      navLinks.forEach(l => {
        l.classList.remove('active');
        l.removeAttribute('aria-current');
      });

      link.classList.add('active');
      link.setAttribute('aria-current', 'location');
      activeLink = link;

      if (updateIndicatorNow && !isHovering) {
        positionIndicator(link);
      }
    }

    // Initialize indicator position
    setTimeout(() => positionIndicator(activeLink, true), 80);
    window.addEventListener('load', () => positionIndicator(activeLink, true));

    // ==========================================================================
    // 2. NATURAL DOCUMENT FLOW SCROLL NAVIGATION
    // ==========================================================================
    function scrollToSection(targetId, instant = false) {
      if (targetId === 'hero') {
        if (window.__bhargavCinematic && typeof window.__bhargavCinematic.skipIntro === 'function') {
          window.__bhargavCinematic.skipIntro();
        }
        if (instant || isReducedMotion) {
          window.scrollTo(0, 0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        const firstLink = navLinks.find(l => l.getAttribute('data-section') === 'exhibits') || navLinks[0];
        if (firstLink) setActiveLink(firstLink, true);
        return;
      }

      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const topPos = Math.max(0, (targetEl.closest(".scene11") || targetEl).getBoundingClientRect().top + window.scrollY + (targetEl.closest(".scene11")?.querySelector(".run11")?.offsetHeight || 0) - 30);
      if (instant || isReducedMotion) {
        window.scrollTo(0, Math.round(topPos));
      } else {
        window.scrollTo({ top: Math.round(topPos), behavior: 'smooth' });
      }

      const matchingLink = navLinks.find(l => l.getAttribute('data-section') === targetId);
      if (matchingLink) setActiveLink(matchingLink, true);
    }

    // Brand Link Click -> Return to top
    const brandLink = document.querySelector('.island-brand-link');
    if (brandLink) {
      brandLink.addEventListener('click', (e) => {
        e.preventDefault();
        scrollToSection('hero');
      });
    }

    // In-page Return to Top links
    const returnTopLinks = document.querySelectorAll('a[href="#hero"], .btn-cinematic-link');
    returnTopLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        scrollToSection('hero');
      });
    });

    // Navigation Link Click Handling
    navLinks.forEach(link => {
      link.addEventListener('mouseenter', () => {
        isHovering = true;
        positionIndicator(link);
      });

      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        const section = link.getAttribute('data-section') || (href ? href.replace('#', '') : '');
        if (section) {
          e.preventDefault();
          scrollToSection(section);
        }
      });
    });

    // Keyboard Focus Tracking
    linksModule.addEventListener('focusin', (e) => {
      const link = e.target.closest('.island-nav-link');
      if (link) {
        isHovering = true;
        positionIndicator(link);
      }
    });

    linksModule.addEventListener('mouseleave', () => {
      isHovering = false;
      positionIndicator(activeLink);
    });

    linksModule.addEventListener('focusout', (e) => {
      if (!linksModule.contains(e.relatedTarget)) {
        isHovering = false;
        positionIndicator(activeLink);
      }
    });

    // ==========================================================================
    // 3. SUBTLE MAGNETIC CURSOR ATTRACTION (MAX 3.5PX, ZERO REFLOW)
    // ==========================================================================
    if (!isReducedMotion && !isCoarsePointer) {
      magneticElements.forEach(el => {
        let cachedRect = null;
        el.addEventListener('mouseenter', () => {
          cachedRect = el.getBoundingClientRect();
        }, { passive: true });

        el.addEventListener('mousemove', (e) => {
          if (!cachedRect) cachedRect = el.getBoundingClientRect();
          const centerX = cachedRect.left + cachedRect.width / 2;
          const centerY = cachedRect.top + cachedRect.height / 2;

          const deltaX = e.clientX - centerX;
          const deltaY = e.clientY - centerY;

          const maxDeflection = 3.5;
          const pullFactor = 0.10;

          const clampedX = Math.max(-maxDeflection, Math.min(maxDeflection, deltaX * pullFactor));
          const clampedY = Math.max(-maxDeflection, Math.min(maxDeflection, deltaY * pullFactor));

          el.style.transform = `translate3d(${clampedX.toFixed(2)}px, ${clampedY.toFixed(2)}px, 0)`;
        }, { passive: true });

        el.addEventListener('mouseleave', () => {
          cachedRect = null;
          el.style.transform = 'translate3d(0, 0, 0)';
          el.style.transition = 'transform 0.28s cubic-bezier(0.23, 1, 0.32, 1)';
        }, { passive: true });
      });
    }

    // ==========================================================================
    // 4. NATURAL VIEWPORT SECTION TRACKING (IntersectionObserver)
    // ==========================================================================
    const trackedSections = ['exhibits', 'system', 'contact'];
    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const matchingLink = navLinks.find(l => l.getAttribute('data-section') === id);
            if (matchingLink) {
              setActiveLink(matchingLink, true);
            }
          }
        });
      }, {
        rootMargin: '-25% 0px -50% 0px',
        threshold: 0.1
      });

      trackedSections.forEach(id => {
        const el = document.getElementById(id);
        if (el) sectionObserver.observe(el);
      });
    }

    // Top-of-page scroll check for hero
    window.addEventListener('scroll', () => {
      if (window.scrollY < 200) {
        const firstLink = navLinks.find(l => l.getAttribute('data-section') === 'exhibits') || navLinks[0];
        if (firstLink && activeLink !== firstLink) {
          setActiveLink(firstLink, true);
        }
      }
    }, { passive: true });

    // Viewport Resize
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      invalidateMetrics();
      alignNavHeader();
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        positionIndicator(activeLink, true);
      }, 80);
    });

    // Programmatic test export & direct API
    window.__tacticalIsland = {
      getActiveLink: () => activeLink,
      setActiveLink: (l) => setActiveLink(l, true),
      navigateTo: (section, instant = false) => {
        scrollToSection(section, instant);
      },
      positionIndicator: (el) => positionIndicator(el),
      getIndicatorBounds: () => indicator.getBoundingClientRect(),
      getNavBounds: () => navContainer.getBoundingClientRect()
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

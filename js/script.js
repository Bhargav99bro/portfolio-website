/**
 * script.js
 * Creative Interactive Engine for Bhargav B S Portfolio Canvas
 *
 * Capabilities:
 * - Three.js WebGL 3D Interactive Node Constellation (Hero Scene, Mobile-Optimized)
 * - Lenis Smooth Scrolling Physics (Desktop) + GSAP ScrollTrigger Storytelling
 * - Dynamic Section-to-Section Atmosphere Transitions
 * - Interactive C++ ANSI Terminal Sorting Algorithm Player
 * - Subtle Magnetic Desktop Cursor Dot
 * - GitHub project directory and filters
 * - Command Palette (⌘K / Ctrl+K)
 * - Theme Switcher (Warm Editorial Light & Obsidian Dark)
 * - 1-Click Clipboard Email Copy
 * - Accessible Mobile Drawer Navigation with Safe Areas & Scroll Locking
 */

document.addEventListener('DOMContentLoaded', async () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  // ==========================================================================
  // 1. PERMANENT OBSIDIAN THEME (F1 THEME SWITCHER RETIRED BY OWNER DECISION)
  // ==========================================================================
  document.body.classList.add('dark-theme');
  let threeSceneUpdateTheme = null;

  // ==========================================================================
  // 2. SCROLL INTEGRATION (100% NATIVE DOCUMENT SCROLLING)
  // ==========================================================================
  // Direct native scroll physics — zero virtual-scroll interception or lag.
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(500, 33);
  }

  // ==========================================================================
  // 3. ZERO-OVERHEAD NATIVE DOCUMENT RENDERING
  // ==========================================================================
  // Unused legacy WebGL/Three.js loops retired in Implementation 04 for 60FPS native scrolling.

  // ==========================================================================
  // 5. INTERACTIVE C++ ANSI TERMINAL STEPPING SORTER (EXHIBIT 02)
  // ==========================================================================
  const terminalBarsContainer = document.getElementById('terminal-bars-container');
  const terminalStepBtn = document.getElementById('terminal-step-btn');
  const terminalCounter = document.getElementById('terminal-step-counter');

  if (terminalBarsContainer) {
    const originalArray = [42, 18, 75, 29, 63, 88, 12, 54, 95, 33, 70, 24, 81, 48];
    let currentArray = [...originalArray];
    let swapCount = 0;
    let stepIndex = 0;

    // Generated sequence of sorting steps (QuickSort / Partition Swaps)
    const sortSteps = [
      { p: 13, i: 0, j: 6, swap: [0, 6], note: 'Pivot 48 selected. Swap arr[0] (42) and arr[6] (12)' },
      { p: 13, i: 1, j: 11, swap: [1, 11], note: 'Scan right: swap arr[1] (18) and arr[11] (24)' },
      { p: 13, i: 3, j: 9, swap: [3, 9], note: 'Partition split: swap arr[3] (29) and arr[9] (33)' },
      { p: 13, i: 6, j: 13, swap: [6, 13], note: 'Pivot placement: swap arr[6] (42) and arr[13] (48)' },
      { p: 5, i: 4, j: 5, swap: [4, 5], note: 'Right branch: swap arr[4] (63) and arr[5] (88)' },
      { p: 8, i: 7, j: 8, swap: [7, 8], note: 'Upper range partition: swap arr[7] and arr[8]' },
      { p: -1, i: -1, j: -1, swap: null, sorted: true, note: 'Array completely sorted: in-place ANSI buffer aligned.' }
    ];

    function renderTerminalBars(pivotIdx = -1, comparedA = -1, comparedB = -1, isSorted = false) {
      terminalBarsContainer.innerHTML = currentArray.map((val, idx) => {
        let classes = 'terminal-bar';
        if (isSorted) {
          classes += ' sorted';
        } else if (idx === pivotIdx) {
          classes += ' pivot';
        } else if (idx === comparedA || idx === comparedB) {
          classes += ' compared';
        }
        return `<div class="${classes}" style="height: ${val}%;" title="Value: ${val}"></div>`;
      }).join('');
    }

    renderTerminalBars();

    if (terminalStepBtn) {
      terminalStepBtn.addEventListener('click', () => {
        if (stepIndex >= sortSteps.length) {
          // Reset
          currentArray = [...originalArray];
          swapCount = 0;
          stepIndex = 0;
          if (terminalCounter) terminalCounter.textContent = '0';
          terminalStepBtn.innerHTML = '<i class="fa-solid fa-play"></i> Step Sort';
          renderTerminalBars();
          return;
        }

        const step = sortSteps[stepIndex];
        if (step.swap) {
          const [a, b] = step.swap;
          const temp = currentArray[a];
          currentArray[a] = currentArray[b];
          currentArray[b] = temp;
          swapCount++;
          if (terminalCounter) terminalCounter.textContent = `${swapCount}`;
        }

        if (step.sorted) {
          renderTerminalBars(-1, -1, -1, true);
          terminalStepBtn.innerHTML = '<i class="fa-solid fa-rotate-left"></i> Reset Array';
        } else {
          renderTerminalBars(step.p, step.i, step.j);
          terminalStepBtn.innerHTML = `<i class="fa-solid fa-forward-step"></i> Next Step (${stepIndex + 1}/${sortSteps.length - 1})`;
        }

        stepIndex++;
      });
    }
  }

  // ==========================================================================
  // 6. NATIVE SYSTEM CURSOR (RETIRING ARTIFICIAL LERP DOT FOR INSTANT RESPONSE)
  // ==========================================================================
  // Custom cursor RAF loop retired in Implementation 04: restores instant native OS pointer response
  // and eliminates per-frame mousemove style recalcs and layout recalculations.
  const cursorDot = document.getElementById('custom-cursor-dot');
  if (cursorDot) {
    cursorDot.style.display = 'none';
  }

  // ==========================================================================
  // 6B. LIGHTWEIGHT VIEWPORT REVEAL ENGINE (1-TIME NATIVE INTERSECTION OBSERVER)
  // ==========================================================================
  function initScrollReveals() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    if (!revealElements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => {
        el.classList.add('is-revealed');
        el.classList.add('reveal-complete');
      });
      return;
    }

    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add('is-revealed');

          const onTransitionEnd = () => {
            el.classList.add('reveal-complete');
            el.removeEventListener('transitionend', onTransitionEnd);
          };
          el.addEventListener('transitionend', onTransitionEnd, { once: true });
          setTimeout(() => el.classList.add('reveal-complete'), 650);

          obs.unobserve(el); // once: true -> releases CPU cycles immediately
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  }
  initScrollReveals();
  window.__initScrollReveals = initScrollReveals;

  // ==========================================================================
  // 7. MOBILE MENU TOGGLE & ACCESSIBILITY
  // ==========================================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-trigger');
  const navLinksList = document.getElementById('nav-links-list');

  function setMobileMenuState(open) {
    if (!navLinksList || !mobileMenuBtn) return;
    if (open) {
      navLinksList.classList.add('is-open');
      document.body.classList.add('menu-locked');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
      mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
      navLinksList.classList.remove('is-open');
      document.body.classList.remove('menu-locked');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  }

  if (mobileMenuBtn && navLinksList) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinksList.classList.contains('is-open');
      setMobileMenuState(!isOpen);
    });

    navLinksList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMobileMenuState(false);
      });
    });

    // Dismiss on click outside
    document.addEventListener('click', (e) => {
      if (
        navLinksList.classList.contains('is-open') &&
        !navLinksList.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)
      ) {
        setMobileMenuState(false);
      }
    });

    // Dismiss on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinksList.classList.contains('is-open')) {
        setMobileMenuState(false);
      }
    });
  }

  // ==========================================================================
  // 8. COMMAND PALETTE (CTRL+K / ⌘K)
  // ==========================================================================
  const cmdBackdrop = document.getElementById('cmd-modal-backdrop');
  const cmdTriggerBtn = document.getElementById('cmd-trigger-btn');
  const cmdInputField = document.getElementById('cmd-input-field');
  const cmdListItems = document.getElementById('cmd-list-items');

  const BASE_ACTIONS = [
    { label: 'Introduction', badge: 'Home', action: () => scrollToSection('hero') },
    { label: 'System Architecture', badge: 'System', action: () => scrollToSection('system') },
    { label: 'Professional Experience', badge: 'Work', action: () => scrollToSection('experience') },
    { label: 'Beyond the Systems', badge: 'Profile', action: () => scrollToSection('about') },
    { label: 'Exhibit 01: AI Code Quality Analyzer', badge: 'Exhibit', action: () => scrollToSection('exhibit-01') },
    { label: 'Exhibit 02: C++ Sorting Visualizer', badge: 'Exhibit', action: () => scrollToSection('exhibit-02') },
    { label: 'Exhibit 03: Codebase Intelligence Engine', badge: 'Repo', action: () => scrollToSection('exhibit-03') },
    { label: 'Exhibit 04: RECLAIM Revenue Recovery Backend', badge: 'Backend', action: () => scrollToSection('exhibit-04') },
    { label: 'Exhibit 05: DataGate', badge: 'Exhibit', action: () => scrollToSection('exhibit-05') },
    { label: 'Exhibit 06: Framecraft', badge: 'Exhibit', action: () => scrollToSection('exhibit-06') },
    { label: 'Exhibit 07: MERN Application Tracker', badge: 'Exhibit', action: () => scrollToSection('exhibit-07') },
    { label: 'Exhibit 08: Tiffin Android Demo', badge: 'Exhibit', action: () => scrollToSection('exhibit-08') },
    { label: 'Browse All Projects', badge: 'Projects', action: () => window.location.href = 'projects.html' },
    { label: 'Open Channel', badge: 'Contact', action: () => scrollToSection('contact') },
    { label: 'Download Resume (PDF)', badge: 'File', action: () => window.open('assets/resume/Bhargav%20B%20S.pdf', '_blank') },
    { label: 'Open GitHub Profile (Bhargav99bro)', badge: 'GitHub', action: () => window.open('https://github.com/Bhargav99bro', '_blank') },
    { label: 'Open LinkedIn Profile', badge: 'LinkedIn', action: () => window.open('https://www.linkedin.com/in/bhargav-b-s/', '_blank') }
  ];

  let selectedIndex = 0;

  function scrollToSection(id) {
    if (window.__tacticalIsland && typeof window.__tacticalIsland.navigateTo === 'function') {
      const canonicalMap = {
        'hero': 'hero',
        'system': 'system',
        'exhibits': 'exhibits',
        'contact': 'contact'
      };
      if (canonicalMap.hasOwnProperty(id)) {
        window.__tacticalIsland.navigateTo(canonicalMap[id]);
        return;
      }
    }

    if (/^exhibit-0[1-8]$/.test(id)) {
      document.getElementById('morphPill' + (Number(id.slice(-1)) - 1))?.click()
      return scrollToSection('exhibits')
    }
    const el = document.getElementById(id);
    if (el) {
      const topPos = (el.closest(".scene11") || el).getBoundingClientRect().top + window.scrollY + (el.closest(".scene11")?.querySelector(".run11")?.offsetHeight || 0) - 70;
      window.scrollTo({ top: Math.round(topPos), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  }

  function openCommandPalette() {
    if (!cmdBackdrop || !cmdInputField) return;
    cmdBackdrop.classList.add('is-open');
    cmdInputField.value = '';
    selectedIndex = 0;
    renderCommandOptions('');
    cmdInputField.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeCommandPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove('is-open');
    if (!navLinksList || !navLinksList.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
  }

  function renderCommandOptions(query) {
    if (!cmdListItems) return;
    const q = query.toLowerCase().trim();

    const filtered = BASE_ACTIONS.filter((item) => item.label.toLowerCase().includes(q));

    if (filtered.length === 0) {
      cmdListItems.innerHTML = '<div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 0.85rem;">No matching commands found.</div>';
      return;
    }

    if (selectedIndex >= filtered.length) selectedIndex = 0;

    cmdListItems.innerHTML = filtered
      .map(
        (item, idx) => `
      <div class="cmd-option ${idx === selectedIndex ? 'selected' : ''}" data-index="${idx}">
        <span>${escapeHTML(item.label)}</span>
        <span class="kbd-tag">${escapeHTML(item.badge)}</span>
      </div>
    `
      )
      .join('');

    cmdListItems.querySelectorAll('.cmd-option').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.dataset.index, 10);
        closeCommandPalette();
        if (filtered[idx] && filtered[idx].action) filtered[idx].action();
      });
    });
  }

  if (cmdTriggerBtn) {
    cmdTriggerBtn.addEventListener('click', openCommandPalette);
  }

  if (cmdInputField) {
    cmdInputField.addEventListener('input', (e) => {
      renderCommandOptions(e.target.value);
    });

    cmdInputField.addEventListener('keydown', (e) => {
      const items = cmdListItems.querySelectorAll('.cmd-option');
      if (items.length === 0) { if (e.key === 'Escape') closeCommandPalette(); return; }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % items.length;
        renderCommandOptions(cmdInputField.value);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + items.length) % items.length;
        renderCommandOptions(cmdInputField.value);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const active = cmdListItems.querySelector('.cmd-option.selected');
        if (active) active.click();
      } else if (e.key === 'Escape') {
        closeCommandPalette();
      }
    });
  }

  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) closeCommandPalette();
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop && cmdBackdrop.classList.contains('is-open')) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
    }
    if (e.key === 'Escape') {
      closeCommandPalette();
    }
  });

  // ==========================================================================
  // 11. UTILITIES
  // ==========================================================================
  function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
});

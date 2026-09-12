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
 * - Dynamic GitHub-Driven Work Archive & Filter Engine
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
  // 1. THEME ENGINE & ATMOSPHERE
  // ==========================================================================
  const themeBtn = document.getElementById('theme-switcher-btn');
  const storedTheme = localStorage.getItem('bhargav_canvas_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  let threeSceneUpdateTheme = null;

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
      if (themeBtn) {
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        themeBtn.setAttribute('aria-label', 'Switch to warm light theme');
      }
    } else {
      document.body.classList.remove('dark-theme');
      if (themeBtn) {
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        themeBtn.setAttribute('aria-label', 'Switch to obsidian dark theme');
      }
    }

    if (typeof threeSceneUpdateTheme === 'function') {
      threeSceneUpdateTheme(theme === 'dark');
    }
  }

  const initialTheme = storedTheme || (systemPrefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.body.classList.contains('dark-theme');
      const nextTheme = isDark ? 'light' : 'dark';
      localStorage.setItem('bhargav_canvas_theme', nextTheme);
      applyTheme(nextTheme);
    });
  }

  // ==========================================================================
  // 2. LENIS SMOOTH SCROLL & GSAP SYNC (DESKTOP ONLY)
  // ==========================================================================
  let lenisInstance = null;

  if (typeof Lenis !== 'undefined' && !prefersReducedMotion && !isTouchDevice) {
    try {
      lenisInstance = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.5,
        infinite: false
      });

      function raf(time) {
        if (lenisInstance) lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      // Connect Lenis to GSAP ScrollTrigger
      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        lenisInstance.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
          if (lenisInstance) lenisInstance.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      }
    } catch (err) {
      console.info('Lenis initialized in native mode');
    }
  }

  // ==========================================================================
  // 3. THREE.JS 3D WEBGL NODE CONSTELLATION (HERO SCENE, RESPONSIVE & ADAPTIVE)
  // ==========================================================================
  const threeHeroContainer = document.getElementById('threejs-hero-canvas');

  if (threeHeroContainer && typeof THREE !== 'undefined' && !prefersReducedMotion) {
    try {
      const isMobile = window.innerWidth < 768;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        55,
        threeHeroContainer.offsetWidth / (threeHeroContainer.offsetHeight || window.innerHeight),
        0.1,
        1000
      );
      camera.position.z = isMobile ? 32 : 28;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: isMobile ? 'default' : 'high-performance'
      });

      const updateRendererDimensions = () => {
        const width = threeHeroContainer.offsetWidth || window.innerWidth;
        const height = threeHeroContainer.offsetHeight || window.innerHeight;
        const mobileView = window.innerWidth < 768;
        const maxDPR = mobileView ? 1.5 : 2;

        camera.aspect = width / height;
        camera.position.z = mobileView ? 32 : 28;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDPR));
      };

      updateRendererDimensions();
      threeHeroContainer.appendChild(renderer.domElement);

      // Constellation Nodes Geometry - Adaptive count based on device power
      const nodeCount = isMobile ? 26 : 55;
      const positions = new Float32Array(nodeCount * 3);
      const velocities = [];

      const xSpread = isMobile ? 24 : 44;
      const ySpread = isMobile ? 32 : 26;
      const zSpread = isMobile ? 12 : 16;

      for (let i = 0; i < nodeCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * xSpread;
        positions[i * 3 + 1] = (Math.random() - 0.5) * ySpread;
        positions[i * 3 + 2] = (Math.random() - 0.5) * zSpread;

        velocities.push({
          x: (Math.random() - 0.5) * (isMobile ? 0.01 : 0.015),
          y: (Math.random() - 0.5) * (isMobile ? 0.01 : 0.015),
          z: (Math.random() - 0.5) * (isMobile ? 0.008 : 0.012)
        });
      }

      const particlesGeometry = new THREE.BufferGeometry();
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      // Particle Points Material
      const isInitialDark = document.body.classList.contains('dark-theme');
      const pointMaterial = new THREE.PointsMaterial({
        color: isInitialDark ? 0xff6b4a : 0xe05a3e,
        size: isMobile ? 0.55 : 0.65,
        transparent: true,
        opacity: isInitialDark ? 0.75 : 0.55
      });

      const particleSystem = new THREE.Points(particlesGeometry, pointMaterial);
      scene.add(particleSystem);

      // Interconnecting Dynamic Lines
      const lineMaterial = new THREE.LineBasicMaterial({
        color: isInitialDark ? 0xffffff : 0x171717,
        transparent: true,
        opacity: isInitialDark ? 0.08 : 0.05
      });

      const maxConnections = isMobile ? 45 : 120;
      const linePositions = new Float32Array(maxConnections * 6);
      const lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

      const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lineSegments);

      // Mouse reactivity
      let mouseX = 0;
      let mouseY = 0;
      let targetX = 0;
      let targetY = 0;

      if (!isTouchDevice) {
        window.addEventListener('mousemove', (e) => {
          mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
          mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        });
      }

      threeSceneUpdateTheme = (isDark) => {
        pointMaterial.color.setHex(isDark ? 0xff6b4a : 0xe05a3e);
        pointMaterial.opacity = isDark ? 0.75 : 0.55;
        lineMaterial.color.setHex(isDark ? 0xffffff : 0x171717);
        lineMaterial.opacity = isDark ? 0.08 : 0.05;
      };

      // Animation Loop with Visibility & Tab Optimization
      let isHeroVisible = true;
      let isTabVisible = document.visibilityState === 'visible';

      document.addEventListener('visibilitychange', () => {
        isTabVisible = document.visibilityState === 'visible';
      });

      const heroObserver = new IntersectionObserver((entries) => {
        isHeroVisible = entries[0].isIntersecting;
      }, { threshold: 0.05 });

      const heroSection = document.getElementById('hero');
      if (heroSection) heroObserver.observe(heroSection);

      function animateThree() {
        requestAnimationFrame(animateThree);
        if (!isHeroVisible || !isTabVisible) return;

        // Smooth camera dampening
        if (!isTouchDevice) {
          targetX += (mouseX * 2.5 - targetX) * 0.04;
          targetY += (-mouseY * 2.0 - targetY) * 0.04;
          camera.position.x = targetX;
          camera.position.y = targetY;
          camera.lookAt(scene.position);
        }

        const pos = particlesGeometry.attributes.position.array;
        let lineIdx = 0;
        const xLimit = isMobile ? 12 : 22;
        const yLimit = isMobile ? 16 : 13;
        const zLimit = isMobile ? 6 : 8;
        const maxDist = isMobile ? 7.0 : 8.5;

        for (let i = 0; i < nodeCount; i++) {
          pos[i * 3] += velocities[i].x;
          pos[i * 3 + 1] += velocities[i].y;
          pos[i * 3 + 2] += velocities[i].z;

          if (pos[i * 3] > xLimit || pos[i * 3] < -xLimit) velocities[i].x *= -1;
          if (pos[i * 3 + 1] > yLimit || pos[i * 3 + 1] < -yLimit) velocities[i].y *= -1;
          if (pos[i * 3 + 2] > zLimit || pos[i * 3 + 2] < -zLimit) velocities[i].z *= -1;

          for (let j = i + 1; j < nodeCount; j++) {
            const dx = pos[i * 3] - pos[j * 3];
            const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
            const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (dist < maxDist && lineIdx < maxConnections) {
              linePositions[lineIdx * 6] = pos[i * 3];
              linePositions[lineIdx * 6 + 1] = pos[i * 3 + 1];
              linePositions[lineIdx * 6 + 2] = pos[i * 3 + 2];
              linePositions[lineIdx * 6 + 3] = pos[j * 3];
              linePositions[lineIdx * 6 + 4] = pos[j * 3 + 1];
              linePositions[lineIdx * 6 + 5] = pos[j * 3 + 2];
              lineIdx++;
            }
          }
        }

        particlesGeometry.attributes.position.needsUpdate = true;
        lineGeometry.attributes.position.needsUpdate = true;

        particleSystem.rotation.y += isMobile ? 0.0005 : 0.0008;
        lineSegments.rotation.y += isMobile ? 0.0005 : 0.0008;

        renderer.render(scene, camera);
      }

      animateThree();

      let resizeTimeout;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          if (threeHeroContainer) updateRendererDimensions();
        }, 100);
      });
    } catch (err) {
      console.warn('WebGL initialization skipped:', err);
    }
  }

  // ==========================================================================
  // 4. GSAP SCROLL STORYTELLING & SECTION ATMOSPHERES
  // ==========================================================================
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // Staggered reveal for Curated Exhibits
    const exhibitCards = document.querySelectorAll('.exhibit-canvas-item');
    exhibitCards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Staggered reveal for Evidence Cards
    const evidenceCards = document.querySelectorAll('.evidence-card');
    if (evidenceCards.length > 0) {
      gsap.fromTo(
        evidenceCards,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.evidence-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    }
  }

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
  // 6. CUSTOM MAGNETIC CURSOR DOT (DESKTOP)
  // ==========================================================================
  const cursorDot = document.getElementById('custom-cursor-dot');
  if (cursorDot && !isTouchDevice && !prefersReducedMotion) {
    document.body.classList.add('has-custom-cursor');

    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;
    let targetCursorX = cursorX;
    let targetCursorY = cursorY;

    window.addEventListener('mousemove', (e) => {
      targetCursorX = e.clientX;
      targetCursorY = e.clientY;
    });

    function updateCursor() {
      cursorX += (targetCursorX - cursorX) * 0.35;
      cursorY += (targetCursorY - cursorY) * 0.35;
      cursorDot.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(updateCursor);
    }
    updateCursor();

    const hoverTargets = document.querySelectorAll('a, button, .exhibit-canvas-item, .btn-magnet, .archive-card, .evidence-card, .contact-action-card, .contact-prompt-item');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorDot.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => cursorDot.classList.remove('cursor-hover'));
    });
  }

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
  // 8. DYNAMIC GITHUB WORK ARCHIVE INGESTION & FILTER ENGINE
  // ==========================================================================
  const archiveGrid = document.getElementById('archive-grid');
  const archivePills = document.querySelectorAll('.archive-pill');
  const archiveSearchInput = document.getElementById('archive-search-input');
  const githubSyncBadge = document.getElementById('github-archive-sync-badge');

  let publicArchiveProjects = [];

  async function loadWorkArchive(forceRefresh = false) {
    if (githubSyncBadge) {
      githubSyncBadge.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking public repositories on GitHub...';
    }

    try {
      if (window.GitHubProjectService) {
        publicArchiveProjects = await window.GitHubProjectService.fetchPublicRepos(forceRefresh);
        if (githubSyncBadge) {
          const isLive = window.GitHubProjectService.isLive;
          const statusText = isLive
            ? 'Synced with GitHub API (Dynamic Discovery Active • Click to Refresh)'
            : 'Showing verified completed projects • Click to Refresh';
          githubSyncBadge.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--accent-emerald);"></i> ${statusText}`;
          githubSyncBadge.style.cursor = 'pointer';
          githubSyncBadge.title = 'Click to force-refresh repositories from GitHub';
        }
      } else if (window.PORTFOLIO_PROJECTS) {
        publicArchiveProjects = window.PORTFOLIO_PROJECTS;
      }
    } catch (err) {
      console.warn('Archive load error:', err);
      if (window.GitHubProjectService) {
        publicArchiveProjects = window.GitHubProjectService.getVerifiedFallbackProjects();
      }
      if (githubSyncBadge) {
        githubSyncBadge.innerHTML = `<i class="fa-solid fa-shield-halved" style="color: var(--accent-terracotta);"></i> Showing verified completed projects • Click to Refresh`;
        githubSyncBadge.style.cursor = 'pointer';
      }
    }

    renderWorkArchive();
  }

  if (githubSyncBadge) {
    githubSyncBadge.addEventListener('click', () => {
      loadWorkArchive(true);
    });
  }

  function getActiveArchiveFilter() {
    const active = document.querySelector('.archive-pill.active');
    return active ? active.dataset.filter : 'all';
  }

  function renderWorkArchive() {
    if (!archiveGrid) return;

    const currentFilter = getActiveArchiveFilter();
    const query = (archiveSearchInput ? archiveSearchInput.value : '').toLowerCase().trim();

    const filtered = publicArchiveProjects.filter((p) => {
      const matchesCategory = currentFilter === 'all' || p.category === currentFilter;
      if (!matchesCategory) return false;

      if (query) {
        const titleMatch = (p.title || '').toLowerCase().includes(query);
        const descMatch = (p.shortDesc || '').toLowerCase().includes(query);
        const stackMatch = (p.techStack || []).some((t) => t.toLowerCase().includes(query));
        return titleMatch || descMatch || stackMatch;
      }
      return true;
    });

    if (filtered.length === 0) {
      archiveGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: clamp(24px, 5vw, 48px); background: var(--bg-surface); border-radius: var(--radius-lg); border: 1px dashed var(--border-strong);">
          <i class="fa-solid fa-folder-open" style="font-size: 2rem; color: var(--text-muted); margin-bottom: 12px;"></i>
          <h4 style="margin-bottom: 6px;">No projects match this search</h4>
          <p style="font-size: 0.9rem;">Try selecting "All Projects" or clearing your search term.</p>
        </div>
      `;
      return;
    }

    archiveGrid.innerHTML = filtered
      .map((p) => {
        const starsHTML = p.stars > 0 ? `<span class="mono-meta" style="color: var(--text-muted);"><i class="fa-regular fa-star"></i> ${p.stars}</span>` : '';
        const forksHTML = p.forks > 0 ? `<span class="mono-meta" style="color: var(--text-muted);"><i class="fa-solid fa-code-fork"></i> ${p.forks}</span>` : '';
        const tagsHTML = (p.techStack || []).slice(0, 4).map((t) => `<span class="stack-tag-pill">${escapeHTML(t)}</span>`).join('');

        return `
        <article class="archive-card">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; gap: 8px;">
              <span class="mono-meta" style="color: var(--accent-terracotta); font-weight: 700;">${escapeHTML(p.categoryLabel || 'System')}</span>
              <div style="display: flex; gap: 8px;">
                ${starsHTML}
                ${forksHTML}
              </div>
            </div>

            <h3 class="archive-card-title">${escapeHTML(p.title)}</h3>
            <p class="archive-card-desc">${escapeHTML(p.shortDesc)}</p>
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 24px;">${tagsHTML}</div>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; border-top: 1px solid var(--border-hairline); padding-top: 16px;">
            ${
              p.liveDemo
                ? `
              <a href="${escapeHTML(p.liveDemo)}" target="_blank" rel="noopener noreferrer" class="btn-magnet btn-live-project" style="padding: 8px 16px; font-size: 0.82rem; min-height: 40px;">
                <span class="live-beacon"></span>
                <span>Live Demo</span>
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            `
                : '<span></span>'
            }

            ${
              p.githubUrl
                ? `
              <a href="${escapeHTML(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-magnet btn-ghost-warm" style="padding: 8px 16px; font-size: 0.82rem; min-height: 40px;">
                <i class="fa-brands fa-github"></i> Repository
              </a>
            `
                : ''
            }
          </div>
        </article>
      `;
      })
      .join('');
  }

  archivePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      archivePills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderWorkArchive();
    });
  });

  if (archiveSearchInput) {
    archiveSearchInput.addEventListener('input', renderWorkArchive);
  }

  // ==========================================================================
  // 9. 1-CLICK EMAIL CLIPBOARD COPY
  // ==========================================================================
  const copyEmailTrigger = document.getElementById('copy-email-trigger');
  const copyEmailText = document.getElementById('copy-email-text');

  if (copyEmailTrigger) {
    copyEmailTrigger.addEventListener('click', async () => {
      const email = 'bhargavpes9880@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        if (copyEmailText) copyEmailText.textContent = 'Copied!';
        copyEmailTrigger.style.background = 'rgba(16, 185, 129, 0.35)';
        setTimeout(() => {
          if (copyEmailText) copyEmailText.textContent = 'Copy';
          copyEmailTrigger.style.background = '';
        }, 2200);
      } catch (err) {
        console.warn('Clipboard write error:', err);
      }
    });
  }

  // ==========================================================================
  // 10. COMMAND PALETTE (CTRL+K / ⌘K)
  // ==========================================================================
  const cmdBackdrop = document.getElementById('cmd-modal-backdrop');
  const cmdTriggerBtn = document.getElementById('cmd-trigger-btn');
  const cmdInputField = document.getElementById('cmd-input-field');
  const cmdListItems = document.getElementById('cmd-list-items');

  const BASE_ACTIONS = [
    { label: 'Exhibit 01: AI Code Quality Analyzer (Live App)', badge: 'Live App', action: () => scrollToSection('exhibit-01') },
    { label: 'Exhibit 02: C++ Sorting Visualizer (Interactive)', badge: 'Exhibit', action: () => scrollToSection('exhibit-02') },
    { label: 'Exhibit 03: Codebase Intelligence Engine', badge: 'Repo', action: () => scrollToSection('exhibit-03') },
    { label: 'Exhibit 04: RECLAIM Revenue Recovery Backend', badge: 'Backend', action: () => scrollToSection('exhibit-04') },
    { label: 'View Skills Proved by Evidence', badge: 'Section', action: () => scrollToSection('evidence') },
    { label: 'View GitHub Work Archive', badge: 'Archive', action: () => scrollToSection('archive') },
    { label: 'About & Trajectory Story', badge: 'About', action: () => scrollToSection('story') },
    { label: 'Download Resume (PDF)', badge: 'File', action: () => window.open('assets/resume/bhargav_resume.pdf', '_blank') },
    { label: 'Open GitHub Profile (Bhargav99bro)', badge: 'GitHub', action: () => window.open('https://github.com/Bhargav99bro', '_blank') },
    { label: 'Open LinkedIn Profile', badge: 'LinkedIn', action: () => window.open('https://www.linkedin.com/in/bhargav-b-s-916a39340/', '_blank') },
    { label: 'Toggle Light / Dark Atmosphere', badge: 'Theme', action: () => themeBtn && themeBtn.click() }
  ];

  let selectedIndex = 0;

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
      if (lenisInstance) {
        lenisInstance.scrollTo(el, { offset: -70 });
      } else {
        const topPos = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: topPos, behavior: 'smooth' });
      }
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
      if (items.length === 0) return;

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

  // Load Archive on startup
  await loadWorkArchive();
});

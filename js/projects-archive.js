/**
 * projects-archive.js
 * BHARGAV.OS — Verified Projects Archive & Interactive Filtering Engine
 * 
 * Strict Truth Rules:
 * - Backed exclusively by verified project records.
 * - Zero hallucinated capabilities or links.
 * - Instant rendering on DOM ready with zero external network blocking.
 */

(function () {
  'use strict';

  function initArchive() {
    const gridEl = document.getElementById('archiveGrid');
    const searchInput = document.getElementById('archiveSearchInput');
    const filterPills = document.querySelectorAll('.archive-pill');
    const projectCountEl = document.getElementById('archiveProjectCount');
    const emptyStateEl = document.getElementById('archiveEmptyState');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');

    if (!gridEl) return;

    const projects = window.PORTFOLIO_DATA?.completedProjects;
    if (!Array.isArray(projects) || !projects.length) return;
    let currentFilter = 'all';
    let searchQuery = '';

    // Update pill counts
    function updatePillCounts() {
      const allCount = projects.length;
      const aimlCount = projects.filter(p => p.category === 'aiml').length;
      const systemsCount = projects.filter(p => p.category === 'systems').length;
      const backendCount = projects.filter(p => p.category === 'backend').length;

      const setBadge = (id, count) => {
        const el = document.getElementById(id);
        if (el) el.textContent = count;
      };
      setBadge('countAll', allCount);
      setBadge('countAiml', aimlCount);
      setBadge('countSystems', systemsCount);
      setBadge('countBackend', backendCount);
      setBadge('countData', projects.filter(p => p.category === 'data').length);
      setBadge('countMobile', projects.filter(p => p.category === 'mobile').length);
    }
    updatePillCounts();

    // Render cards function
    function renderCards() {
      const filtered = projects.filter(p => {
        // Category match
        if (currentFilter !== 'all' && p.category !== currentFilter) {
          return false;
        }
        // Search query match
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const matchTitle = (p.title || '').toLowerCase().includes(q);
          const matchSub = (p.subtitle || '').toLowerCase().includes(q);
          const matchDesc = (p.shortDesc || '').toLowerCase().includes(q);
          const matchTech = Array.isArray(p.techStack) && p.techStack.some(t => t.toLowerCase().includes(q));
          const matchDetails = [p.categoryLabel, p.evidence?.problem, p.evidence?.solution].some(value => value?.toLowerCase().includes(q));
          if (!matchDetails && !matchTitle && !matchSub && !matchDesc && !matchTech) {
            return false;
          }
        }
        return true;
      });

      // Update counter
      if (projectCountEl) {
        projectCountEl.textContent = filtered.length;
      }

      // Empty state
      if (filtered.length === 0) {
        gridEl.innerHTML = '';
        if (emptyStateEl) emptyStateEl.style.display = 'block';
        return;
      }

      if (emptyStateEl) emptyStateEl.style.display = 'none';

      // Build cards HTML
      gridEl.innerHTML = filtered.map(p => {
        const accent = '#D51F35';
        const exhibitNum = p.exhibitNumber || '01';
        const domain = p.categoryLabel || 'Engineering System';

        // Visual markup
        let visualHtml = '';
        if (p.images?.[0]) {
          visualHtml = `
            <div class="card-visual-wrapper">
              <img src="${p.images[0]}" alt="${p.title} screenshot" loading="lazy">
            </div>
          `;
        } else if (p.steps?.length) {
          visualHtml = '<div class="card-arch-box" aria-label="Workflow"><span class="arch-tag">WORKFLOW</span><ol class="archive-workflow">' + p.steps.map(step => '<li>' + step + '</li>').join('') + '</ol></div>';
        } else {
          visualHtml = '<figure class="source-map"><figcaption>REPOSITORY DIAGRAM</figcaption><img loading="lazy" width="346" height="158" src="assets/vectors/world-' + p.id + '.svg" alt="' + p.title + ' source modules"></figure>'
        }

        // Architecture evidence
        let archHtml = '';
        if (p.evidence) {
          archHtml = `
            <div class="card-arch-box">
              <div class="arch-row">
                <span class="arch-tag">PROBLEM</span>
                <span class="arch-text">${p.evidence.problem}</span>
              </div>
              <div class="arch-row">
                <span class="arch-tag">APPROACH</span>
                <span class="arch-text"><strong>${p.evidence.solution}</strong></span>
              </div>
            </div>
          `;
        }

        // Tech stack pills
        const techHtml = (p.techStack || []).map(t => `<span class="tech-pill">${t}</span>`).join('');

        // Action buttons
        let actionsHtml = '';
        if (p.liveDemo || p.guideUrl) {
          actionsHtml += `
            <a href="${p.liveDemo || p.guideUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-primary" style="background: ${accent};">
              <span>${p.liveDemo ? 'Try Live App' : 'Read Project Guide'}</span>
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          `;
        }
        if (p.githubUrl) {
          actionsHtml += `
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-ghost">
              <svg class="btn-vector-icon" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>View Repository</span>
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
          `;
        }

        return `
          <article class="archive-project-card" style="--card-accent: ${accent};">
            <div>
              <div class="card-header-row">
                <span class="card-num-pill">${exhibitNum}</span>
                <span class="card-domain-pill">${domain}</span>
                <span class="telemetry-badge badge-verified"><i class="fa-solid fa-check"></i> VERIFIED</span>
              </div>
              <h2 class="card-title">${p.title}</h2>
              <div class="card-subtitle">${p.subtitle}</div>
              <p class="card-desc">${p.shortDesc}</p>
              ${visualHtml}
              ${archHtml}
              <div class="card-tech-tags">${techHtml}</div>
            </div>
            <div class="card-actions-row">${actionsHtml}</div>
          </article>
        `;
      }).join('');
    }

    function restoreFilters() {
      const params = new URLSearchParams(location.search);
      const filter = params.get('category');
      currentFilter = Array.from(filterPills).some(p => p.dataset.filter === filter) ? filter : 'all';
      searchInput.value = params.get('q') || '';
      searchQuery = searchInput.value.trim();
      filterPills.forEach(pill => {
        const active = pill.dataset.filter === currentFilter;
        pill.classList.toggle('active', active);
        pill.setAttribute('aria-pressed', String(active));
      });
      renderCards();
    }

    function updateFilters(category, query, replace = false) {
      const url = new URL(location.href);
      if (category === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', category);
      if (query) url.searchParams.set('q', query);
      else url.searchParams.delete('q');
      if (url.href !== location.href) {
        if (replace) history.replaceState(null, '', url);
        else history.pushState(null, '', url);
      }
      restoreFilters();
    }

    filterPills.forEach(pill => pill.addEventListener('click', () =>
      updateFilters(pill.dataset.filter, searchInput.value)));
    searchInput.addEventListener('input', () => updateFilters(currentFilter, searchInput.value, true));
    resetFiltersBtn.addEventListener('click', () => {
      updateFilters('all', '');
      searchInput.focus();
    });
    window.addEventListener('popstate', restoreFilters);
    restoreFilters();
  }

  let initialized = false;
  function safeInit() {
    if (initialized) return;
    const gridEl = document.getElementById('archiveGrid');
    if (!gridEl) return;
    initialized = true;
    initArchive();
  }

  // Robust initialization on DOM readiness, window load, or immediately if already ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', safeInit);
    window.addEventListener('load', safeInit);
  } else {
    safeInit();
  }

  window.ProjectsArchive = {
    init: safeInit
  };
})();

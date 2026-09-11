/**
 * github-service.js
 * GitHub API Ingestion & Dynamic Project Synchronizer
 *
 * Source of Truth: https://github.com/Bhargav99bro
 *
 * STRICT PORTFOLIO TOPIC RULE:
 * - A repository ONLY appears in the portfolio if it has the explicit GitHub topic "portfolio"
 *   or "#portfolio" in its description, or is explicitly confirmed in PORTFOLIO_DATA.
 * - If tagged "featured" alongside "portfolio", it receives featured status.
 * - When you push a new project to GitHub and add the "portfolio" topic, it is discovered automatically.
 */

(function(window) {
  'use strict';

  const GITHUB_USERNAME = 'Bhargav99bro';
  const CACHE_KEY = 'bhargav_canvas_github_repos_v4';
  const CACHE_TIMESTAMP_KEY = 'bhargav_canvas_github_timestamp_v4';
  const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes cache TTL

  class GitHubProjectService {
    constructor() {
      this.username = GITHUB_USERNAME;
      this.repos = [];
      this.isLive = false;
      this.lastSync = null;
      this.error = null;
    }

    /**
     * Categorize a repo based on language, topics, and description
     */
    classifyRepo(repo) {
      const topics = Array.isArray(repo?.topics) ? repo.topics.map(t => String(t).toLowerCase()) : [];
      const desc = String(repo?.description || '').toLowerCase();
      const lang = String(repo?.language || '').toLowerCase();

      if (topics.includes('aiml') || topics.includes('machine-learning') || desc.includes('machine learning') || desc.includes('ai tool') || desc.includes('scikit-learn')) {
        return 'aiml';
      }
      if (topics.includes('cpp') || topics.includes('systems') || lang === 'c++' || lang === 'c' || desc.includes('visualizer') || desc.includes('algorithm')) {
        return 'systems';
      }
      if (topics.includes('data') || topics.includes('scraping') || desc.includes('scraping') || desc.includes('analytics') || desc.includes('sql')) {
        return 'data';
      }
      return 'systems';
    }

    /**
     * Strict Inclusion Signal:
     * A repository ONLY qualifies if it has the explicit topic 'portfolio'
     * or '#portfolio' in description, or is explicitly confirmed in PORTFOLIO_DATA.completedProjects.
     */
    isCurated(repo) {
      if (!repo || repo.fork) return false;
      if (repo.name === 'portfolio-website') return false; // exclude self meta-repo

      const repoTopics = Array.isArray(repo.topics) ? repo.topics.map(t => String(t).toLowerCase()) : [];
      const desc = String(repo.description || '').toLowerCase();

      // Explicit portfolio topic or tag check
      const hasPortfolioTopic = repoTopics.includes('portfolio') || desc.includes('#portfolio');
      const completedList = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.completedProjects) || [];
      const isKnownCompleted = completedList.some(
        v => v.githubRepo && v.githubRepo.toLowerCase() === String(repo.name || '').toLowerCase()
      );

      return hasPortfolioTopic || isKnownCompleted;
    }

    /**
     * Load cached repositories from localStorage
     */
    getCachedRepos() {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        const timestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY);

        if (cached && timestamp) {
          const age = Date.now() - parseInt(timestamp, 10);
          return { data: JSON.parse(cached), timestamp: parseInt(timestamp, 10), isFresh: age < CACHE_TTL_MS };
        }
      } catch (err) {
        console.warn('LocalStorage access warning:', err);
      }
      return null;
    }

    /**
     * Save repositories to cache
     */
    saveCachedRepos(repos) {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(repos));
        localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
      } catch (err) {
        console.warn('Unable to persist to LocalStorage:', err);
      }
    }

    /**
     * Fetch public repositories from GitHub API with fallback
     */
    async fetchPublicRepos(forceRefresh = false) {
      const cached = this.getCachedRepos();

      if (!forceRefresh && cached && cached.isFresh) {
        this.repos = cached.data;
        this.isLive = true;
        this.lastSync = new Date(cached.timestamp);
        return this.normalizeProjects(this.repos);
      }

      try {
        const response = await fetch(`https://api.github.com/users/${this.username}/repos?sort=updated&per_page=100`, {
          headers: {
            'Accept': 'application/vnd.github.v3+json'
          }
        });

        if (!response.ok) {
          throw new Error(`GitHub API HTTP ${response.status}`);
        }

        const rawRepos = await response.json();

        if (Array.isArray(rawRepos)) {
          this.repos = rawRepos;
          this.isLive = true;
          this.lastSync = new Date();
          this.saveCachedRepos(rawRepos);
          return this.normalizeProjects(this.repos);
        }
      } catch (err) {
        console.warn('GitHub API fetch failed, engaging verified fallback:', err);
        this.error = err.message;
        if (cached && cached.data) {
          this.repos = cached.data;
          this.isLive = false;
          this.lastSync = new Date(cached.timestamp);
          return this.normalizeProjects(this.repos);
        }
      }

      this.isLive = false;
      return this.getVerifiedFallbackProjects();
    }

    /**
     * Normalize GitHub repos and merge with verified completed projects
     */
    normalizeProjects(rawRepos) {
      const verifiedList = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.completedProjects) || [];
      const normalizedMap = new Map();

      // 1. Seed with verified completed projects
      verifiedList.forEach(p => {
        normalizedMap.set(p.id, { ...p, origin: 'verified' });
      });

      // 2. Discover and enrich ONLY curated repos with explicit 'portfolio' topic/tag
      if (Array.isArray(rawRepos)) {
        rawRepos.forEach(repo => {
          if (!this.isCurated(repo)) return;

          let matchedKey = null;
          for (const [key, proj] of normalizedMap.entries()) {
            if (proj.githubRepo && proj.githubRepo.toLowerCase() === repo.name.toLowerCase()) {
              matchedKey = key;
              break;
            }
          }

          const topics = Array.isArray(repo?.topics) ? repo.topics.map(t => String(t).toLowerCase()) : [];
          const desc = String(repo?.description || '');
          const cleanDesc = desc.replace(/#portfolio/gi, '').replace(/#featured/gi, '').trim();
          const isFeatured = topics.includes('featured') || desc.includes('#featured');

          if (matchedKey) {
            const existing = normalizedMap.get(matchedKey);
            normalizedMap.set(matchedKey, {
              ...existing,
              stars: repo.stargazers_count,
              forks: repo.forks_count,
              openIssues: repo.open_issues_count,
              githubUrl: repo.html_url,
              liveDemo: repo.homepage || existing.liveDemo,
              lastUpdated: repo.updated_at,
              topics: Array.from(new Set([...(existing.techStack || []), ...(repo.topics || [])])),
              githubRaw: repo
            });
          } else {
            // New public repository dynamically discovered via 'portfolio' topic!
            const newId = 'gh-' + repo.name.toLowerCase();
            const inferredCategory = this.classifyRepo(repo);

            normalizedMap.set(newId, {
              id: newId,
              title: repo.name.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
              subtitle: 'Completed GitHub Project',
              category: inferredCategory,
              categoryLabel: inferredCategory === 'aiml' ? 'Applied AI' : (inferredCategory === 'data' ? 'Data Engineering' : 'Systems & Tools'),
              accentColor: '#059669',
              accentGlow: 'rgba(5, 150, 105, 0.15)',
              status: 'COMPLETED',
              githubRepo: repo.name,
              githubUrl: repo.html_url,
              liveDemo: repo.homepage || null,
              shortDesc: cleanDesc || 'Completed project by Bhargav B S on GitHub.',
              techStack: repo.language ? [repo.language, ...(repo.topics || [])] : (repo.topics || ['Software']),
              featured: isFeatured,
              stars: repo.stargazers_count,
              forks: repo.forks_count,
              lastUpdated: repo.updated_at,
              origin: 'github-discovered',
              evidence: null
            });
          }
        });
      }

      return Array.from(normalizedMap.values());
    }

    getVerifiedFallbackProjects() {
      return (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.completedProjects) || [];
    }
  }

  window.GitHubProjectService = new GitHubProjectService();
})(window);

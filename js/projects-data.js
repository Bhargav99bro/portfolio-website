/**
 * projects-data.js
 * Verified Project Schema & Evidence Registry for Bhargav B S
 *
 * STRICT ACCURACY:
 * - Only real completed projects with verified repositories.
 * - RECLAIM accurately described as Autonomous Revenue Recovery Agent (verified from codebase).
 * - Zero non-existent projects.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Bhargav B S",
    title: "Software Engineer • AI/ML • Systems",
    headline: "Building deterministic software systems, compiler tooling, and applied machine learning applications that solve real problems.",
    bio: "Software developer and Computer Science student at PES College of Engineering, Mandya. Focused on AST static analysis, compiler diagnostics, algorithmic systems, and autonomous backend workflows.",
    email: "bhargavpes9880@gmail.com",
    github: "https://github.com/Bhargav99bro",
    linkedin: "https://www.linkedin.com/in/bhargav-b-s-916a39340/",
    portfolioUrl: "https://bhargav99bro.github.io/portfolio-website/",
    resumeUrl: "assets/resume/bhargav_resume.pdf",
    location: "Karnataka, India"
  },

  // Verified Real Completed Projects (Backed by Real GitHub Repositories)
  completedProjects: [
    {
      id: "ai-code-quality-analyzer",
      title: "AI Code Quality Analyzer",
      subtitle: "Machine Learning & AST-Based Static Analysis Engine",
      category: "aiml",
      categoryLabel: "Applied AI & DevTools",
      accentColor: "#e05a3e", // Terracotta
      accentGlow: "rgba(224, 90, 62, 0.15)",
      status: "COMPLETED",
      githubRepo: "AI-Code-Quality-Analyzer",
      githubUrl: "https://github.com/Bhargav99bro/AI-Code-Quality-Analyzer",
      liveDemo: "https://ai-code-quality-analyzer-m3e3b2eucxjndnhtvwrmyw.streamlit.app/",
      shortDesc: "Production-deployed AI tool that analyzes Python source code using in-memory AST feature extraction and machine learning to predict code maintainability and calculate cyclomatic complexity.",
      techStack: ["Python", "Streamlit", "scikit-learn", "AST Analysis", "Code Metrics"],
      featured: true,
      exhibitNumber: "01",
      evidence: {
        problem: "Automated review tools often focus solely on cosmetic formatting rules rather than underlying cognitive complexity, structural coupling, and maintainability risk.",
        solution: "Built a dual-layer analysis engine combining deterministic Abstract Syntax Tree traversal with a trained scikit-learn classifier to predict code maintainability and recommend structural refactoring.",
        architectureSteps: [
          { phase: "01", name: "In-Memory Parsing", desc: "Accepts Python source via Streamlit web UI and parses source into abstract syntax trees in memory without disk writes." },
          { phase: "02", name: "Metric Computation", desc: "Traverses AST nodes to compute McCabe cyclomatic complexity, Halstead metric volume, nesting depth, and docstring density." },
          { phase: "03", name: "ML Inference", desc: "Feeds normalized structural vectors into a trained scikit-learn classifier to predict maintainability class." },
          { phase: "04", name: "Visual Diagnostics", desc: "Renders interactive metric breakdowns, complexity gauges, and actionable refactoring suggestions." }
        ],
        highlights: [
          "Deployed live and functional on Streamlit Cloud for zero-setup browser evaluation.",
          "Deterministic AST parsing guarantees reproducible metric calculations.",
          "Instant sub-second analysis loop for rapid developer feedback."
        ]
      }
    },
    {
      id: "sorting-visualizer-cpp",
      title: "C++ Console Sorting Visualizer",
      subtitle: "Algorithm Engine with Real-Time ANSI Terminal Rendering",
      category: "systems",
      categoryLabel: "Systems & Algorithms (C++)",
      accentColor: "#059669", // Emerald
      accentGlow: "rgba(5, 150, 105, 0.15)",
      status: "COMPLETED",
      githubRepo: "sorting-visualizer-cpp",
      githubUrl: "https://github.com/Bhargav99bro/sorting-visualizer-cpp",
      liveDemo: null,
      images: ["assets/images/projects/sorting1.png", "assets/images/projects/sorting2.png"],
      shortDesc: "Console-based sorting algorithm visualizer built in modern C++ rendering real-time array state transitions, pivot partitions, and comparisons directly in the terminal using ANSI escape codes.",
      techStack: ["C++", "Data Structures", "Algorithms", "ANSI Terminal Engine", "Complexity Analysis"],
      featured: true,
      exhibitNumber: "02",
      evidence: {
        problem: "Understanding time-space complexity and exact execution state transitions in divide-and-conquer algorithms is difficult from static textbook explanations.",
        solution: "Built an in-place array state visualizer in C++ that renders colored ANSI bar heights, tracks exact comparison and swap counts, and demonstrates algorithmic execution in real time.",
        architectureSteps: [
          { phase: "01", name: "Contiguous Buffer", desc: "Allocates array elements in contiguous memory with randomized or worst-case permutations." },
          { phase: "02", name: "Step-wise Tracer", desc: "Executes sorting routines while incrementing operation counters at every comparison and swap." },
          { phase: "03", name: "ANSI Frame Rendering", desc: "Draws vertical bar graphs and active pivot indices in real time using ANSI escape sequences." },
          { phase: "04", name: "Complexity Output", desc: "Displays empirical runtime counters alongside theoretical Big-O complexity bounds." }
        ],
        highlights: [
          "Zero external GUI dependencies; compiles natively with standard C++ compilers.",
          "Controlled execution speed enables visual inspection of pivot selections and partition boundaries.",
          "Verified real project with source screenshots in repository."
        ]
      }
    },
    {
      id: "codebase-intelligence-engine",
      title: "Codebase Intelligence Engine",
      subtitle: "Deterministic Codebase Analysis & Graph Diagnostics Platform",
      category: "systems",
      categoryLabel: "Compiler Tools & Static Analysis",
      accentColor: "#2563eb", // Royal Cobalt
      accentGlow: "rgba(37, 99, 235, 0.15)",
      status: "COMPLETED",
      githubRepo: "codebase-intelligence-engine",
      githubUrl: "https://github.com/Bhargav99bro/codebase-intelligence-engine",
      liveDemo: null,
      shortDesc: "Deterministic codebase intelligence platform that parses multi-file Python repositories to construct module dependency call graphs, detect circular import chains, and generate structural health diagnostics.",
      techStack: ["Python", "FastAPI", "TypeScript", "AST Parsing", "Graph Algorithms", "Docker"],
      featured: true,
      exhibitNumber: "03",
      evidence: {
        problem: "As software projects grow, circular imports, hidden symbol couplings, and unmonitored architectural smells degrade codebase maintainability and introduce cascading refactoring bugs.",
        solution: "Engineered a deterministic analysis pipeline that scans repository files, extracts intra-module symbol references via AST, and builds directed dependency graphs to detect cycles and tight couplings.",
        architectureSteps: [
          { phase: "01", name: "Repository Scanner", desc: "Recursively indexes project hierarchy, filtering AST-parseable Python source modules." },
          { phase: "02", name: "Symbol Resolution", desc: "Extracts function definitions, classes, global references, and explicit imports across modules." },
          { phase: "03", name: "Dependency Graph", desc: "Constructs a directed graph of inter-module dependencies and detects circular import chains." },
          { phase: "04", name: "Diagnostics Output", desc: "Generates structured JSON and terminal diagnostics detailing architectural smells." }
        ],
        highlights: [
          "FastAPI backend with TypeScript frontend and Celery worker architecture.",
          "Deterministic symbol traversal eliminates non-deterministic hallucination risks.",
          "Graph-based cycle detection identifies circular imports before deployment."
        ]
      }
    },
    {
      id: "reclaim-revenue-recovery",
      title: "RECLAIM: Revenue Recovery Agent",
      subtitle: "Autonomous Payment Dropoff Recovery & Transaction Workflow Engine",
      category: "systems",
      categoryLabel: "Backend & Systems",
      accentColor: "#7c3aed", // Deep Violet
      accentGlow: "rgba(124, 58, 237, 0.15)",
      status: "COMPLETED",
      githubRepo: "RECLAIM",
      githubUrl: "https://github.com/Bhargav99bro/RECLAIM",
      liveDemo: null,
      shortDesc: "Autonomous revenue recovery backend engineered to diagnose payment dropoffs, enforce safety guardrails, and execute automated transaction recovery workflows with payment links.",
      techStack: ["Python", "FastAPI / Backend", "Payment Gateways", "SQLite", "Recovery Workflows"],
      featured: false,
      exhibitNumber: "04",
      evidence: {
        problem: "Failed and dropped payment transactions in e-commerce lead to lost merchant revenue and poor customer recovery flows.",
        solution: "Engineered an autonomous recovery backend that analyzes transaction failures, enforces policy guardrails, and generates dynamic payment recovery links while maintaining transaction integrity.",
        architectureSteps: [
          { phase: "01", name: "Dropoff Ingestion", desc: "Captures failed transaction events and payload metadata." },
          { phase: "02", name: "Policy Evaluation", desc: "Evaluates recovery eligibility against deterministic safety guardrails." },
          { phase: "03", name: "Recovery Action", desc: "Dispatches dynamic payment recovery links to initiate transaction retry." },
          { phase: "04", name: "State Ledger", desc: "Updates database ledger and logs transaction resolution lifecycle." }
        ],
        highlights: [
          "Autonomous payment dropoff diagnosis and recovery workflow.",
          "Deterministic policy guardrails ensuring accounting safety."
        ]
      }
    }
  ],

  // Skills organized strictly by real project evidence
  skillsWithEvidence: [
    {
      skill: "Python",
      domain: "Languages & Backends",
      evidence: "Used across AST static analysis (AI Code Quality Analyzer, Codebase Intelligence Engine) and autonomous transaction workflows (RECLAIM).",
      projects: ["AI Code Quality Analyzer", "Codebase Intelligence Engine", "RECLAIM"]
    },
    {
      skill: "C++",
      domain: "Systems & Algorithms",
      evidence: "Implemented in-place algorithm execution, ANSI terminal frame buffers, contiguous memory layouts, and Big-O complexity tracking in Sorting Visualizer C++.",
      projects: ["Sorting Visualizer C++"]
    },
    {
      skill: "Machine Learning & scikit-learn",
      domain: "Applied AI",
      evidence: "Engineered feature extraction pipelines from abstract syntax trees and trained predictive classifiers for code maintainability scoring.",
      projects: ["AI Code Quality Analyzer"]
    },
    {
      skill: "AST & Static Analysis",
      domain: "Compilers & Developer Tools",
      evidence: "Traversed Python Abstract Syntax Trees to extract cyclomatic complexity, Halstead metrics, call graphs, and module import dependencies.",
      projects: ["AI Code Quality Analyzer", "Codebase Intelligence Engine"]
    },
    {
      skill: "Backend & Systems Architecture",
      domain: "System Design",
      evidence: "Designed transaction recovery pipelines, database persistence, and REST APIs with deterministic state management.",
      projects: ["RECLAIM", "Codebase Intelligence Engine"]
    },
    {
      skill: "JavaScript (ES6+) & Modern Web",
      domain: "Frontend Engineering",
      evidence: "Engineered interactive canvas visualizers, GitHub API synchronizer, theme management, and dynamic UI state without heavy frameworks.",
      projects: ["Portfolio Canvas System"]
    }
  ],

  education: {
    degree: "Bachelor of Engineering in Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
    institution: "PES College of Engineering, Mandya",
    location: "Karnataka, India",
    period: "2022 — 2026",
    focus: "Data Structures & Algorithms, Machine Learning, Operating Systems, Database Management Systems, Computer Networks."
  }
};

window.PORTFOLIO_PROJECTS = window.PORTFOLIO_DATA.completedProjects;

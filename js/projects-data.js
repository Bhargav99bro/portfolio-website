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
      subtitle: "Rule-Based Checks & Machine Learning",
      category: "aiml",
      categoryLabel: "Applied AI & DevTools",
      accentColor: "#e05a3e", // Terracotta
      accentGlow: "rgba(224, 90, 62, 0.15)",
      status: "COMPLETED",
      githubRepo: "AI-Code-Quality-Analyzer",
      githubUrl: "https://github.com/Bhargav99bro/AI-Code-Quality-Analyzer",
      // Streamlit fails loading model.pkl at https://ai-code-quality-analyzer-m3e3b2eucxjndnhtvwrmyw.streamlit.app/
      liveDemo: null,
      guideUrl: "https://github.com/Bhargav99bro/AI-Code-Quality-Analyzer#readme",
      shortDesc: "The Streamlit app checks naming and debug prints, estimates time complexity and predicts a code quality score from source features.",
      techStack: ["Python", "Streamlit", "scikit-learn", "Static Analysis", "Code Metrics"],
      featured: true,
      exhibitNumber: "01",
      evidence: {
        problem: "A quality score alone gives developers little guidance on what to change.",
        solution: "I paired rule-based suggestions with a model that uses counts of lines, loops, print calls, functions and unclear variable names."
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
      shortDesc: "Choose bubble, selection, insertion or quick sort and watch a random array change as colored bars in the terminal.",
      techStack: ["C++", "Data Structures", "Algorithms", "ANSI Terminal Engine", "ASCII Visualization"],
      featured: true,
      exhibitNumber: "02",
      evidence: {
        problem: "A sorted result hides the intermediate steps that distinguish sorting algorithms.",
        solution: "I redraw the array as horizontal ASCII bars and let the viewer adjust the animation speed."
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
      category: "backend",
      categoryLabel: "Backend & Systems",
      accentColor: "#7c3aed", // Deep Violet
      accentGlow: "rgba(124, 58, 237, 0.15)",
      status: "COMPLETED",
      githubRepo: "RECLAIM",
      githubUrl: "https://github.com/Bhargav99bro/RECLAIM",
      liveDemo: null,
      shortDesc: "RECLAIM diagnoses failed payments and checks recovery policies before creating Razorpay payment links in test mode.",
      techStack: ["Python", "FastAPI / Backend", "Payment Gateways", "SQLite", "Recovery Workflows"],
      featured: false,
      exhibitNumber: "04",
      evidence: {
        problem: "Failed and dropped payment transactions in e-commerce lead to lost merchant revenue and poor customer recovery flows.",
        solution: "Engineered an autonomous recovery backend that analyzes transaction failures, enforces policy guardrails, and generates test-mode payment links while maintaining transaction integrity.",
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
      evidence: "Used for source feature extraction (AI Code Quality Analyzer), AST analysis (Codebase Intelligence Engine) and autonomous transaction workflows (RECLAIM).",
      projects: ["AI Code Quality Analyzer", "Codebase Intelligence Engine", "RECLAIM"]
    },
    {
      skill: "C++",
      domain: "Systems & Algorithms",
      evidence: "Implemented in-place algorithm execution, ANSI terminal frame buffers, contiguous memory layouts, and adjustable animation speed in Sorting Visualizer C++.",
      projects: ["Sorting Visualizer C++"]
    },
    {
      skill: "Machine Learning & scikit-learn",
      domain: "Applied AI",
      evidence: "Engineered feature extraction pipelines from abstract syntax trees and trained a model to predict code quality.",
      projects: ["AI Code Quality Analyzer"]
    },
    {
      skill: "AST & Static Analysis",
      domain: "Compilers & Developer Tools",
      evidence: "Traversed Python Abstract Syntax Trees to extract cyclomatic complexity, call graphs, and module import dependencies.",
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
window.PROJECTS_DATA = window.PORTFOLIO_PROJECTS;

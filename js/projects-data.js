/** Verified, public project records used by the BHARGAV.OS project archive. */
window.PORTFOLIO_DATA = {
  "profile": {
    "name": "Bhargav B S",
    "title": "Software Engineering · Data · Applied AI",
    "headline": "Backend services, developer tools and data workflows with results you can verify.",
    "bio": "Final-year B.E. CSE (AI & ML) student at PES College of Engineering, Mandya. Project work spans backend engineering, data quality, applied AI and Android.",
    "email": "bhargavpes9880@gmail.com",
    "github": "https://github.com/Bhargav99bro",
    "linkedin": "https://www.linkedin.com/in/bhargav-b-s/",
    "portfolioUrl": "https://bhargav99bro.github.io/portfolio-website/",
    "resumeUrl": "assets/resume/bhargav_resume.pdf",
    "location": "Karnataka, India"
  },
  "completedProjects": [
    {
      "id": "datagate",
      "title": "DataGate",
      "subtitle": "CSV Validation Before Reporting",
      "category": "data",
      "categoryLabel": "Data Engineering",
      "exhibitNumber": "05",
      "status": "COMPLETED",
      "githubRepo": "DataGate",
      "githubUrl": "https://github.com/Bhargav99bro/DataGate",
      "guideUrl": "https://github.com/Bhargav99bro/DataGate/blob/main/docs/WALKTHROUGH.md",
      "shortDesc": "Checks synthetic order and return uploads, blocks invalid batches, and writes accepted events to SQLite before refreshing published metrics.",
      "techStack": [
        "Python",
        "SQLite",
        "CSV",
        "unittest"
      ],
      "steps": [
        "CSV upload",
        "Row checks",
        "Atomic publish"
      ],
      "evidence": {
        "problem": "A duplicate or invalid row can distort totals if it reaches the dashboard.",
        "solution": "Reject the whole batch, show the failed rule and line, and recognize an identical upload so it is not counted twice."
      }
    },
    {
      "id": "framecraft",
      "title": "Framecraft",
      "subtitle": "AI Image Generation & Editing",
      "category": "aiml",
      "categoryLabel": "Applied AI",
      "exhibitNumber": "06",
      "status": "COMPLETED",
      "githubRepo": "framecraft",
      "githubUrl": "https://github.com/Bhargav99bro/framecraft",
      "guideUrl": "https://github.com/Bhargav99bro/framecraft#readme",
      "shortDesc": "An image creation and editing workspace with sample outputs for demo mode and configured fal image models for live requests.",
      "techStack": [
        "JavaScript",
        "Node.js",
        "fal",
        "AI Image Editing"
      ],
      "steps": [
        "Prompt or image",
        "Model or sample",
        "Output preview"
      ],
      "evidence": {
        "problem": "A reviewer should be able to see the workflow without a paid API key.",
        "solution": "Sample mode exercises the interface without a live provider call. The repo also documents local image generation and editing with configured access."
      }
    },
    {
      "id": "reclaim-revenue-recovery",
      "title": "RECLAIM: Revenue Recovery Agent",
      "subtitle": "Policy-Gated Payment Recovery in Test Mode",
      "category": "backend",
      "categoryLabel": "Backend & Systems",
      "accentColor": "#7c3aed",
      "accentGlow": "rgba(124, 58, 237, 0.15)",
      "status": "COMPLETED",
      "githubRepo": "RECLAIM",
      "githubUrl": "https://github.com/Bhargav99bro/RECLAIM",
      "liveDemo": null,
      "shortDesc": "A FastAPI service separates failure diagnosis from the decision to retry, records the audit trail, and counts recovery only after a verified settlement.",
      "techStack": [
        "Python",
        "FastAPI",
        "SQLAlchemy",
        "SQLite",
        "Razorpay (test mode)"
      ],
      "featured": false,
      "exhibitNumber": "04",
      "evidence": {
        "problem": "A generated payment link does not prove that revenue was recovered.",
        "solution": "Deterministic policy gates, idempotency and settlement-event deduplication keep recovery actions and reported outcomes separate."
      }
    },
    {
      "id": "codebase-intelligence-engine",
      "title": "Codebase Intelligence Engine",
      "subtitle": "Repository Indexing & Dependency Analysis",
      "category": "systems",
      "categoryLabel": "Compiler Tools & Static Analysis",
      "accentColor": "#2563eb",
      "accentGlow": "rgba(37, 99, 235, 0.15)",
      "status": "COMPLETED",
      "githubRepo": "codebase-intelligence-engine",
      "githubUrl": "https://github.com/Bhargav99bro/codebase-intelligence-engine",
      "liveDemo": null,
      "shortDesc": "Asynchronously indexes repositories with Tree-sitter and exposes searchable symbols, complexity metrics, dependency graphs and impact analysis.",
      "techStack": [
        "Python",
        "FastAPI",
        "TypeScript",
        "Tree-sitter",
        "PostgreSQL",
        "Celery",
        "Redis",
        "Docker"
      ],
      "featured": true,
      "exhibitNumber": "03",
      "evidence": {
        "problem": "As a repository grows, it gets harder to trace what depends on a file before changing it.",
        "solution": "Background workers index source symbols and directed dependencies. The React interface exposes complexity, circular imports and paths through the graph."
      }
    },
    {
      "id": "application-tracker",
      "title": "MERN Application Tracker",
      "subtitle": "Application Records & Stage Filtering",
      "category": "backend",
      "categoryLabel": "Full Stack & Backend",
      "exhibitNumber": "07",
      "status": "COMPLETED",
      "githubRepo": "frigga-mern-application-tracker",
      "githubUrl": "https://github.com/Bhargav99bro/frigga-mern-application-tracker",
      "guideUrl": "https://github.com/Bhargav99bro/frigga-mern-application-tracker#readme",
      "shortDesc": "Track applications, edit details and filter by stage. The browser workflow was smoke-tested against MongoDB separately from automated in-memory API tests.",
      "techStack": [
        "MongoDB",
        "Express",
        "React",
        "Node.js",
        "API Testing"
      ],
      "steps": [
        "React form",
        "Express API",
        "MongoDB"
      ],
      "evidence": {
        "problem": "A changing list of applications needs shareable status and persistent records.",
        "solution": "Save records through the API; verify that updates, filters and persistence still work in the browser after restart."
      }
    },
    {
      "id": "tiffin-android",
      "title": "Tiffin Android Demo",
      "subtitle": "Simulated Trial & Subscription State",
      "category": "mobile",
      "categoryLabel": "Android",
      "exhibitNumber": "08",
      "status": "COMPLETED",
      "githubRepo": "tiffin-android-assessment",
      "githubUrl": "https://github.com/Bhargav99bro/tiffin-android-assessment",
      "guideUrl": "https://github.com/Bhargav99bro/tiffin-android-assessment#readme",
      "shortDesc": "A Kotlin/Compose prototype of starting a demo trial and reopening the app with its state intact. No live billing or payment SDK.",
      "techStack": [
        "Kotlin",
        "Jetpack Compose",
        "Android",
        "Persistence"
      ],
      "steps": [
        "Trial screen",
        "State transition",
        "Reopen app"
      ],
      "evidence": {
        "problem": "A simulated trial should remain active after the app is restarted.",
        "solution": "The demo stores local trial state; force-stop and reopen checks confirmed persistence on Android."
      }
    },
    {
      "id": "ai-code-quality-analyzer",
      "title": "AI Code Quality Analyzer",
      "subtitle": "Rule-Based Checks & Machine Learning",
      "category": "aiml",
      "categoryLabel": "Applied AI & DevTools",
      "accentColor": "#e05a3e",
      "accentGlow": "rgba(224, 90, 62, 0.15)",
      "status": "COMPLETED",
      "githubRepo": "AI-Code-Quality-Analyzer",
      "githubUrl": "https://github.com/Bhargav99bro/AI-Code-Quality-Analyzer",
      "liveDemo": null,
      "guideUrl": "https://github.com/Bhargav99bro/AI-Code-Quality-Analyzer#readme",
      "shortDesc": "The Streamlit app checks naming and debug prints, estimates time complexity and predicts a code quality score from source features.",
      "techStack": [
        "Python",
        "Streamlit",
        "scikit-learn",
        "Static Analysis",
        "Code Metrics"
      ],
      "featured": true,
      "exhibitNumber": "01",
      "evidence": {
        "problem": "A quality score alone gives developers little guidance on what to change.",
        "solution": "I paired rule-based suggestions with a model that uses counts of lines, loops, print calls, functions and unclear variable names."
      }
    },
    {
      "id": "sorting-visualizer-cpp",
      "title": "C++ Console Sorting Visualizer",
      "subtitle": "Algorithm Engine with Real-Time ANSI Terminal Rendering",
      "category": "systems",
      "categoryLabel": "Systems & Algorithms (C++)",
      "accentColor": "#059669",
      "accentGlow": "rgba(5, 150, 105, 0.15)",
      "status": "COMPLETED",
      "githubRepo": "sorting-visualizer-cpp",
      "githubUrl": "https://github.com/Bhargav99bro/sorting-visualizer-cpp",
      "liveDemo": null,
      "images": [
        "assets/images/projects/sorting1.png",
        "assets/images/projects/sorting2.png"
      ],
      "shortDesc": "Choose bubble, selection, insertion or quick sort and watch a random array change as colored bars in the terminal.",
      "techStack": [
        "C++",
        "Data Structures",
        "Algorithms",
        "ANSI Terminal Engine",
        "ASCII Visualization"
      ],
      "featured": true,
      "exhibitNumber": "02",
      "evidence": {
        "problem": "A sorted result hides the intermediate steps that distinguish sorting algorithms.",
        "solution": "I redraw the array as horizontal ASCII bars and let the viewer adjust the animation speed."
      }
    }
  ],
  "skillsWithEvidence": [
    {
      "skill": "Python and SQL",
      "domain": "Backend and data",
      "evidence": "DataGate validates batch data before SQLite reporting; RECLAIM records settlement-backed recovery.",
      "projects": [
        "DataGate",
        "RECLAIM"
      ]
    },
    {
      "skill": "Static analysis and parsing",
      "domain": "Developer tools",
      "evidence": "Codebase Intelligence Engine indexes symbols and dependencies across languages.",
      "projects": [
        "Codebase Intelligence Engine"
      ]
    },
    {
      "skill": "Machine learning and model APIs",
      "domain": "Applied AI",
      "evidence": "Pair explainable counts with model estimates in the analyzer; use configured image models in Framecraft.",
      "projects": [
        "AI Code Quality Analyzer",
        "Framecraft"
      ]
    },
    {
      "skill": "React and Node.js",
      "domain": "Full stack",
      "evidence": "Create, edit and filter MongoDB-backed records from the React interface.",
      "projects": [
        "MERN Application Tracker"
      ]
    },
    {
      "skill": "Kotlin and Jetpack Compose",
      "domain": "Mobile",
      "evidence": "Test Android trial-state persistence after reopening the app.",
      "projects": [
        "Tiffin Android Demo"
      ]
    },
    {
      "skill": "C++",
      "domain": "Algorithms",
      "evidence": "Compare incremental sorting steps with a shared ANSI terminal renderer.",
      "projects": [
        "C++ Console Sorting Visualizer"
      ]
    }
  ],
  "education": {
    "degree": "Bachelor of Engineering in Computer Science & Engineering (Artificial Intelligence & Machine Learning)",
    "institution": "PES College of Engineering, Mandya",
    "location": "Karnataka, India",
    "period": "2023–2027 (expected)",
    "focus": "Data Structures & Algorithms, Machine Learning, Operating Systems, Database Management Systems, Computer Networks."
  }
};

window.PORTFOLIO_PROJECTS = window.PORTFOLIO_DATA.completedProjects;
window.PROJECTS_DATA = window.PORTFOLIO_PROJECTS;

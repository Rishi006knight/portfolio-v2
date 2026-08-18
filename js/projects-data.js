/**
 * Rishi's Project Catalog - 14 Production & Experimental Repositories
 * Categorized by Tiers and Domains with Live Demos and Deep Architectural Insights
 */

const PROJECTS_DATA = [
  // --- TIER 1: FLAGSHIP PRODUCTION PROJECTS ---
  {
    id: "fastrailapp",
    tier: 1,
    tierLabel: "FLAGSHIP",
    title: "FastRailapp",
    icon: "🚄",
    tagline: "High-Concurrency Railway Reservation & Ticketing Engine",
    description: "Full-stack enterprise railway booking platform featuring real-time train search, coach layout visual seat selector, PNR status lifecycle tracking, and instant ticket generation.",
    longDescription: "Engineered with React 18, TypeScript, and Tailwind CSS on the frontend, backed by a robust Spring Boot 3 microservice architecture and MongoDB persistence. Includes seamless PNR verification, schedule timetable search, dynamic seat matrix allocation, and payment mock flows.",
    category: ["fullstack", "enterprise"],
    tech: ["React 18", "TypeScript", "Tailwind CSS 4", "Spring Boot 3", "MongoDB", "React Router 7"],
    liveUrl: "https://fast-railapp.vercel.app/",
    githubUrl: "https://github.com/Rishi006knight", // User's GitHub
    stats: { "Architecture": "Microservices", "Persistence": "MongoDB NoSQL", "UI": "React 18 Concurrent" },
    featured: true,
    accent: "#00fff5"
  },
  {
    id: "fleetdispatch",
    tier: 1,
    tierLabel: "FLAGSHIP",
    title: "FleetDispatch",
    icon: "🚚",
    tagline: "B2B Heavy Freight Logistics Hub & Corridor Router",
    description: "Industrial freight orchestration hub mapping Tamil Nadu's heavy manufacturing corridors, seaports, and industrial hubs for automated truck dispatch, payload balancing, and route optimization.",
    longDescription: "Utilizes Next.js and TypeScript with Leaflet geospatial mapping and Scikit-learn predictive models for turnaround estimation. Connects industrial clusters (Chennai, Coimbatore, Madurai, Tuticorin Port) with real-time fleet telematics, fuel load analytics, and driver dispatch automation.",
    category: ["fullstack", "ai-ml", "geospatial"],
    tech: ["Next.js", "TypeScript", "Express", "Leaflet", "Scikit-learn", "Tailwind CSS"],
    liveUrl: "https://fleet-dispatch.netlify.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Region": "Tamil Nadu Hubs", "Model": "Scikit-Learn ML", "Mapping": "Leaflet GIS" },
    featured: true,
    accent: "#ff007f"
  },
  {
    id: "target-neutralized",
    tier: 1,
    tierLabel: "FLAGSHIP",
    title: "Target-Neutralized",
    icon: "🛡️",
    tagline: "OceanShield OPS — Maritime Piracy Radar & Threat Tracker",
    description: "Tactical maritime surveillance command center tracking piracy hotspots, automated vessel coordinates, satellite sensor telemetry, and high-risk navigational corridors.",
    longDescription: "Built with Next.js, TypeScript, and Supabase with end-to-end AES-256 encrypted situational reporting. Features interactive tactical radar, geospatial risk heatmaps, automated distress incident logging, and vessel escort coordination.",
    category: ["fullstack", "geospatial", "security"],
    tech: ["Next.js", "TypeScript", "Supabase", "Railway", "Netlify", "AES-256 Encryption"],
    liveUrl: "https://oceanshield-ops.netlify.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Security": "AES-256 GCM", "Backend": "Supabase Realtime", "Telemetry": "Satellite Ingest" },
    featured: true,
    accent: "#00fff5"
  },
  {
    id: "space-race-oversimplified",
    tier: 1,
    tierLabel: "FLAGSHIP",
    title: "Space-Race-Oversimplified",
    icon: "🚀",
    tagline: "IMMERSION: Cold War Space Race 3D Holographic Experience",
    description: "Las Vegas Sphere-inspired 3D WebGL historical simulation capturing the US vs. USSR Cold War space race (1947–1975) with interactive celestial mechanics and AI contextual narrators.",
    longDescription: "Developed using Three.js, WebGL shader pipelines, Canvas 2D telemetry, and Google Gemini AI. Renders high-fidelity celestial bodies, Saturn V and Soyuz launch trajectories, Apollo mission telemetry, and lunar landing timelines in full 3D spatial orbit.",
    category: ["graphics", "ai-ml", "frontend"],
    tech: ["JavaScript", "Three.js", "WebGL", "Canvas API", "Google Gemini AI", "Vite"],
    liveUrl: "https://fascinating-kringle-4072ed.netlify.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Renderer": "WebGL 3D Pipeline", "Inspiration": "Vegas Sphere", "AI Engine": "Gemini Context" },
    featured: true,
    accent: "#ffb000"
  },
  {
    id: "attendancetracker",
    tier: 1,
    tierLabel: "FLAGSHIP",
    title: "AttendanceTracker",
    icon: "👁️",
    tagline: "Face Recognition Deep Learning Zoom Cloud Audit System",
    description: "Automated computer vision system processing Zoom cloud video recordings with deep convolutional facial embeddings reconciled against join/leave server logs for exact attendance intervals.",
    longDescription: "Engineered with Python, FastAPI, and OpenCV/Dlib face recognition models, backed by PostgreSQL and Redis job queues. Optimized to simultaneously recognize 50+ concurrent meeting participants, filter out video artifacts, and produce exportable attendance compliance reports.",
    category: ["ai-ml", "backend"],
    tech: ["Python", "FastAPI", "OpenCV", "Face Recognition", "PostgreSQL", "React", "Redis", "Pandas"],
    liveUrl: null, // Backend/CV Service
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Capacity": "50+ Multi-face", "Vision": "OpenCV + Dlib", "Throughput": "Redis Queue" },
    featured: true,
    accent: "#39ff14"
  },
  {
    id: "coe-assistant",
    tier: 1,
    tierLabel: "FLAGSHIP",
    title: "COE-Assistant",
    icon: "🎓",
    tagline: "AI Academic RAG & Tutoring Copilot for SSN College",
    description: "Intelligent academic copilot for SSN College of Engineering Controller of Examinations (COE) that indexes university syllabi, past question papers, and grading regulations for conversational tutoring.",
    longDescription: "Built with Python, FastAPI, React, and Google Gemini Pro AI with document parsing pipelines. Students query complex Anna University / SSN academic regulations, obtain structured answers with syllabus cross-references, and generate exam-prep flash summaries.",
    category: ["ai-ml", "fullstack"],
    tech: ["Python", "FastAPI", "Google Gemini AI", "React", "Vercel"],
    liveUrl: "https://coe-assistant.vercel.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Institution": "SSN COE", "LLM": "Gemini Pro", "Pipeline": "Academic RAG" },
    featured: true,
    accent: "#00fff5"
  },
  {
    id: "schemescan",
    tier: 1,
    tierLabel: "FLAGSHIP",
    title: "SchemeScan",
    icon: "🇮🇳",
    tagline: "AI Indian Citizen Government Welfare Eligibility Engine",
    description: "Citizen empowerment portal evaluating eligibility against 51 Indian central & state welfare schemes using strict deterministic rule verification + Gemini AI multilingual explanations.",
    longDescription: "Combines TypeScript frontend with a containerized Python validation backend. Evaluates socioeconomic criteria, income slabs, landholding limits, and student demographics to match users with eligible subsidies, pensions, and educational scholarships.",
    category: ["ai-ml", "fullstack"],
    tech: ["Python", "TypeScript", "Docker", "Gemini AI", "Netlify"],
    liveUrl: "https://schemescan.netlify.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Catalog": "51 Govt Schemes", "Engine": "Rule Engine + LLM", "Deploy": "Docker Container" },
    featured: true,
    accent: "#ff007f"
  },

  // --- TIER 2: ADVANCED SYSTEMS & DATA ANALYTICS ---
  {
    id: "boothflow",
    tier: 2,
    tierLabel: "SYSTEMS",
    title: "BoothFlow",
    icon: "🗳️",
    tagline: "Full-Stack Robust Election & Polling Station Management",
    description: "Enterprise election management platform orchestrating parliamentary constituencies, registered voter rolls, candidate affiliations, ballot stations, and real-time tally computation.",
    longDescription: "Built with React, TypeScript, Spring Boot 3, and containerized with Docker. Features role-based access control (Electoral Officers, Booth Staff, Auditors), tamper-resistant vote aggregation, and live constituency analytics.",
    category: ["fullstack", "enterprise"],
    tech: ["React", "TypeScript", "Spring Boot 3", "H2 Database", "Vite", "Docker", "Vercel"],
    liveUrl: "https://booth-flow.vercel.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Backend": "Spring Boot 3", "Role Model": "Multi-tier RBAC", "Container": "Dockerized" },
    featured: false,
    accent: "#39ff14"
  },
  {
    id: "rhythm-styles",
    tier: 2,
    tierLabel: "AUDIO & DSP",
    title: "Rhythm-Styles",
    icon: "🎵",
    tagline: "8D/3D Audio Spatializer & Multi-Genre Audio Transformer",
    description: "Advanced DSP audio transformation suite converting tracks across 10 distinct musical genres with 8D binaural panning, dynamic frequency EQ, and bass boost (inspired by PvZ 2 Neon Mixtape Tour).",
    longDescription: "Powered by Python NumPy/SciPy audio matrix DSP and FastAPI, with a reactive JavaScript audio visualizer. Generates real-time acoustic convolution, high-pass/low-pass resonant filtering, and spatial head-related transfer function (HRTF) simulations.",
    category: ["ai-ml", "graphics"],
    tech: ["JavaScript", "Python", "FastAPI", "PostgreSQL", "NumPy", "Vite", "Vercel"],
    liveUrl: "https://rhythm-styles.vercel.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "DSP": "NumPy Fast Fourier", "Spatial": "8D Binaural HRTF", "Genres": "10 Styles" },
    featured: false,
    accent: "#ff007f"
  },
  {
    id: "salestracker",
    tier: 2,
    tierLabel: "ANALYTICS",
    title: "SalesTracker",
    icon: "📈",
    tagline: "DMart Retail Analytics & XGBoost Consumer Demand Forecast",
    description: "Enterprise retail intelligence dashboard combining DMart FMCG sales records, demographic surveys, and state economic indices with XGBoost predictive regression models.",
    longDescription: "Architected with Python, Pandas, Matplotlib, and Scikit-learn. Features inventory replenishment recommendations, seasonal trend decomposition, basket affinity rules, and cross-state demand forecasting with sub-3% MAPE.",
    category: ["ai-ml", "analytics"],
    tech: ["Python", "Pandas", "Matplotlib", "XGBoost", "Scikit-learn", "Streamlit/Vercel"],
    liveUrl: "https://sales-tracker-h4mr-five.vercel.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Model": "XGBoost Regressor", "Dataset": "DMart FMCG Data", "Focus": "Demand Forecast" },
    featured: false,
    accent: "#ffb000"
  },

  // --- TIER 3: LABS, CRYPTO & FOUNDATIONS ---
  {
    id: "cryptography-challenge",
    tier: 3,
    tierLabel: "LABS",
    title: "Cryptography Challenge",
    icon: "🔐",
    tagline: "Interactive Cryptographic Cipher Lab & Security Playground",
    description: "Educational cryptographic puzzle suite implementing classical substitution, RSA modular arithmetic, Diffie-Hellman key exchange simulations, and modern hashing visualization.",
    longDescription: "Built with pure TypeScript to teach and experiment with cipher vulnerabilities, frequency analysis attacks, prime factorization basics, and hash collision mechanics.",
    category: ["security", "frontend"],
    tech: ["TypeScript", "HTML5 Canvas", "Web Crypto API", "Netlify"],
    liveUrl: "https://cryptography-challenge.netlify.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Crypto": "RSA & Ciphers", "Platform": "Interactive Web", "Type": "Lab Challenge" },
    featured: false,
    accent: "#00fff5"
  },
  {
    id: "auto-geospatial-analysis",
    tier: 3,
    tierLabel: "LABS",
    title: "Auto Geospatial Analysis",
    icon: "🛰️",
    tagline: "Automated GIS Telemetry & Spatial Polygon Pipeline",
    description: "Research tool for automated ingestion of satellite shapefiles, GeoJSON coordinates, and territorial raster boundaries with topological query acceleration.",
    longDescription: "Engineered with TypeScript and Express. Implements spatial indexing (R-Tree algorithms), polygon intersection tests, and automated territory classification.",
    category: ["geospatial", "backend"],
    tech: ["TypeScript", "Express", "GeoJSON", "Turf.js", "Node.js"],
    liveUrl: null,
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Format": "GeoJSON / Shapefiles", "Index": "R-Tree Spatial", "Engine": "Turf.js" },
    featured: false,
    accent: "#39ff14"
  },
  {
    id: "portfoliov1",
    tier: 3,
    tierLabel: "LEGACY",
    title: "Portfolio (v1)",
    icon: "🌐",
    tagline: "Original Interactive Developer Portfolio Showcase",
    description: "First-generation responsive developer portfolio featuring dark mode aesthetics, interactive experience timeline, and project showcase.",
    longDescription: "Written in TypeScript, modern CSS, and JavaScript. Served as the foundational hub for early open-source projects before upgrading to the holographic v2 architecture.",
    category: ["frontend"],
    tech: ["TypeScript", "CSS3", "JavaScript", "Vercel"],
    liveUrl: "https://portfolio-five-theta-812q8o42et.vercel.app/",
    githubUrl: "https://github.com/Rishi006knight",
    stats: { "Generation": "v1.0 Baseline", "Hosting": "Vercel CDN", "Status": "Archived" },
    featured: false,
    accent: "#ffb000"
  },
  {
    id: "portfoliov2",
    tier: 3,
    tierLabel: "SYSTEM CORE",
    title: "Portfolio v2 (Mainframe)",
    icon: "⚡",
    tagline: "Classified 1987 Mainframe Holographic Portfolio (Current)",
    description: "The active system you are browsing! A retro-futuristic classified terminal interface projecting 3D interactive holograms, holographic foil cards, and interactive CLI.",
    longDescription: "Built with pure semantic HTML5, Vanilla CSS3 3D transforms, Canvas-rendered holographic wireframe engines, and interactive terminal emulator. Zero bloat, ultra-high performance.",
    category: ["frontend", "graphics"],
    tech: ["HTML5", "Vanilla CSS3", "JavaScript ES6+", "Canvas API", "WebGL/3D Math"],
    liveUrl: "#",
    githubUrl: "https://github.com/Rishi006knight/portfolio-v2",
    stats: { "FPS": "60 FPS Native", "Architecture": "Zero-Dependency", "Theme": "1987 Cyber Hologram" },
    featured: false,
    accent: "#00fff5"
  }
];

// Tech Tree Skills Data Structure
const SKILLS_DATA = {
  categories: [
    {
      id: "frontend",
      title: "FRONTEND & UI SYSTEMS",
      icon: "💻",
      color: "#00fff5",
      skills: [
        { name: "React 18 / React Router 7", level: 92, status: "MASTERED", description: "Hooks, concurrent rendering, state machines, suspense, custom components" },
        { name: "TypeScript / Modern JS", level: 95, status: "MASTERED", description: "Strict type safety, generics, async/await pipelines, ESNext" },
        { name: "Next.js & Server Components", level: 88, status: "ADVANCED", description: "App router, SSR/SSG, edge caching, API routes" },
        { name: "Three.js & Canvas 2D/3D", level: 82, status: "ADVANCED", description: "3D scene graphs, custom shaders, WebGL rendering, physics orbits" },
        { name: "Tailwind CSS & Vanilla CSS3", level: 94, status: "MASTERED", description: "3D perspective transforms, custom properties, glassmorphism, responsive grid" }
      ]
    },
    {
      id: "backend",
      title: "BACKEND & ARCHITECTURE",
      icon: "⚙️",
      color: "#ff007f",
      skills: [
        { name: "Spring Boot 3 (Java)", level: 88, status: "ADVANCED", description: "REST APIs, Spring Data JPA/MongoDB, Spring Security, microservices" },
        { name: "FastAPI & Python Async", level: 92, status: "MASTERED", description: "High-throughput async endpoints, Pydantic validation, background workers" },
        { name: "Node.js / Express", level: 87, status: "ADVANCED", description: "RESTful services, middleware pipelines, streaming I/O, WebSockets" },
        { name: "PostgreSQL & MongoDB", level: 90, status: "MASTERED", description: "Relational indexing, aggregation pipelines, document modeling" },
        { name: "Redis & Job Queues", level: 84, status: "ADVANCED", description: "In-memory caching, task queuing, session state synchronization" }
      ]
    },
    {
      id: "aiml",
      title: "AI, ML & COMPUTER VISION",
      icon: "🧠",
      color: "#39ff14",
      skills: [
        { name: "Google Gemini AI & LLM RAG", level: 94, status: "MASTERED", description: "Context window optimization, structured outputs, academic RAG pipelines" },
        { name: "OpenCV & Face Recognition", level: 86, status: "ADVANCED", description: "Facial landmark detection, video frame decoding, feature embedding" },
        { name: "Scikit-Learn & XGBoost", level: 88, status: "ADVANCED", description: "Regression, demand forecasting, classification, hyperparameter tuning" },
        { name: "Pandas, NumPy & DSP", level: 90, status: "MASTERED", description: "Audio signal processing (FFT, filtering), tabular data wrangling" }
      ]
    },
    {
      id: "cloud",
      title: "CLOUD, DEVOPS & SECURITY",
      icon: "☁️",
      color: "#ffb000",
      skills: [
        { name: "Docker & Containerization", level: 86, status: "ADVANCED", description: "Multi-stage builds, isolated runtime environments, docker-compose" },
        { name: "Vercel / Netlify / Railway", level: 92, status: "MASTERED", description: "Continuous integration, edge deployments, environment configuration" },
        { name: "Supabase & Auth Systems", level: 89, status: "ADVANCED", description: "Row-level security, realtime subscriptions, OAuth/JWT flows" },
        { name: "AES-256 & Cryptography", level: 84, status: "ADVANCED", description: "Symmetric/Asymmetric encryption, cipher hashing, secure channels" }
      ]
    }
  ]
};

/**
 * Single Source of Truth for Nani's Portfolio
 * Edit this file to update profile details, skills, projects, experience, research, and links.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Nani (Pyadhindi Lakshmi Narasimha Reddy)",
    shortName: "Nani",
    initials: "NR",
    headline: "AI/ML Engineer | Full-Stack Developer | Researcher",
    typingRoles: [
      "AI/ML & Multi-Agent RL Researcher",
      "Full-Stack Developer (MERN & FastAPI)",
      "Computer Vision & Explainable AI Builder",
      "LLM Agent Reliability Engineer",
      "Sports & Urban Safety Data Scientist"
    ],
    location: "Bengaluru, Karnataka, India",
    university: "CHRIST (Deemed to be University), Bengaluru",
    degreeShort: "Pre-final year B.Tech CSE (AI & ML) · Graduating April 2027",
    availability: "Open to AI/ML & SWE Roles",
    avatarPath: "assets/profile.jpg",
    mascotPath: "assets/mascot.png",
    resumePath: "assets/resume.pdf",
    links: {
      github: "https://github.com/NANIPRABHAS1302",
      linkedin: "https://www.linkedin.com/in/lakshmi-narasimha-reddy-104972282/",
      orcid: "https://orcid.org/0009-0001-6721-2855",
      email: "naniprabhas1302@gmail.com"
    },
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORMSPREE_ID",
    counterApi: {
      namespace: "naniprabhas1302-portfolio",
      key: "visits",
      upUrl: "https://api.counterapi.dev/v1/naniprabhas1302-portfolio/visits/up",
      getUrl: "https://api.counterapi.dev/v1/naniprabhas1302-portfolio/visits"
    },
    githubMetrics: {
      username: "NANIPRABHAS1302",
      masteredTopics: [
        "Python", "JavaScript", "SQL", "PyTorch", "TensorFlow", "LightGBM",
        "MARL / PPO", "ReAct Agents", "OpenCV", "Grad-CAM", "React.js",
        "Node.js", "Express.js", "FastAPI", "Flask", "MongoDB", "SQLite",
        "NetworkX", "Leaflet.js", "SUMO", "AWS", "Google Cloud", "Git", "Linux"
      ],
      fallbackRepos: [
        { name: "TraceRecover", language: "Python", url: "https://github.com/NANIPRABHAS1302/TraceRecover" },
        { name: "superr-selector-s2", language: "Python", url: "https://github.com/NANIPRABHAS1302/superr-selector-s2" },
        { name: "medical-equipment-failure", language: "Python", url: "https://github.com/NANIPRABHAS1302/medical-equipment-failure" },
        { name: "NANIPRABHAS1302.github.io", language: "JavaScript", url: "https://github.com/NANIPRABHAS1302/NANIPRABHAS1302.github.io" }
      ],
      fallbackLanguages: [
        { name: "Python", pct: 64, color: "#3572A5" },
        { name: "JavaScript", pct: 20, color: "#f1e05a" },
        { name: "HTML", pct: 9, color: "#e34c26" },
        { name: "CSS", pct: 7, color: "#563d7c" }
      ]
    }
  },

  about: {
    paragraphs: [
      "I am a B.Tech Computer Science & Engineering (AI & ML) student at CHRIST (Deemed to be University), Bengaluru (graduating April 2027), focused on reliable LLM agents, Multi-Agent Reinforcement Learning (MARL), explainable computer vision, and full-stack software engineering.",
      "My capstone framework, TraceRecover, advances reliability in tool-augmented LLM agents via evidence-grounded recovery and uncertainty awareness. Alongside four remote engineering internships, I co-authored an accepted AIR 2026 (Springer LNNS) paper on decentralized PPO traffic signal control and presented explainable CNN waste-classification research at SACSCJ 2026."
    ],
    highlights: [
      "AIR 2026 (Springer LNNS) Accepted Paper — 4.25% SUMO queue reduction via decentralized PPO MARL",
      "TraceRecover Benchmark — 100% / 89% / 79% task success across 0%–40% fault injection with 0% hallucination",
      "Runner-Up (Team Hackwhiz) at Innovex Storm Hackathon 2026 (SRMIST) & Rank #46 in IPL Crunch '26"
    ],
    stats: [
      { value: 6, suffix: "+", label: "Flagship Projects", icon: "code" },
      { value: 2, suffix: "", label: "Research Papers", icon: "book" },
      { value: 4, suffix: "", label: "Internships", icon: "briefcase" },
      { value: 14, suffix: "+", label: "Hackathons & Certs", icon: "award" }
    ]
  },

  skills: [
    {
      category: "Languages",
      icon: "terminal",
      items: [
        { name: "Python", level: 92 },
        { name: "JavaScript (ES6+)", level: 88 },
        { name: "SQL", level: 85 },
        { name: "HTML5 & CSS3", level: 90 },
        { name: "C / C++", level: 78 },
        { name: "Java", level: 75 }
      ]
    },
    {
      category: "AI & Machine Learning",
      icon: "cpu",
      items: [
        { name: "PyTorch & TensorFlow / Keras", level: 86 },
        { name: "Scikit-learn & LightGBM", level: 88 },
        { name: "Computer Vision & OpenCV", level: 85 },
        { name: "Multi-Agent RL (PPO) & SUMO", level: 82 },
        { name: "LLMs, GenAI & ReAct Agents", level: 86 },
        { name: "Pandas & NumPy", level: 92 }
      ]
    },
    {
      category: "Web & Full-Stack",
      icon: "layers",
      items: [
        { name: "React.js", level: 86 },
        { name: "Node.js & Express.js", level: 85 },
        { name: "FastAPI & Flask", level: 88 },
        { name: "REST APIs & JWT Auth", level: 88 },
        { name: "Streamlit & Leaflet.js", level: 84 }
      ]
    },
    {
      category: "Databases, Cloud & Tools",
      icon: "cloud",
      items: [
        { name: "MongoDB & SQLite", level: 85 },
        { name: "AWS & Google Cloud Run", level: 80 },
        { name: "Git, GitHub & Linux", level: 90 },
        { name: "NetworkX & Geo-Routing", level: 84 },
        { name: "Data Viz & BI Workflows", level: 85 }
      ]
    }
  ],

  domains: [
    {
      title: "AI & Machine Learning",
      icon: "brain",
      description: "Designing predictive models, Bayesian scoring engines, time-series forecasting pipelines, and reliable tool-augmented LLM agent workflows.",
      tags: ["PyTorch", "LightGBM", "LLM Agents", "XAI"]
    },
    {
      title: "Computer Vision & XAI",
      icon: "eye",
      description: "Benchmarking lightweight CNNs (MobileNetV2, EfficientNet-B0) with Grad-CAM visual explanations for edge-oriented classification tasks.",
      tags: ["TensorFlow", "OpenCV", "Grad-CAM", "Transfer Learning"]
    },
    {
      title: "Reinforcement Learning",
      icon: "network",
      description: "Developing decentralized PPO-based Multi-Agent Reinforcement Learning control policies for resilient, self-healing urban traffic networks.",
      tags: ["MARL", "PPO", "SUMO Simulator", "Adaptive Control"]
    },
    {
      title: "Full-Stack Engineering",
      icon: "code",
      description: "Architecting responsive React interfaces, secure JWT/REST backends in Node.js, Express, FastAPI, and Flask with SQL/NoSQL persistence.",
      tags: ["MERN Stack", "FastAPI", "Flask", "REST APIs"]
    },
    {
      title: "Data & Business Intelligence",
      icon: "chart",
      description: "Transforming large ball-by-ball and telemetry datasets into actionable metrics, risk indices, and interactive decision-support dashboards.",
      tags: ["Pandas", "EDA", "Bayesian Analytics", "Streamlit"]
    },
    {
      title: "Competitive Programming",
      icon: "zap",
      description: "Applying data structures, graph algorithms (Dijkstra, NetworkX), and systematic debugging to optimize runtime and algorithmic reliability.",
      tags: ["DSA", "Graphs", "Python / C++", "Optimization"]
    }
  ],

  projects: [
    {
      id: "tracerecover",
      architecturePath: "data/architectures/tracerecover.json",
      caseStudyUrl: "projects/tracerecover/index.html",
      featuredTop3: true,
      medicalDisclaimer: false,
      title: "TraceRecover",
      tagline: "Evidence-grounded, self-healing & uncertainty-aware reliability framework for tool-augmented LLM agents.",
      categories: ["AI-ML", "Research"],
      accent: "indigo",
      badge: "0% Hallucination · 217 CI Tests",
      tags: ["Python", "ReAct Agents", "FastAPI", "NLI Verification", "JSONL Tracing", "QLoRA"],
      githubUrl: "https://github.com/NANIPRABHAS1302/TraceRecover",
      liveUrl: "",
      problem: "Tool-augmented LLM agents frequently fail silently or hallucinate when external tools return timeouts, malformed outputs, empty payloads, or bad arguments.",
      approach: "Engineered a closed-loop Plan -> Execute -> Recover -> Verify -> Decide architecture with committed vs. discarded trace separation, NLI verification, uncertainty calibration, and deterministic fault injection across 100 benchmark tasks (300 paired runs).",
      architecture: "Modular Python runtime (planner, executor, fault injector, localizer, recovery engine, NLI verifier, uncertainty calibrator, 6-page FastAPI dashboard) with JSONL tracing and 4-bit QLoRA Qwen2.5-7B-Instruct policy (934 train / 235 val examples CPU dry-run validated).",
      tools: ["Python", "ReAct Agents", "FastAPI", "JSONL Tracing", "NLI Verification", "Uncertainty Calibration", "Qwen2.5-7B-Instruct / QLoRA"],
      results: [
        "Benchmark success vs baseline: 100.0% vs 86.0% (0% faults), 89.0% vs 58.0% (20% faults), and 79.0% vs 40.0% (40% faults).",
        "Maintained 0.0% benchmark hallucination across all 300 paired runs (McNemar p = 1.03 × 10^-25, +84 net wins, 0 regressions).",
        "Verified by 217 passing CI pytest tests (4 skipped); 5-fold OOF strict selective accuracy 99.4% (Brier 0.165, 100% abstain recall)."
      ]
    },
    {
      id: "agentheal",
      architecturePath: "data/architectures/agentheal.json",
      caseStudyUrl: "projects/agentheal/index.html",
      featuredTop3: true,
      medicalDisclaimer: false,
      title: "AgentHeal",
      tagline: "Framework-agnostic, 100% offline self-healing reliability layer for tool-calling LLM agents.",
      categories: ["AI-ML", "Web"],
      accent: "indigo",
      badge: "90.91% Pass · 95.4% Cov",
      tags: ["Python", "FastAPI", "React", "Vite", "SQLite", "OpenTelemetry", "Mypy Strict"],
      githubUrl: "https://github.com/NANIPRABHAS1302/agentheal",
      liveUrl: "",
      problem: "Tool-calling LLM agents fail silently or enter infinite retry loops on hallucinated tool names, typoed JSON keys, out-of-range arguments, timeouts, and empty payloads.",
      approach: "Built a one-line @heal middleware and adapters (Plain, OpenAI, LangGraph, Gemini) combining 6 deterministic detectors with a 5-stage recovery cascade and W3C OpenTelemetry OTLP/JSON export.",
      architecture: "Framework adapters -> 6-class DetectorSuite -> 5-policy Recovery Cascade (RepairArgs, RetryBackoff, FallbackTool, Replan, Escalate) -> JSONL/SQLite/OTLP store -> FastAPI + React/Vite dark-mode dashboard.",
      tools: ["Python", "FastAPI", "React", "Vite", "SQLite", "OpenTelemetry", "Typer", "Mypy Strict"],
      results: [
        "AgentHeal-Bench v1 (132 tasks, seed=42): 90.91% task success (120/132) vs 9.09% baseline (+81.82 pp).",
        "90.00% fault recovery rate (108/120) with 12/12 honest escalations at 0.335 ms mean latency (+19.70 tokens/recovery).",
        "49 passing pytest tests at 95.4% coverage with ruff and mypy --strict across Python 3.10-3.12."
      ]
    },
    {
      id: "superr-selector-s2",
      architecturePath: "data/architectures/superr-selector-s2.json",
      caseStudyUrl: "projects/superr-selector-s2/index.html",
      featuredTop3: true,
      medicalDisclaimer: false,
      title: "SupeRR Selector Season 2",
      tagline: "Hierarchical Empirical Bayes cricket analytics & IPL 2027 auction optimizer evaluating 193,988 validated IPL & Men's T20I deliveries.",
      categories: ["AI-ML", "Hackathons"],
      accent: "blue",
      badge: "193,988 Deliveries · 115 Audits",
      tags: ["Python", "Empirical Bayes", "Pandas", "SciPy", "Streamlit", "Plotly"],
      githubUrl: "https://github.com/NANIPRABHAS1302/superr-selector-s2",
      liveUrl: "",
      problem: "Traditional cricket averages treat garbage-time runs and death-over rescues equally, ignore venue scoring bias, and overpay for small-sample hot streaks.",
      approach: "Engineered a 9-stage ball-by-ball pipeline computing a continuous Pressure Index (PI in [0, 1]), 5-fold OOF expected baselines, and DerSimonian-Laird Empirical Bayes 95% lower-bound rankings.",
      architecture: "Multi-stage ETL refining 237,170 raw records (883 matches) into 193,988 validated deliveries (819 matches), paired with SciPy/Scikit-learn modeling and a 7-page Streamlit War Room.",
      tools: ["Python", "Pandas", "NumPy", "SciPy", "Scikit-learn", "Empirical Bayes", "Streamlit", "Plotly"],
      results: [
        "Validated 193,988 IPL & Men's T20I deliveries across 819 matches evaluating 824 batters (202 qualified) and 596 bowlers (184 qualified).",
        "Ranked #1 Tim David (+0.1594, L_i +0.0960) and #1 Jasprit Bumrah (+0.1040, L_i +0.0543) under Spec-2 Empirical Bayes shrinkage.",
        "Verified by 115 total pytest audits across 16 suites (54 clean-clone CI tests passing in 3.03s)."
      ]
    },
    {
      id: "medical-equipment-failure",
      architecturePath: "data/architectures/medical-equipment-failure.json",
      caseStudyUrl: "projects/medical-equipment-predictor/index.html",
      featuredTop3: false,
      medicalDisclaimer: true,
      title: "Medical Equipment Failure Predictor",
      tagline: "Explainable AI decision-support prototype (SHAP + Isolation Forest) with Flask APIs & live JS dashboard.",
      categories: ["AI-ML", "Web", "Hackathons"],
      accent: "teal",
      badge: "SHAP + Isolation Forest",
      tags: ["Python", "Flask", "Scikit-learn", "SHAP", "Isolation Forest", "JavaScript"],
      githubUrl: "https://github.com/NANIPRABHAS1302/medical-equipment-failure",
      liveUrl: "",
      problem: "Unplanned biomedical equipment downtime compromises clinical readiness and drives emergency maintenance overhead in hospital operations.",
      approach: "Combined supervised failure-risk prediction with Isolation Forest anomaly detection and SHAP feature-level explanations inside an auditable human-in-the-loop ticket workflow.",
      architecture: "Flask REST API serving ML risk scores, anomaly flags, and SHAP attributions to a responsive browser monitoring, alert, and approval dashboard (engineering prototype, not clinically validated software).",
      tools: ["Python", "Flask", "Scikit-learn", "SHAP", "Isolation Forest", "HTML5/CSS3/JS"],
      results: [
        "Delivered explainable failure-risk predictions paired with Isolation Forest anomaly detection.",
        "Built live browser monitoring, alert prioritization, and auditable human-approval maintenance tickets.",
        "Designed explicitly as an interpretable engineering decision-support prototype."
      ]
    },
    {
      id: "urbanshield-ai",
      architecturePath: "data/architectures/urbanshield-ai.json",
      caseStudyUrl: "projects/urbanshield-ai/index.html",
      featuredTop3: true,
      medicalDisclaimer: false,
      title: "UrbanShield AI",
      tagline: "All-India environmental safety risk index & probabilistic safe-routing platform on Uber H3 Res-8 and NetworkX.",
      categories: ["AI-ML", "Web", "Hackathons"],
      accent: "emerald",
      badge: "1,397 H3 Cells · 37 CI Tests",
      tags: ["FastAPI", "Uber H3", "NetworkX", "Leaflet.js", "SQLite", "Docker"],
      githubUrl: "https://github.com/NANIPRABHAS1302/UrbanShield-AI",
      liveUrl: "",
      problem: "Standard navigation apps optimize strictly for shortest travel time while safety demos often fabricate crime heatmaps instead of using auditable open infrastructure data with explicit provenance.",
      approach: "Indexed OpenStreetMap, WorldPop, and Open-Meteo data onto 1,397 Uber H3 Res-8 hexagons across Bengaluru (543), Hyderabad (435), Kochi (291), and Anantapur (128) with per-factor observed/modelled/unobserved tags.",
      architecture: "FastAPI backend (33 endpoints) with six-zone environmental risk classification, NetworkX weighted Dijkstra + 5-profile P50/P90 probabilistic fleet routing, opt-in Guardian Circle TTL, and Leaflet.js maps.",
      tools: ["Python", "FastAPI", "Uber H3", "NetworkX", "Leaflet.js", "SQLite", "Docker"],
      results: [
        "Onboarded 1,397 real open-data H3 Res-8 cells across 4 Indian cities + All-India 28 States / 8 UTs ERSS 112 index.",
        "Implemented 5-profile probabilistic fleet routing (P90 >= P50 ETA invariant) and TTL-bounded Guardian Circle privacy.",
        "Validated end-to-end reliability with 37/37 passing CI pytest tests (1.26s), XML/PNG asset checks, and slim Docker build."
      ]
    },
    {
      id: "glucotwin-ai",
      architecturePath: "data/architectures/glucotwin-ai.json",
      caseStudyUrl: "projects/glucotwin-ai/index.html",
      featuredTop3: false,
      medicalDisclaimer: true,
      title: "GlucoTwin AI",
      tagline: "Predictive glucose digital twin prototype forecasting 60 & 120-min horizons.",
      categories: ["AI-ML", "Research"],
      accent: "violet",
      badge: "Digital Twin",
      tags: ["LightGBM", "PyTorch", "Streamlit", "Time-Series", "CGM"],
      githubUrl: "https://github.com/NANIPRABHAS1302/GlucoTwin-AI",
      liveUrl: "",
      problem: "Patients and clinicians need proactive multi-horizon blood glucose forecasts from noisy Continuous Glucose Monitoring (CGM) streams to anticipate glycemic excursions.",
      approach: "Engineered lag, rolling-velocity, and temporal features from CGM traces to train LightGBM and PyTorch forecasting models for 60-minute and 120-minute horizons.",
      architecture: "Time-series feature engineering pipeline feeding LightGBM/PyTorch forecasters wrapped in an interactive Streamlit digital-twin simulation UI.",
      tools: ["Python", "LightGBM", "PyTorch", "Pandas", "Streamlit"],
      results: [
        "Forecasted both 60-minute and 120-minute glucose trajectories from CGM time-series data.",
        "Benchmarked gradient-boosted trees against sequence models across engineered temporal windows.",
        "Built an interactive Streamlit interface to inspect predicted curves and horizon drift."
      ]
    },
    {
      id: "waste-classification-cnn",
      architecturePath: "data/architectures/waste-cnn.json",
      caseStudyUrl: "projects/waste-classification-cnn/index.html",
      featuredTop3: false,
      medicalDisclaimer: false,
      title: "Explainable Waste Classification CNN",
      tagline: "Benchmarking Baseline CNN vs MobileNetV2 vs EfficientNet-B0 with Grad-CAM on TrashNet.",
      categories: ["AI-ML", "Research"],
      accent: "amber",
      badge: "79.90% Acc · Grad-CAM",
      tags: ["TensorFlow", "Keras", "EfficientNet-B0", "MobileNetV2", "Grad-CAM"],
      githubUrl: "https://github.com/NANIPRABHAS1302/ai-waste-classification-digital-twin",
      liveUrl: "",
      problem: "Automated municipal waste sorting demands lightweight neural architectures suitable for edge deployment without sacrificing interpretability or minority-class recall.",
      approach: "Conducted a controlled comparison of a custom Baseline CNN, MobileNetV2, and EfficientNet-B0 on 2,527 TrashNet images using a stratified 70:15:15 split and class-weighted training.",
      architecture: "TensorFlow/Keras training & evaluation pipeline with data augmentation, class-weighted cross-entropy, and Grad-CAM spatial saliency overlays.",
      tools: ["Python", "TensorFlow/Keras", "EfficientNet-B0", "MobileNetV2", "Grad-CAM", "OpenCV"],
      results: [
        "EfficientNet-B0 achieved 79.90% test accuracy and 79.73% weighted F1-score.",
        "Demonstrated clear accuracy-vs-efficiency trade-offs for edge-oriented circular-economy sorting.",
        "Verified model focus regions visually using Grad-CAM heatmaps across waste categories."
      ]
    }
  ],

  experience: [
    {
      role: "Full Stack Development Intern",
      organization: "InternsElite",
      period: "May 2026 – Jul 2026",
      location: "Remote",
      type: "Internship",
      bullets: [
        "Built responsive web applications using React.js, Node.js, Express.js, and MongoDB.",
        "Integrated REST APIs, database schemas, and modular frontend components with Git/GitHub collaboration."
      ]
    },
    {
      role: "Software Development Intern",
      organization: "Cognifyz IT Solutions",
      period: "Apr 2026 – May 2026",
      location: "Remote",
      type: "Internship",
      bullets: [
        "Engineered four browser-based applications—Cyber Quiz Challenge, Pattern Generator Pro, TaskFlow Pro, and TempSync Pro—using HTML5, CSS3, and JavaScript.",
        "Implemented CRUD workflows, localStorage persistence, and responsive interfaces within a 30-day delivery cycle."
      ]
    },
    {
      role: "Web Development Intern",
      organization: "CodSoft",
      period: "Mar 2026 – Apr 2026",
      location: "Remote",
      type: "Internship",
      bullets: [
        "Developed interactive Calculator and To-Do List web applications with clean DOM manipulation and event handling.",
        "Applied responsive CSS layout patterns and structured Git-based version control."
      ]
    },
    {
      role: "Technology Intern",
      organization: "EduPhoenix Solutions",
      period: "Apr 2025 – Jun 2025",
      location: "Remote",
      type: "Internship",
      bullets: [
        "Contributed to full-stack software applications incorporating machine learning and computer vision modules.",
        "Supported frontend implementation, backend API integration, testing, and deployment workflows."
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering (AI & ML)",
      institution: "CHRIST (Deemed to be University), Kengeri Campus",
      period: "Jul 2023 – Apr 2027 (Expected)",
      location: "Bengaluru, Karnataka",
      score: "CGPA: 6.95 / 10.0 · Pre-final Year",
      highlights: [
        "Specialization in Artificial Intelligence, Machine Learning, Computer Vision, and Full-Stack Systems.",
        "Photographer & Event Documentation Volunteer at ASCII Club, CHRIST University."
      ]
    },
    {
      degree: "Intermediate (MPC — Mathematics, Physics, Chemistry)",
      institution: "Narayana Junior College (BIEAP)",
      period: "Jun 2021 – Apr 2023",
      location: "Anantapur, Andhra Pradesh",
      score: "Percentage: 80.5%",
      highlights: [
        "Strong quantitative foundation in calculus, linear algebra, probability, and physics."
      ]
    },
    {
      degree: "Class X (Secondary School Certificate)",
      institution: "Sri Chaitanya E.M. High School (BSEAP)",
      period: "Jun 2020 – Apr 2021",
      location: "Anantapur, Andhra Pradesh",
      score: "Score: 100%",
      highlights: [
        "Graduated with perfect academic distinction across all subjects."
      ]
    }
  ],

  research: [
    {
      featured: true,
      paperPageUrl: "research/air-2026-marl-traffic-control/index.html",
      orcidUrl: "https://orcid.org/0009-0001-6721-2855",
      role: "Co-author",
      doiStatus: "DOI pending Springer publication",
      badge: "Accepted (15 Apr 2026) · AIR 2026 (Springer LNNS)",
      title: "Multi-Agent Reinforcement Learning-Based Resilient Self-Healing Control for Dynamic Traffic Signal Networks",
      venue: "2nd International Conference on AI and Robotics (AIR 2026) · Nazarbayev University, Astana · Springer LNNS",
      period: "Jan 2026 – May 2026",
      summary: "Decentralized PPO Multi-Agent Reinforcement Learning framework combining queue-based drift detection and self-healing recovery across a 5-intersection SUMO urban network (co-authored with Deekshith Narayan Mudragiri, Shiju George, T. Arogya Keerthan Roy, and Dodla Jaswanth Reddy).",
      contributions: [
        "PPO without self-healing reduced average queue length by 4.25% (34.56 vs 36.09 vehicles) and waiting time by 1.10% (5,084.30s vs 5,141.06s) over fixed-time control across 3 independent SUMO runs.",
        "PPO with self-healing achieved a 3.46% queue reduction (34.85 vehicles) while quantifying the efficiency-vs-resilience trade-off (+1.94% waiting time).",
        "Contributed to decentralized PPO reward design, SUMO simulation benchmarking, methodology figures, and manuscript revisions."
      ],
      tags: ["MARL", "Decentralized PPO", "SUMO (5-Intersection)", "Self-Healing Control", "Springer LNNS"]
    },
    {
      featured: false,
      paperPageUrl: "research/sacscj-2026-waste-classification/index.html",
      orcidUrl: "https://orcid.org/0009-0001-6721-2855",
      role: "Presenter",
      doiStatus: "Conference presentation (SACSCJ 2026)",
      badge: "Presented · SACSCJ 2026",
      title: "Explainable CNN-Based Automated Waste Classification Benchmarking on TrashNet",
      venue: "South Asian Conference on Sustainability & Climate Justice (SACSCJ 2026)",
      period: "Jul 2026 – Sep 2026",
      summary: "Comparative evaluation of Baseline CNN, MobileNetV2, and EfficientNet-B0 on 2,527 TrashNet images supporting circular-economy automated waste sorting with Grad-CAM explainability.",
      contributions: [
        "Applied stratified 70:15:15 splitting and class-weighted training across six recyclable waste classes.",
        "EfficientNet-B0 achieved 79.90% test accuracy and 79.73% weighted F1-score while documenting accuracy-vs-efficiency trade-offs.",
        "Validated visual attribution quality via Grad-CAM heatmaps and presented findings at SACSCJ 2026."
      ],
      tags: ["Computer Vision", "EfficientNet-B0", "MobileNetV2", "Grad-CAM", "TrashNet"]
    }
  ],

  certifications: [
    {
      title: "Runner-Up — Innovex Storm Hackathon 2026",
      issuer: "SRMIST, Kattankulathur (Team Hackwhiz · via Unstop)",
      category: "Hackathon Award",
      group: "Hackathons",
      detail: "Secured 2nd place overall (April 2026) with Team Hackwhiz building an AI-enabled software prototype.",
      icon: "trophy"
    },
    {
      title: "Rank #46 — IPL Crunch '26 Data & ML Challenge",
      issuer: "Competitive Data Science (June 2026)",
      category: "ML Competition",
      group: "Codeathons & ML",
      detail: "Analyzed 289,673+ IPL ball-by-ball records across 18 seasons using Python, Pandas, EDA, and Random Forest.",
      icon: "target"
    },
    {
      title: "PromptWars Virtual GenAI Hackathon",
      issuer: "PromptWars Virtual (July 2026)",
      category: "GenAI Hackathon",
      group: "Hackathons",
      detail: "Submitted a verified Generative AI solution showcasing structured prompting and LLM workflows.",
      icon: "sparkles"
    },
    {
      title: "Bharatiya Antariksh Hackathon 2026",
      issuer: "Indian Space Research Organisation — ISRO (July 2026)",
      category: "National Hackathon",
      group: "Hackathons",
      detail: "Participant in ISRO's national space-tech innovation hackathon.",
      icon: "rocket"
    },
    {
      title: "Cognizant Technoverse Hackathon 2026",
      issuer: "Cognizant (Apr–May 2026)",
      category: "Corporate Hackathon",
      group: "Hackathons",
      detail: "Participant in Cognizant's multi-stage Technoverse Agent Builder & MVP hackathon program.",
      icon: "zap"
    },
    {
      title: "Anvil, Prompt War & Invariant Hackathons",
      issuer: "Scaler School of Technology",
      category: "Hackathons",
      group: "Hackathons",
      detail: "Participated across three technical build and generative AI hackathons hosted by Scaler School of Technology.",
      icon: "code"
    },
    {
      title: "HackerRank Competitive Coding Contests",
      issuer: "HackerRank",
      category: "Codeathon",
      group: "Codeathons & ML",
      detail: "Regular participant in timed algorithmic problem-solving and data structures coding challenges.",
      icon: "terminal"
    },
    {
      title: "Cisco Networking, Cybersecurity & Data Science",
      issuer: "Cisco Networking Academy",
      category: "Certification",
      group: "Certifications",
      detail: "CCNA: Introduction to Networks; Switching, Routing & Wireless Essentials; Introduction to Cybersecurity; Introduction to Data Science.",
      icon: "shield"
    },
    {
      title: "Cloud Foundations (AWS & Google Cloud)",
      issuer: "AWS Academy & Google Cloud Skills Boost",
      category: "Certification",
      group: "Certifications",
      detail: "AWS Academy Graduate – Cloud Foundations alongside hands-on Google Cloud Skills Boost training.",
      icon: "cloud"
    },
    {
      title: "Deloitte Australia Data Analytics Simulation",
      issuer: "Deloitte · Forage",
      category: "Simulation",
      group: "Certifications",
      detail: "Completed industry data analysis, forensic technology, and structured client reporting tasks.",
      icon: "bar-chart"
    },
    {
      title: "E&ICT Academy MNIT Jaipur (AOT-2026)",
      issuer: "E&ICT Academy, MNIT Jaipur (2026)",
      category: "Training",
      group: "Certifications",
      detail: "Completed specialized technical training program AOT-2026.",
      icon: "award"
    },
    {
      title: "IBM AI Fundamentals & IISc GenAI Workshop",
      issuer: "IBM SkillsBuild · IISc Bengaluru · Simplilearn",
      category: "Certification & Workshop",
      group: "Certifications",
      detail: "IBM AI Fundamentals, Machine Learning Using Python (Simplilearn), IBM Dev Day, and GenAI/ML Workshop at IISc Bengaluru.",
      icon: "cpu"
    },
    {
      title: "MongoDB University & Red Hat Academy",
      issuer: "MongoDB University & Red Hat Academy",
      category: "Certification",
      group: "Certifications",
      detail: "MongoDB CRUD Operations, Aggregation, Atlas Search, and Indexing plus Red Hat Academy Linux training.",
      icon: "database"
    },
    {
      title: "Blockchain Foundation & Campus Leadership",
      issuer: "Infosys Springboard · ASCII Club (CHRIST University)",
      category: "Training & Activity",
      group: "Certifications",
      detail: "Blockchain Technology Foundation (Infosys Springboard), ASCII Club Photography Volunteer (Jun 2025), and inter-college Chess competitions.",
      icon: "award"
    }
  ]
};

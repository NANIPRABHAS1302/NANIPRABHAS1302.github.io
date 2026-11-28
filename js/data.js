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
    resumePath: "assets/resume.pdf",
    links: {
      github: "https://github.com/NANIPRABHAS1302",
      linkedin: "https://www.linkedin.com/in/lakshmi-narasimha-reddy-104972282/",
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
      "I am a pre-final year B.Tech Computer Science & Engineering (AI & ML) student at CHRIST (Deemed to be University), Bengaluru (graduating April 2027). My work sits at the intersection of intelligent machine learning systems, scalable full-stack software engineering, and reproducible academic research.",
      "From co-authoring an accepted Springer LNNS conference paper on decentralized Multi-Agent Reinforcement Learning (MARL) for adaptive traffic control to building self-healing LLM agent reliability frameworks (TraceRecover), explainable computer vision models, and production React/FastAPI/MERN platforms, I enjoy turning complex problem statements into measurable, deployable systems."
    ],
    highlights: [
      "AIR 2026 (Springer LNNS) Accepted Research Contributor",
      "Runner-Up at Innovex Storm Hackathon 2026 & Rank #46 in IPL Crunch '26",
      "Built 6+ end-to-end AI/ML, Full-Stack & Data Intelligence systems"
    ],
    stats: [
      { value: 6, suffix: "+", label: "Technical Projects", icon: "code" },
      { value: 2, suffix: "", label: "Research Papers", icon: "book" },
      { value: 4, suffix: "", label: "Internships", icon: "briefcase" },
      { value: 10, suffix: "+", label: "Certs & Honors", icon: "award" }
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
      title: "TraceRecover",
      tagline: "Self-healing, evidence-grounded reliability framework for tool-augmented LLM agents.",
      categories: ["AI-ML", "Research"],
      accent: "indigo",
      badge: "LLM Reliability",
      tags: ["Python", "ReAct Agents", "JSONL Tracing", "Failure Injection", "CLI"],
      githubUrl: "https://github.com/NANIPRABHAS1302/TraceRecover",
      liveUrl: "",
      problem: "Tool-augmented LLM agents frequently fail silently or hallucinate when external tools return timeouts, malformed outputs, empty payloads, or bad arguments.",
      approach: "Designed a closed-loop Plan -> Execute -> Recover -> Verify -> Decide execution lifecycle with configurable fault injection to systematically stress-test and recover agent runs.",
      architecture: "Modular Python runtime separating planner/executor loops, structured JSONL execution trace logging, deterministic failure-localization hooks, and evidence-grounded verification before final decisions.",
      tools: ["Python", "ReAct Agents", "JSONL Execution Tracing", "Configurable Failure Injection", "CLI Test Harness"],
      results: [
        "Implemented configurable injection for timeout, wrong-output, empty-result, and bad-argument failure modes.",
        "Captured granular trace metadata across every Plan-Execute-Recover-Verify-Decide transition.",
        "Enabled repeatable CLI-based reliability benchmarking for tool-calling agents."
      ]
    },
    {
      id: "superr-selector-s2",
      title: "SupeRR Selector Season 2",
      tagline: "Bayesian pressure-impact cricket analytics engine evaluating 193,988 IPL & T20I deliveries.",
      categories: ["AI-ML", "Hackathons"],
      accent: "blue",
      badge: "Sports Analytics",
      tags: ["Python", "Bayesian Modeling", "Pandas", "NumPy", "Pressure Index"],
      githubUrl: "https://github.com/NANIPRABHAS1302/superr-selector-s2",
      liveUrl: "",
      problem: "Traditional cricket averages treat every run or wicket equally, ignoring match leverage, chase tension, and phase-specific pressure contexts.",
      approach: "Engineered a ball-by-ball Bayesian pressure-impact analytics pipeline computing continuous Pressure Index metrics and shrinkage-stabilized player impact scores.",
      architecture: "Multi-stage ETL and statistical modeling pipeline ingesting 193,988 IPL & T20I deliveries, normalizing match-state priors, and scoring situational batter/bowler impact.",
      tools: ["Python", "Pandas", "NumPy", "Bayesian Shrinkage", "Statistical Modeling"],
      results: [
        "Processed and evaluated 193,988 IPL & T20I deliveries at ball-by-ball granularity.",
        "Built a continuous match Pressure Index separating high-leverage performers from flat-track volume.",
        "Extended insights from IPL Crunch '26 analytics (Rank #46 across 289,673+ historical deliveries)."
      ]
    },
    {
      id: "medical-equipment-failure",
      title: "Medical Equipment Failure Predictor",
      tagline: "Explainable AI decision-support prototype with Flask APIs & live JS monitoring dashboard.",
      categories: ["AI-ML", "Web", "Hackathons"],
      accent: "teal",
      badge: "Healthcare XAI",
      tags: ["Python", "Flask", "Scikit-learn", "Explainable AI", "JavaScript"],
      githubUrl: "https://github.com/NANIPRABHAS1302/medical-equipment-failure",
      liveUrl: "",
      problem: "Unplanned biomedical equipment downtime compromises clinical readiness and drives high emergency maintenance costs in hospital operations.",
      approach: "Trained predictive failure-classification models over operational telemetry and paired predictions with transparent feature-level risk explanations.",
      architecture: "Flask REST API serving ML inference and explainability weights to a responsive live JavaScript telemetry & alert dashboard.",
      tools: ["Python", "Flask", "Scikit-learn", "Explainable AI", "HTML5/CSS3/JS"],
      results: [
        "Delivered real-time risk scoring and failure probability breakdowns via Flask endpoints.",
        "Surfaced interpretable feature drivers in a live browser monitoring dashboard for technicians.",
        "Streamlined preventive maintenance triage through structured risk thresholds."
      ]
    },
    {
      id: "urbanshield-ai",
      title: "UrbanShield AI",
      tagline: "Predictive urban safety & risk-aware safe-routing platform for Bengaluru.",
      categories: ["AI-ML", "Web", "Hackathons"],
      accent: "emerald",
      badge: "Safe Routing",
      tags: ["FastAPI", "React", "NetworkX", "Leaflet.js", "SQLite", "MCDA"],
      githubUrl: "https://github.com/NANIPRABHAS1302?tab=repositories",
      liveUrl: "",
      problem: "Standard navigation apps optimize strictly for shortest travel time, overlooking nighttime lighting, crime density, crowd dynamics, and danger zones.",
      approach: "Built an explainable Multi-Criteria Decision Analysis (MCDA) risk engine layered onto Bengaluru road graphs to compute Safest, Balanced, and Fastest routes.",
      architecture: "FastAPI backend with SQLAlchemy/SQLite, JWT/Bcrypt auth, NetworkX Dijkstra pathfinding, geofencing & deviation detection, paired with a React + Leaflet.js map frontend.",
      tools: ["Python", "FastAPI", "React", "NetworkX", "Leaflet.js", "SQLite", "JWT"],
      results: [
        "Integrated multi-factor crime, lighting, crowd, traffic, and emergency-service layers into route weights.",
        "Implemented Safest, Fastest, and Balanced Dijkstra routing with live route-deviation alerts.",
        "Validated end-to-end reliability with 15/15 automated tests passing and a clean production frontend build."
      ]
    },
    {
      id: "glucotwin-ai",
      title: "GlucoTwin AI",
      tagline: "Predictive glucose digital twin prototype forecasting 60 & 120-min horizons.",
      categories: ["AI-ML", "Research"],
      accent: "violet",
      badge: "Digital Twin",
      tags: ["LightGBM", "PyTorch", "Streamlit", "Time-Series", "CGM"],
      githubUrl: "https://github.com/NANIPRABHAS1302?tab=repositories",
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
      title: "Explainable Waste Classification CNN",
      tagline: "Benchmarking Baseline CNN vs MobileNetV2 vs EfficientNet-B0 with Grad-CAM on TrashNet.",
      categories: ["AI-ML", "Research"],
      accent: "amber",
      badge: "79.90% Acc · Grad-CAM",
      tags: ["TensorFlow", "Keras", "EfficientNet-B0", "MobileNetV2", "Grad-CAM"],
      githubUrl: "https://github.com/NANIPRABHAS1302?tab=repositories",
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
      badge: "Accepted · AIR 2026 (Springer LNNS)",
      title: "Multi-Agent Reinforcement Learning-Based Resilient Self-Healing Control for Dynamic Traffic Signal Networks",
      venue: "2nd International Conference on AI and Robotics (AIR 2026) · Springer Lecture Notes in Networks and Systems (LNNS)",
      period: "Jan 2026 – Jun 2026",
      summary: "Proposes a decentralized Proximal Policy Optimization (PPO) Multi-Agent Reinforcement Learning architecture enabling urban traffic intersections to coordinate adaptively and self-heal under dynamic traffic surges and signal disruptions.",
      contributions: [
        "Designed decentralized PPO agent coordination policies eliminating single-point-of-failure bottlenecks.",
        "Benchmarked adaptive signal timing and post-disruption recovery across realistic SUMO urban road network simulations.",
        "Contributed to methodology, experimental figures, and peer-review revisions for Springer LNNS publication."
      ],
      tags: ["MARL", "PPO", "SUMO Simulation", "Self-Healing Control", "Springer LNNS"]
    },
    {
      featured: false,
      badge: "Conference Research · SACSCJ 2026",
      title: "Explainable CNN-Based Automated Waste Classification Benchmarking on TrashNet",
      venue: "South Asian Conference on Sustainability & Climate Justice (SACSCJ 2026)",
      period: "Jul 2026 – Sep 2026",
      summary: "Systematic benchmark of Baseline CNN, MobileNetV2, and EfficientNet-B0 on 2,527 TrashNet images supporting circular-economy waste sorting with Grad-CAM interpretability.",
      contributions: [
        "Applied stratified 70:15:15 splitting and class-weighted training across six recyclable waste categories.",
        "Achieved 79.90% test accuracy and 79.73% weighted F1-score with EfficientNet-B0 while quantifying edge-efficiency trade-offs.",
        "Validated visual attribution quality using Grad-CAM overlays and presented findings at SACSCJ 2026."
      ],
      tags: ["Computer Vision", "EfficientNet-B0", "MobileNetV2", "Grad-CAM", "TrashNet"]
    }
  ],

  certifications: [
    {
      title: "Cisco Networking & Cybersecurity",
      issuer: "Cisco Networking Academy (CCNA)",
      category: "Certification",
      detail: "CCNA: Introduction to Networks; Switching, Routing & Wireless Essentials & Cybersecurity foundations.",
      icon: "shield"
    },
    {
      title: "Cloud Certifications (AWS & GCP)",
      issuer: "AWS Academy & Google Cloud",
      category: "Certification",
      detail: "AWS Academy Graduate – Cloud Foundations & Google Cloud Skills Boost.",
      icon: "cloud"
    },
    {
      title: "Deloitte Australia Data Analytics Simulation",
      issuer: "Deloitte · Forage",
      category: "Simulation",
      detail: "Completed industry data analysis, forensic technology, and client insight reporting tasks.",
      icon: "bar-chart"
    },
    {
      title: "E&ICT Academy MNIT Jaipur (AOT-2026)",
      issuer: "E&ICT Academy, MNIT Jaipur",
      category: "Training",
      detail: "Specialized academic training & certification program (AOT-2026).",
      icon: "award"
    },
    {
      title: "PromptWars GenAI Hackathon",
      issuer: "PromptWars Virtual",
      category: "Hackathon",
      detail: "Submitted a verified Generative AI solution demonstrating structured prompt engineering & LLM workflows.",
      icon: "sparkles"
    },
    {
      title: "ISRO Bharatiya Antariksh Hackathon 2026",
      issuer: "ISRO",
      category: "Hackathon",
      detail: "National space-tech innovation participant solving Earth-observation and AI engineering challenges.",
      icon: "rocket"
    },
    {
      title: "Runner-Up — Innovex Storm Hackathon 2026",
      issuer: "SRM University",
      category: "Award",
      detail: "Secured 2nd place overall building and pitching an end-to-end AI-enabled software prototype.",
      icon: "trophy"
    },
    {
      title: "Rank #46 — IPL Crunch '26 Data & ML Challenge",
      issuer: "Competitive Data Science",
      category: "Award",
      detail: "Analyzed 289,673+ ball-by-ball records across 18 seasons using Python, Pandas, EDA, and Random Forest.",
      icon: "target"
    },
    {
      title: "AI Fundamentals & IISc GenAI Workshop",
      issuer: "IBM & IISc Bengaluru",
      category: "Training",
      detail: "IBM AI Fundamentals credential alongside hands-on Generative AI & ML Workshop at IISc Bengaluru.",
      icon: "cpu"
    },
    {
      title: "Red Hat Academy & MongoDB Training",
      issuer: "Red Hat & MongoDB",
      category: "Certification",
      detail: "Linux system administration fundamentals and NoSQL database technology training.",
      icon: "database"
    }
  ]
};

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  stack: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "cetsarthi",
    title: "CETSarthi - MHT-CET College Analyzer",
    description: "Evidence-driven admission recommendation platform for MHT-CET engineering students, built on official CAP cutoffs, fee approvals and accreditation records. Every figure is sourced; unavailable data is shown as unknown instead of being fabricated.",
    stack: ["Python", "FastAPI", "Decision Engine"],
    features: [
      "Rank-to-college matching from official CAP cutoff data",
      "Evidence-sourced fee and accreditation records",
      "Unknown > Incorrect data policy (never fabricates figures)"
    ],
    githubUrl: "https://github.com/vijaybarhate/mhtcet-college-analyzer"
  },
  {
    id: "urbanpulse",
    title: "UrbanPulse AI - Civic Complaint Triage",
    description: "Pilot-ready civic infrastructure complaint triage system that classifies, routes, escalates and tracks municipal issues using an 8-agent LangGraph pipeline plus a 2-agent verification graph.",
    stack: ["Python", "LangGraph", "Multi-Agent AI"],
    features: [
      "8-agent triage pipeline",
      "2-agent verification graph",
      "Real-time complaint tracking"
    ],
    githubUrl: "https://github.com/vijaybarhate/urbanpulse"
  },
  {
    id: "student-utility-hub",
    title: "Student Utility Hub",
    description: "Premium, distraction-free suite of academic calculators for Indian college students, featuring attendance tracking, SGPA/CGPA projection, ATKT eligibility audits, and theory passing calculators.",
    longDescription: "Architected a local-first academic platform tailored to Indian university guidelines (SPPU, Mumbai University, VTU, etc.). Designed specialized ATKT promotion safety checks, dynamic 75% attendance bunk planners, and exam-passing estimators. Integrated offline PWA capabilities, rich SEO markup, and Cloudflare Pages CI/CD.",
    stack: ["Astro", "React", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
    features: [
      "Attendance & Bunk Tracking System",
      "SGPA / CGPA Target Projection",
      "MU/SPPU ATKT Eligibility Engine",
      "Theory Pass Marks Estimator",
      "Local-First Privacy Architecture",
      "Offline PWA Support & Cache API"
    ],
    githubUrl: "https://github.com/vijaybarhate/student-utility-hub",
    liveUrl: "https://student-utility-hub-e7l.pages.dev"
  },
  {
    id: "sonivio",
    title: "SONIVIO Music Streaming Platform",
    description: "Premium music streaming platform built with Astro Islands architecture, Zustand state management, and a secure YouTube API proxy supporting persistent playback, playlists, favorites, and listening history.",
    longDescription: "Architected a premium music streaming platform utilizing Astro Islands (partial hydration) and View Transitions to ensure continuous, persistent audio playback during page navigation. Designed a secure serverless API proxy on Cloudflare Pages to query YouTube Data API v3 without exposing developer keys, and built decoupled Zustand global stores with virtual list scrolling.",
    stack: ["Astro", "React", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion"],
    features: [
      "Astro Islands & SSR Mode",
      "Continuous Playback System",
      "Secure Serverless API Proxy",
      "Decoupled Zustand Architecture",
      "Virtual List Scrolling (60FPS)",
      "Time-Based Dynamic Greetings"
    ],
    githubUrl: "https://github.com/vijaybarhate/SONIVIO-Music-Player",
    liveUrl: "https://vijaybarhate.github.io/SONIVIO-Music-Player/"
  },
  {
    id: "traffic-control",
    title: "AI-Powered Traffic Control Dashboard",
    description: "Real-time glassmorphic traffic management dashboard and AI control system with multi-threaded Python Flask backend and optional OpenCV vehicle detection.",
    longDescription: "Engineered a cyber-dark, glassmorphic React dashboard displaying live vehicle tracking and traffic control status. Powered by a multi-threaded Python Flask backend coordinating an automated AI signal controller, with built-in OpenCV detection pipeline and high-fidelity simulated fallback mode for offline previewing.",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Flask", "Python", "OpenCV", "shadcn/ui"],
    features: [
      "Real-Time Vehicle Count Tracking",
      "Automated Signal Optimization (AI Mode)",
      "Interactive Manual Override Panel",
      "Multi-Threaded Flask Backend API",
      "Optional OpenCV Computer Vision Pipeline",
      "Robust Simulated Fallback Mode",
      "Cyber-Dark Glassmorphic UI Aesthetics"
    ],
    githubUrl: "https://github.com/vijaybarhate/Smart-Traffic-Control-Dashboard"
  },
  {
    id: "valorant-tweaks",
    title: "Valorant Extreme Laptop Optimizer",
    description: "Deep systems performance tuning and automation scripts for Intel hybrid CPUs and NVIDIA GPUs on Windows, maximizing FPS and eliminating frame stuttering.",
    longDescription: "Developed a comprehensive Windows performance optimization framework tailored for hybrid-core gaming laptops (Lenovo LOQ). Features custom PowerShell automation scripts executing 30+ kernel, network socket (Nagle's algorithm), thread scheduling, and DPC latency adjustments, alongside detailed manual BIOS and GPU driver optimization steps.",
    stack: ["PowerShell", "Batch Scripting", "Windows Registry", "System Internals"],
    features: [
      "P-Core CPU Affinity Mask Binds",
      "MMCSS Responsiveness Prioritization",
      "Nagle's Algorithm Socket Overrides",
      "DPC Latency Minimization (MSI Mode)",
      "Service Stripping & Telemetry Auditing",
      "Ultimate Performance Power BCD Binds",
      "Automatic and Manual Optimization Layouts"
    ],
    githubUrl: "https://github.com/vijaybarhate/Valorant-Extreme-LOQ"
  },
  {
    id: "result-analyzer",
    title: "Student Result Analyzer",
    description: "Python-based academic data analysis suite that automatically generates realistic student records and produces publication-ready visualization charts and reports.",
    longDescription: "Developed a Python data analysis pipeline utilizing Pandas to process multi-subject academic records. Integrates Matplotlib and Seaborn to automatically generate grade distributions, pass/fail ratios, and performance metrics, exporting them as high-quality PNG reports.",
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    features: [
      "Synthetic Dataset Generator",
      "Statistical Analysis Engine",
      "Multi-Chart Visual Report (PNG)",
      "Academic Performance Tracking",
      "Grade Distribution Analysis",
      "CLI Report Automation"
    ],
    githubUrl: "https://github.com/vijaybarhate/Student-Result-Analyzer"
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker CLI",
    description: "Command-line expense management application built with Python and MySQL, featuring paginated data grids, monthly budget threshold alerts, and CSV exports.",
    longDescription: "Engineered a terminal financial tracker using Python and a persistent MySQL database. Features a robust CRUD workflow, custom SQL JOIN queries for category-wise breakdowns, paginated tabulate layouts, budget threshold warnings, and automated CSV backups.",
    stack: ["Python", "MySQL", "Tabulate", "Dotenv"],
    features: [
      "Full CRUD Transaction Operations",
      "Paginated Terminal Output",
      "Monthly Budget Alert System",
      "Category & Date Range Filtering",
      "Automated CSV Export Engine",
      "Optimized Relational Queries"
    ],
    githubUrl: "https://github.com/vijaybarhate/Expense-Tracker-SQL"
  },
  {
    id: "fee-management",
    title: "School Fee Management System",
    description: "School fee administration CLI engine built with Python and MySQL that manages student enrollment and logs month-based payment transactions.",
    longDescription: "Developed a command-line administration system managing student profile records and financial transactions. Utilizes Python and MySQL to handle normalized database tables, advanced multi-criteria searches, payment duplicate checks, and structured tabulated reports.",
    stack: ["Python", "MySQL", "Tabulate", "Pyfiglet"],
    features: [
      "Multi-Criteria Student Search",
      "Normalized Database Transactions",
      "Payment Duplicate Prevention",
      "Month-Based Fee Tracking",
      "Input Validation & Safety Prompts",
      "Tabulated Administration Console"
    ],
    githubUrl: "https://github.com/vijaybarhate/School-Fee-Management"
  }
];

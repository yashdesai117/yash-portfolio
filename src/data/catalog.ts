import type { CatalogItem, ViewerProfileId } from "@/types/catalog";

export const PROJECTS: CatalogItem[] = [
  {
    slug: "unified-kpi-dashboard",
    kind: "project",
    eyebrow: "PROJECT",
    title: "Unified KPI Dashboard",
    organization: "ShopDeck",
    period: "2026",
    shortSummary:
      "Floor-wide KPI & benchmarking engine replacing 15–20 daily Google Sheets across 150 D2C brands.",
    hoverImpact: "Replaced 15–20 daily Google Sheets",
    categories: ["Dashboards", "Growth & P&L", "AI & SaaS"],
    visibility: "private",
    posterImage: "/images/posters/unified-kpi-dashboard.jpg",
    accentHex: "#10B981",
    role: "Growth Manager & Solo Builder",
    location: "ShopDeck · Internal Tool",
    problem:
      "Managing 150 D2C brands required juggling 15–20 fragmented daily Google Sheets for P&L, creative fatigue, RTO spikes, and task compliance — slowing decisions and hiding unit-economics leaks.",
    approach:
      "Architected a unified Next.js + Supabase telemetry platform with 30+ focused operational modules, automated Apps Script pipelines, vector-based product/category matching (pgvector + Python embeddings), and role-scoped views for growth managers and executives.",
    outcome:
      "Became the single source of truth across the floor, eliminating 15–20 daily sheets, surfacing weekly loss-makers faster, and enabling consistent 3.5–4x weekly ROAS reviews across Rs. 45L/mo spend.",
    kpis: [
      { value: "150", label: "D2C Brands", detail: "Tracked on one floor-wide hub" },
      { value: "~40", label: "Turned Profitable", detail: "Via unit P&L optimization" },
      { value: "3.5–4x", label: "Weekly ROAS", detail: "Across Rs. 45L/mo ad spend" },
      { value: "15–20", label: "Sheets Replaced", detail: "Eliminated daily manual ops" },
    ],
    episodes: [
      {
        number: "01",
        title: "Daily P&L & Unit Economics",
        summary:
          "Automated CM1/CM2 rollups, COGS calculator, and SG/GMV pacing across assigned brand portfolios.",
        tag: "Core Module",
      },
      {
        number: "02",
        title: "Creative & Campaign Benchmarking",
        summary:
          "Category-normalized creative hit rates, audience performance, and paused/low-fund campaign alerts.",
        tag: "Ad Ops",
      },
      {
        number: "03",
        title: "RTO Diagnostics & Loss Audits",
        summary:
          "Weekly unit-economics root-cause workflows spotting logistics leaks and bucket-health degradation.",
        tag: "Profitability",
      },
      {
        number: "04",
        title: "Team Ops & Task Compliance",
        summary:
          "Live escalation queues, key-account tracking, retention windows, and pod SLA compliance boards.",
        tag: "Leadership",
      },
    ],
    architectureFlow: [
      { label: "Data Sources", sublabel: "Ad, P&L & Sheet Feeds" },
      { label: "Sync & Embeddings", sublabel: "Python · pgvector · Apps Script" },
      { label: "Unified Dashboard", sublabel: "Next.js · Supabase · 30+ Views" },
      { label: "Daily Decisions", sublabel: "Loss Audits & ROAS Fixes", highlight: true },
    ],
    stack: ["Next.js", "React 19", "Supabase", "pgvector", "Python", "Apps Script", "Meta Ads"],
  },
  {
    slug: "full-pnl-engine",
    kind: "project",
    eyebrow: "PROJECT",
    title: "Full-P&L Engine",
    organization: "ShopDeck",
    period: "2026",
    shortSummary:
      "Deterministic P&L tree, Monte Carlo simulator & RTO nowcaster with strict code guardrails.",
    hoverImpact: "1,000-iter Monte Carlo profit solver",
    categories: ["Growth & P&L", "AI & SaaS", "Dashboards"],
    visibility: "private",
    posterImage: "/images/posters/full-pnl-engine.jpg",
    accentHex: "#F59E0B",
    role: "Creator & Strategy Architect",
    location: "ShopDeck · Confidential R&D",
    problem:
      "Growth teams often rely on gut feel or unconstrained AI suggestions when choosing between cutting CAC, fixing RTO, or repricing COGS — risking destructive margin moves.",
    approach:
      "Designed a 4-layer math-first Python engine: deterministic P&L tree with an analytical break-even solver, Layer-2 code guardrails, a 1,000-iteration Monte Carlo What-If simulator, Hierarchical Empirical Bayes uplift tables, a NumPy visual product-twin engine, and a Day-5 RTO nowcaster.",
    outcome:
      "Ranks constrained action packages by probability of exceeding net-margin targets — keeping every strategic recommendation auditable, grounded in historical lift, and free of LLM hallucinations.",
    kpis: [
      { value: "4", label: "Engine Layers", detail: "Data → Guardrails → Uplift → Opt." },
      { value: "1,000×", label: "Monte Carlo Runs", detail: "Interactive What-If simulation" },
      { value: "0 LLM", label: "Action Normalizer", detail: "Deterministic CRM classification" },
      { value: "Top 3", label: "Action Packages", detail: "Ranked by profit probability" },
    ],
    episodes: [
      {
        number: "01",
        title: "Deterministic P&L Tree & Guardrails",
        summary: "Analytical break-even solver paired with hard business-logic guardrails and What-If console.",
        tag: "Phase 1",
      },
      {
        number: "02",
        title: "Empirical Bayes Uplift Engine",
        summary: "Zero-LLM action normalizer building an intervention panel with hierarchical lift shrinkage.",
        tag: "Phase 2",
      },
      {
        number: "03",
        title: "Visual Twins & RTO Nowcaster",
        summary: "Pure-NumPy product-twin similarity matching and early Day-5 RTO risk estimation.",
        tag: "Phase 3",
      },
      {
        number: "04",
        title: "Constrained Portfolio Optimizer",
        summary: "Chained funnel uplift engine ranking the top 3 feasible action packages per brand.",
        tag: "Phase 4",
      },
    ],
    architectureFlow: [
      { label: "Sanitized Exports", sublabel: "Funnel & P&L Data" },
      { label: "Deterministic Tree", sublabel: "Guardrails & Break-Even" },
      { label: "Bayes + Nowcaster", sublabel: "Visual Twins & RTO Risk" },
      { label: "Top-3 Playbooks", sublabel: "P(Net Profit > 5%)", highlight: true },
    ],
    stack: ["Python", "NumPy", "Empirical Bayes", "Monte Carlo", "Neon Postgres", "pgvector"],
  },
  {
    slug: "jobpilot-saas",
    kind: "project",
    eyebrow: "PROJECT",
    title: "JobPilot SaaS",
    organization: "Independent SaaS",
    period: "2026",
    shortSummary:
      "Multi-tenant AI job discovery, XeLaTeX 1-page CV tailoring, Chrome extension & Electron companion.",
    hoverImpact: "Web + Chrome MV3 + Desktop app",
    categories: ["AI & SaaS", "Automation"],
    visibility: "private",
    posterImage: "/images/posters/jobpilot-saas.jpg",
    accentHex: "#2563EB",
    role: "Founder & Full-Stack Builder",
    problem:
      "Job hunting across portals is repetitive, slow, and prone to generic resumes — while naive automation breaks easily or risks account safety.",
    approach:
      "Engineered a multi-tenant monorepo combining Next.js 15 + Clerk + Drizzle with forced Postgres Row-Level Security across 13 tenant tables, serverless XeLaTeX 1-page CV tailoring, per-user Gmail OAuth2 outreach, a Chrome MV3 autofill extension (user always clicks Submit), and an Electron desktop companion with self-healing selector playbooks.",
    outcome:
      "Shipped public Windows & macOS desktop installers via GitHub Releases, automated tenant-isolation tests, and DPDP-compliant cascading account deletion.",
    kpis: [
      { value: "13", label: "RLS Tenant Tables", detail: "Strict multi-tenant isolation" },
      { value: "3", label: "Client Surfaces", detail: "Web, Chrome MV3 & Electron" },
      { value: "1-Page", label: "XeLaTeX CV", detail: "Dynamic per-JD tailoring" },
      { value: "v1 → v2", label: "Shipped Releases", detail: "Windows & macOS installers" },
    ],
    episodes: [
      {
        number: "01",
        title: "Multi-Tenant Web & RLS Database",
        summary: "Next.js 15 + Clerk auth + usage ledger + durable Postgres command queue with automated isolation tests.",
        tag: "packages/db & web",
      },
      {
        number: "02",
        title: "Tailored XeLaTeX CV & Outreach",
        summary: "Serverless LLM drafting + 1-page PDF resume tailoring + per-user Gmail OAuth2 referral flows.",
        tag: "AI Engine",
      },
      {
        number: "03",
        title: "Chrome MV3 Apply Sprint Extension",
        summary: "1-click rescue autofill keeping humans strictly in control of final submissions.",
        tag: "Extension",
      },
      {
        number: "04",
        title: "Electron Desktop Companion",
        summary: "Runs on residential IP with isolated Chrome profiles, safety guardrails, and Safe Copilot toggle.",
        tag: "Desktop",
      },
    ],
    architectureFlow: [
      { label: "Job Discovery", sublabel: "Canonical Shared Catalog" },
      { label: "AI + XeLaTeX", sublabel: "1-Page Tailored CV" },
      { label: "RLS Queue", sublabel: "Drizzle · Clerk · OAuth2" },
      { label: "Safe Apply", sublabel: "MV3 + Electron Companion", highlight: true },
    ],
    stack: ["Next.js 15", "Clerk", "Drizzle", "Postgres RLS", "Electron", "Chrome MV3", "XeLaTeX"],
    links: [
      {
        label: "Desktop Releases",
        href: "https://github.com/yashdesai117/jobpilot-releases",
        kind: "releases",
      },
    ],
  },
  {
    slug: "creative-engine",
    kind: "project",
    eyebrow: "PROJECT",
    title: "Creative Engine",
    organization: "Open Source · Ad Tech",
    period: "2026",
    shortSummary:
      "Strategic brief & prompt engine turning product URLs into high-converting Meta ad concepts.",
    hoverImpact: "URL → Static & video Meta briefs",
    categories: ["Growth & P&L", "AI & SaaS"],
    visibility: "public",
    posterImage: "/images/posters/creative-engine.jpg",
    accentHex: "#E50914",
    role: "Creator & Strategy Lead",
    problem:
      "Generic AI ad copy ignores hook psychology, Meta auction mechanics, and visual direction — producing creatives that burn budget without stopping the scroll.",
    approach:
      "Codified deep creative-strategy playbooks (hook strategy, angle directions, Meta algorithm heuristics) into a Next.js 15 + FastAPI + Claude/LangChain + Supabase (pgvector) workflow that transforms product URLs and brand assets into production-ready static and video briefs.",
    outcome:
      "Publicly documented repo with structured strategy playbooks and a modern Framer Motion workspace bridging growth strategy and creative execution.",
    kpis: [
      { value: "4", label: "Strategy Playbooks", detail: "Hooks, Meta algo & brand rules" },
      { value: "2", label: "Output Formats", detail: "Static image & video briefs" },
      { value: "Public", label: "Open Repository", detail: "Available on GitHub" },
      { value: "Next 15", label: "Full-Stack App", detail: "FastAPI + pgvector backend" },
    ],
    architectureFlow: [
      { label: "Product URL", sublabel: "Assets & Angle Direction" },
      { label: "Strategy RAG", sublabel: "Hook & Meta Algo Playbooks" },
      { label: "Brief Generator", sublabel: "FastAPI · Claude · LangChain" },
      { label: "Ad Concepts", sublabel: "Static & Video Prompts", highlight: true },
    ],
    stack: ["Next.js 15", "Framer Motion", "Zustand", "FastAPI", "LangChain", "Supabase pgvector"],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/yashdesai117/creative-engine",
        kind: "github",
      },
    ],
  },
  {
    slug: "meta-asset-portal",
    kind: "project",
    eyebrow: "PROJECT",
    title: "Meta Asset Portal",
    organization: "ShopDeck",
    period: "2026",
    shortSummary:
      "Automated Meta Business Page, Ad Account & Catalogue assignment portal with live SSE logs.",
    hoverImpact: "Automated multi-asset Meta onboarding",
    categories: ["Automation", "Growth & P&L", "Dashboards"],
    visibility: "private",
    posterImage: "/images/posters/meta-asset-portal.jpg",
    accentHex: "#6366F1",
    role: "Creator & Automation Builder",
    problem:
      "Manually granting employees access to Facebook Pages, Ad Accounts, and Catalogues across dozens of sellers was slow, error-prone, and a daily ops bottleneck.",
    approach:
      "Built a split-stack internal portal: Next.js frontend on Vercel, containerized Express + Playwright worker on Render with a persistent session volume, Server-Sent Events (SSE) for real-time step logging, and a Google Apps Script lookup bridge.",
    outcome:
      "Turned repetitive manual Business Manager clicks into a 1-click self-serve lookup and streamed execution workflow with clear status visibility.",
    kpis: [
      { value: "3", label: "Asset Types", detail: "Page, Ad Account & Catalogue" },
      { value: "SSE", label: "Live Streaming", detail: "Real-time execution logs" },
      { value: "Docker", label: "Playwright Worker", detail: "Persistent authenticated profile" },
      { value: "1-Click", label: "Seller Lookup", detail: "Google Apps Script bridge" },
    ],
    architectureFlow: [
      { label: "Seller ID Lookup", sublabel: "Apps Script → Sheet" },
      { label: "Next.js Portal", sublabel: "Asset Card & Email Input" },
      { label: "Express + Docker", sublabel: "Playwright Persistent Flow" },
      { label: "Live SSE Logs", sublabel: "Confirmed Access Grant", highlight: true },
    ],
    stack: ["Next.js", "Express", "Playwright", "Docker", "SSE", "Apps Script"],
  },
  {
    slug: "deckly",
    kind: "project",
    eyebrow: "PROJECT",
    title: "Deckly AI PPT",
    organization: "Independent Build",
    period: "2026",
    shortSummary:
      "AI presentation generator governed by a strict design constitution & slide-intent taxonomy.",
    hoverImpact: "Human-grade slide layout taxonomy",
    categories: ["AI & SaaS", "Brand & Strategy"],
    visibility: "private",
    posterImage: "/images/posters/deckly.jpg",
    accentHex: "#94A3B8",
    role: "Product Architect & Builder",
    problem:
      "Most AI deck tools produce generic, over-decorated slides that fail corporate clarity and brand consistency standards.",
    approach:
      "Authored a living Brand & Design Constitution defining slide-intent classification rules, layout blocks per intent, adaptive template tokens, and an AI component registry powering a Next.js + GenAI presentation builder.",
    outcome:
      "Established a disciplined design-system-first architecture that separates narrative intent from layout execution for boardroom-ready decks.",
    kpis: [
      { value: "6+", label: "Design Specs", detail: "Intent, blocks & brand tokens" },
      { value: "Adaptive", label: "Template Engine", detail: "Theme-faithful slide layouts" },
      { value: "Next.js", label: "Web Workspace", detail: "Modular UI component registry" },
      { value: "GenAI", label: "Slide Synthesis", detail: "Structured prompt pipelines" },
    ],
    stack: ["Next.js", "TypeScript", "Design Systems", "GenAI", "Taxonomy Architecture"],
  },
  {
    slug: "relayiq-agentic-system",
    kind: "project",
    eyebrow: "PROJECT",
    title: "RelayIQ Agentic System",
    organization: "Independent Build",
    period: "2026",
    shortSummary:
      "Mastra agentic AI dashboard with Modal 24/7 cron workers & Playwright portal bridge.",
    hoverImpact: "24/7 serverless multi-portal AI agent",
    categories: ["AI & SaaS", "Automation", "Dashboards"],
    visibility: "private",
    posterImage: "/images/posters/relayiq.jpg",
    accentHex: "#06B6D4",
    role: "Creator & Systems Builder",
    problem:
      "Staying on top of job alerts, tailored outreach, reply checks, and tracking across LinkedIn, Naukri, Wellfound, Foundit, and IIMjobs creates massive daily friction.",
    approach:
      "Architected a Mastra Agentic AI Dashboard on Vercel backed by Neon Postgres + pgvector, Modal serverless cron workers running DeepSeek drafting and Gmail/IMAP reply suppression, and a Windows Playwright persistent-profile bridge.",
    outcome:
      "Created an end-to-end cloud-coordinated job-ops brain with encrypted credential vaults, pause/resume workflows, and simulated mailbox pytest coverage.",
    kpis: [
      { value: "5", label: "Job Portals", detail: "LinkedIn, Naukri, Wellfound & more" },
      { value: "24/7", label: "Cron Workers", detail: "Modal serverless execution" },
      { value: "pgvector", label: "Knowledge Base", detail: "Role-aware context retrieval" },
      { value: "Pytest", label: "Workflow Tests", detail: "Isolated temp-table suite" },
    ],
    architectureFlow: [
      { label: "Alert Ingestion", sublabel: "Emails & ATS Boards" },
      { label: "Mastra Cloud Brain", sublabel: "Neon pgvector + LLM" },
      { label: "Modal Cron", sublabel: "Drafting & IMAP Suppression" },
      { label: "Playwright Bridge", sublabel: "Human-Gated Outreach", highlight: true },
    ],
    stack: ["Next.js", "Mastra", "Modal", "Neon Postgres", "pgvector", "Playwright", "Python"],
  },
  {
    slug: "meowman-n8n",
    kind: "project",
    eyebrow: "PROJECT",
    title: "MeowMan n8n Pipeline",
    organization: "Creative Automation",
    period: "2026",
    shortSummary:
      "Self-hosted n8n media automation pipeline on Railway with custom FFmpeg/FFprobe Docker build.",
    hoverImpact: "End-to-end automated video rendering",
    categories: ["Automation", "AI & SaaS"],
    visibility: "private",
    posterImage: "/images/posters/meowman-n8n.jpg",
    accentHex: "#F97316",
    role: "Creator & DevOps Builder",
    problem:
      "Producing short-form stylized video reels repeatedly with captions, audio, and consistent framing is tedious and expensive on SaaS video tools.",
    approach:
      "Built a custom Dockerfile extending n8n with static FFmpeg 8.0, FFprobe, and DejaVu caption fonts on Railway Hobby with managed Postgres, persistent volumes, execution pruning, and automated health checks.",
    outcome:
      "Zero-SaaS-lock-in creative automation server capable of executing local FFmpeg rendering jobs directly inside orchestrated n8n workflows.",
    kpis: [
      { value: "FFmpeg 8", label: "Static Binary", detail: "Baked into custom n8n image" },
      { value: "Railway", label: "Self-Hosted", detail: "Postgres + persistent volume" },
      { value: "Auto-Prune", label: "Storage Guard", detail: "Stays well under 5 GB limit" },
      { value: "n8n MCP", label: "API Ready", detail: "Programmatic workflow deploy" },
    ],
    stack: ["n8n", "Docker", "FFmpeg", "PostgreSQL", "Railway", "Automation"],
  },
  {
    slug: "taskos",
    kind: "project",
    eyebrow: "PROJECT",
    title: "TaskOS",
    organization: "Open Source · Ops Tool",
    period: "2026",
    shortSummary:
      "React ops command center paired with a WhatsApp AI bot backend & seller intelligence views.",
    hoverImpact: "WhatsApp-to-Dashboard AI task sync",
    categories: ["Dashboards", "Automation", "AI & SaaS"],
    visibility: "public",
    posterImage: "/images/posters/taskos.jpg",
    accentHex: "#14B8A6",
    role: "Full-Stack Builder",
    problem:
      "Growth teams coordinate urgent seller actions inside WhatsApp chats, where critical tasks and alerts vanish quickly without structured tracking.",
    approach:
      "Paired a Vite + React Command Center (CommandCenter, DataAlerts, SellerIntelligence, TaskBoard, TeamPerformance) with a Node.js WhatsApp backend featuring AI message parsing and Supabase Auth.",
    outcome:
      "Bridges informal chat updates into searchable, accountable team boards and data-alert dashboards.",
    kpis: [
      { value: "5", label: "Core Views", detail: "Command, Alerts, Sellers, Board, Team" },
      { value: "WhatsApp", label: "Bot Backend", detail: "Node.js + AI ingestion" },
      { value: "2 Repos", label: "Public Source", detail: "Clean frontend/backend split" },
      { value: "Supabase", label: "Auth & Storage", detail: "Shared session layer" },
    ],
    stack: ["React", "Vite", "Node.js", "WhatsApp API", "Supabase Auth", "AI Parsing"],
    links: [
      {
        label: "Frontend Repo",
        href: "https://github.com/yashdesai117/TaskOS-Frontend",
        kind: "github",
      },
      {
        label: "Backend Repo",
        href: "https://github.com/yashdesai117/TaskOS-Backend",
        kind: "github",
      },
    ],
  },
  {
    slug: "growthx-ai",
    kind: "project",
    eyebrow: "PROJECT",
    title: "GrowthX AI",
    organization: "SaaS Prototype",
    period: "2026",
    shortSummary:
      "AI-assisted D2C analytics SaaS tracking channels, SKU economics & automated insights.",
    hoverImpact: "FastAPI + Celery + AES-256 vault",
    categories: ["Growth & P&L", "AI & SaaS", "Dashboards"],
    visibility: "public",
    posterImage: "/images/posters/growthx-ai.jpg",
    accentHex: "#EA580C",
    role: "Product & Full-Stack Builder",
    problem:
      "Smaller D2C founders struggle to connect channel spend, SKU-level performance, and AI narrative insights without hiring an analytics team.",
    approach:
      "Built a Next.js 14 + Recharts + Supabase SSR dashboard (overview, channels, insights, SKUs, settings) powered by a FastAPI + Celery/Redis backend integrating Anthropic, Google GenAI, Resend emails, and AES-256-GCM encrypted credential storage.",
    outcome:
      "Clean SaaS architecture demonstrating end-to-end encrypted data connectors, background insight workers, and multi-channel executive reporting.",
    kpis: [
      { value: "AES-256", label: "GCM Vault", detail: "Encrypted channel credentials" },
      { value: "Dual LLM", label: "AI Insights", detail: "Anthropic + Google GenAI" },
      { value: "Celery", label: "Async Workers", detail: "Redis-backed job pipeline" },
      { value: "Next 14", label: "Recharts UI", detail: "SKUs, channels & overview" },
    ],
    stack: ["Next.js 14", "Recharts", "Supabase", "FastAPI", "Celery", "Redis", "Anthropic"],
    links: [
      {
        label: "Frontend Repo",
        href: "https://github.com/yashdesai117/Growth-X-Frontend",
        kind: "github",
      },
    ],
  },
  {
    slug: "paisatrack",
    kind: "project",
    eyebrow: "PROJECT",
    title: "PaisaTrack",
    organization: "Open Source · Mobile & Web",
    period: "2026",
    shortSummary:
      "Automated SMS expense tracker for Android with home-screen widget & 3D Bento web companion.",
    hoverImpact: "Zero-manual SMS expense tracking",
    categories: ["Automation", "Dashboards"],
    visibility: "public",
    posterImage: "/images/posters/paisatrack.jpg",
    accentHex: "#D4AF37",
    role: "Creator & Mobile/Web Builder",
    problem:
      "Manual expense tracking apps fail after a week because logging every UPI and card spend creates friction.",
    approach:
      "Built a Kotlin Android app with cloud APK builds via GitHub Actions that parses bank/UPI SMS messages into an always-visible widget and floating pill — paired with a React + TypeScript + shadcn Bento web companion featuring a 30-day strip, speedometer burn-rate gauge, and 3D fanned card stack.",
    outcome:
      "Fully open-source personal finance suite combining tactile Bento aesthetics, 1-tap recategorization, and dual Obsidian Dark / Light themes.",
    kpis: [
      { value: "30-Day", label: "Spend Strip", detail: "Interactive daily allowance" },
      { value: "3D Stack", label: "Bank Cards", detail: "Fanned spring-physics UI" },
      { value: "APK CI", label: "Cloud Build", detail: "GitHub Actions Android pipeline" },
      { value: "1-Tap", label: "Recategorize", detail: "Instant category reallocation" },
    ],
    stack: ["Kotlin", "Android", "React", "TypeScript", "shadcn/ui", "Tailwind CSS", "GitHub Actions"],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/yashdesai117/Finances-Tracker-App",
        kind: "github",
      },
    ],
  },
];

export const EXPERIENCE: CatalogItem[] = [
  {
    slug: "shopdeck-growth-manager",
    kind: "experience",
    eyebrow: "JUN 2026 – PRESENT",
    title: "Growth Manager",
    organization: "ShopDeck",
    period: "Jun. 2026 – Present",
    shortSummary: "150 D2C brands · 3.5–4x ROAS · 7-member team",
    hoverImpact: "Turned ~40 D2C brands profitable",
    categories: ["Growth & P&L", "Dashboards", "Automation"],
    visibility: "cv",
    gradientClass: "from-[#065f46] via-[#022c22] to-[#080808]",
    accentHex: "#10B981",
    role: "Growth Manager",
    location: "ShopDeck",
    problem:
      "Scaling 150 diverse D2C brands simultaneously requires disciplined input/output KPIs, fast P&L diagnostics, and strong creative & campaign execution.",
    approach:
      "Leading a 7-member pod (5 direct, 2 indirect) across day-to-day ops and escalations while steering Rs. 45L monthly Meta ad spend, optimizing full P&L levers (RTO, COGS, ads), and building a unified KPI & benchmarking dashboard replacing 15–20 daily Google Sheets.",
    outcome:
      "Sustained 3.5–4x weekly ROAS, transitioned ~40 D2C brands to profitability, and curbed losses across 50–60 brands every week via unit P&L audits and cross-functional fixes.",
    kpis: [
      { value: "150", label: "D2C Brands", detail: "7-member team (5D + 2I)" },
      { value: "Rs. 45L", label: "Monthly Ad Spend", detail: "3.5–4x weekly ROAS" },
      { value: "~40", label: "Profitable Brands", detail: "Full P&L lever turnaround" },
      { value: "50–60", label: "Weekly Loss Audits", detail: "RTO, COGS & creative fixes" },
    ],
    stack: ["Meta Ads", "P&L Ownership", "Team Leadership", "RTO Optimization", "Unit Economics", "Next.js"],
  },
  {
    slug: "draftpunks-growth-associate",
    kind: "experience",
    eyebrow: "APR 2023 – JUN 2024",
    title: "Growth Associate",
    organization: "Draftpunks",
    period: "Apr. 2023 – Jun. 2024",
    shortSummary: "+48% GMV · +48% ROAS · +57% CVR",
    hoverImpact: "Cut CAC by 15% in 13 months",
    categories: ["Growth & P&L", "Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#9a3412] via-[#3b1305] to-[#080808]",
    accentHex: "#F97316",
    role: "Growth Associate",
    location: "Draftpunks · 13 Months",
    problem:
      "Storefront conversion bottlenecks and fragmented paid-channel structures were capping GMV growth and inflating customer acquisition cost.",
    approach:
      "Rebuilt Meta & Google Ads account architectures and creative pipelines, paired with systematic CRO testing, creator campaigns, PDP & SEO optimization, and UX redesign across Shopify funnels and marketplaces.",
    outcome:
      "Delivered 48% GMV growth in 13 months, lifted ROAS by 48%, cut CAC by 15%, and boosted Shopify conversion rate by 57%.",
    kpis: [
      { value: "+48%", label: "GMV Growth", detail: "In 13 months" },
      { value: "+48%", label: "ROAS Lift", detail: "Paid media rebuild" },
      { value: "-15%", label: "CAC Reduction", detail: "Account & creative overhaul" },
      { value: "+57%", label: "Shopify CVR", detail: "PDP, SEO & UX redesign" },
    ],
    stack: ["Meta Ads", "Google Ads", "Shopify", "CRO Testing", "SEO", "Creator Campaigns"],
  },
  {
    slug: "amul-sales-marketing-intern",
    kind: "experience",
    eyebrow: "APR – MAY 2025",
    title: "Sales & Marketing Intern",
    organization: "Amul",
    period: "Apr. 2025 – May 2025",
    shortSummary: "+18% prospect coverage across 5 high-potential zones",
    hoverImpact: "Diagnosed 4 channel bottlenecks",
    categories: ["Brand & Strategy", "Growth & P&L"],
    visibility: "cv",
    gradientClass: "from-[#881337] via-[#310715] to-[#080808]",
    accentHex: "#F43F5E",
    role: "Sales & Marketing Intern",
    location: "Amul · Summer Internship",
    problem:
      "Distributor territories needed sharper data-backed mapping, and a new bio-fertilizer line required on-ground market validation before rollout.",
    approach:
      "Analyzed 3-year sales history alongside territory mapping, distributor audits, plant visit assessments, and primary fieldwork interviews.",
    outcome:
      "Diagnosed 4 channel sales bottlenecks, expanded prospect coverage by 18% across 5 high-potential zones, and delivered a go-to-market viability assessment for the bio-fertilizer product line.",
    kpis: [
      { value: "4", label: "Bottlenecks Found", detail: "Distributor channel audits" },
      { value: "+18%", label: "Prospect Coverage", detail: "Across 5 priority zones" },
      { value: "3-Yr", label: "Sales Dataset", detail: "Territory mapping analysis" },
      { value: "New Line", label: "Viability Study", detail: "Bio-fertilizer fieldwork" },
    ],
    stack: ["Territory Mapping", "Channel Audits", "Primary Research", "MS Excel", "GTM Strategy"],
  },
  {
    slug: "prepbee-brand-intern",
    kind: "experience",
    eyebrow: "APR – MAY 2024",
    title: "Brand Management Intern",
    organization: "PrepBee",
    period: "Apr. 2024 – May 2024",
    shortSummary: "+15% 60-day top-of-funnel engagement",
    hoverImpact: "Benchmarked 30+ EdTech peers",
    categories: ["Brand & Strategy", "Growth & P&L"],
    visibility: "cv",
    gradientClass: "from-[#312e81] via-[#131136] to-[#080808]",
    accentHex: "#818CF8",
    role: "Brand Management Intern",
    location: "PrepBee (EdTech Startup)",
    problem:
      "Crowded EdTech category demanded sharper pricing, clearer positioning, and stronger organic top-of-funnel momentum.",
    approach:
      "Benchmarked 30+ EdTech competitors to map underserved student segments and refined the cross-channel content strategy using performance analytics.",
    outcome:
      "Sharpened pricing and positioning while lifting 60-day top-of-funnel engagement by 15% across channels.",
    kpis: [
      { value: "30+", label: "Peers Benchmarked", detail: "Pricing & positioning map" },
      { value: "+15%", label: "ToF Engagement", detail: "60-day channel uplift" },
    ],
    stack: ["Brand Positioning", "Competitive Research", "Content Strategy", "Analytics"],
  },
  {
    slug: "banesto-wealth-intern",
    kind: "experience",
    eyebrow: "JUL – AUG 2022",
    title: "Strategy & Research Intern",
    organization: "Banesto Wealth",
    period: "Jul. 2022 – Aug. 2022",
    shortSummary: "Benchmarked 30+ peers & 15+ fintechs for GTM",
    hoverImpact: "Screened 40+ stocks across 4 sectors",
    categories: ["Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#78350f] via-[#2c1306] to-[#080808]",
    accentHex: "#D97706",
    role: "Strategy & Research Intern",
    location: "Banesto Wealth (Wealth Mgmt.)",
    problem:
      "Needed a differentiated GTM service portfolio and disciplined initial equity thesis amid fast-growing fintech competitors.",
    approach:
      "Conducted competitive benchmarking across 30+ wealth peers and 15+ fintechs alongside multi-sector fundamental equity screening.",
    outcome:
      "Formulated the GTM service portfolio and selected 5 core holdings from 40+ stocks across 4 sectors for the initial investment thesis.",
    kpis: [
      { value: "45+", label: "Peers & Fintechs", detail: "GTM benchmarking scope" },
      { value: "5 / 40+", label: "Core Holdings", detail: "Across 4 equity sectors" },
    ],
    stack: ["GTM Strategy", "Competitive Benchmarking", "Equity Screening", "Financial Research"],
  },
];

export const VENTURES: CatalogItem[] = [
  {
    slug: "college-merch-business",
    kind: "venture",
    eyebrow: "VENTURE",
    title: "College Merch Business",
    organization: "Entrepreneurship",
    period: "Sep. 2024 – Feb. 2026",
    shortSummary: "Rs. 3L+ revenue · 250+ orders · 4.09/5 rating",
    hoverImpact: "-20% print costs via vendor negotiation",
    categories: ["Growth & P&L", "Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#27272a] via-[#141416] to-[#09090b]",
    accentHex: "#F59E0B",
    role: "Founder",
    problem:
      "Campus lacked high-quality, design-forward apparel students would genuinely wear beyond events.",
    approach:
      "Ran student demand validation, launched 30+ designs across 8 SKUs, and negotiated directly with print vendors to expand debut gross margins.",
    outcome:
      "Generated Rs. 3L+ revenue through 250+ orders (74% repeat/conversion signal, 4.09/5 rating) while cutting printing costs by 20%.",
    kpis: [
      { value: "Rs. 3L+", label: "Revenue", detail: "250+ campus orders" },
      { value: "4.09/5", label: "Customer Rating", detail: "Student-validated debut" },
      { value: "-20%", label: "Print Costs", detail: "Vendor negotiation" },
      { value: "30+ / 8", label: "Designs & SKUs", detail: "Full apparel catalog" },
    ],
    stack: ["D2C Operations", "Vendor Negotiation", "Pricing", "Unit Economics"],
  },
  {
    slug: "level-one-gaming-apparel",
    kind: "venture",
    eyebrow: "D2C BRAND",
    title: "Level One Gaming Apparel",
    organization: "Growth & Strategy Project",
    period: "Oct. 2025 – Dec. 2025",
    shortSummary: "50K web visits · 200K IG views · +22% awareness",
    hoverImpact: "10+ trending games product strategy",
    categories: ["Growth & P&L", "Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#27272a] via-[#141416] to-[#09090b]",
    accentHex: "#EF4444",
    role: "Growth & Strategy Lead",
    problem:
      "Breaking into gaming apparel requires cultural credibility and fast demand sensing rather than generic merch drops.",
    approach:
      "Analyzed search demand, Reddit threads, and competitor drops across 10+ trending games, then orchestrated a week-long digital launch campaign.",
    outcome:
      "Delivered a 22% awareness lift, 50K web visits, and 200K Instagram views during launch week.",
    kpis: [
      { value: "+22%", label: "Awareness Lift", detail: "Week-long launch campaign" },
      { value: "50K", label: "Web Visits", detail: "High-intent launch traffic" },
      { value: "200K", label: "IG Views", detail: "Organic + creator momentum" },
      { value: "10+", label: "Games Mapped", detail: "Demand & Reddit analysis" },
    ],
    stack: ["Launch Strategy", "Social Listening", "Reddit Research", "Instagram Growth"],
  },
  {
    slug: "dot-and-key-study",
    kind: "venture",
    eyebrow: "RESEARCH",
    title: "Dot & Key Skincare Study",
    organization: "Consumer Insights Project",
    period: "Jun. 2025 – Jul. 2025",
    shortSummary: "25-consumer Gen Z study shaping messaging & positioning",
    hoverImpact: "Decoded Gen Z skincare purchase triggers",
    categories: ["Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#27272a] via-[#141416] to-[#09090b]",
    accentHex: "#EC4899",
    role: "Consumer Insights Lead",
    problem:
      "Skincare brands compete on noisy claims — winning Gen Z loyalty requires pinpointing authentic trust and purchase triggers.",
    approach:
      "Designed and executed a qualitative 25-consumer research study exploring discovery journeys, ingredient literacy, price sensitivity, and content resonance.",
    outcome:
      "Translated consumer insights into clear brand positioning pillars and campaign messaging hypotheses.",
    kpis: [
      { value: "25", label: "Gen Z Interviews", detail: "Qualitative purchase-trigger study" },
      { value: "D2C", label: "Skincare Vertical", detail: "Messaging & positioning output" },
    ],
    stack: ["Consumer Insights", "Qualitative Research", "Brand Positioning", "Messaging"],
  },
  {
    slug: "the-social-artist",
    kind: "venture",
    eyebrow: "B2B GROWTH",
    title: "The Social Artist",
    organization: "B2B Lead Generation Project",
    period: "Jun. 2025 – Jul. 2025",
    shortSummary: "7% conversion on 1,000+ sourced D2C leads",
    hoverImpact: "LinkedIn Sales Navigator + cold calling",
    categories: ["Growth & P&L", "Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#27272a] via-[#141416] to-[#09090b]",
    accentHex: "#38BDF8",
    role: "B2B Growth Lead",
    problem:
      "Acquiring D2C agency clients requires sharp ICP targeting and disciplined outbound execution instead of untargeted blasts.",
    approach:
      "Built a qualified pipeline of 1,000+ D2C prospects via LinkedIn Sales Navigator paired with targeted cold calling scripts and objection handling.",
    outcome:
      "Converted 7% of sourced leads into paying clients — strong outbound efficiency for high-ticket agency services.",
    kpis: [
      { value: "1,000+", label: "Sourced Leads", detail: "LinkedIn Sales Navigator" },
      { value: "7%", label: "Client Conversion", detail: "Targeted cold-call pipeline" },
    ],
    stack: ["B2B Sales", "LinkedIn Sales Navigator", "Cold Calling", "ICP Targeting"],
  },
];

export const EDUCATION: CatalogItem[] = [
  {
    slug: "iift-mba",
    kind: "education",
    eyebrow: "2024 – 2026",
    title: "MBA, Marketing & Strategy",
    organization: "Indian Institute of Foreign Trade (IIFT)",
    period: "2024 – 2026",
    shortSummary: "Grade: 6.73/10 · Major in Marketing & Strategy",
    hoverImpact: "Cultural Committee · Live D2C Projects",
    categories: ["Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#831843] via-[#360820] to-[#080808]",
    accentHex: "#EC4899",
    role: "MBA Candidate / Graduate",
    location: "IIFT",
    problem: "Building formal depth in marketing, strategy, quantitative analytics, and leadership.",
    approach:
      "Specialized in Marketing & Strategy while executing live D2C brand projects, launching a Rs. 3L+ campus apparel venture, and leading the Advait cultural fest (Rs. 8L+ budget).",
    outcome:
      "Graduated with real operator experience spanning entrepreneurship, consumer insights, B2B growth, and national case competitions.",
    kpis: [
      { value: "6.73/10", label: "Grade", detail: "IIFT MBA" },
      { value: "15+", label: "Events Led", detail: "Cultural Committee" },
    ],
    stack: ["Marketing", "Strategy", "Consumer Behavior", "Category Mgmt.", "Analytics"],
  },
  {
    slug: "gujarat-university-bba",
    kind: "education",
    eyebrow: "2020 – 2023",
    title: "BBA",
    organization: "Gujarat University",
    period: "2020 – 2023",
    shortSummary: "Grade: 8.16/10 · Bachelor of Business Administration",
    hoverImpact: "Strong foundation in business & finance",
    categories: ["Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#6b1538] via-[#2b0717] to-[#080808]",
    accentHex: "#F472B6",
    role: "Undergraduate Student",
    location: "Gujarat University",
    problem: "Developing core management, finance, marketing, and analytical fundamentals.",
    approach:
      "Combined strong academics with hands-on strategy & equity research at Banesto Wealth and full-time D2C growth execution right after graduation.",
    outcome: "Graduated with 8.16/10 distinction, stepping directly into D2C growth ownership.",
    kpis: [{ value: "8.16/10", label: "Grade", detail: "Gujarat University BBA" }],
    stack: ["Business Admin", "Finance", "Marketing", "Research"],
  },
];

export const CREDENTIALS: CatalogItem[] = [
  {
    slug: "iift-cultural-committee",
    kind: "credential",
    eyebrow: "2025",
    title: "Senior Executive, Cultural Committee",
    organization: "IIFT",
    period: "Jan. 2025 – Dec. 2025",
    shortSummary: "IIFT · Advait fest Rs. 8L+ budget · 15+ events",
    hoverImpact: "Cross-team vendor & budget leadership",
    categories: ["Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#361115] via-[#181818] to-[#141414]",
    accentHex: "#E50914",
    role: "Senior Executive Member",
    problem: "Delivering high-reach campus cultural programming within tight timelines and budgets.",
    approach:
      "Coordinated cross-team operations for IIFT's flagship Advait fest and managed end-to-end vendor planning, logistics, and budgets across 15+ campus events.",
    outcome: "Amplified festival reach and executed 15+ seamless cultural experiences on a Rs. 8L+ budget.",
    kpis: [
      { value: "Rs. 8L+", label: "Fest Budget", detail: "Advait annual event" },
      { value: "15+", label: "Events Led", detail: "Vendor & ops ownership" },
    ],
    stack: ["Leadership", "Budgeting", "Vendor Negotiation", "Event Ops"],
  },
  {
    slug: "mondelez-maestros",
    kind: "credential",
    eyebrow: "2025",
    title: "National Semi-Finalist (Top 24/500)",
    organization: "Mondelez Maestros",
    period: "2025",
    shortSummary: "Ranked Top 24 out of 500 teams nationwide",
    hoverImpact: "FMCG strategy & business case recognition",
    categories: ["Brand & Strategy", "Growth & P&L"],
    visibility: "cv",
    gradientClass: "from-[#361115] via-[#181818] to-[#141414]",
    accentHex: "#E50914",
    role: "National Semi-Finalist",
    problem: "Solving a live FMCG business strategy challenge against 500 premier B-school teams.",
    approach:
      "Structured consumer insight, distribution, pricing, and brand-growth recommendations under competition pressure.",
    outcome: "Finished Top 24 nationwide (top 4.8% of competing teams).",
    kpis: [{ value: "Top 24", label: "Out of 500", detail: "Mondelez Maestros" }],
    stack: ["Case Strategy", "FMCG", "Storytelling"],
  },
  {
    slug: "xat-snap-percentile",
    kind: "credential",
    eyebrow: "2024",
    title: "99.5+ Percentile",
    organization: "XAT (1.35L) & SNAP (1.42L)",
    period: "2024",
    shortSummary: "Top 0.5% among 2.77L+ combined management aspirants",
    hoverImpact: "Nationwide analytical & verbal benchmark",
    categories: ["Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#361115] via-[#181818] to-[#141414]",
    accentHex: "#E50914",
    role: "Test Score Achievement",
    problem: "Standing out in intensely competitive national MBA entrance exams.",
    approach: "Disciplined quantitative, verbal, and decision-making preparation under strict time limits.",
    outcome: "Scored 99.5+ %ile in both XAT (1.35L candidates) and SNAP (1.42L candidates).",
    kpis: [
      { value: "99.5+", label: "XAT %ile", detail: "1.35L candidates" },
      { value: "99.5+", label: "SNAP %ile", detail: "1.42L candidates" },
    ],
    stack: ["Quantitative", "Decision Making", "Verbal Reasoning"],
  },
  {
    slug: "class-12-board",
    kind: "credential",
    eyebrow: "2020",
    title: "99.84 Percentile — Class 12th",
    organization: "State Board · Regional Press",
    period: "2020",
    shortSummary: "Among 3.71L candidates · Regional press coverage",
    hoverImpact: "Top 0.16% statewide academic rank",
    categories: ["Brand & Strategy"],
    visibility: "cv",
    gradientClass: "from-[#361115] via-[#181818] to-[#141414]",
    accentHex: "#E50914",
    role: "Academic Distinction",
    problem: "Achieving statewide excellence across 3.71L appearing students.",
    approach: "Consistent structured execution and mastery across core board subjects.",
    outcome: "Secured 99.84 percentile statewide, earning regional press coverage.",
    kpis: [{ value: "99.84%", label: "Percentile", detail: "3.71L candidates" }],
    stack: ["Academic Excellence", "Consistency"],
  },
];

export const ALL_ITEMS: CatalogItem[] = [
  ...PROJECTS,
  ...EXPERIENCE,
  ...VENTURES,
  ...EDUCATION,
  ...CREDENTIALS,
];

export function getItemBySlug(slug: string): CatalogItem | undefined {
  return ALL_ITEMS.find((item) => item.slug === slug);
}

export function sortByProfile(
  items: CatalogItem[],
  profileId: ViewerProfileId,
  priorityOrder: string[]
): CatalogItem[] {
  const rankMap = new Map(priorityOrder.map((slug, idx) => [slug, idx]));
  return [...items].sort((a, b) => {
    const aRank = rankMap.get(a.slug) ?? 999;
    const bRank = rankMap.get(b.slug) ?? 999;
    if (aRank !== bRank) return aRank - bRank;
    void profileId;
    return 0;
  });
}

export function getNextItem(currentSlug: string): CatalogItem {
  const idx = ALL_ITEMS.findIndex((item) => item.slug === currentSlug);
  if (idx === -1) return ALL_ITEMS[0];
  return ALL_ITEMS[(idx + 1) % ALL_ITEMS.length];
}

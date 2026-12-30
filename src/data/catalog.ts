import type { CatalogItem, ViewerProfileId } from "@/types/catalog";

export const PROJECTS: CatalogItem[] = [
  {
    slug: "unified-kpi-dashboard",
    kind: "project",
    eyebrow: "PROJECT",
    title: "Orbit - ShopDeck Internal KPI Dashboard",
    organization: "ShopDeck",
    period: "2026",
    shortSummary:
      "Floor-wide KPI, benchmarking & Full-P&L dashboard replacing 15–20 daily Google Sheets across 150 D2C brands.",
    hoverImpact: "Watch trailer · Replaced 15–20 daily sheets",
    categories: ["Dashboards", "Growth & P&L", "Products & Tools"],
    visibility: "private",
    trailerVideoPath: "/video/orbit-trailer.mp4",
    posterImage: "/images/posters/unified-kpi-dashboard.jpg",
    accentHex: "#10B981",
    role: "Growth Manager & Builder",
    location: "ShopDeck · Internal Tool",
    problem:
      "Managing 150 D2C brands meant juggling 15–20 fragmented daily Google Sheets for P&L, creative fatigue, RTO spikes, and task compliance, leaving teams to rely on gut feel when choosing between cutting CAC, fixing RTO, or adjusting product pricing.",
    approach:
      "Designed and built Orbit using SQL, Metabase, and Antigravity: a unified floor-wide hub with 30+ operational views, automated daily syncs, and category benchmarking. Embedded inside Orbit is the Full-P&L decision engine covering break-even analysis, What-If profit simulations, historical uplift benchmarks, product comparisons, and early Day-5 RTO risk forecasting.",
    outcome:
      "Replaced 15–20 daily spreadsheets with one source of truth, grounded weekly brand interventions in unit P&L math, helped turn ~40 D2C brands profitable, and supported consistent 3.5–4x weekly ROAS reviews across Rs. 45L monthly spend.",
    kpis: [
      { value: "150", label: "D2C Brands" },
      { value: "~40", label: "Turned Profitable" },
      { value: "3.5–4x", label: "Weekly ROAS" },
      { value: "15–20", label: "Sheets Replaced" },
    ],
    episodes: [
      {
        number: "01",
        title: "Daily P&L & Unit Economics",
        summary:
          "Automated CM1/CM2 rollups, COGS calculator, and daily pacing views across assigned brand portfolios.",
        tag: "Dashboard",
      },
      {
        number: "02",
        title: "Creative & Campaign Benchmarking",
        summary:
          "Category-normalized creative hit rates, audience performance, and paused or low-fund campaign alerts.",
        tag: "Ad Ops",
      },
      {
        number: "03",
        title: "RTO Diagnostics & Loss Audits",
        summary:
          "Weekly unit-economics root-cause workflows spotting logistics leaks and bucket-health drops.",
        tag: "Profitability",
      },
      {
        number: "04",
        title: "Team Ops & Task Compliance",
        summary:
          "Live escalation queues, key-account tracking, retention windows, and team SLA compliance boards.",
        tag: "Leadership",
      },
      {
        number: "05",
        title: "Full-P&L Tree & Profit Simulator",
        summary:
          "Break-even modeling with strict margin guardrails and interactive What-If profit scenario testing.",
        tag: "P&L Engine",
      },
      {
        number: "06",
        title: "Uplift Benchmarks & RTO Nowcaster",
        summary:
          "Structured action-impact tracking, comparable product matching, and Day-5 RTO risk estimation ranking the Top 3 growth moves.",
        tag: "Forecasting",
      },
    ],
    stack: [
      "SQL",
      "Metabase",
      "Antigravity",
      "P&L Management",
      "Unit Economics",
      "Meta Ads",
      "RTO Audits",
    ],
    links: [
      {
        label: "Visit Orbit",
        href: "https://orbit-shopdeck.shop/",
        kind: "live",
      },
    ],
  },
  {
    slug: "jobpilot-saas",
    kind: "project",
    eyebrow: "PROJECT",
    title: "JobPilot",
    organization: "Independent Product",
    period: "2026",
    shortSummary:
      "Job discovery, 1-page resume tailoring, referral outreach & guided application companion.",
    hoverImpact: "Web + Browser + Desktop workflow",
    categories: ["Products & Tools", "Automation"],
    visibility: "private",
    posterImage: "/images/posters/jobpilot-saas.jpg",
    accentHex: "#2563EB",
    role: "Creator & Product Builder",
    problem:
      "Job hunting across portals is repetitive, slow, and prone to generic resumes, while blind auto-apply tools hurt application quality.",
    approach:
      "Built JobPilot with Antigravity and n8n to unify job discovery, role-specific 1-page resume tailoring, referral email outreach, and a human-in-the-loop application companion where the candidate always reviews and clicks Submit.",
    outcome:
      "Shipped public Windows and macOS desktop installers along with private per-user workspaces and safe guided apply workflows.",
    kpis: [
      { value: "3", label: "Surfaces" },
      { value: "1-Page", label: "Tailored CV" },
      { value: "Human-In", label: "Safe Submit" },
      { value: "v1 → v2", label: "Live Releases" },
    ],
    episodes: [
      {
        number: "01",
        title: "Job Discovery & Pipeline Tracker",
        summary:
          "Centralized role tracking with match scoring, saved searches, and personal pipeline stages.",
        tag: "Workspace",
      },
      {
        number: "02",
        title: "1-Page CV Tailoring & Outreach",
        summary:
          "Role-specific 1-page resume tailoring paired with personalized referral outreach drafts.",
        tag: "Outreach",
      },
      {
        number: "03",
        title: "1-Click Autofill Helper",
        summary:
          "Speeds up repetitive portal forms while keeping the candidate strictly in control of final submission.",
        tag: "Browser Helper",
      },
      {
        number: "04",
        title: "Desktop Companion App",
        summary:
          "Installable Windows & macOS companion with safe pacing guardrails and copilot toggle.",
        tag: "Desktop",
      },
    ],
    stack: ["Antigravity", "n8n", "SQL", "Product Strategy", "Workflow Automation"],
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
    organization: "Ad Strategy Tool",
    period: "2026",
    shortSummary:
      "Brief & concept generator turning product URLs into high-converting Meta ad angles.",
    hoverImpact: "URL → Static & video Meta briefs",
    categories: ["Growth & P&L", "Products & Tools"],
    visibility: "public",
    posterImage: "/images/posters/creative-engine.jpg",
    accentHex: "#E50914",
    role: "Creator & Strategy Lead",
    problem:
      "Generic ad copy ignores hook psychology, Meta auction mechanics, and visual direction, producing ads that burn budget without stopping the scroll.",
    approach:
      "Codified performance-marketing playbooks (hook strategy, angle directions, Meta algorithm principles) inside a structured workspace built with Antigravity that turns product URLs and brand assets into ready-to-shoot static and video briefs.",
    outcome:
      "Publicly shared creative strategy engine bridging D2C growth insights with faster creative testing cycles.",
    kpis: [
      { value: "4", label: "Strategy Playbooks" },
      { value: "2", label: "Ad Formats" },
      { value: "Public", label: "Open Project" },
      { value: "Meta", label: "Ad Focused" },
    ],
    stack: ["Meta Ads", "Creative Strategy", "Hook Psychology", "Antigravity", "D2C Growth"],
    links: [
      {
        label: "View Project",
        href: "https://github.com/yashdesai117/creative-engine",
        kind: "github",
      },
    ],
  },
  {
    slug: "deckly",
    kind: "project",
    eyebrow: "PROJECT",
    title: "Deckly",
    organization: "Presentation Builder",
    period: "2026",
    shortSummary:
      "Presentation creator governed by a brand design constitution & slide-intent framework.",
    hoverImpact: "Structured executive slide system",
    categories: ["Products & Tools", "Brand & Strategy"],
    visibility: "private",
    posterImage: "/images/posters/deckly.jpg",
    trailerVideoPath: "/video/deckly-trailer.mp4",
    accentHex: "#94A3B8",
    role: "Product Strategist & Builder",
    problem:
      "Most automated deck tools produce cluttered slides that miss executive clarity and brand consistency.",
    approach:
      "Authored a living Brand & Design Constitution defining slide-intent rules, structured layout blocks per message type, and adaptive visual themes using Antigravity.",
    outcome:
      "Clean presentation workflow separating storyline intent from slide layout for boardroom-ready decks.",
    kpis: [
      { value: "6+", label: "Design Playbooks" },
      { value: "Adaptive", label: "Theme System" },
      { value: "Intent", label: "Slide Taxonomy" },
      { value: "Boardroom", label: "Output Focus" },
    ],
    stack: ["Brand Management", "Storytelling", "Presentation Design", "Antigravity"],
  },
  {
    slug: "growthx-ai",
    kind: "project",
    eyebrow: "PROJECT",
    title: "GrowthX",
    organization: "D2C Analytics Concept",
    period: "2026",
    shortSummary:
      "D2C analytics hub tracking channels, SKU economics & automated weekly insights.",
    hoverImpact: "Channel + SKU margin visibility",
    categories: ["Growth & P&L", "Products & Tools", "Dashboards"],
    visibility: "public",
    posterImage: "/images/posters/growthx-ai.jpg",
    accentHex: "#EA580C",
    role: "Product & Growth Builder",
    problem:
      "Growing D2C founders struggle to connect channel spend, SKU-level margins, and clear weekly takeaways without hiring an analytics team.",
    approach:
      "Built a multi-view D2C analytics concept covering overview metrics, channel performance, SKU profitability, and automated weekly executive summaries using SQL and Antigravity.",
    outcome:
      "Clear blueprint connecting marketing spend directly to SKU-level contribution margins.",
    kpis: [
      { value: "SKU", label: "Margin Views" },
      { value: "Multi", label: "Channel Tracking" },
      { value: "Weekly", label: "Auto Insights" },
      { value: "D2C", label: "Built For Brands" },
    ],
    stack: ["D2C Growth", "Unit Economics", "SQL", "Metabase", "Antigravity"],
    links: [
      {
        label: "View Project",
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
    organization: "Personal Finance App",
    period: "2026",
    shortSummary:
      "Automated SMS expense tracker with a live home-screen widget & 30-day budget gauge.",
    hoverImpact: "Zero-manual SMS expense tracking",
    categories: ["Automation", "Dashboards"],
    visibility: "public",
    posterImage: "/images/posters/paisatrack.jpg",
    accentHex: "#D4AF37",
    role: "Creator & Product Builder",
    problem:
      "Manual expense tracking apps fail after a week because logging every UPI and card spend creates friction.",
    approach:
      "Designed an automatic bank and UPI SMS tracker with an always-visible home-screen widget, 30-day daily spend strip, burn-rate speedometer, card stack summary, and 1-tap category editing.",
    outcome:
      "Hands-free personal budget visibility built to prevent overspending without manual data entry.",
    kpis: [
      { value: "30-Day", label: "Spend Strip" },
      { value: "Live", label: "Burn-Rate Gauge" },
      { value: "Auto", label: "SMS Parsing" },
      { value: "1-Tap", label: "Recategorize" },
    ],
    stack: ["Product Design", "Personal Finance", "Analytics", "Antigravity"],
    links: [
      {
        label: "View Project",
        href: "https://github.com/yashdesai117/Finances-Tracker-App",
        kind: "github",
      },
    ],
  },
];

export const CASE_COMPS: CatalogItem[] = [
  {
    slug: "ey-techathon-kubero",
    kind: "casecomp",
    eyebrow: "EY TECHATHON 5.0",
    title: "Kubero — Finance for Bharat",
    organization: "EY Techathon 5.0 · IIFT Kolkata",
    period: "Nov. 2024",
    shortSummary:
      "Vernacular financial literacy, goals & mentorship app designed for underserved women across Bharat.",
    hoverImpact: "6-slide deck · 114-respondent primary study",
    categories: ["Brand & Strategy", "Products & Tools"],
    visibility: "cv",
    posterImage: "/images/thumbnails/ey-techathon-kubero.jpg",
    deckPdfPath: "/decks/ey-techathon.pdf",
    slideCount: 6,
    accentHex: "#FFE600",
    role: "Team desai_kd26 · Design & Product",
    location: "IIFT Kolkata",
    problem:
      "Only 27% of Indians are financially literate, and 80% of rural women lack financial knowledge, limiting confidence in savings, credit, and micro-enterprise decisions.",
    approach:
      "Surveyed 114 respondents and profiled two rural women personas to design Kubero: a regional-language app combining guided learning modules (Academy), financial health checkups (Goals), peer mentorship (Connect), and a voice-first advisor.",
    outcome:
      "Delivered a 6-slide Executive Summary covering primary/secondary research, product screens, user flows, and implementation roadmap.",
    kpis: [
      { value: "114", label: "Respondents" },
      { value: "56%", label: "Wanted Advisory" },
      { value: "27%", label: "India Fin-Literate" },
      { value: "6 Slides", label: "Deck PDF" },
    ],
    stack: ["Product Strategy", "Canva", "Primary Research", "Financial Inclusion"],
  },
  {
    slug: "tcpl-tata-sampann",
    kind: "casecomp",
    eyebrow: "TATA CONSUMER PRODUCTS",
    title: "TATA Sampann Marinade Mix",
    organization: "TCPL Case Competition · IIFT Kolkata",
    period: "MBA 2024–26",
    shortSummary:
      "Category entry, marketing mix, distribution & financial plan for ready-to-use authentic Indian marinades.",
    hoverImpact: "6-slide deck · 112 respondents · 80.4% trial intent",
    categories: ["Brand & Strategy", "Growth & P&L"],
    visibility: "cv",
    posterImage: "/images/thumbnails/tcpl-tata-sampann.jpg",
    deckPdfPath: "/decks/tcpl.pdf",
    slideCount: 6,
    accentHex: "#22C55E",
    role: "3-Member Team · IIFT Kolkata",
    location: "IIFT Kolkata",
    problem:
      "7 in 10 Indians consume non-vegetarian food and crave restaurant-style dishes like biryani and tikka, yet home preparation feels complex and time-consuming.",
    approach:
      "Ran a 112-respondent survey plus 3 in-depth chef and homemaker interviews, sized the global marinades market (US$7.1B in 2021 to US$11.1B by 2030), benchmarked Indian vs global peers, and built the full 4P marketing mix, distribution, promotion, and financials.",
    outcome:
      "Validated 81.2% authenticity importance and 80.4% purchase intent for a convenient marinade-mix line positioning TATA Sampann as a MasterBrand in the Indian pantry.",
    kpis: [
      { value: "112", label: "Respondents" },
      { value: "81.2%", label: "Value Authenticity" },
      { value: "80.4%", label: "Likely to Try" },
      { value: "6 Slides", label: "Deck PDF" },
    ],
    stack: ["Category Entry", "FMCG Marketing", "4P Mix", "Primary Research", "Financials"],
  },
  {
    slug: "bajaj-atom-fantastic-four",
    kind: "casecomp",
    eyebrow: "BAJAJ FINSERV ATOM",
    title: "Fantastic Four — Debt Mutual Funds",
    organization: "Bajaj Finserv ATOM CEO's Challenge",
    period: "MBA 2024–26",
    shortSummary:
      "Strategy to shift Rs. 24.5L Cr idle CASA savings into Debt Mutual Funds across digital & distributor channels.",
    hoverImpact: "7-slide deck · PS5_BFAMC",
    categories: ["Brand & Strategy", "Growth & P&L"],
    visibility: "cv",
    posterImage: "/images/thumbnails/bajaj-atom-fantastic-four.jpg",
    deckPdfPath: "/decks/fantastic-four-iiftk.pdf",
    slideCount: 7,
    accentHex: "#3B82F6",
    role: "Team Fantastic Four · IIFT Kolkata",
    location: "IIFT Kolkata",
    problem:
      "Rs. 24.5L Cr sits idle in Indian savings and current accounts while Debt Mutual Funds represent just 8% of household deposits, creating Rs. 91K Cr in estimated opportunity loss.",
    approach:
      "Mapped four root causes (financial literacy gaps, safety/FD bias, familiarity bias, and 45% onboarding drop-off) across digital, distributor, and partnership channels to design a trust-first acquisition and activation playbook.",
    outcome:
      "Presented a 7-slide end-to-end solution under PS5_BFAMC connecting behavioral insights, channel strategy, and conversion fixes.",
    kpis: [
      { value: "24.5L Cr", label: "Idle CASA Pool" },
      { value: "91K Cr", label: "Opportunity Loss" },
      { value: "45%", label: "DMF Drop-Off" },
      { value: "7 Slides", label: "Deck PDF" },
    ],
    stack: ["Wealth GTM", "Behavioral Finance", "Distribution", "Root-Cause Analysis"],
  },
  {
    slug: "samsung-edge-arena",
    kind: "casecomp",
    eyebrow: "SAMSUNG E.D.G.E.",
    title: "Samsung Arena — Retail-Tainment",
    organization: "Samsung E.D.G.E. · Team Falcon",
    period: "MBA 2024–26",
    shortSummary:
      "In-store AR/VR gaming zone & Smart Cafe concept transforming Samsung retail stores into experiential hubs.",
    hoverImpact: "4-slide deck · 167 respondents · 84% AR/VR lift",
    categories: ["Brand & Strategy", "Growth & P&L"],
    visibility: "cv",
    posterImage: "/images/thumbnails/samsung-edge-arena.jpg",
    deckPdfPath: "/decks/samsung-edge.pdf",
    slideCount: 4,
    accentHex: "#38BDF8",
    role: "Team Falcon · IIFT Kolkata",
    location: "IIFT Kolkata",
    problem:
      "Smartphone flagship stores risk feeling transactional as Gen Z buyers seek hands-on, memorable offline experiences before switching brands.",
    approach:
      "Surveyed 167 consumers and studied global experiential retail benchmarks (Zara, IKEA, Sephora, Nike, Adidas) to propose Samsung Arena: an in-store VR gaming zone paired with a Smart Samsung cafe.",
    outcome:
      "Showed 84% stronger brand connection from experiential tech, 50% VR gaming interest, 72% smart cafe appeal, and 52% organic recommendation intent.",
    kpis: [
      { value: "167", label: "Respondents" },
      { value: "84%", label: "Brand Connection" },
      { value: "72%", label: "Smart Cafe Appeal" },
      { value: "4 Slides", label: "Deck PDF" },
    ],
    stack: ["Retail Experience", "Consumer Survey", "Brand Strategy", "GTM Plan"],
  },
  {
    slug: "schneider-volt-msme",
    kind: "casecomp",
    eyebrow: "SCHNEIDER ELECTRIC VOLT",
    title: "Schneider VOLT — MSME Energy GTM",
    organization: "Schneider Electric VOLT Season 1",
    period: "MBA 2024–26",
    shortSummary:
      "Go-to-market plan scaling smart energy & safety solutions across Indian manufacturing, construction & hospitality MSMEs.",
    hoverImpact: "5-slide deck · Mfg, Construction & Hospitality",
    categories: ["Brand & Strategy", "Growth & P&L"],
    visibility: "cv",
    posterImage: "/images/thumbnails/schneider-volt-msme.jpg",
    deckPdfPath: "/decks/schneider-volt.pdf",
    slideCount: 5,
    accentHex: "#10B981",
    role: "Team Insight_Out · IIFT Kolkata",
    location: "IIFT Kolkata",
    problem:
      "Indian MSMEs face rising electricity bills, unplanned equipment outages, and low awareness of smart energy monitoring and electrical safety systems.",
    approach:
      "Segmented 20.15M+ manufacturing, 550K+ construction, and high-growth hospitality MSMEs alongside 3 field interviews (electrical store, cold storage, hotel operator) to shape TAXPL's B2B go-to-market strategy.",
    outcome:
      "Delivered a 5-slide GTM blueprint prioritizing high-payback segments, installer enablement, and cost-saving positioning.",
    kpis: [
      { value: "3", label: "Core MSME Sectors" },
      { value: "20–30%", label: "Energy Saving Est." },
      { value: "3", label: "Field Interviews" },
      { value: "5 Slides", label: "Deck PDF" },
    ],
    stack: ["B2B GTM", "MSME Segmentation", "Field Interviews", "Channel Strategy"],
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
    posterImage: "/images/thumbnails/shopdeck-growth-manager.jpg",
    accentHex: "#10B981",
    role: "Growth Manager",
    location: "ShopDeck",
    problem:
      "Scaling 150 diverse D2C brands simultaneously requires disciplined input/output KPIs, fast P&L diagnostics, and strong creative & campaign execution.",
    approach:
      "Leading a 7-member team (5 direct, 2 indirect) across day-to-day ops and escalations while steering Rs. 45L monthly Meta ad spend, optimizing full P&L levers (RTO, COGS, ads), and building Orbit (unified KPI & P&L dashboard) replacing 15–20 daily Google Sheets.",
    outcome:
      "Sustained 3.5–4x weekly ROAS, transitioned ~40 D2C brands to profitability, and curbed losses across 50–60 brands every week via unit P&L audits and cross-functional fixes.",
    kpis: [
      { value: "150", label: "D2C Brands" },
      { value: "Rs. 45L", label: "Monthly Ad Spend" },
      { value: "~40", label: "Profitable Brands" },
      { value: "50–60", label: "Weekly Loss Audits" },
    ],
    stack: ["Meta Ads", "P&L Management", "Team Leadership", "SQL", "Metabase", "Antigravity"],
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
    posterImage: "/images/thumbnails/draftpunks-growth-associate.jpg",
    accentHex: "#F97316",
    role: "Growth Associate",
    location: "Draftpunks · 13 Months",
    problem:
      "Storefront conversion bottlenecks and fragmented paid-channel structures were capping GMV growth and inflating customer acquisition cost.",
    approach:
      "Rebuilt Meta & Google Ads account structures and creative testing pipelines, paired with systematic CRO experiments, creator campaigns, PDP & SEO improvements, and storefront funnel redesign across Shopify and marketplaces.",
    outcome:
      "Delivered 48% GMV growth in 13 months, lifted ROAS by 48%, cut CAC by 15%, and boosted Shopify conversion rate by 57%.",
    kpis: [
      { value: "+48%", label: "GMV Growth" },
      { value: "+48%", label: "ROAS Lift" },
      { value: "-15%", label: "CAC Reduction" },
      { value: "+57%", label: "Shopify CVR" },
    ],
    stack: ["Meta Ads", "Google Ads", "Shopify", "CRO", "SEO", "Creator Campaigns"],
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
    posterImage: "/images/thumbnails/amul-sales-marketing-intern.jpg",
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
      { value: "4", label: "Bottlenecks Found" },
      { value: "+18%", label: "Prospect Coverage" },
      { value: "3-Yr", label: "Sales Dataset" },
      { value: "New Line", label: "Viability Study" },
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
    posterImage: "/images/thumbnails/prepbee-brand-intern.jpg",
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
      { value: "30+", label: "Peers Benchmarked" },
      { value: "+15%", label: "ToF Engagement" },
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
    posterImage: "/images/thumbnails/banesto-wealth-intern.jpg",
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
      { value: "45+", label: "Peers & Fintechs" },
      { value: "5 / 40+", label: "Core Holdings" },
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
    posterImage: "/images/thumbnails/college-merch-business.jpg",
    accentHex: "#F59E0B",
    role: "Founder",
    problem:
      "Campus lacked high-quality, design-forward apparel students would genuinely wear beyond events.",
    approach:
      "Ran student demand validation, launched 30+ designs across 8 SKUs, and negotiated directly with print vendors to expand debut gross margins.",
    outcome:
      "Generated Rs. 3L+ revenue through 250+ orders (74%, 4.09/5 rating) while cutting printing costs by 20%.",
    kpis: [
      { value: "Rs. 3L+", label: "Revenue" },
      { value: "4.09/5", label: "Customer Rating" },
      { value: "-20%", label: "Print Costs" },
      { value: "30+ / 8", label: "Designs & SKUs" },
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
    posterImage: "/images/thumbnails/level-one-gaming-apparel.jpg",
    accentHex: "#EF4444",
    role: "Growth & Strategy Lead",
    problem:
      "Breaking into gaming apparel requires cultural credibility and fast demand sensing rather than generic merch drops.",
    approach:
      "Analyzed search demand, Reddit threads, and competitor drops across 10+ trending games, then orchestrated a week-long digital launch campaign.",
    outcome:
      "Delivered a 22% awareness lift, 50K web visits, and 200K Instagram views during launch week.",
    kpis: [
      { value: "+22%", label: "Awareness Lift" },
      { value: "50K", label: "Web Visits" },
      { value: "200K", label: "IG Views" },
      { value: "10+", label: "Games Mapped" },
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
    posterImage: "/images/thumbnails/dot-and-key-study.jpg",
    accentHex: "#EC4899",
    role: "Consumer Insights Lead",
    problem:
      "Skincare brands compete on noisy claims; winning Gen Z loyalty requires pinpointing authentic trust and purchase triggers.",
    approach:
      "Designed and executed a qualitative 25-consumer research study exploring discovery journeys, ingredient literacy, price sensitivity, and content resonance.",
    outcome:
      "Translated consumer insights into clear brand positioning pillars and campaign messaging hypotheses.",
    kpis: [
      { value: "25", label: "Gen Z Interviews" },
      { value: "D2C", label: "Skincare Vertical" },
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
    posterImage: "/images/thumbnails/the-social-artist.jpg",
    accentHex: "#38BDF8",
    role: "B2B Growth Lead",
    problem:
      "Acquiring D2C agency clients requires sharp ICP targeting and disciplined outbound execution instead of untargeted blasts.",
    approach:
      "Built a qualified pipeline of 1,000+ D2C prospects via LinkedIn Sales Navigator paired with targeted cold calling scripts and objection handling.",
    outcome: "Converted 7% of sourced leads into paying clients.",
    kpis: [
      { value: "1,000+", label: "Sourced Leads" },
      { value: "7%", label: "Client Conversion" },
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
    posterImage: "/images/thumbnails/iift-mba.jpg",
    accentHex: "#EC4899",
    role: "MBA, Marketing & Strategy",
    location: "IIFT",
    problem:
      "Building formal depth in marketing, strategy, quantitative analytics, and leadership.",
    approach:
      "Specialized in Marketing & Strategy while executing live D2C brand projects, corporate case competitions, a Rs. 3L+ campus apparel venture, and the Advait cultural fest (Rs. 8L+ budget).",
    outcome:
      "Combined classroom frameworks with operator execution across D2C growth, entrepreneurship, and national case competitions.",
    kpis: [
      { value: "6.73/10", label: "Grade" },
      { value: "15+", label: "Events Led" },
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
    posterImage: "/images/thumbnails/gujarat-university-bba.jpg",
    accentHex: "#F472B6",
    role: "Undergraduate Student",
    location: "Gujarat University",
    problem:
      "Developing core management, finance, marketing, and analytical fundamentals.",
    approach:
      "Combined academics with strategy & equity research at Banesto Wealth and full-time D2C growth execution right after graduation.",
    outcome:
      "Graduated with 8.16/10 grade, stepping directly into D2C growth ownership.",
    kpis: [{ value: "8.16/10", label: "Grade" }],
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
    posterImage: "/images/thumbnails/iift-cultural-committee.jpg",
    accentHex: "#E50914",
    role: "Senior Executive Member",
    problem:
      "Delivering high-reach campus cultural programming within tight timelines and budgets.",
    approach:
      "Coordinated cross-team operations for IIFT's flagship Advait fest and managed end-to-end vendor planning, logistics, and budgets across 15+ campus events.",
    outcome:
      "Amplified festival reach and executed 15+ cultural events on a Rs. 8L+ budget.",
    kpis: [
      { value: "Rs. 8L+", label: "Fest Budget" },
      { value: "15+", label: "Events Led" },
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
    posterImage: "/images/thumbnails/mondelez-maestros.jpg",
    accentHex: "#E50914",
    role: "National Semi-Finalist",
    problem:
      "Solving a live FMCG business strategy challenge against 500 premier B-school teams.",
    approach:
      "Structured consumer insight, distribution, pricing, and brand-growth recommendations under competition pressure.",
    outcome: "Finished Top 24 nationwide (top 4.8% of competing teams).",
    kpis: [{ value: "Top 24", label: "Out of 500" }],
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
    posterImage: "/images/thumbnails/xat-snap-percentile.jpg",
    accentHex: "#E50914",
    role: "Test Score Achievement",
    problem:
      "Standing out in intensely competitive national MBA entrance exams.",
    approach:
      "Disciplined quantitative, verbal, and decision-making preparation under strict time limits.",
    outcome:
      "Scored 99.5+ percentile in both XAT (1.35L candidates) and SNAP (1.42L candidates).",
    kpis: [
      { value: "99.5+", label: "XAT %ile" },
      { value: "99.5+", label: "SNAP %ile" },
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
    posterImage: "/images/thumbnails/class-12-board.jpg",
    accentHex: "#E50914",
    role: "Academic Distinction",
    problem: "Achieving statewide excellence across 3.71L appearing students.",
    approach: "Consistent structured preparation across core board subjects.",
    outcome: "Secured 99.84 percentile statewide, earning regional press coverage.",
    kpis: [{ value: "99.84%", label: "Percentile" }],
    stack: ["Academic Excellence", "Consistency"],
  },
];

export const ALL_ITEMS: CatalogItem[] = [
  ...PROJECTS,
  ...CASE_COMPS,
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

export type ViewerProfileId = "recruiter" | "founder" | "growth" | "builder";

export type CategoryFilter =
  | "All"
  | "Growth & P&L"
  | "Products & Tools"
  | "Dashboards"
  | "Brand & Strategy"
  | "Automation";

export type CardKind =
  | "project"
  | "experience"
  | "casecomp"
  | "venture"
  | "education"
  | "credential";

export interface ViewerProfile {
  id: ViewerProfileId;
  initial: string;
  label: string;
  shortLabel: string;
  tileBg: string;
  tileAccent: string;
  heroEyebrow: string;
  heroTagline: string;
  heroBio: string;
  priorityOrder: string[];
  sectionOrder: Array<
    | "projects"
    | "experience"
    | "casecomps"
    | "ventures"
    | "skills"
    | "education"
    | "credentials"
  >;
  subtitle: string;
}

export interface KpiStat {
  value: string;
  label: string;
  detail?: string;
}

export interface EpisodeItem {
  number: string;
  title: string;
  summary: string;
  tag: string;
}

export interface FlowStep {
  label: string;
  sublabel?: string;
  highlight?: boolean;
}

export interface ExternalLink {
  label: string;
  href: string;
  kind: "github" | "releases" | "live" | "linkedin";
}

export interface CatalogItem {
  slug: string;
  kind: CardKind;
  eyebrow: string;
  title: string;
  organization?: string;
  period: string;
  shortSummary: string;
  hoverImpact: string;
  categories: Exclude<CategoryFilter, "All">[];
  visibility: "public" | "private" | "cv";
  deckPdfPath?: string;
  slideCount?: number;
  trailerVideoPath?: string;
  posterImage?: string;
  gradientClass?: string;
  accentHex: string;
  role: string;
  location?: string;
  problem: string;
  approach: string;
  outcome: string;
  kpis: KpiStat[];
  episodes?: EpisodeItem[];
  architectureFlow?: FlowStep[];
  stack: string[];
  links?: ExternalLink[];
  featuredRank?: Partial<Record<ViewerProfileId, number>>;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

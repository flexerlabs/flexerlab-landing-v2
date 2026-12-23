export interface ServiceItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
  readonly timeline: string;
  readonly idealFor: string;
  readonly engagementModel: string;
}



export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "ai-automation",
    slug: "ai-automation",
    title: "AI Automation",
    summary:
      "Custom LLM workflows, autonomous agents, and API integrations that eliminate repetitive manual work and connect your internal tools.",
    deliverables: [
      "Workflow orchestration & agentic pipelines",
      "RAG & structured data extraction systems",
      "CRM, Slack & webhook integrations",
      "Evaluation, guardrails & observability",
    ],
    timeline: "2–6 weeks",
    idealFor:
      "Operations and product teams automating high-volume workflows.",
    engagementModel: "Fixed-scope sprint or iterative automation retainer",
  },
  {
    id: "landing-pages",
    slug: "landing-pages",
    title: "Landing Pages",
    summary:
      "High-converting, editorial-grade marketing pages engineered with Next.js, crisp typography, and intentional motion.",
    deliverables: [
      "Custom responsive UI & visual direction",
      "Smooth GSAP & Motion scroll storytelling",
      "Core Web Vitals & technical SEO optimization",
      "CMS or analytics integration & handoff",
    ],
    timeline: "1–3 weeks",
    idealFor:
      "Founders and growth teams launching products or repositioning brands.",
    engagementModel: "Fixed-fee design & engineering sprint",
  },
  {
    id: "mobile-applications",
    slug: "mobile-applications",
    title: "Mobile Applications",
    summary:
      "Cross-platform iOS and Android apps built with native-feeling gestures, offline resilience, and reliable backend sync.",
    deliverables: [
      "iOS & Android app architecture (React Native / Expo)",
      "Polished UI components & fluid navigation",
      "Auth, push notifications & API integration",
      "App Store & Play Store release preparation",
    ],
    timeline: "4–10 weeks",
    idealFor:
      "Product teams shipping v1 mobile apps or modernizing existing experiences.",
    engagementModel: "Milestone-based build or embedded engineering squad",
  },
];
export interface ServicePricingPlan {
  readonly id: string;
  readonly slug: string;
  readonly category: string;
  readonly title: string;
  readonly summary: string;
  readonly price: string;
  readonly priceLabel: string;
  readonly timeline: string;
  readonly idealFor: string;
  readonly deliverables: readonly string[];
  readonly ctaLabel: string;
  readonly featured: boolean;
}


export const SERVICE_PRICING_PLANS: readonly ServicePricingPlan[] = [
  {
    id: "landing-page-website-planning",
    slug: "landing-page-website-planning",
    category: "Web Strategy & Build",
    title: "Landing Page & Website Planning",
    summary:
      "End-to-end site planning, conversion-focused information architecture, and responsive Next.js implementation built for speed and clarity.",
    price: "$2,400",
    priceLabel: "Starting fixed scope",
    timeline: "2–3 weeks",
    idealFor:
      "Founders and product teams launching a flagship site or product release.",
    deliverables: [
      "Sitemap, user-flow & section-by-section wireframe plan",
      "Messaging hierarchy & conversion-ready layout architecture",
      "Responsive Next.js & TypeScript build with clean motion",
      "SEO metadata, Core Web Vitals & WCAG 2.2 AA polish",
      "Full repository handoff ready for your team to edit",
    ],
    ctaLabel: "Plan Your Website",
    featured: false,
  },
  {
    id: "ai-automation-system",
    slug: "ai-automation-system",
    category: "Applied AI & Workflows",
    title: "AI Automation System",
    summary:
      "Production-grade AI workflows, custom agents, and typed tool integrations engineered to eliminate manual bottlenecks reliably.",
    price: "$4,800",
    priceLabel: "Starting system build",
    timeline: "3–6 weeks",
    idealFor:
      "Operations and growth teams automating intake, routing, and knowledge workflows.",
    deliverables: [
      "Workflow audit, orchestration blueprint & human-in-the-loop gates",
      "Custom LLM agents, RAG pipelines & CRM / API connectors",
      "Schema-validated outputs with deterministic fallback logic",
      "Evaluation suite, usage guardrails & live observability",
      "Operational runbooks & full infrastructure ownership",
    ],
    ctaLabel: "Scope AI Automation",
    featured: true,
  },
];
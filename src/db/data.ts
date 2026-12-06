export interface NavLink {
  readonly href: string;
  readonly label: string;
}

export interface SocialLink {
  readonly platform: string;
  readonly label: string;
  readonly href: string;
}

export interface OfficeHub {
  readonly city: string;
  readonly region: string;
  readonly timezone: string;
}

export interface ContactDetails {
  readonly email: string;
  readonly supportEmail: string;
  readonly responseTime: string;
  readonly location: string;
  readonly availability: string;
  readonly hubs: readonly OfficeHub[];
  readonly socials: readonly SocialLink[];
  readonly nextSteps: readonly string[];
}

export interface SiteConfig {
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly url: string;
  readonly email: string;
  readonly location: string;
  readonly responseTime: string;
  readonly copyrightYear: number;
}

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

export interface ProcessStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export type ProjectCategory =
  | "Web Platform"
  | "Design System"
  | "Developer Tooling";

export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
}

export interface ProjectCaseStudy {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly client: string;
  readonly category: ProjectCategory;
  readonly year: string;
  readonly featured: boolean;
  readonly image: string;
  readonly imageAlt: string;
  readonly summary: string;
  readonly outcome: string;
  readonly metrics: readonly ProjectMetric[];
  readonly stack: readonly string[];
}

export interface TestimonialItem {
  readonly id: string;
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly company: string;
}

export interface DeliveryStandard {
  readonly label: string;
  readonly value: string;
}

export type FaqCategory =
  | "Engagement"
  | "Technology"
  | "Delivery"
  | "Support";

export interface FaqItem {
  readonly id: string;
  readonly category: FaqCategory;
  readonly question: string;
  readonly answer: string;
}

export interface ContactFormOptions {
  readonly serviceScopes: readonly string[];
  readonly timelines: readonly string[];
}

export const SITE_CONFIG: SiteConfig = {
  name: "FlexerLabs",
  tagline: "Modular Software & Product Engineering",
  description:
    "FlexerLabs designs and engineers dependable web platforms, design systems, and developer tools built to ship cleanly.",
  url: "https://flexerlabs.com",
  email: "hello@flexerlabs.com",
  location: "Remote-first · San Francisco & Bengaluru",
  responseTime: "Within 1 business day",
  copyrightYear: 2026,
};

export const CONTACT_DETAILS: ContactDetails = {
  email: SITE_CONFIG.email,
  supportEmail: "support@flexerlabs.com",
  responseTime: SITE_CONFIG.responseTime,
  location: SITE_CONFIG.location,
  availability: "Accepting Q2 & Q3 engineering engagements",
  hubs: [
    {
      city: "San Francisco",
      region: "North America",
      timezone: "America/Los_Angeles (PT)",
    },
    {
      city: "Bengaluru",
      region: "Asia-Pacific",
      timezone: "Asia/Kolkata (IST)",
    },
  ],
  socials: [
    {
      platform: "GitHub",
      label: "github.com/flexerlabs",
      href: "https://github.com/flexerlabs",
    },
    {
      platform: "LinkedIn",
      label: "linkedin.com/company/flexerlabs",
      href: "https://linkedin.com/company/flexerlabs",
    },
    {
      platform: "X",
      label: "@flexerlabs",
      href: "https://x.com/flexerlabs",
    },
  ],
  nextSteps: [
    "We review your brief and current architecture.",
    "We schedule a 30-minute technical alignment call.",
    "You receive a scoped milestone plan within 48 hours.",
  ],
};

export const PRIMARY_NAV_LINKS: readonly NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact-us", label: "Contact" },
];

export const LEGAL_NAV_LINKS: readonly NavLink[] = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/tnc", label: "Terms & Conditions" },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-platforms",
    slug: "web-platforms",
    title: "Web Platforms & Applications",
    summary:
      "Full-stack Next.js and TypeScript applications engineered for sub-second navigation, predictable state, and long-term maintainability.",
    deliverables: [
      "App Router architecture & Server Components",
      "Typed API contracts & database modeling",
      "Core Web Vitals optimization (LCP, INP, CLS)",
      "Automated CI/CD & end-to-end verification",
    ],
    timeline: "4–10 weeks",
    idealFor: "Product teams launching v1 or modernizing legacy monoliths.",
    engagementModel: "Fixed-scope milestone or embedded sprint squad",
  },
  {
    id: "design-systems",
    slug: "design-systems",
    title: "Design Systems & UI Architecture",
    summary:
      "Accessible, token-driven component libraries built on Base UI or Radix primitives with strict keyboard and screen-reader guarantees.",
    deliverables: [
      "Semantic design tokens & Tailwind v4 themes",
      "WCAG 2.2 AA compliant UI primitives",
      "Interactive documentation & Storybook / registry setup",
      "Tiered reduced-motion & micro-interaction standards",
    ],
    timeline: "3–6 weeks",
    idealFor:
      "Multi-product organizations aligning velocity and visual consistency.",
    engagementModel: "Dedicated design-engineering sprint",
  },
  {
    id: "developer-tooling",
    slug: "developer-tooling",
    title: "Developer Tooling & Internal Systems",
    summary:
      "CLIs, SDKs, workflow orchestrators, and observability dashboards that remove friction from daily engineering work.",
    deliverables: [
      "Type-safe SDKs & schema-validated pipelines",
      "Real-time telemetry & operational consoles",
      "Build-time codegen & automated migration scripts",
      "Comprehensive technical documentation",
    ],
    timeline: "4–8 weeks",
    idealFor:
      "Platform and infrastructure teams scaling internal developer experience.",
    engagementModel: "Milestone-based architecture & delivery",
  },
  {
    id: "architecture-audits",
    slug: "architecture-audits",
    title: "Performance & Accessibility Audits",
    summary:
      "Deep diagnostic reviews of rendering bottlenecks, bundle bloat, hydration mismatches, and WCAG compliance—delivered with ready-to-merge fixes.",
    deliverables: [
      "Lighthouse & Core Web Vitals profiling",
      "Keyboard, focus-order & assistive-tech remediation",
      "Client/server boundary refactoring plan",
      "Prioritized engineering roadmap & pairing sessions",
    ],
    timeline: "1–2 weeks",
    idealFor:
      "Teams preparing for enterprise procurement or high-traffic launches.",
    engagementModel: "Fixed-fee diagnostic & remediation sprint",
  },
];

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

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    step: "01",
    title: "Architecture & Scope",
    description:
      "We audit your current system or product brief, define typed boundaries, and lock in clear milestone deliverables.",
  },
  {
    step: "02",
    title: "Foundation & Primitives",
    description:
      "Design tokens, accessible UI primitives, and core data models are established early so features compose cleanly.",
  },
  {
    step: "03",
    title: "Iterative Shipping",
    description:
      "Weekly pull requests directly in your repository with strict TypeScript checks, Lighthouse verification, and review.",
  },
  {
    step: "04",
    title: "Documentation & Handoff",
    description:
      "Your engineers inherit readable code, component docs, and zero-surprise operational runbooks.",
  },
];

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    id: "meridian-console",
    slug: "meridian-cloud-console",
    title: "Meridian Cloud Console",
    client: "Meridian Compute",
    category: "Web Platform",
    year: "2026",
    featured: true,
    image: "/images/projects/meridian-cloud-console.jpg",
    imageAlt:
      "Meridian Cloud Console dashboard interface showing active nodes, 18 ms global latency, network throughput chart, and healthy multi-region indicators.",
    summary:
      "Re-architected a multi-region infrastructure control plane into a streaming Next.js App Router application with optimistic mutations and zero layout shift.",
    outcome:
      "Cut median page-to-interactive time in half while supporting 40k+ concurrent telemetry streams.",
    metrics: [
      { label: "LCP Improvement", value: "2.9s to 1.1s" },
      { label: "Bundle Reduction", value: "-44%" },
      { label: "Accessibility", value: "WCAG 2.2 AA" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Base UI"],
  },
  {
    id: "kestrel-ui",
    slug: "kestrel-token-component-system",
    title: "Kestrel Token & Component System",
    client: "Kestrel Financial",
    category: "Design System",
    year: "2026",
    featured: true,
    image: "/images/projects/kestrel-design-system.svg",
    imageAlt:
      "Kestrel Token and Component System board displaying semantic cobalt and slate color tokens, interactive Base UI primitives, and type scale specimens.",
    summary:
      "Unified four disparate product surfaces under a single semantic token architecture and 38 accessible UI primitives with automated contrast checks.",
    outcome:
      "Reduced new feature UI assembly time by 60% across six autonomous product squads.",
    metrics: [
      { label: "Adopted Squads", value: "6 teams" },
      { label: "Components", value: "38 primitives" },
      { label: "UI Defects", value: "-52%" },
    ],
    stack: ["React 19", "Base UI", "Tailwind v4", "Motion"],
  },
  {
    id: "vanguard-cli",
    slug: "vanguard-schema-pipeline-studio",
    title: "Vanguard Schema & Pipeline Studio",
    client: "Vanguard Data",
    category: "Developer Tooling",
    year: "2025",
    featured: true,
    image: "/images/projects/vanguard-pipeline-studio.jpg",
    imageAlt:
      "Vanguard Schema and Pipeline Studio interface showing connected Ingest Source, Schema Validator, and Pipeline Output nodes beside a verified JSON schema panel.",
    summary:
      "Designed and built a visual schema diffing studio paired with a local-first CLI for validating distributed event contracts before deployment.",
    outcome:
      "Eliminated breaking schema deploys across 18 microservices within the first quarter.",
    metrics: [
      { label: "Contract Checks", value: "100% pre-merge" },
      { label: "Rollbacks", value: "0 in 6 mos" },
      { label: "CLI Latency", value: "<120ms" },
    ],
    stack: ["TypeScript", "Zod", "GSAP", "Next.js"],
  },
  {
    id: "northstar-docs",
    slug: "northstar-interactive-documentation",
    title: "Northstar Interactive Documentation",
    client: "Northstar API",
    category: "Web Platform",
    year: "2025",
    featured: false,
    image: "/images/projects/northstar-api-docs.svg",
    imageAlt:
      "Northstar Interactive Documentation split-pane interface with endpoint navigation, request body schema parameters, and a live TypeScript API console.",
    summary:
      "Built a static-first API reference and interactive sandbox with instant client-side filtering, keyboard-first navigation, and live code generation.",
    outcome:
      "Increased developer time-to-first-API-call completion rate from 41% to 78%.",
    metrics: [
      { label: "Activation Rate", value: "+37 pts" },
      { label: "Search Latency", value: "<15ms" },
      { label: "Lighthouse", value: "99 / 100" },
    ],
    stack: ["Next.js", "MDX", "TypeScript", "GSAP"],
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "elena-vance",
    quote:
      "FlexerLabs didn't just hand over mockups—they refactored our entire client/server boundary and left our team with a design system we actually enjoy maintaining.",
    author: "Elena Vance",
    role: "VP of Engineering",
    company: "Meridian Compute",
  },
  {
    id: "arjun-mehta",
    quote:
      "Their attention to keyboard navigation, reduced-motion behavior, and clean TypeScript contracts set a new bar for how our internal squads ship.",
    author: "Arjun Mehta",
    role: "Head of Product Platform",
    company: "Kestrel Financial",
  },
  {
    id: "marcus-lindqvist",
    quote:
      "Every milestone landed on schedule with zero fluff. We went from fragmented legacy pages to a cohesive, 99-Lighthouse platform in eight weeks.",
    author: "Marcus Lindqvist",
    role: "CTO",
    company: "Northstar API",
  },
];

export const DELIVERY_STANDARDS: readonly DeliveryStandard[] = [
  { label: "Core Web Vitals target", value: "90+ Lighthouse" },
  { label: "Accessibility baseline", value: "WCAG 2.2 AA" },
  { label: "Typical delivery window", value: "4–10 weeks" },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: "engagement-model",
    category: "Engagement",
    question: "How does a typical FlexerLabs engagement work?",
    answer:
      "We start with a focused scoping call to align on architecture, constraints, and measurable outcomes. From there, we work in 1- or 2-week milestones with direct Slack/GitHub collaboration, shipping working software into your repository from week one.",
  },
  {
    id: "tech-stack",
    category: "Technology",
    question: "What technologies do you specialize in?",
    answer:
      "Our core stack is Next.js (App Router), React, TypeScript in strict mode, Tailwind CSS, Base UI / shadcn/ui, GSAP for scroll-driven and timeline choreography, and Motion for interactive UI state transitions.",
  },
  {
    id: "existing-codebase",
    category: "Delivery",
    question:
      "Can you work inside an existing codebase instead of starting from scratch?",
    answer:
      "Yes. Most of our engagements involve modernizing an existing Next.js or React product—improving Core Web Vitals, untangling hydration issues, establishing a token-based design system, or auditing WCAG 2.2 AA accessibility.",
  },
  {
    id: "timeline-pricing",
    category: "Engagement",
    question: "What are your typical timelines and pricing structures?",
    answer:
      "Audits and focused design-system sprints take 1 to 3 weeks. Full platform builds or major product overhauls typically run 4 to 10 weeks. We offer fixed-scope milestone pricing or dedicated monthly retainers depending on how your team prefers to operate.",
  },
  {
    id: "handoff",
    category: "Support",
    question: "What happens after launch?",
    answer:
      "Everything we build is documented, typed, and tested for your internal engineers to own effortlessly. We also offer optional post-launch retainers for ongoing feature velocity, performance monitoring, and design system governance.",
  },
];

export const CONTACT_FORM_OPTIONS: ContactFormOptions = {
  serviceScopes: [
    ...SERVICE_PRICING_PLANS.map((plan) => plan.title),
    ...SERVICES_DATA.map((service) => service.title),
    "General Technical Advisory",
  ],
  timelines: [
    "Immediate (within 2 weeks)",
    "This quarter (1–3 months)",
    "Exploratory / planning ahead",
  ],
};

export const DATABASE = {
  site: SITE_CONFIG,
  contact: CONTACT_DETAILS,
  navigation: {
    primary: PRIMARY_NAV_LINKS,
    legal: LEGAL_NAV_LINKS,
  },
  services: SERVICES_DATA,
  servicePricing: SERVICE_PRICING_PLANS,
  process: PROCESS_STEPS,
  projects: PROJECTS_DATA,
  testimonials: TESTIMONIALS_DATA,
  deliveryStandards: DELIVERY_STANDARDS,
  faq: FAQ_DATA,
  contactFormOptions: CONTACT_FORM_OPTIONS,
} as const;

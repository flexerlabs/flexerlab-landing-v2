export const SITE_CONFIG = {
  name: "FlexerLabs",
  tagline: "Modular Software & Product Engineering",
  description:
    "FlexerLabs designs and engineers dependable web platforms, design systems, and developer tools built to ship cleanly.",
  url: "https://flexerlabs.com",
  email: "hello@flexerlabs.com",
  location: "Remote-first · San Francisco & Bengaluru",
  responseTime: "Within 1 business day",
  copyrightYear: 2026,
} as const;

export const PRIMARY_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact-us", label: "Contact" },
] as const;

export const LEGAL_NAV_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/tnc", label: "Terms & Conditions" },
] as const;

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
}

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
    idealFor: "Multi-product organizations aligning velocity and visual consistency.",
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
    idealFor: "Platform and infrastructure teams scaling internal developer experience.",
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
    idealFor: "Teams preparing for enterprise procurement or high-traffic launches.",
  },
];

export interface ProjectCaseStudy {
  id: string;
  title: string;
  client: string;
  category: "Web Platform" | "Design System" | "Developer Tooling";
  year: string;
  summary: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  stack: string[];
}

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    id: "meridian-console",
    title: "Meridian Cloud Console",
    client: "Meridian Compute",
    category: "Web Platform",
    year: "2026",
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
    title: "Kestrel Token & Component System",
    client: "Kestrel Financial",
    category: "Design System",
    year: "2026",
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
    title: "Vanguard Schema & Pipeline Studio",
    client: "Vanguard Data",
    category: "Developer Tooling",
    year: "2025",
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
    title: "Northstar Interactive Documentation",
    client: "Northstar API",
    category: "Web Platform",
    year: "2025",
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

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    quote:
      "FlexerLabs didn't just hand over mockups—they refactored our entire client/server boundary and left our team with a design system we actually enjoy maintaining.",
    author: "Elena Vance",
    role: "VP of Engineering",
    company: "Meridian Compute",
  },
  {
    quote:
      "Their attention to keyboard navigation, reduced-motion behavior, and clean TypeScript contracts set a new bar for how our internal squads ship.",
    author: "Arjun Mehta",
    role: "Head of Product Platform",
    company: "Kestrel Financial",
  },
  {
    quote:
      "Every milestone landed on schedule with zero fluff. We went from fragmented legacy pages to a cohesive, 99-Lighthouse platform in eight weeks.",
    author: "Marcus Lindqvist",
    role: "CTO",
    company: "Northstar API",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: "engagement-model",
    question: "How does a typical FlexerLabs engagement work?",
    answer:
      "We start with a focused scoping call to align on architecture, constraints, and measurable outcomes. From there, we work in 1- or 2-week milestones with direct Slack/GitHub collaboration, shipping working software into your repository from week one.",
  },
  {
    id: "tech-stack",
    question: "What technologies do you specialize in?",
    answer:
      "Our core stack is Next.js (App Router), React, TypeScript in strict mode, Tailwind CSS, Base UI / shadcn/ui, GSAP for scroll-driven and timeline choreography, and Motion for interactive UI state transitions.",
  },
  {
    id: "existing-codebase",
    question: "Can you work inside an existing codebase instead of starting from scratch?",
    answer:
      "Yes. Most of our engagements involve modernizing an existing Next.js or React product—improving Core Web Vitals, untangling hydration issues, establishing a token-based design system, or auditing WCAG 2.2 AA accessibility.",
  },
  {
    id: "timeline-pricing",
    question: "What are your typical timelines and pricing structures?",
    answer:
      "Audits and focused design-system sprints take 1 to 3 weeks. Full platform builds or major product overhauls typically run 4 to 10 weeks. We offer fixed-scope milestone pricing or dedicated monthly retainers depending on how your team prefers to operate.",
  },
  {
    id: "handoff",
    question: "What happens after launch?",
    answer:
      "Everything we build is documented, typed, and tested for your internal engineers to own effortlessly. We also offer optional post-launch retainers for ongoing feature velocity, performance monitoring, and design system governance.",
  },
];

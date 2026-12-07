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

export type ProjectCategory =
  | "Web Platform"
  | "Design System"
  | "Developer Tooling";

export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
}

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
      "Streaming Next.js App Router control plane with optimistic mutations and zero layout shift.",
    outcome:
      "Halved median time-to-interactive across 40k+ live telemetry streams.",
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
      "Unified semantic token architecture and 38 accessible UI primitives across four product surfaces.",
    outcome:
      "Cut new feature UI assembly time by 60% across six product squads.",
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
      "Visual schema diffing studio paired with a local-first CLI for distributed event contracts.",
    outcome:
      "Eliminated breaking schema deploys across 18 microservices.",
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
      "Static-first API reference and interactive sandbox with instant search and live codegen.",
    outcome:
      "Lifted developer time-to-first-API-call completion from 41% to 78%.",
    metrics: [
      { label: "Activation Rate", value: "+37 pts" },
      { label: "Search Latency", value: "<15ms" },
      { label: "Lighthouse", value: "99 / 100" },
    ],
    stack: ["Next.js", "MDX", "TypeScript", "GSAP"],
  },
];
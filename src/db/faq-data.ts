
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
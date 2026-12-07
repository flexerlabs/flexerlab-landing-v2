import { FAQ_DATA } from "./faq-data";
import { SERVICE_PRICING_PLANS } from "./pricing-data";
import { PROJECTS_DATA } from "./project-data";
import { SERVICES_DATA } from "./service-data";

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


export interface ProcessStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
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

export type SocialPlatform =
  | "instagram"
  | "twitter"
  | "linkedin"
  | "reddit"
  | "youtube";

export interface FooterSocialLink {
  readonly id: SocialPlatform;
  readonly label: string;
  readonly href: string;
}

export const FOOTER_SOCIAL_LINKS: readonly FooterSocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/flexerlabs",
  },
  {
    id: "twitter",
    label: "Twitter",
    href: "https://x.com/flexerlabs",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/flexerlabs",
  },
  {
    id: "reddit",
    label: "Reddit",
    href: "https://www.reddit.com/r/flexerlabs",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@flexerlabs",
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

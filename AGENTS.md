# AGENTS.md — Premium Animated Landing Page

## 1. Project Overview

Build a premium, modern, Apple-inspired landing page using Next.js, TypeScript, Tailwind CSS, GSAP, and Motion.

The website should deliver an exceptional visual experience through:

- Minimalist and elegant design.
- Typography-driven layouts.
- Smooth, intentional animations.
- Scroll-based storytelling.
- Subtle micro-interactions.
- Responsive-first development.
- High performance and accessibility.
- Production-quality architecture.

### Design Philosophy

Follow Apple's design philosophy:

- Simplicity over complexity.
- Content-first visual hierarchy.
- Generous whitespace.
- Precise typography and spacing.
- Subtle gradients and restrained colors.
- Smooth, natural motion.
- High-quality imagery and visual consistency.

Avoid excessive animations, unnecessary gradients, cluttered layouts, and generic template designs.

The final result should feel polished, premium, and professionally art-directed.

---

## 2. Technology Stack

Use the latest stable, mutually compatible versions of the following technologies.

### Core

- Next.js (App Router)
- React
- TypeScript (strict mode)
- Tailwind CSS
- Node.js

### Animation

- GSAP — complex timelines, scroll-triggered animations, pinned sections, parallax, and advanced sequencing.
- Motion (formerly Framer Motion) — React-based entrance animations, layout transitions, gestures, and component interactions.

### UI and Utilities

- shadcn/ui — accessible UI primitives when necessary.
- Lucide React — consistent iconography.
- React Hook Form — form handling.
- Zod — schema validation.
- clsx and tailwind-merge — conditional styling.

### Code Quality

- ESLint
- Prettier
- TypeScript
- Husky (optional)
- lint-staged (optional)

Do not introduce additional dependencies unless they provide meaningful functionality.

---

## 3. Project Architecture

Use a feature-oriented and component-driven architecture.

Recommended structure:

```text
project/
├── public/
│   ├── images/
│   ├── videos/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── loading.tsx
│   |   ├── (home)
│   |   |  └──  page.tsx
│   |   ├── (terms)
│   |   |  ├──  privacy-policy
│   |   |  ├──  refund-policy
│   |   |  ├──  tnc
│   │   ├── contact-us
│   │   ├── projects
│   │   ├── services
|   |   
│   ├── components/
│   │   ├── layout/
│   │   │   ├── navbar.tsx
│   │   │   ├── footer.tsx
│   │   │   └── page-container.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── hero-section.tsx
│   │   │   ├── introduction-section.tsx
│   │   │   ├── features-section.tsx
│   │   │   ├── showcase-section.tsx
│   │   │   ├── testimonials-section.tsx
│   │   │   ├── faq-section.tsx
│   │   │   └── cta-section.tsx
│   │   │
│   │   ├── animations/
│   │   │   ├── fade-in.tsx
│   │   │   ├── reveal-text.tsx
│   │   │   ├── scroll-reveal.tsx
│   │   │   └── magnetic-button.tsx
│   │   │
│   │   └── ui/
│   │
│   ├── hooks/
│   │   ├── use-gsap.ts
│   │   └── use-media-query.ts
│   │
│   ├── lib/
│   │   ├── animations/
│   │   │   ├── gsap-config.ts
│   │   │   ├── animation-presets.ts
│   │   │   └── scroll-config.ts
│   │   │
│   │   └── utils.ts
│   │
│   ├── constants/
│   │   └── site-config.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   └── styles/
│       └── animations.css
│
├── .env.example
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── AGENTS.md
```

Adapt the structure to actual project requirements. Do not create empty directories or unnecessary abstraction layers.

### Architecture principles

1. Keep page composition inside `app/page.tsx`.
2. Extract every major landing page section into reusable components.
3. Keep animation logic separate from business and content logic.
4. Use Server Components by default.
5. Use Client Components only where browser APIs, GSAP, Motion, or interactions require them.
6. Keep shared configuration and reusable animation presets centralized.
7. Avoid deeply nested component structures.
8. Keep components small, focused, and maintainable.

---

## 4. Visual Design System

Establish a consistent design system before implementing sections.

### Color Palette

Use a restrained Apple-inspired color palette.

Suggested starting point:

| Token                | Value   |
| -------------------- | ------- |
| Background           | #FFFFFF |
| Secondary Background | #F5F5F7 |
| Primary Text         | #1D1D1F |
| Secondary Text       | #6E6E73 |
| Accent               | #0071E3 |
| Border               | #D2D2D7 |
| Dark Background      | #000000 |

Colors may be adjusted to match the project's brand identity.

### Typography

- Prefer system typography or a carefully selected modern sans-serif.
- Use clear typographic hierarchy.
- Use large, expressive hero headlines.
- Maintain readable body text.
- Apply controlled letter spacing.
- Avoid excessive font weights.

Use responsive typography with `clamp()`.

Example:

```css
.hero-title {
  font-size: clamp(3rem, 8vw, 7.5rem);
  line-height: 0.98;
  letter-spacing: -0.065em;
  font-weight: 600;
}
```

### Layout

- Use a consistent maximum content width.
- Maintain generous vertical spacing.
- Use CSS Grid and Flexbox appropriately.
- Prefer full-width visual sections where appropriate.
- Keep text widths readable.
- Avoid unnecessary borders, shadows, and decorative elements.

### Design Rules

- Every section must have a clear visual purpose.
- Use whitespace as a design element.
- Maintain visual consistency across all sections.
- Use subtle hover states.
- Avoid generic stock-template layouts.
- Do not use emoji as interface icons.
- Prefer high-quality visual assets over unnecessary CSS decoration.

---

## 5. Animation Architecture

GSAP and Motion must have clearly separated responsibilities.

### GSAP Responsibilities

Use GSAP for:

- Hero entrance timelines.
- Complex text animations.
- ScrollTrigger animations.
- Pinned storytelling sections.
- Horizontal scroll experiences.
- Parallax effects.
- Sequential animations.
- Coordinated multi-element transitions.

### Motion Responsibilities

Use Motion for:

- React component entrance animations.
- Hover and tap interactions.
- Button feedback.
- Dropdown and menu transitions.
- Modal transitions.
- Layout animations.
- Component-level state transitions.
- Gesture interactions.

### Important Rule

Never allow GSAP and Motion to control the same DOM element's animated properties simultaneously.

Use GSAP for timeline-driven and scroll-driven animations.

Use Motion for React-driven interaction and component state.

### GSAP Implementation Standards

- Register GSAP plugins in appropriate client-side modules.
- Use `useGSAP()` from `@gsap/react` where appropriate.
- Use scoped animation contexts.
- Use `gsap.matchMedia()` for responsive animation behavior.
- Use `ScrollTrigger` for scroll-based animation.
- Clean up animations and ScrollTriggers when components unmount.
- Avoid unnecessary global timelines.
- Avoid creating animations repeatedly during React renders.

Example:

```tsx
"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function HeroAnimation() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".hero-element", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });
    },
    { scope: container }
  );

  return (
    <section ref={container}>
      {/* Hero content */}
    </section>
  );
}
```

### Motion Implementation Standards

Prefer declarative animation variants.

Example:

```tsx
"use client";

import { motion } from "motion/react";

const variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export function AnimatedContent() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
    >
      <h2>Designed for simplicity.</h2>
    </motion.div>
  );
}
```

Use the current Motion React API and avoid deprecated package imports.

---

## 6. Animation Standards

All animations must feel intentional, natural, and premium.

### Preferred Animation Types

1. Fade and translate reveals.
2. Staggered text animations.
3. Mask-based image reveals.
4. Subtle parallax movement.
5. Scroll-triggered content transitions.
6. Smooth image scaling.
7. Button hover feedback.
8. Navigation transitions.
9. Section-based storytelling.
10. Controlled background movement.

### Timing Guidelines

| Animation           | Duration   |
| ------------------- | ---------- |
| Micro-interactions  | 150–250ms  |
| Button transitions  | 200–300ms  |
| Content reveals     | 500–800ms  |
| Hero sequences      | 800–1400ms |
| Section transitions | 500–1000ms |

These are starting guidelines, not mandatory values.

### Easing

Prefer:

- `power2.out`
- `power3.out`
- `power4.out`
- `expo.out`
- `circ.out`

Avoid excessive bouncing, elastic effects, and unnecessarily dramatic motion.

### Animation Performance

Prefer animating:

- `transform`
- `opacity`
- `clip-path` where appropriate

Avoid repeatedly animating:

- Width
- Height
- Top
- Left
- Layout-heavy properties

Use `will-change` sparingly and only when needed.

Do not animate every element on the page.

---

## 7. Landing Page Sections

Build a complete landing page with the following sections, adapting them to the actual project or business.

### 1. Navigation

- Minimal navigation bar.
- Logo and brand identity.
- Clear navigation links.
- Primary CTA.
- Responsive mobile menu.
- Optional transparent-to-solid scroll transition.
- Smooth menu open and close animations.

### 2. Hero Section

The hero is the most important visual section.

Requirements:

- Strong headline.
- Short supporting description.
- Primary and secondary CTA.
- Premium imagery or visual composition.
- Subtle entrance sequence.
- Optional background motion.
- Clear visual hierarchy.

The first viewport must immediately communicate the website's purpose.

### 3. Introduction Section

- Short brand introduction.
- Strong typography.
- Carefully controlled text reveals.
- Generous whitespace.
- Supporting visual content where appropriate.

### 4. Features / Services Section

- Clear feature presentation.
- Responsive grid layout.
- Subtle card interactions.
- Scroll-triggered reveals.
- Consistent iconography.

### 5. Showcase Section

- Large product or service imagery.
- Image reveal animations.
- Optional sticky storytelling.
- Controlled parallax.
- Strong visual composition.

### 6. Social Proof Section

- Testimonials.
- Client logos or trust indicators.
- Optional statistics.
- Subtle entrance transitions.

Only use genuine testimonials and factual claims.

### 7. FAQ Section

- Accessible accordion.
- Keyboard-friendly interactions.
- Smooth height transitions.
- Clear visual hierarchy.

### 8. CTA Section

- Strong closing message.
- Prominent CTA.
- Minimalist visual treatment.
- Subtle background or text animation.

### 9. Footer

- Brand information.
- Navigation links.
- Social links.
- Legal links where required.
- Copyright information.

Do not add sections simply to increase page length. Each section must contribute to the overall narrative.

---

## 8. Responsive Design

Use a mobile-first development approach.

Support:

- Small mobile devices.
- Large mobile devices.
- Tablets.
- Laptops.
- Desktop displays.
- Large desktop displays.

### Responsive Rules

- Use fluid typography.
- Use responsive spacing.
- Prevent horizontal overflow.
- Avoid fixed widths for primary content.
- Adjust animation complexity on smaller screens.
- Disable expensive parallax effects where necessary.
- Ensure touch-friendly interactions.
- Make mobile navigation fully functional.
- Avoid hover-only functionality.

Suggested breakpoints:

```text
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

Do not assume every animation should run identically across devices.

Use GSAP matchMedia or equivalent responsive logic.

---

## 9. Accessibility

Accessibility is mandatory.

Follow WCAG 2.2 AA principles where applicable.

Requirements:

- Semantic HTML.
- Proper heading hierarchy.
- Keyboard navigation.
- Visible focus indicators.
- Accessible navigation.
- Accessible buttons and links.
- Meaningful image alt text.
- Sufficient color contrast.
- Accessible form labels and errors.
- Proper ARIA attributes when necessary.
- Screen-reader-friendly content.

### Reduced Motion

Respect the user's motion preferences.

Implement:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Also implement reduced-motion handling in GSAP and Motion.

Do not rely on CSS alone when JavaScript animations are involved.

When reduced motion is enabled:

- Remove unnecessary parallax.
- Avoid pinned scrolling experiences.
- Replace elaborate transitions with simple state changes.
- Keep all content immediately accessible.

Animations must never prevent users from accessing content.

---

## 10. Performance Optimization

Performance is a core requirement.

### Next.js

- Use Server Components by default.
- Minimise Client Components.
- Use `next/image` for optimised images.
- Use `next/font` where appropriate.
- Use dynamic imports for heavy interactive components.
- Avoid unnecessary client-side data fetching.
- Optimize metadata and rendering.
- Avoid hydration mismatches.

### Animation

- Keep animation logic isolated.
- Avoid unnecessary event listeners.
- Clean up GSAP timelines and ScrollTriggers.
- Avoid excessive scroll handlers.
- Use efficient animation properties.
- Avoid unnecessary animation libraries.
- Limit simultaneous animations.

### Images and Videos

- Prefer WebP or AVIF where appropriate.
- Specify image dimensions.
- Use appropriate image sizes.
- Lazy-load below-the-fold images.
- Prioritize the hero's LCP image.
- Avoid autoplaying large videos without a clear purpose.
- Provide poster images for videos.

### Performance Targets

Aim for the following Lighthouse scores:

| Metric         | Target |
| -------------- | ------ |
| Performance    | 90+    |
| Accessibility  | 95+    |
| Best Practices | 95+    |
| SEO            | 95+    |

Core Web Vitals targets:

- LCP: 2.5 seconds or less.
- INP: 200ms or less.
- CLS: 0.1 or less.

Treat these as production goals, not guaranteed results.

---

## 11. SEO and Metadata

Implement:

- Unique page title.
- Meta description.
- Canonical URL where appropriate.
- Open Graph metadata.
- Twitter/X metadata.
- Favicon and application icons.
- Semantic page structure.
- Descriptive image alt text.
- Sitemap.
- Robots configuration.
- Structured data when relevant.

Use Next.js Metadata API.

Avoid keyword stuffing and duplicate metadata.

---

## 12. Code Quality Standards

Follow these principles:

### TypeScript

- Enable strict mode.
- Avoid `any`.
- Define reusable interfaces and types.
- Type component props.
- Handle nullable values.
- Avoid unnecessary type assertions.

### React

- Use functional components.
- Follow React Hooks rules.
- Avoid unnecessary re-renders.
- Keep state local where possible.
- Use stable keys.
- Avoid unnecessary effects.
- Never manipulate React-managed DOM in ways that conflict with React rendering.

### CSS

- Use Tailwind CSS utilities.
- Use reusable design tokens.
- Avoid excessive arbitrary values.
- Keep custom CSS organized.
- Avoid duplicated styles.
- Use CSS variables for design-system values.

### General

- Follow SOLID principles where appropriate.
- Avoid overengineering.
- Use descriptive naming.
- Keep components focused.
- Remove unused code and dependencies.
- Add comments only when they clarify non-obvious logic.
- Do not suppress TypeScript or ESLint errors without justification.

---

## 13. Functional Requirements

All interactive elements must work.

Verify:

- Navigation links.
- Mobile menu.
- CTA buttons.
- Smooth anchor navigation.
- Interactive cards.
- Accordion functionality.
- Forms and validation.
- External links.
- Scroll-triggered animations.
- Responsive interactions.

Never create buttons or links that appear functional but have no action.

Use placeholder content only when real content has not been supplied. Keep placeholder content easy to replace.

---

## 14. Development Workflow

Follow this implementation sequence.

### Phase 1 — Project Inspection

Before coding:

1. Inspect the existing repository.
2. Read `package.json`.
3. Check the Next.js version.
4. Inspect existing architecture.
5. Identify installed dependencies.
6. Inspect existing design assets.
7. Check existing configuration files.

Never overwrite existing project configuration without inspecting it first.

### Phase 2 — Foundation

1. Configure Tailwind CSS.
2. Configure TypeScript.
3. Set up global styles.
4. Establish design tokens.
5. Configure fonts.
6. Install required animation dependencies.
7. Create reusable layout components.

### Phase 3 — UI Development

1. Build navigation.
2. Build hero section.
3. Implement all content sections.
4. Build CTA and footer.
5. Establish responsive layouts.
6. Verify visual consistency.

Complete the basic page structure before adding complex animations.

### Phase 4 — Animation Development

1. Implement hero entrance animations.
2. Add text reveals.
3. Add scroll-triggered transitions.
4. Add image reveals.
5. Implement interactive hover states.
6. Add navigation transitions.
7. Implement reduced-motion behavior.
8. Verify animation cleanup.

Do not add animation merely for decoration.

### Phase 5 — Optimization

1. Optimize images.
2. Review client/server component boundaries.
3. Reduce unnecessary JavaScript.
4. Review animation performance.
5. Test responsive layouts.
6. Check accessibility.
7. Review SEO metadata.

### Phase 6 — Quality Assurance

Run:

```bash
yarn lint
yarn build
```

If the project uses another package manager, use its equivalent commands.

Verify:

- No TypeScript errors.
- No ESLint errors.
- No build errors.
- No hydration warnings.
- No broken links.
- No console errors.
- No horizontal overflow.
- No animation cleanup issues.
- No inaccessible interactions.

Fix all critical issues before declaring the task complete.

---

## 15. AI Agent Working Rules

When implementing this project, follow these rules:

1. Always inspect the project before making changes.
2. Understand the existing code before modifying it.
3. Never blindly replace existing files.
4. Prefer reusable components over duplicated markup.
5. Keep the visual design consistent.
6. Prioritize visual quality and usability equally.
7. Implement animations only after the underlying UI works.
8. Use GSAP and Motion according to their assigned responsibilities.
9. Never sacrifice accessibility for visual effects.
10. Never sacrifice performance for animations.
11. Do not introduce unnecessary dependencies.
12. Do not create unnecessary abstractions.
13. Do not leave unfinished sections.
14. Do not leave non-functional buttons.
15. Test the final production build.

### Important Visual Quality Rule

Do not produce a generic AI-generated landing page.

Avoid:

- Repetitive card layouts.
- Excessive rounded containers.
- Unnecessary gradients.
- Random floating decorative elements.
- Overused glassmorphism.
- Excessive animation.
- Inconsistent typography.
- Poor spacing.
- Unnecessary UI elements.

Every design decision should support the brand, message, and user experience.

---

## 16. Definition of Done

The project is complete only when:

- [ ] Complete landing page is implemented.
- [ ] All required sections are present.
- [ ] Apple-inspired design language is consistent.
- [ ] GSAP animations work correctly.
- [ ] Motion interactions work correctly.
- [ ] Animations are responsive.
- [ ] Reduced-motion preferences are respected.
- [ ] Mobile navigation works.
- [ ] All interactive elements function.
- [ ] Accessibility requirements are addressed.
- [ ] SEO metadata is implemented.
- [ ] Images and assets are optimized.
- [ ] No TypeScript errors.
- [ ] No ESLint errors.
- [ ] Production build succeeds.
- [ ] No critical browser console errors.

**Final Objective:** Deliver a premium, Apple-inspired animated landing page that combines minimalist design, sophisticated motion, excellent usability, accessibility, and production-grade engineering.

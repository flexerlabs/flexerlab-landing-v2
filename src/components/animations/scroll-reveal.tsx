"use client";

import { useRef, type ReactNode } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/animations/gsap-config";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  yOffset?: number;
  duration?: number;
  selector?: string;
}

/**
 * GSAP ScrollTrigger wrapper with tiered reduced-motion support:
 * - motionOK: subtle upward translate + opacity reveal
 * - motionReduce: short opacity cross-fade only (no spatial displacement)
 */
export function ScrollReveal({
  children,
  className,
  stagger = 0.08,
  yOffset = 20,
  duration = 0.65,
  selector = "[data-reveal]",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const root = containerRef.current;
      if (!root) return;

      const targets = root.querySelectorAll(selector);
      const animTargets = targets.length > 0 ? targets : [root];

      const mm = gsap.matchMedia();
      mm.add(
        {
          motionOK: "(prefers-reduced-motion: no-preference)",
          motionReduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const motionOK = Boolean(context.conditions?.motionOK);

          if (motionOK) {
            gsap.from(animTargets, {
              opacity: 0,
              y: yOffset,
              duration,
              stagger,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: root,
                start: "top 86%",
                once: true,
              },
            });
          } else {
            gsap.from(animTargets, {
              opacity: 0,
              duration: 0.15,
              stagger: 0.03,
              ease: "power1.out",
              scrollTrigger: {
                trigger: root,
                start: "top 92%",
                once: true,
              },
            });
          }
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { DATABASE } from "@/db/data";


export function FaqSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const [allExpanded, setAllExpanded] = useState(false);

  const handleToggleAll = () => {
    const container = listRef.current;
    if (!container) return;
    const next = !allExpanded;
    const items = container.querySelectorAll("details");
    for (const item of items) {
      item.open = next;
    }
    setAllExpanded(next);
  };

  const syncExpandedState = () => {
    const container = listRef.current;
    if (!container) return;
    const items = Array.from(container.querySelectorAll("details"));
    setAllExpanded(items.length > 0 && items.every((d) => d.open));
  };

  return (
    <section aria-labelledby="faq-heading" className="bg-white text-slate-900">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="border-x border-b border-slate-200/80 px-5 py-16 sm:px-8 sm:py-24">
          <ScrollReveal className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div data-reveal className="flex flex-col items-start gap-4">
              <h2
                id="faq-heading"
                className="text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.14] font-semibold tracking-[-0.03em] text-slate-950"
              >
                Frequently asked questions
              </h2>
              <p className="max-w-[38ch] text-[15.5px] leading-[1.6] text-slate-600">
                Practical details on how we scope, integrate with your engineers,
                and ship software.
              </p>
              <button
                type="button"
                aria-expanded={allExpanded}
                onClick={handleToggleAll}
                className="mt-2 inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-[14px] font-medium text-slate-900 transition-colors hover:border-[#1e47c2] hover:text-[#1e47c2] lg:text-[15px]"
              >
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            </div>

            <div
              ref={listRef}
              data-reveal
              className="faq-accordion border-t border-slate-200/90"
            >
              {DATABASE.faq.map((item) => (
                <details
                  key={item.id}
                  onToggle={syncExpandedState}
                  className="group"
                >
                  <summary className="text-[16px] font-semibold tracking-[-0.01em] text-slate-950 transition-colors hover:text-[#1e47c2] lg:text-[17px]">
                    <span>{item.question}</span>
                  </summary>
                  <div className="pb-5 ps-8 pe-2 text-[15px] leading-[1.65] text-slate-600 lg:text-[16px]">
                    <p className="max-w-[62ch]">{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

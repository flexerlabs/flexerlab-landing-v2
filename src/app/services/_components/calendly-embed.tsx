"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
      }) => void;
    };
  }
}

interface CalendlyEmbedProps {
  url?: string;
}

function buildCalendlyEmbedUrl(rawUrl?: string): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const hasPath = parsed.pathname.replaceAll("/", "").length > 0;
    if (!hasPath) {
      return null;
    }

    if (!parsed.searchParams.has("hide_event_type_details")) {
      parsed.searchParams.set("hide_event_type_details", "1");
    }
    if (!parsed.searchParams.has("hide_gdpr_banner")) {
      parsed.searchParams.set("hide_gdpr_banner", "1");
    }
    if (!parsed.searchParams.has("primary_color")) {
      parsed.searchParams.set("primary_color", "1e47c2");
    }
    if (!parsed.searchParams.has("text_color")) {
      parsed.searchParams.set("text_color", "0f172a");
    }
    if (!parsed.searchParams.has("background_color")) {
      parsed.searchParams.set("background_color", "ffffff");
    }

    return parsed.toString();
  } catch {
    return null;
  }
}

const DEFAULT_CALENDLY_URL = "https://calendly.com/flexerrlabs/30min";

export function CalendlyEmbed({ url }: CalendlyEmbedProps) {
  const targetUrl = url?.trim() || DEFAULT_CALENDLY_URL;
  const embedUrl = buildCalendlyEmbedUrl(targetUrl);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFrameReady, setIsFrameReady] = useState(false);

  const mountWidget = () => {
    const container = containerRef.current;
    if (!container || !embedUrl || !window.Calendly?.initInlineWidget) {
      return;
    }

    container.innerHTML = "";
    window.Calendly.initInlineWidget({
      url: embedUrl,
      parentElement: container,
    });
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !embedUrl) {
      return;
    }

    const observer = new MutationObserver(() => {
      if (container.querySelector("iframe")) {
        setIsFrameReady(true);
      }
    });

    observer.observe(container, { childList: true, subtree: true });

    if (window.Calendly?.initInlineWidget) {
      mountWidget();
    }

    return () => {
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [embedUrl]);

  if (!embedUrl) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white/80 p-6 text-center sm:p-10">
        <p className="font-mono text-[12.5px] font-semibold uppercase tracking-wider text-[#1e47c2]">
          Calendly Scheduling
        </p>
        <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-slate-950">
          Connect your Calendly link to display live availability
        </h3>
        <p className="mt-2.5 max-w-[52ch] text-[14.5px] leading-[1.6] text-slate-600">
          Set <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-800">MEETING_LINK</code> in{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-800">.env.local</code>{" "}
          to your Calendly scheduling URL (for example{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-800">
            https://calendly.com/your-team/30min
          </code>
          ) to embed the interactive calendar here.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact-us"
            className="inline-flex min-h-11 items-center rounded-xl bg-[#173ca6] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1e47c2]"
          >
            Send a project brief instead
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
        onLoad={mountWidget}
      />

      <div className="relative min-h-[700px] w-full">
        {!isFrameReady ? (
          <div
            aria-live="polite"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/90 text-[14px] text-slate-500"
          >
            <span className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-[#1e47c2]" />
            <span>Loading Calendly calendar...</span>
          </div>
        ) : null}

        <div
          ref={containerRef}
          className="calendly-inline-widget w-full"
          data-url={embedUrl}
          style={{ minWidth: "320px", height: "700px" }}
          aria-label="Calendly scheduling calendar"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-slate-50/70 px-5 py-3 text-[13px] text-slate-600">
        <span>Having trouble viewing the embedded calendar?</span>
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1e47c2] underline-offset-4 hover:underline"
        >
          Open Calendly in a new tab
        </a>
      </div>
    </div>
  );
}

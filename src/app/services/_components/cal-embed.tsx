"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useMemo } from "react";

interface CalEmbedProps {
  calLink?: string;
}

const DEFAULT_CAL_LINK = "flexerlabs/15-mins-talk-with-flexerlabs";
const CAL_NAMESPACE = "15-mins-talk-with-flexerlabs";

function normalizeCalLink(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    try {
      return new URL(trimmed).pathname.replace(/^\/+|\/+$/g, "");
    } catch {
      return trimmed.replace(/^\/+|\/+$/g, "");
    }
  }
  return trimmed.replace(/^\/+|\/+$/g, "");
}

export function CalEmbed({ calLink = DEFAULT_CAL_LINK }: CalEmbedProps) {
  const normalizedLink = useMemo(() => normalizeCalLink(calLink), [calLink]);
  const directUrl = `https://cal.com/${normalizedLink}`;

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal("ui", {
        cssVarsPerTheme: {
          light: { "cal-brand": "#2a58d9" },
          dark: { "cal-brand": "#2a58d9" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-white p-3 sm:p-5">
        <Cal
          namespace={CAL_NAMESPACE}
          calLink={normalizedLink}
          style={{ width: "100%", height: "100%", overflow: "hidden" }}
          config={{
            layout: "month_view",
            useSlotsViewOnSmallScreen: "true",
            theme: "auto",
          }}
        />
      </div>
      <div className="mt-2.5 flex items-center justify-end gap-2 text-[12.5px] text-slate-500">
        <span>Having trouble loading the calendar?</span>
        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#1e47c2] underline-offset-4 hover:underline"
        >
          Open on Cal.com
        </a>
      </div>
    </div>
  );
}

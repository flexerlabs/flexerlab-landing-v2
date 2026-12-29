import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import { CONTACT_DETAILS, SITE_DETAILS } from "@/db/data";

function buildWhatsAppUrl(): string {
  const rawNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? CONTACT_DETAILS.whatsapp.number;
  const digitsOnly = rawNumber.replace(/\D/g, "");
  const message = CONTACT_DETAILS.whatsapp.message.trim();
  const baseUrl = `https://wa.me/${digitsOnly}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
}

export function WhatsAppButton() {
  const href = buildWhatsAppUrl();

  return (
    <div className="group pointer-events-none fixed end-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-30 flex items-center gap-3 sm:end-6 sm:bottom-6">
      <span
        aria-hidden="true"
        className="pointer-events-none hidden translate-x-1 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap text-slate-900 opacity-0 shadow-[0_8px_24px_rgb(15,23,42,0.14)] backdrop-blur-sm transition-[opacity,transform] duration-200 group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block motion-reduce:translate-x-0"
      >
        Chat on WhatsApp
      </span>

      <div className="relative">
        <span
          aria-hidden="true"
          className="whatsapp-fab-pulse pointer-events-none absolute inset-0 rounded-full bg-[#1ea952]"
        />
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${SITE_DETAILS.name} on WhatsApp (opens in a new tab)`}
          title="Chat on WhatsApp"
          className="whatsapp-fab pointer-events-auto relative flex size-13 items-center justify-center rounded-full bg-[#1ea952] text-white shadow-[0_10px_28px_rgb(15,23,42,0.22)] ring-2 ring-white/85 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1e47c2] sm:size-14"
        >
          <HugeiconsIcon
            icon={WhatsappIcon}
            size={26}
            strokeWidth={1.85}
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}

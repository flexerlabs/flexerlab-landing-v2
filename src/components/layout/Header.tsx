"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact-us", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let rafId = 0;
    let lastCollapsedWidth = 0;

    const syncLayout = () => {
      const wasWide = header.classList.contains("is-wide");
      const currentWidth = header.clientWidth;

      if (!wasWide && currentWidth <= lastCollapsedWidth) {
        return;
      }

      const wasOpen = !wasWide && menu.matches(":popover-open");
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

      if (fitsInline) {
        lastCollapsedWidth = 0;
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        lastCollapsedWidth = currentWidth;
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // Ignore if top-layer promotion is unavailable during resize
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    syncLayout();

    const observer = new ResizeObserver(() => {
      syncLayout();
    });
    observer.observe(header);
    observer.observe(menu);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`site-header fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ${
        isScrolled
          ? "border-white/15 bg-[#173ca6]/82 shadow-[0_8px_24px_rgb(9,20,62,0.18)] backdrop-blur-md"
          : "border-[var(--hero-rail)] bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div
          ref={innerRef}
          className="header-inner flex min-h-16 items-center justify-between gap-4 py-3"
        >
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2.5 rounded-lg pe-2 text-white"
          >
            {/* <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z"
                fill="rgb(255 255 255 / 0.14)"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M12 7.5 16.5 10v4.5L12 17l-4.5-2.5V10L12 7.5Z"
                fill="#ffffff"
              />
            </svg> */}
            <Image src="/logo/logo.png" alt="logo" width={25} height={25}/> 
            <span className="text-[17px] font-semibold tracking-[-0.02em] text-white">
              FlexerLabs
            </span>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-2">
            <button
              type="button"
              popoverTarget={menuId}
              popoverTargetAction="toggle"
              aria-controls={menuId}
              className="menu-button inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-3.5 text-[14px] font-medium text-white transition-colors hover:bg-white/15"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>Menu</span>
            </button>

            <ul id={menuId} ref={menuRef} popover="auto" className="site-menu">
              {NAV_LINKS.map((item) => {
                const isCurrent = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-flex min-h-10 w-full items-center rounded-lg px-3.5 text-[14px] font-medium transition-colors ${
                        isCurrent
                          ? "bg-white/18 text-white underline decoration-[var(--accent-sun)] decoration-2 underline-offset-4"
                          : "text-[var(--ink-muted-on-blue)] hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/projects"
              className="cta-secondary hidden min-h-10 items-center rounded-lg border border-white/25 bg-white/10 px-3.5 text-[13.5px] font-medium text-white sm:inline-flex"
            >
              Explore Work
            </Link>
            <Link
              href="/contact-us"
              className="cta-primary inline-flex min-h-10 items-center rounded-lg bg-white px-4 text-[13.5px] font-semibold text-slate-950 shadow-sm"
            >
              Book a Call
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

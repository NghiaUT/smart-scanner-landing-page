"use client";

import React, { useEffect, useRef } from "react";
import { PROTOTYPE_RELEASE_URL } from "@/lib/links";

export function BrandLogoMark() {
  return (
    <a
      href="#"
      className="inline-flex shrink-0 items-center gap-2 rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
    >
      <img
        alt=""
        src="/app-logo.png"
        width={36}
        height={36}
        className="block size-9 shrink-0 object-contain"
      />
      <span className="whitespace-nowrap text-[16px] font-medium leading-none tracking-[-0.01em] text-[var(--ink-primary)]">
        Smart Study Scanner
      </span>
    </a>
  );
}

const NAV_LINKS = [
  { label: "Problem", href: "#problem", id: "problem" },
  { label: "Workflows", href: "#features", id: "features" },
  { label: "How it works", href: "#how-it-works", id: "how-it-works" },
  { label: "Screens", href: "#screens", id: "screens" },
  { label: "Design", href: "#design", id: "design" },
];

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a"));
    const supportsNativeScrollspy =
      typeof CSS !== "undefined" && CSS.supports("scroll-target-group: auto");

    if (supportsNativeScrollspy) {
      const syncAriaCurrent = () => {
        const currentLink = nav.querySelector("a:target-current");
        links.forEach((link) => {
          if (link === currentLink) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      };

      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
      window.addEventListener("hashchange", syncAriaCurrent);
      return () => {
        document.removeEventListener("scrollend", syncAriaCurrent);
        window.removeEventListener("hashchange", syncAriaCurrent);
      };
    }

    // IntersectionObserver fallback for browsers without CSS scroll-target-group
    const sections = NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const activeHref = `#${entry.target.id}`;
          links.forEach((link) => {
            const isActive = link.getAttribute("href") === activeHref;
            link.classList.toggle("target-current", isActive);
            if (isActive) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-hairline)] bg-[var(--surface-card)]">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 md:px-8 lg:px-12">
        <BrandLogoMark />

        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="primary-nav hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link rounded-[4px] whitespace-nowrap text-[14px] font-normal leading-5 text-[var(--ink-secondary)] transition-colors duration-150 hover:text-[var(--ink-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={PROTOTYPE_RELEASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center justify-center rounded-[6px] bg-[var(--brand-primary)] px-4 text-[14px] font-medium leading-5 text-white whitespace-nowrap transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--brand-primary-hover)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
        >
          Try prototype
        </a>
      </div>
    </header>
  );
}

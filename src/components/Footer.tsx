import React from "react";
import { BrandLogoMark } from "./Navbar";

export function Footer() {
  return (
    <footer className="w-full border-t border-[var(--border-hairline)] bg-[var(--surface-card)]">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-4 py-8 md:flex-row md:items-center md:px-8 lg:px-12">
        <BrandLogoMark />
        <p className="text-[13px] font-normal leading-5 text-[var(--ink-muted)]">
          © 2026 Smart Study Scanner — Team BaKoTuDu, CO3043 Mobile Application
          Development
        </p>
      </div>
    </footer>
  );
}

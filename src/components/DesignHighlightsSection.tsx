"use client";

import React, { useEffect, useRef, useState } from "react";

const COLOR_TOKENS = [
  {
    name: "Brand primary",
    hex: "#1D4ED8",
    role: "Primary actions, active filters",
    swatchBg: "#1D4ED8",
    lightSwatch: false,
  },
  {
    name: "Primary ink",
    hex: "#14181F",
    role: "Headings and document titles",
    swatchBg: "#14181F",
    lightSwatch: false,
  },
  {
    name: "Paper canvas",
    hex: "#F7F9FC",
    role: "Neutral reading background",
    swatchBg: "#F7F9FC",
    lightSwatch: true,
  },
  {
    name: "OCR ready",
    hex: "#157A4C",
    role: "Completed text status",
    swatchBg: "#157A4C",
    lightSwatch: false,
  },
];

const SYSTEM_ICONS = [
  {
    name: "Capture",
    svg: (
      <path
        d="M3 7V4H6M14 4H17V7M17 13V16H14M6 16H3V13M7 10H13"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    ),
  },
  {
    name: "Library",
    svg: (
      <path
        d="M4 4.5V15.5M8 4.5V15.5M12 4.5L15.5 15.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    ),
  },
  {
    name: "Subjects",
    svg: (
      <path
        d="M2.5 5.5H8L9.5 7.5H17.5V15.5H2.5V5.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    ),
  },
  {
    name: "Search",
    svg: (
      <>
        <circle cx="9" cy="9" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M13 13L17 17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </>
    ),
  },
  {
    name: "Date",
    svg: (
      <>
        <rect
          x="3"
          y="4.5"
          width="14"
          height="12"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M3 8.5H17M6.5 2.5V5M13.5 2.5V5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </>
    ),
  },
  {
    name: "Copy",
    svg: (
      <>
        <rect
          x="6.5"
          y="6.5"
          width="10"
          height="10"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M3.5 13.5V3.5H13.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </>
    ),
  },
];

export function DesignHighlightsSection() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [sampleQuery, setSampleQuery] = useState("");
  const [subjectChipOn, setSubjectChipOn] = useState(true);
  const [dateChipOn, setDateChipOn] = useState(false);
  const [ocrPhase, setOcrPhase] = useState<"ready" | "processing">("ready");
  const [docCount, setDocCount] = useState(7);

  const hexTimerRef = useRef<number | null>(null);
  const ocrTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hexTimerRef.current) window.clearTimeout(hexTimerRef.current);
      if (ocrTimerRef.current) window.clearTimeout(ocrTimerRef.current);
    };
  }, []);

  const handleCopyHex = (hex: string) => {
    setCopiedHex(hex);
    if (hexTimerRef.current) window.clearTimeout(hexTimerRef.current);
    hexTimerRef.current = window.setTimeout(() => {
      setCopiedHex((curr) => (curr === hex ? null : curr));
    }, 1500);
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
  };

  const handleAddDocument = () => {
    setDocCount((c) => c + 1);
    setOcrPhase("processing");
    if (ocrTimerRef.current) window.clearTimeout(ocrTimerRef.current);
    ocrTimerRef.current = window.setTimeout(() => {
      setOcrPhase("ready");
    }, 950);
  };

  const activeFilters = [
    subjectChipOn ? "Digital Electronics" : null,
    dateChipOn ? "12 Nov 2026" : null,
    sampleQuery.trim() ? `“${sampleQuery.trim()}”` : null,
  ].filter(Boolean);

  return (
    <section
      id="design"
      tabIndex={-1}
      className="w-full border-t border-[var(--border-hairline)] bg-[var(--surface-card)] py-16 outline-none lg:py-24"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 md:px-8 lg:px-12">
        <div className="flex max-w-[42rem] flex-col gap-3">
          <h2 className="text-[28px] font-medium leading-[34px] tracking-[-0.015em] text-[var(--ink-primary)] lg:text-[32px] lg:leading-[38px]">
            Visual identity and mobile system tokens
          </h2>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--ink-secondary)]">
            Every color role, type step, icon stroke, and 48px touch control
            syncs directly with the Figma component library.
          </p>
        </div>

        {/* Asymmetric 12-column live specimen sheet */}
        <div className="grid grid-cols-1 border-t border-l border-[var(--border-hairline)] lg:grid-cols-12">
          {/* Specimen 1: Interactive click-to-copy Color tokens */}
          <div className="flex flex-col gap-6 border-r border-b border-[var(--border-hairline)] p-6 lg:col-span-5 lg:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[16px] font-medium leading-6 text-[var(--ink-primary)]">
                Color roles
              </h3>
              <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                Click swatch to copy
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {COLOR_TOKENS.map((token) => {
                const isCopied = copiedHex === token.hex;
                return (
                  <button
                    key={token.hex}
                    type="button"
                    onClick={() => handleCopyHex(token.hex)}
                    className="group flex cursor-pointer items-center gap-3 rounded-[6px] p-2 text-left transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--surface-page)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
                  >
                    <span
                      aria-hidden="true"
                      className={`color-swatch-literal size-10 shrink-0 rounded-[6px] ${
                        token.lightSwatch
                          ? "border border-[var(--border-control)]"
                          : ""
                      }`}
                      style={{ backgroundColor: token.swatchBg }}
                    />
                    <span className="min-w-0">
                      <span className="block text-[14px] font-medium leading-5 text-[var(--ink-primary)]">
                        {token.name}
                      </span>
                      <span
                        className={`block font-mono text-[12px] leading-4 ${
                          isCopied
                            ? "text-[var(--status-ready)]"
                            : "text-[var(--ink-muted)]"
                        }`}
                      >
                        {isCopied ? "Copied" : token.hex}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[13px] font-normal leading-5 text-[var(--ink-secondary)]">
              Neutral surfaces keep lecture photos visually dominant while blue
              marks only primary actions and active matches.
            </p>
            <span className="sr-only" aria-live="polite">
              {copiedHex ? `Copied ${copiedHex} to clipboard` : ""}
            </span>
          </div>

          {/* Specimen 2: Type scale & OCR mono */}
          <div className="flex flex-col gap-6 border-r border-b border-[var(--border-hairline)] p-6 lg:col-span-7 lg:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[16px] font-medium leading-6 text-[var(--ink-primary)]">
                Type hierarchy
              </h3>
              <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                400 / 500 weights
              </span>
            </div>

            <div className="flex flex-col divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <span className="text-[24px] font-medium leading-7 tracking-[-0.015em] text-[var(--ink-primary)]">
                  Document Preview
                </span>
                <span className="shrink-0 font-mono text-[12px] tabular-nums text-[var(--ink-muted)]">
                  24 / 28px
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <span className="text-[16px] font-medium leading-6 text-[var(--ink-primary)]">
                  TTL NAND Gate Notes
                </span>
                <span className="shrink-0 font-mono text-[12px] tabular-nums text-[var(--ink-muted)]">
                  16 / 24px
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <span className="font-mono text-[13px] font-normal leading-5 text-[var(--brand-primary)]">
                  NAND · VIN1 · VIN2 · pull-up · +5V
                </span>
                <span className="shrink-0 font-mono text-[12px] tabular-nums text-[var(--ink-muted)]">
                  Mono 13px
                </span>
              </div>
            </div>
          </div>

          {/* Specimen 3: Iconography & 48px touch target */}
          <div className="flex flex-col gap-6 border-r border-b border-[var(--border-hairline)] p-6 lg:col-span-5 lg:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[16px] font-medium leading-6 text-[var(--ink-primary)]">
                Icons and touch targets
              </h3>
              <span className="font-mono text-[12px] tabular-nums text-[var(--ink-muted)]">
                1.5px stroke
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-3">
              {SYSTEM_ICONS.map((icon) => (
                <div
                  key={icon.name}
                  className="flex flex-col items-center gap-2 rounded-[6px] bg-[var(--surface-page)] px-2 py-3 text-[var(--ink-primary)]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    width={18}
                    height={18}
                    fill="none"
                  >
                    {icon.svg}
                  </svg>
                  <span className="text-[12px] font-normal leading-4 text-[var(--ink-secondary)]">
                    {icon.name}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[13px] font-normal leading-5 text-[var(--ink-secondary)]">
              Navigation bars, overflow menus, and floating actions maintain a
              minimum 48px tap target for one-handed use in lecture halls.
            </p>
          </div>

          {/* Specimen 4: Interactive Mobile UI Controls (Paradox of the active user) */}
          <div className="flex flex-col gap-6 border-r border-b border-[var(--border-hairline)] p-6 lg:col-span-7 lg:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[16px] font-medium leading-6 text-[var(--ink-primary)]">
                Interactive mobile controls
              </h3>
              <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                Try live tokens
              </span>
            </div>

            <div className="flex flex-col gap-5 rounded-[8px] bg-[var(--surface-page)] p-5">
              {/* Working sample search field */}
              <div className="relative flex items-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface-card)] px-3.5 focus-within:border-[var(--brand-primary)] focus-within:outline-2 focus-within:outline-offset-0 focus-within:outline-[var(--brand-primary)]/25">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  width={16}
                  height={16}
                  fill="none"
                  className="shrink-0 text-[var(--ink-primary)]"
                >
                  <circle
                    cx="9"
                    cy="9"
                    r="5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M13 13L17 17"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
                <input
                  type="search"
                  aria-label="Try sample document search"
                  value={sampleQuery}
                  onChange={(e) => setSampleQuery(e.target.value)}
                  placeholder="Search documents (try NAND)"
                  className="h-10 w-full bg-transparent px-3 text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
                />
              </div>

              {/* Interactive filter chips + non-blocking OCR status + 48px + Document FAB */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={subjectChipOn}
                    onClick={() => setSubjectChipOn((v) => !v)}
                    className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] border px-3 text-[13px] transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-enter)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] ${
                      subjectChipOn
                        ? "border-[var(--brand-primary)] bg-[var(--brand-subtle)] font-medium text-[var(--brand-primary)]"
                        : "border-[var(--border-control)] bg-[var(--surface-card)] font-normal text-[var(--ink-secondary)] hover:bg-[var(--surface-raised)]"
                    }`}
                  >
                    {subjectChipOn && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 14 14"
                        width={12}
                        height={12}
                        fill="none"
                      >
                        <path
                          d="M2.5 7.5L5.5 10.5L11.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="square"
                        />
                      </svg>
                    )}
                    Digital Electronics
                  </button>

                  <button
                    type="button"
                    aria-pressed={dateChipOn}
                    onClick={() => setDateChipOn((v) => !v)}
                    className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[6px] border px-3 text-[13px] transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-enter)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] ${
                      dateChipOn
                        ? "border-[var(--brand-primary)] bg-[var(--brand-subtle)] font-medium text-[var(--brand-primary)]"
                        : "border-[var(--border-control)] bg-[var(--surface-card)] font-normal text-[var(--ink-secondary)] hover:bg-[var(--surface-raised)]"
                    }`}
                  >
                    {dateChipOn && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 14 14"
                        width={12}
                        height={12}
                        fill="none"
                      >
                        <path
                          d="M2.5 7.5L5.5 10.5L11.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="square"
                        />
                      </svg>
                    )}
                    12 Nov 2026
                  </button>

                  {/* Live non-blocking OCR status with simultaneous icon swap */}
                  <span
                    aria-live="polite"
                    className={`inline-flex items-center gap-1.5 px-2 text-[13px] font-medium ${
                      ocrPhase === "processing"
                        ? "text-[var(--brand-primary)]"
                        : "text-[var(--status-ready)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-grid size-4 place-items-center"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        width={14}
                        height={14}
                        fill="none"
                        data-active={ocrPhase === "processing"}
                        className="swap-layer swap-icon ocr-spinner"
                      >
                        <circle
                          cx="8"
                          cy="8"
                          r="5.5"
                          stroke="currentColor"
                          strokeOpacity="0.25"
                          strokeWidth="1.75"
                        />
                        <path
                          d="M8 2.5A5.5 5.5 0 0 1 13.5 8"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                        />
                      </svg>
                      <svg
                        viewBox="0 0 16 16"
                        width={14}
                        height={14}
                        fill="none"
                        data-active={ocrPhase === "ready"}
                        className="swap-layer swap-icon"
                      >
                        <path
                          d="M3.5 8.5L6.5 11.5L12.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="square"
                        />
                      </svg>
                    </span>
                    {ocrPhase === "processing"
                      ? "Reading text..."
                      : "OCR completed"}
                  </span>
                </div>

                {/* Live 48px touch target button triggering non-blocking OCR preview */}
                <button
                  type="button"
                  onClick={handleAddDocument}
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-[8px] bg-[var(--brand-primary)] px-4 text-[14px] font-medium text-white transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--brand-primary-hover)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    width={14}
                    height={14}
                    fill="none"
                  >
                    <path
                      d="M8 3V13M3 8H13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="square"
                    />
                  </svg>
                  Document
                </button>
              </div>

              {/* Quiet live specimen readout */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[12px] tabular-nums text-[var(--ink-muted)]">
                <span>
                  {activeFilters.length > 0
                    ? `Filtered by ${activeFilters.join(" + ")}`
                    : "All subjects and dates"}
                </span>
                <span>{docCount} boards indexed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

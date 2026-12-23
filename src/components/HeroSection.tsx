"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { FIGMA_PROTOTYPE_URL } from "@/lib/links";
import { PhoneFrame, ViewfinderBrackets } from "./ViewfinderFrame";

interface LensSample {
  id: string;
  query: string;
  screenName: string;
  subject: string;
  date: string;
  ocrStatus: string;
  image: string;
  alt: string;
  tokens: string[];
  highlightedToken: string;
  copyText: string;
  note: string;
}

const LENS_SAMPLES: LensSample[] = [
  {
    id: "nand",
    query: "NAND",
    screenName: "Document preview",
    subject: "Digital Electronics",
    date: "11 Nov 2026",
    ocrStatus: "OCR completed",
    image: "/assets/screens/document-preview.png",
    alt: "Document Preview screen showing a TTL NAND gate whiteboard photo, Zoom and Edit details buttons, and recognized OCR text ready to copy",
    tokens: ["NAND", "VIN1", "VIN2", "pull-up", "+5V"],
    highlightedToken: "NAND",
    copyText: "NAND · VIN1 · VIN2 · pull-up · +5V",
    note: "Recognized terms stay attached to the original board photo for one-tap copy.",
  },
  {
    id: "dndc",
    query: "dn/dc",
    screenName: "Global search",
    subject: "Optics",
    date: "12 Nov 2026",
    ocrStatus: "5 indexed boards",
    image: "/assets/screens/global-search.png",
    alt: "Global Search screen matching document titles and recognized whiteboard text with Subject and Date taken filters",
    tokens: ["Refractive Index Notes", "dn/dc", "0.16"],
    highlightedToken: "dn/dc",
    copyText: "Refractive Index Notes — dn/dc · 0.16",
    note: "Search matches handwritten formulas and titles together, narrowed by subject or date.",
  },
  {
    id: "library",
    query: "12 Nov 2026",
    screenName: "Home library",
    subject: "All subjects",
    date: "12 Nov 2026",
    ocrStatus: "7 boards on device",
    image: "/assets/screens/home-library.png",
    alt: "Home Library screen showing lecture boards grouped by capture date with inline search, date filter, and OCR status labels",
    tokens: [
      "Natural Number Pairs",
      "Plant Stem Anatomy",
      "Refractive Index Notes",
      "Differential Equation Notes",
    ],
    highlightedToken: "Refractive Index Notes",
    copyText: "12 Nov 2026 — 7 lecture boards indexed on device",
    note: "Every lecture shot stays grouped by class date, separate from personal camera roll photos.",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inputMode, setInputMode] = useState<"pointer" | "keyboard">("pointer");
  const [scanTick, setScanTick] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copyTimerRef = useRef<number | null>(null);

  // Sync tab selection when native browser Find-in-Page reveals a hidden="until-found" panel
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      const onBeforeMatch = () => {
        setInputMode("keyboard");
        setActiveIndex(idx);
      };
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() =>
        panel.removeEventListener("beforematch", onBeforeMatch)
      );
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleSelectPointer = (idx: number) => {
    if (idx === activeIndex) return;
    setInputMode("pointer");
    setActiveIndex(idx);
    setScanTick((n) => n + 1);
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % LENS_SAMPLES.length;
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + LENS_SAMPLES.length) % LENS_SAMPLES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = LENS_SAMPLES.length - 1;
    else return;

    e.preventDefault();
    setInputMode("keyboard");
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const handleCopy = (sample: LensSample) => {
    setCopiedId(sample.id);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId((curr) => (curr === sample.id ? null : curr));
    }, 1800);
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(sample.copyText).catch(() => {});
    }
  };

  return (
    <section className="w-full bg-[var(--surface-card)] pt-10 pb-16 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left: Core Proposition */}
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <h1 className="text-balance text-[36px] font-medium leading-[42px] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[44px] sm:leading-[50px] lg:text-[56px] lg:leading-[62px]">
            Find any lecture board by what&apos;s written on it
          </h1>

          <p className="max-w-[34rem] text-[16px] font-normal leading-[26px] text-[var(--ink-secondary)] lg:text-[18px] lg:leading-[28px]">
            Capture classroom boards or batch-import gallery photos, file them
            by subject while OCR runs in the background, and retrieve any page
            by title, recognized text, or date.
          </p>

          <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row">
            <a
              href={FIGMA_PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-[6px] bg-[var(--brand-primary)] px-5 text-[14px] font-medium leading-5 text-white transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--brand-primary-hover)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
            >
              Quick Interactive
            </a>
            <a
              href="#screens"
              className="inline-flex h-11 items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface-card)] px-5 text-[14px] font-medium leading-5 text-[var(--ink-primary)] transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--surface-raised)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
            >
              Inspect app screens
            </a>
          </div>
        </div>

        {/* Right: The Moment — Interactive OCR Lens with Optical Viewfinder Lock & Scan Beam */}
        <div className="lg:col-span-7">
          <div className="viewfinder-frame border border-[var(--border-hairline)] bg-[var(--surface-page)] p-4 sm:p-6 lg:p-8">
            {/* Re-keyed only on pointer tab switches so brackets pulse inward 4px once to lock focus */}
            <div
              key={`vf-${scanTick}`}
              className={scanTick > 0 ? "viewfinder-locking" : undefined}
            >
              <ViewfinderBrackets />
            </div>

            {/* Live query selector tablist — anchor-positioned sliding underline flush on hairline */}
            <div className="flex flex-col gap-2 border-b border-[var(--border-hairline)] sm:flex-row sm:items-end sm:justify-between">
              <span className="pb-2.5 font-mono text-[12px] font-normal leading-4 text-[var(--ink-muted)]">
                Inspect OCR index
              </span>

              <div
                role="tablist"
                aria-label="Inspect recognized lecture notes"
                data-input={inputMode}
                className="lens-tablist -mb-px flex flex-nowrap items-center gap-1"
              >
                {LENS_SAMPLES.map((sample, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={sample.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`${baseId}-tab-${sample.id}`}
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => handleSelectPointer(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`lens-tab shrink-0 cursor-pointer px-3 py-2.5 font-mono text-[13px] font-normal leading-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] ${
                        selected
                          ? "text-[var(--brand-primary)]"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {sample.query}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stacked tab panels in one grid cell so hidden="until-found" leaves zero layout gaps */}
            <div className="grid pt-6">
              {LENS_SAMPLES.map((sample, idx) => {
                const isSelected = idx === activeIndex;
                const isCopied = copiedId === sample.id;
                const shouldAnimatePanel =
                  isSelected && scanTick > 0 && inputMode === "pointer";

                return (
                  <div
                    key={sample.id}
                    ref={(el) => {
                      panelRefs.current[idx] = el;
                    }}
                    role="tabpanel"
                    aria-labelledby={`${baseId}-tab-${sample.id}`}
                    hidden={
                      isSelected
                        ? undefined
                        : ("until-found" as unknown as boolean)
                    }
                    className="col-start-1 row-start-1"
                  >
                    <div
                      className={`grid grid-cols-1 items-center gap-6 sm:grid-cols-12 ${
                        shouldAnimatePanel ? "panel-reveal" : ""
                      }`}
                    >
                      {/* Authentic Phone Screen with single-pass optical scan beam on switch */}
                      <div className="mx-auto w-full max-w-[232px] sm:col-span-6 sm:max-w-[248px]">
                        <PhoneFrame
                          src={sample.image}
                          alt={sample.alt}
                          fetchPriority={idx === 0 ? "high" : "low"}
                          loading={idx === 0 ? undefined : "lazy"}
                          overlay={
                            shouldAnimatePanel ? (
                              <span
                                key={`beam-${scanTick}`}
                                aria-hidden="true"
                                className="ocr-scan-beam ocr-scan-beam-active"
                              />
                            ) : null
                          }
                        />
                      </div>

                      {/* Real OCR Readout & Metadata */}
                      <div className="flex flex-col gap-5 sm:col-span-6">
                        <div className="flex flex-col gap-1">
                          <span className="text-[12px] font-normal leading-4 text-[var(--ink-muted)]">
                            {sample.screenName}
                          </span>
                          <p className="text-[18px] font-medium leading-6 text-[var(--ink-primary)]">
                            {sample.subject}
                          </p>
                          <div className="flex items-center gap-3 pt-1 font-mono text-[12px] tabular-nums text-[var(--ink-muted)]">
                            <span>{sample.date}</span>
                            <span className="inline-flex items-center gap-1.5 text-[var(--status-ready)]">
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 16 16"
                                width={14}
                                height={14}
                                fill="none"
                                className="shrink-0"
                              >
                                <path
                                  d="M3.5 8.5L6.5 11.5L12.5 4.5"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="square"
                                />
                              </svg>
                              {sample.ocrStatus}
                            </span>
                          </div>
                        </div>

                        {/* Extracted OCR Output Box */}
                        <div className="border border-[var(--border-hairline)] bg-[var(--surface-card)] p-4">
                          <div className="flex items-center justify-between gap-2 pb-3">
                            <span className="text-[12px] font-medium leading-4 text-[var(--ink-secondary)]">
                              Recognized text
                            </span>

                            {/* Simultaneous dual-layer icon & label cross-fade swap */}
                            <button
                              type="button"
                              onClick={() => handleCopy(sample)}
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2 py-1 font-mono text-[12px] font-medium leading-4 transition-[background-color,color,transform] duration-150 ease-[var(--ease-enter)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] ${
                                isCopied
                                  ? "bg-[var(--status-ready-bg)] text-[var(--status-ready)]"
                                  : "text-[var(--brand-primary)] hover:bg-[var(--brand-subtle)]"
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className="inline-grid size-3.5 place-items-center"
                              >
                                <svg
                                  viewBox="0 0 16 16"
                                  width={13}
                                  height={13}
                                  fill="none"
                                  data-active={!isCopied}
                                  className="swap-layer swap-icon"
                                >
                                  <rect
                                    x="5.5"
                                    y="5.5"
                                    width="8"
                                    height="8"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                  />
                                  <path
                                    d="M3 10.5V3H10.5"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                  />
                                </svg>
                                <svg
                                  viewBox="0 0 16 16"
                                  width={13}
                                  height={13}
                                  fill="none"
                                  data-active={isCopied}
                                  className="swap-layer swap-icon"
                                >
                                  <path
                                    d="M3 8.5L6.25 11.75L13 4.5"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeLinecap="square"
                                  />
                                </svg>
                              </span>

                              <span className="inline-grid">
                                <span
                                  aria-hidden={isCopied}
                                  data-active={!isCopied}
                                  className="swap-layer swap-text justify-start"
                                >
                                  Copy text
                                </span>
                                <span
                                  aria-hidden={!isCopied}
                                  data-active={isCopied}
                                  className="swap-layer swap-text justify-start"
                                >
                                  Copied
                                </span>
                              </span>
                            </button>
                          </div>

                          <div className="flex flex-wrap gap-2 font-mono text-[13px] leading-5">
                            {sample.tokens.map((token) => {
                              const isMatch = token === sample.highlightedToken;
                              return (
                                <span
                                  key={token}
                                  className={`rounded-[4px] px-2 py-0.5 ${
                                    isMatch
                                      ? "bg-[var(--brand-subtle)] text-[var(--brand-primary)] ring-1 ring-[var(--brand-primary)]/30"
                                      : "bg-[var(--surface-raised)] text-[var(--ink-primary)]"
                                  }`}
                                >
                                  {token}
                                </span>
                              );
                            })}
                          </div>
                        </div>

                        <p className="text-[14px] font-normal leading-[22px] text-[var(--ink-secondary)]">
                          {sample.note}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <span className="sr-only" aria-live="polite">
              {copiedId ? "Recognized text copied to clipboard" : ""}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

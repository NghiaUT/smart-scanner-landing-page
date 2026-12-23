"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { PhoneFrame, ViewfinderBrackets } from "./ViewfinderFrame";

const SHOWCASE_SCREENS = [
  {
    id: "home-library",
    title: "Home library",
    summary: "Date-grouped lecture grid with inline search and date filter.",
    detail:
      "Displays every saved board under its capture date with immediate OCR status indicators and a persistent + Document action.",
    image: "/assets/screens/home-library.png",
  },
  {
    id: "camera-capture",
    title: "Camera capture",
    summary: "Single-shot framing guide with live lighting feedback.",
    detail:
      "Keeps class capture focused on one crisp frame with quick access to flash toggle or gallery import.",
    image: "/assets/screens/camera-capture.png",
  },
  {
    id: "batch-import",
    title: "Batch import",
    summary: "Import multiple gallery photos under one shared subject.",
    detail:
      "Applies one shared course and auto-numbers titles as (1), (2), (3) while starting background OCR on every selected photo.",
    image: "/assets/screens/batch-import.png",
  },
  {
    id: "save-document",
    title: "Save document",
    summary: "Suggested titles and non-blocking background OCR.",
    detail:
      "Lets students name a note, pick or create a subject, and save immediately while OCR continues reading in the background.",
    image: "/assets/screens/save-document.png",
  },
  {
    id: "subjects",
    title: "Subjects",
    summary: "Course folders with alphabetical or creation-date sorting.",
    detail:
      "Organizes notes by semester course with quick overflow menus to rename or remove subjects safely.",
    image: "/assets/screens/subjects.png",
  },
  {
    id: "subject-documents",
    title: "Subject documents",
    summary: "Compact document list with course-scoped search.",
    detail:
      "Filters search down to a single course when preparing for one exam, showing thumbnails and OCR status per row.",
    image: "/assets/screens/subject-documents.png",
  },
  {
    id: "global-search",
    title: "Global search",
    summary: "Unified title and OCR search with subject and date filters.",
    detail:
      "Highlights matched handwritten keywords alongside capture dates across all courses on the device.",
    image: "/assets/screens/global-search.png",
  },
  {
    id: "document-preview",
    title: "Document preview",
    summary: "Full board view with Zoom, Edit details, and Copy text.",
    detail:
      "Pairs the original high-resolution board photo with its recognized OCR transcript for fast reading and copying.",
    image: "/assets/screens/document-preview.png",
  },
];

export function UiShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [inputMode, setInputMode] = useState<"pointer" | "keyboard">("pointer");
  const [transitionTick, setTransitionTick] = useState(0);
  const baseId = useId();
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Sync active tab when native Find-in-Page reveals a hidden="until-found" panel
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

  // Fallback scroll-edge hints when CSS scroll-driven animations are unsupported
  useEffect(() => {
    const scroller = tablistRef.current;
    if (!scroller) return;
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll()")
    ) {
      return;
    }

    const track = scroller.firstElementChild;
    const first = track?.firstElementChild;
    const last = track?.lastElementChild;
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          scroller.classList.toggle(
            target === first ? "more-start" : "more-end",
            intersectionRatio < 1
          );
        }
      },
      { root: scroller, threshold: 1, rootMargin: "1px" }
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  const selectTab = (next: number, mode: "pointer" | "keyboard") => {
    if (next === activeIndex) return;
    setInputMode(mode);
    setActiveIndex(next);
    if (mode === "pointer") setTransitionTick((n) => n + 1);

    const btn = tabRefs.current[next];
    if (!btn) return;
    if (mode === "keyboard") btn.focus();
    btn.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const len = SHOWCASE_SCREENS.length;
    let next = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % len;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (idx - 1 + len) % len;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = len - 1;
    else return;

    e.preventDefault();
    selectTab(next, "keyboard");
  };

  return (
    <section
      id="screens"
      tabIndex={-1}
      className="w-full bg-[var(--dark-page)] py-16 text-[var(--dark-ink-primary)] outline-none lg:py-24"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 md:px-8 lg:gap-12 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex max-w-[38rem] flex-col gap-3">
            <h2 className="text-[28px] font-medium leading-[34px] tracking-[-0.015em] text-[var(--dark-ink-primary)] lg:text-[32px] lg:leading-[38px]">
              Inspect every screen at full reading size
            </h2>
            <p className="text-[16px] font-normal leading-[24px] text-[var(--dark-ink-secondary)]">
              Select any screen from the official Figma mobile prototype to read
              its layout and controls without chasing a moving carousel.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Rolling tabular digit counter: "0" stays fixed, units digit rolls up/down */}
            <div
              aria-hidden="true"
              className="digit-counter mr-2 font-mono text-[13px] tabular-nums text-[var(--dark-ink-muted)]"
            >
              <span>0</span>
              <span className="digit-window text-[var(--dark-ink-primary)]">
                <span
                  className="digit-reel"
                  style={{
                    transform: `translate3d(0, -${activeIndex * 20}px, 0)`,
                  }}
                >
                  {SHOWCASE_SCREENS.map((s, i) => (
                    <span key={s.id} className="digit-cell">
                      {i + 1}
                    </span>
                  ))}
                </span>
              </span>
              <span className="ml-1.5">/ 0{SHOWCASE_SCREENS.length}</span>
            </div>
            <span className="sr-only" aria-live="polite">
              Screen {activeIndex + 1} of {SHOWCASE_SCREENS.length}:{" "}
              {SHOWCASE_SCREENS[activeIndex].title}
            </span>

            <button
              type="button"
              onClick={() =>
                selectTab(
                  (activeIndex - 1 + SHOWCASE_SCREENS.length) %
                    SHOWCASE_SCREENS.length,
                  "pointer"
                )
              }
              aria-label="Previous screen"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--dark-hairline)] bg-[var(--dark-surface)] text-[var(--dark-ink-primary)] transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--dark-raised)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dark-accent)]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                width={16}
                height={16}
                fill="none"
              >
                <path
                  d="M10 3.5L5.5 8L10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() =>
                selectTab((activeIndex + 1) % SHOWCASE_SCREENS.length, "pointer")
              }
              aria-label="Next screen"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--dark-hairline)] bg-[var(--dark-surface)] text-[var(--dark-ink-primary)] transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--dark-raised)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dark-accent)]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                width={16}
                height={16}
                fill="none"
              >
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Asymmetric Screen Desk: 5-col anchor-tracked tablist + 7-col stationary inspector */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Outer scrollport handles mobile horizontal overflow & fade mask; inner tablist owns anchor positioning */}
          <div
            ref={tablistRef}
            className="tab-scroller overflow-x-auto border-b border-[var(--dark-hairline)] [scroll-snap-type:inline_proximity] lg:col-span-5 lg:overflow-visible lg:border-b-0 lg:[mask-image:none]"
          >
            <div
              role="tablist"
              aria-label="Mobile app screens"
              data-input={inputMode}
              className="desk-tablist relative inline-flex min-w-full flex-nowrap gap-1 pb-1 lg:flex lg:w-full lg:flex-col lg:pb-0"
            >
              {SHOWCASE_SCREENS.map((screen, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-screen-${screen.id}`}
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectTab(idx, "pointer")}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`desk-tab flex shrink-0 cursor-pointer flex-col items-start gap-1 px-4 py-3 text-left [scroll-snap-align:start] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dark-accent)] lg:w-full ${
                      selected
                        ? "bg-[var(--dark-surface)] text-[var(--dark-ink-primary)]"
                        : "text-[var(--dark-ink-secondary)] hover:bg-[var(--dark-surface)]/60 hover:text-[var(--dark-ink-primary)]"
                    }`}
                  >
                    <span className="whitespace-nowrap text-[14px] font-medium leading-5">
                      {screen.title}
                    </span>
                    <span className="hidden text-[13px] font-normal leading-5 text-[var(--dark-ink-muted)] lg:block">
                      {screen.summary}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stationary Inspection Frame */}
          <div className="lg:col-span-7">
            <div className="viewfinder-frame border border-[var(--dark-hairline)] bg-[var(--dark-surface)]">
              <ViewfinderBrackets color="var(--dark-accent)" />

              {/* All panels occupy one grid cell so hidden="until-found" adds zero stray gap */}
              <div className="grid">
                {SHOWCASE_SCREENS.map((screen, idx) => {
                  const isSelected = idx === activeIndex;
                  const shouldAnimate =
                    isSelected &&
                    transitionTick > 0 &&
                    inputMode === "pointer";

                  return (
                    <div
                      key={screen.id}
                      ref={(el) => {
                        panelRefs.current[idx] = el;
                      }}
                      role="tabpanel"
                      aria-labelledby={`${baseId}-screen-${screen.id}`}
                      tabIndex={isSelected ? 0 : undefined}
                      hidden={
                        isSelected
                          ? undefined
                          : ("until-found" as unknown as boolean)
                      }
                      className="col-start-1 row-start-1 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--dark-accent)]"
                    >
                      <div
                        className={`grid grid-cols-1 items-center gap-8 p-6 sm:grid-cols-12 sm:p-8 lg:p-10 ${
                          shouldAnimate ? "panel-reveal" : ""
                        }`}
                      >
                        <div className="mx-auto w-full max-w-[260px] sm:col-span-7 sm:max-w-[280px]">
                          <PhoneFrame
                            src={screen.image}
                            alt={`${screen.title} screen — ${screen.summary}`}
                            loading={isSelected ? "eager" : "lazy"}
                          />
                        </div>

                        <div className="flex flex-col gap-3 sm:col-span-5">
                          <span className="font-mono text-[12px] tabular-nums text-[var(--dark-accent)]">
                            Screen {String(idx + 1).padStart(2, "0")} of{" "}
                            {String(SHOWCASE_SCREENS.length).padStart(2, "0")}
                          </span>
                          <h3 className="text-[22px] font-medium leading-7 text-[var(--dark-ink-primary)]">
                            {screen.title}
                          </h3>
                          <p className="text-[14px] font-normal leading-[22px] text-[var(--dark-ink-secondary)]">
                            {screen.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

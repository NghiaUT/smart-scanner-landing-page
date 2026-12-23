"use client";

import React, { useEffect, useRef, useState } from "react";
import { PhoneFrame } from "./ViewfinderFrame";

const STEPS = [
  {
    number: "01",
    title: "Capture or multi-select",
    description:
      "Snap one board live in class or pick a set of lecture shots from your gallery in order.",
    image: "/assets/screens/gallery.png",
    alt: "Gallery multi-select screen with three lecture board photos selected in order",
  },
  {
    number: "02",
    title: "Crop while OCR begins",
    description:
      "Trim classroom edges or rotate the shot while text recognition already runs in parallel.",
    image: "/assets/screens/review.png",
    alt: "Review screen with Crop, Rotate, and Change photo controls",
  },
  {
    number: "03",
    title: "Name, tag, and save",
    description:
      "Accept a suggested title, file under a subject, and save immediately without waiting.",
    image: "/assets/screens/save-document.png",
    alt: "Save Document screen with subject dropdown and background OCR progress notice",
  },
  {
    number: "04",
    title: "Filter and copy text",
    description:
      "Open any board from the date grid or search bar and copy recognized text in one tap.",
    image: "/assets/screens/home-library.png",
    alt: "Home Library screen with date-grouped lecture photos and inline date filter",
  },
];

export function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "pending" | "revealed">("idle");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Only arm one-shot reveal when section starts below the fold so visible content never flashes
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.9) {
      return;
    }

    let rafId = 0;
    const armTimer = window.setTimeout(() => {
      setPhase("pending");
    }, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          window.clearTimeout(armTimer);
          rafId = requestAnimationFrame(() => setPhase("revealed"));
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => {
      window.clearTimeout(armTimer);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const phaseClass =
    phase === "pending"
      ? "timeline-pending"
      : phase === "revealed"
        ? "timeline-revealed"
        : "";

  return (
    <section
      id="how-it-works"
      tabIndex={-1}
      className="w-full border-t border-[var(--border-hairline)] bg-[var(--surface-page)] py-16 outline-none lg:py-24"
    >
      <div
        ref={containerRef}
        className={`mx-auto flex max-w-[1280px] flex-col gap-12 px-4 md:px-8 lg:px-12 ${phaseClass}`}
      >
        <div className="flex max-w-[40rem] flex-col gap-3">
          <h2 className="text-[28px] font-medium leading-[34px] tracking-[-0.015em] text-[var(--ink-primary)] lg:text-[32px] lg:leading-[38px]">
            From classroom photo to indexed note in four steps
          </h2>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--ink-secondary)]">
            No account setup or manual OCR wait screens between taking a photo
            and saving it.
          </p>
        </div>

        {/* Continuous horizontal connector line on desktop (Law of uniform connectedness) */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block lg:h-px lg:w-full lg:bg-[var(--border-hairline)]"
          >
            <div className="timeline-fill h-full w-full bg-[var(--brand-primary)]" />
          </div>

          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((item, idx) => (
              <li
                key={item.number}
                style={{ "--step-index": idx } as React.CSSProperties}
                className="timeline-step relative flex flex-col gap-4 border-t border-[var(--border-hairline)] pt-5 lg:border-t-0 lg:pt-6"
              >
                {/* Node dot anchoring each step directly onto the continuous timeline rail */}
                <span
                  aria-hidden="true"
                  className="hidden lg:absolute lg:-top-[4px] lg:left-0 lg:block lg:size-[7px] lg:rounded-full lg:bg-[var(--brand-primary)]"
                />

                <span className="font-mono text-[13px] font-medium leading-4 tabular-nums text-[var(--brand-primary)]">
                  {item.number}
                </span>

                {/* Single recessed mat with top-cropped authentic screen */}
                <div className="flex h-[216px] items-start justify-center overflow-hidden rounded-[8px] bg-[var(--surface-raised)] px-6 pt-4">
                  <PhoneFrame
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    croppedTop
                    className="w-[168px]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[16px] font-medium leading-6 text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] font-normal leading-[22px] text-[var(--ink-secondary)]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

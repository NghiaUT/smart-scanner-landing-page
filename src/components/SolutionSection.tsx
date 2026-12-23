import React from "react";
import { PhoneFrame } from "./ViewfinderFrame";

const WORKFLOWS = [
  {
    step: "Capture and import",
    title: "Shoot one board cleanly or import an entire lecture at once",
    description:
      "Use the single-shot camera with a framing guide and lighting cue during class, or select multiple photos from your gallery afterward and file them under one shared subject.",
    points: [
      "Lighting cue and frame guide keep classroom shots sharp",
      "Ordered multi-photo import lets you preview or deselect before saving",
      "Shared titles auto-number as (1), (2), (3) into separate notes",
    ],
    reverse: false,
    screens: [
      {
        title: "Camera capture",
        caption: "Single-shot framing and lighting check",
        image: "/assets/screens/camera-capture.png",
      },
      {
        title: "Batch import",
        caption: "Shared subject with numbered titles",
        image: "/assets/screens/batch-import.png",
      },
    ],
  },
  {
    step: "Organize and OCR",
    title: "Save right away while text recognition runs in the background",
    description:
      "OCR starts the moment a photo is captured or imported and never blocks the Save button. Pick a suggested title, assign or create a subject, and move on to the next slide.",
    points: [
      "Visible Processing, Completed, Failed, and Retry states per note",
      "Sort subjects alphabetically or by creation date, with quick edit and delete menus",
      "Editing a document title later never forces OCR to run again",
    ],
    reverse: true,
    screens: [
      {
        title: "Save document",
        caption: "Save anytime while OCR reads text",
        image: "/assets/screens/save-document.png",
      },
      {
        title: "Subjects",
        caption: "Sorted courses with quick overflow menus",
        image: "/assets/screens/subjects.png",
      },
    ],
  },
  {
    step: "Search and filter",
    title: "Find formulas by recognized text, subject, or lecture date",
    description:
      "Query both document titles and extracted whiteboard text from one search bar, narrow down across multiple subjects or date ranges, or search inside a single course folder.",
    points: [
      "Matches titles and handwritten text together with inline snippets",
      "Combine multi-subject filter chips with From and To date ranges",
      "Search directly inside a single subject when revising for one exam",
    ],
    reverse: false,
    screens: [
      {
        title: "Global search",
        caption: "Title and OCR matches with filters",
        image: "/assets/screens/global-search.png",
      },
      {
        title: "Subject documents",
        caption: "Scoped search inside one course",
        image: "/assets/screens/subject-documents.png",
      },
    ],
  },
];

export function SolutionSection() {
  return (
    <section
      id="features"
      tabIndex={-1}
      className="w-full border-t border-[var(--border-hairline)] bg-[var(--surface-card)] py-16 outline-none lg:py-24"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col px-4 md:px-8 lg:px-12">
        <div className="flex max-w-[42rem] flex-col gap-3 pb-8 lg:pb-10">
          <h2 className="text-[28px] font-medium leading-[34px] tracking-[-0.015em] text-[var(--ink-primary)] lg:text-[32px] lg:leading-[38px]">
            Three workflows from classroom board to searchable note
          </h2>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--ink-secondary)]">
            Every screen stays focused on fast capture during class and reliable
            retrieval weeks later.
          </p>
        </div>

        <div className="flex flex-col divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
          {WORKFLOWS.map((block) => (
            <div
              key={block.step}
              className="grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
            >
              {/* Prose column */}
              <div
                className={`flex flex-col items-start gap-4 lg:col-span-5 ${
                  block.reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <span className="font-mono text-[12px] font-normal leading-4 text-[var(--brand-primary)]">
                  {block.step}
                </span>
                <h3 className="text-[22px] font-medium leading-[28px] tracking-[-0.01em] text-[var(--ink-primary)] lg:text-[24px] lg:leading-[30px]">
                  {block.title}
                </h3>
                <p className="text-[15px] font-normal leading-[24px] text-[var(--ink-secondary)]">
                  {block.description}
                </p>
                <ul className="flex flex-col gap-2 pt-2 text-[14px] font-normal leading-[22px] text-[var(--ink-primary)]">
                  {block.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-[1.5px] w-3 shrink-0 bg-[var(--brand-primary)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clean flat mat holding two authentic screens — single depth cue */}
              <div
                className={`lg:col-span-7 ${
                  block.reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="grid grid-cols-2 gap-4 rounded-[12px] bg-[var(--surface-page)] p-4 sm:gap-8 sm:p-8">
                  {block.screens.map((scr) => (
                    <figure
                      key={scr.title}
                      className="flex flex-col items-center gap-3"
                    >
                      <PhoneFrame
                        src={scr.image}
                        alt={`${scr.title} screen — ${scr.caption}`}
                        loading="lazy"
                        className="w-full max-w-[216px]"
                      />
                      <figcaption className="text-center">
                        <span className="block text-[13px] font-medium leading-5 text-[var(--ink-primary)]">
                          {scr.title}
                        </span>
                        <span className="block text-[12px] font-normal leading-4 text-[var(--ink-muted)]">
                          {scr.caption}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

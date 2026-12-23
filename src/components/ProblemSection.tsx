import React from "react";

const PROBLEMS = [
  {
    title: "Buried in personal photos",
    description:
      "Lecture boards sit beside weekend snapshots and screenshots, turning quick revision into endless scrolling.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        width={18}
        height={18}
        fill="none"
      >
        <rect
          x="2.5"
          y="3.5"
          width="11"
          height="11"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M6.5 16.5H17.5V6.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    title: "No subject or lecture context",
    description:
      "Three weeks before finals, a raw timestamp does not tell you which course or chapter a whiteboard belonged to.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        width={18}
        height={18}
        fill="none"
      >
        <path
          d="M2.5 5.5H8L9.5 7.5H17.5V15.5H2.5V5.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M10 10V13" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Text trapped inside plain images",
    description:
      "You remember a formula or keyword from class, but default photo galleries cannot search inside handwritten boards.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        width={18}
        height={18}
        fill="none"
      >
        <circle
          cx="9"
          cy="9"
          r="5.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M13 13L17 17" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Glare and awkward classroom angles",
    description:
      "Off-center seats and projector glare leave borders and clutter around the actual equations you need to read.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        width={18}
        height={18}
        fill="none"
      >
        <path
          d="M3 7V3H7M13 3H17V7M17 13V17H13M7 17H3V13"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M6.5 13.5L13.5 6.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      tabIndex={-1}
      className="w-full border-t border-[var(--border-hairline)] bg-[var(--surface-page)] py-16 outline-none lg:py-24"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 md:px-8 lg:px-12">
        <div className="flex max-w-[40rem] flex-col gap-3">
          <h2 className="text-[28px] font-medium leading-[34px] tracking-[-0.015em] text-[var(--ink-primary)] lg:text-[32px] lg:leading-[38px]">
            Why lecture photos disappear inside your gallery
          </h2>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--ink-secondary)]">
            Students photograph boards and slides every week, yet default photo
            apps treat study notes the same as everyday snapshots.
          </p>
        </div>

        {/* Architectural hairline ledger — zero rounded card boxes or cartoon illustrations */}
        <div className="grid grid-cols-1 border-t border-l border-[var(--border-hairline)] bg-[var(--surface-card)] sm:grid-cols-2">
          {PROBLEMS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 border-r border-b border-[var(--border-hairline)] p-6 lg:p-8"
            >
              <div className="flex size-8 items-center justify-start text-[var(--ink-muted)]">
                {item.icon}
              </div>
              <h3 className="text-[18px] font-medium leading-6 text-[var(--ink-primary)]">
                {item.title}
              </h3>
              <p className="text-[14px] font-normal leading-[22px] text-[var(--ink-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from "react";
import {
  BEHANCE_CASE_STUDY_URL,
  FIGMA_PROTOTYPE_URL,
  GITHUB_REPO_URL,
} from "@/lib/links";

export function ExploreSection() {
  return (
    <section
      id="explore"
      className="w-full border-t border-[var(--border-hairline)] bg-[var(--surface-page)] py-16 lg:py-24"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 md:px-8 lg:px-12">
        <div className="flex max-w-[40rem] flex-col gap-3">
          <h2 className="text-[28px] font-medium leading-[34px] tracking-[-0.015em] text-[var(--ink-primary)] lg:text-[32px] lg:leading-[38px]">
            Explore Smart Study Scanner
          </h2>
          <p className="text-[16px] font-normal leading-[24px] text-[var(--ink-secondary)]">
            Walk through the interactive mobile prototype in Figma, read the
            UI/UX case study on Behance, or inspect the source code on GitHub.
          </p>
        </div>

        <div className="grid grid-cols-1 border-t border-l border-[var(--border-hairline)] bg-[var(--surface-card)] lg:grid-cols-3">
          {/* 1. Figma Interactive Prototype (Real multicolor Figma mark for recognition) */}
          <div className="flex flex-col justify-between gap-6 border-r border-b border-[var(--border-hairline)] p-6 lg:p-8">
            <div className="flex flex-col gap-3">
              <div className="flex size-8 items-center justify-start">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width={22}
                  height={22}
                  fill="none"
                >
                  <path
                    d="M8.5 22C10.433 22 12 20.433 12 18.5V15H8.5C6.567 15 5 16.567 5 18.5C5 20.433 6.567 22 8.5 22Z"
                    fill="#0ACF83"
                  />
                  <path
                    d="M5 11.5C5 9.567 6.567 8 8.5 8H12V15H8.5C6.567 15 5 13.433 5 11.5Z"
                    fill="#A259FF"
                  />
                  <path
                    d="M5 4.5C5 2.567 6.567 1 8.5 1H12V8H8.5C6.567 8 5 6.433 5 4.5Z"
                    fill="#F24E1E"
                  />
                  <path
                    d="M12 1H15.5C17.433 1 19 2.567 19 4.5C19 6.433 17.433 8 15.5 8H12V1Z"
                    fill="#FF7262"
                  />
                  <path
                    d="M19 11.5C19 13.433 17.433 15 15.5 15C13.567 15 12 13.433 12 11.5C12 9.567 13.567 8 15.5 8C17.433 8 19 9.567 19 11.5Z"
                    fill="#1ABCFE"
                  />
                </svg>
              </div>
              <h3 className="text-[18px] font-medium leading-6 text-[var(--ink-primary)]">
                Interactive prototype
              </h3>
              <p className="text-[14px] font-normal leading-[22px] text-[var(--ink-secondary)]">
                Test the full mobile flows, batch gallery import, subject
                filters, and component library directly in Figma.
              </p>
            </div>

            <a
              href={FIGMA_PROTOTYPE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center rounded-[6px] bg-[var(--brand-primary)] px-4 text-[14px] font-medium leading-5 text-white transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--brand-primary-hover)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
            >
              Open Figma prototype
            </a>
          </div>

          {/* 2. Behance UI/UX Case Study (Authentic Behance blue wordmark) */}
          <div className="flex flex-col justify-between gap-6 border-r border-b border-[var(--border-hairline)] p-6 lg:p-8">
            <div className="flex flex-col gap-3">
              <div className="flex size-8 items-center justify-start">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width={22}
                  height={22}
                  fill="none"
                >
                  <path
                    d="M16.969 16.927C17.2235 17.1627 17.5232 17.3443 17.85 17.4606C18.1768 17.577 18.5238 17.6258 18.87 17.604C19.4186 17.6179 19.9566 17.451 20.401 17.129C20.763 16.894 21.037 16.545 21.18 16.139H23.765C23.4896 17.2967 22.8173 18.3214 21.865 19.035C20.9508 19.6417 19.8706 19.9492 18.774 19.915C17.9913 19.9252 17.2146 19.778 16.49 19.482C15.8342 19.2088 15.2462 18.7955 14.767 18.271C14.2898 17.7216 13.9231 17.0853 13.687 16.397C13.4223 15.6274 13.2927 14.8178 13.304 14.004C13.299 13.204 13.433 12.409 13.7 11.655C14.0601 10.5947 14.746 9.67538 15.6597 9.02815C16.5735 8.38093 17.6683 8.03893 18.788 8.051C19.615 8.03385 20.4327 8.2276 21.164 8.614C21.825 8.976 22.395 9.484 22.832 10.099C23.2784 10.7439 23.5984 11.4678 23.775 12.232C23.969 13.053 24.038 13.898 23.98 14.74H16.281C16.218 15.53 16.465 16.314 16.969 16.927ZM6.947 4.084C7.59529 4.07226 8.24263 4.13874 8.875 4.282C9.40769 4.39806 9.91339 4.61459 10.365 4.92C10.783 5.223 11.113 5.631 11.323 6.102C11.564 6.681 11.68 7.305 11.664 7.932C11.6919 8.62121 11.5159 9.30334 11.158 9.893C10.7822 10.4496 10.2628 10.8943 9.655 11.18C10.4802 11.4023 11.199 11.9119 11.682 12.617C12.146 13.364 12.379 14.232 12.352 15.111C12.3679 15.8117 12.2232 16.5068 11.929 17.143C11.6574 17.6986 11.2591 18.1827 10.766 18.556C10.2593 18.926 9.68876 19.1995 9.083 19.363C8.45517 19.5369 7.80648 19.6241 7.155 19.622H0V4.084H6.947ZM6.712 16.984C7.02 16.988 7.328 16.955 7.628 16.885C7.90234 16.8247 8.16244 16.712 8.394 16.553C8.622 16.395 8.805 16.182 8.928 15.934C9.07 15.617 9.136 15.271 9.119 14.925C9.14994 14.6091 9.10817 14.2903 8.99689 13.993C8.88561 13.6958 8.70777 13.4279 8.477 13.21C7.98742 12.8499 7.38781 12.6714 6.781 12.705H3.241V16.984H6.712ZM20.347 11.017C20.1316 10.8015 19.8725 10.6348 19.5872 10.528C19.3018 10.4212 18.9969 10.3769 18.693 10.398C18.2895 10.3824 17.8888 10.4716 17.53 10.657C17.2457 10.8133 16.995 11.0239 16.792 11.277C16.6112 11.5136 16.4768 11.7824 16.396 12.069C16.322 12.308 16.276 12.554 16.259 12.803H21.028C20.9862 12.1533 20.7496 11.5312 20.349 11.018L20.347 11.017ZM6.534 10.369C7.04366 10.3898 7.54533 10.2372 7.957 9.936C8.356 9.581 8.564 9.056 8.517 8.523C8.52997 8.21602 8.46891 7.91043 8.339 7.632C8.22817 7.41079 8.05643 7.22586 7.844 7.099C7.62857 6.95935 7.38644 6.86604 7.133 6.825C6.85803 6.77124 6.57813 6.74677 6.298 6.752H3.241V10.383H6.534V10.369ZM21.62 5.122H15.644V6.649H21.62V5.122Z"
                    fill="#1769FF"
                  />
                </svg>
              </div>
              <h3 className="text-[18px] font-medium leading-6 text-[var(--ink-primary)]">
                UI/UX case study
              </h3>
              <p className="text-[14px] font-normal leading-[22px] text-[var(--ink-secondary)]">
                Read the research findings, user flows, usability iterations,
                and system decisions on Behance.
              </p>
            </div>

            <a
              href={BEHANCE_CASE_STUDY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface-card)] px-4 text-[14px] font-medium leading-5 text-[var(--ink-primary)] transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--surface-raised)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
            >
              Open Behance case study
            </a>
          </div>

          {/* 3. Source Code (GitHub repository) */}
          <div className="flex flex-col justify-between gap-6 border-r border-b border-[var(--border-hairline)] p-6 lg:p-8">
            <div className="flex flex-col gap-3">
              <div className="flex size-8 items-center justify-start">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width={22}
                  height={22}
                  fill="none"
                >
                  <path
                    d="M12 0.297C5.37 0.297 0 5.67 0 12.297C0 17.6 3.438 22.097 8.205 23.682C8.805 23.795 9.025 23.424 9.025 23.105C9.025 22.82 9.015 22.065 9.01 21.065C5.672 21.789 4.968 19.455 4.968 19.455C4.422 18.07 3.633 17.7 3.633 17.7C2.546 16.956 3.717 16.971 3.717 16.971C4.922 17.055 5.555 18.207 5.555 18.207C6.625 20.042 8.364 19.512 9.05 19.205C9.158 18.429 9.467 17.9 9.81 17.6C7.145 17.3 4.344 16.268 4.344 11.67C4.344 10.36 4.809 9.29 5.579 8.45C5.444 8.147 5.039 6.927 5.684 5.274C5.684 5.274 6.689 4.952 8.984 6.504C9.944 6.237 10.964 6.105 11.984 6.099C13.004 6.105 14.024 6.237 14.984 6.504C17.264 4.952 18.269 5.274 18.269 5.274C18.914 6.927 18.509 8.147 18.389 8.45C19.154 9.29 19.619 10.36 19.619 11.67C19.619 16.28 16.814 17.295 14.144 17.59C14.564 17.95 14.954 18.686 14.954 19.81C14.954 21.416 14.939 22.706 14.939 23.096C14.939 23.411 15.149 23.786 15.764 23.666C20.565 22.092 24 17.592 24 12.297C24 5.67 18.627 0.297 12 0.297Z"
                    fill="#14181F"
                  />
                </svg>
              </div>
              <h3 className="text-[18px] font-medium leading-6 text-[var(--ink-primary)]">
                Source code
              </h3>
              <p className="text-[14px] font-normal leading-[22px] text-[var(--ink-secondary)]">
                Mobile client, backend OCR API, architecture documentation, and
                landing page repository.
              </p>
            </div>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-[var(--border-control)] bg-[var(--surface-card)] px-4 text-[14px] font-medium leading-5 text-[var(--ink-primary)] transition-[background-color,transform] duration-150 ease-[var(--ease-enter)] hover:bg-[var(--surface-raised)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
            >
              Open GitHub repository
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

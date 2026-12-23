import React from "react";

export function ViewfinderBrackets({
  color = "var(--brand-primary)",
}: {
  color?: string;
}) {
  const style = { "--vf-color": color } as React.CSSProperties;
  return (
    <>
      <span
        aria-hidden="true"
        className="viewfinder-corner viewfinder-corner-tl"
        style={style}
      />
      <span
        aria-hidden="true"
        className="viewfinder-corner viewfinder-corner-tr"
        style={style}
      />
      <span
        aria-hidden="true"
        className="viewfinder-corner viewfinder-corner-bl"
        style={style}
      />
      <span
        aria-hidden="true"
        className="viewfinder-corner viewfinder-corner-br"
        style={style}
      />
    </>
  );
}

/**
 * Single-bezel phone frame with strict nested radius math:
 * outer 22px - padding 6px = inner 16px (or cropped top variant).
 */
export function PhoneFrame({
  src,
  alt,
  fetchPriority,
  loading,
  croppedTop = false,
  overlay,
  className = "",
}: {
  src: string;
  alt: string;
  fetchPriority?: "high" | "low";
  loading?: "lazy" | "eager";
  croppedTop?: boolean;
  overlay?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-[#11151c] p-[6px] ${
        croppedTop ? "rounded-t-[20px] pb-0" : "rounded-[22px]"
      } ${className}`}
    >
      <div
        className={`relative overflow-hidden bg-white ${
          croppedTop ? "rounded-t-[14px]" : "rounded-[16px]"
        }`}
      >
        <img
          alt={alt}
          src={src}
          width={430}
          height={820}
          {...(loading ? { loading } : {})}
          {...(fetchPriority ? { fetchPriority } : {})}
          className={`block h-auto w-full ${
            croppedTop
              ? "object-cover object-top"
              : "aspect-[430/820] object-cover"
          }`}
        />
        {overlay}
      </div>
    </div>
  );
}

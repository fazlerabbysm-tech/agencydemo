"use client";

import { useId } from "react";

interface BrandLogoProps {
  /** Compact header lockup ("sm"), standard desktop header ("md"), or prominent footer lockup ("lg") */
  size?: "sm" | "md" | "lg";
  /** Force white wordmark & light divider (for dark footer / modals even in Light Mode) */
  forceDarkSurface?: boolean;
  className?: string;
}

/**
 * Katella Digital Signature Geometric "K" Brand Mark + Vertical Hairline + Aligned Wordmark.
 * Matches the uploaded Katella Digital brand lockup with exact vertical centering between
 * the crimson origami K icon, separator pipe, and single-line "Katella Digital" wordmark.
 */
export function BrandMark({
  className = "h-7 w-7",
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradMain = `kd-k-main-${uid}`;
  const gradWing = `kd-k-wing-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradWing}
          x1="16"
          y1="14"
          x2="46"
          y2="68"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF245D" />
          <stop offset="65%" stopColor="#C8123D" />
          <stop offset="100%" stopColor="#7C0722" />
        </linearGradient>
        <linearGradient
          id={gradMain}
          x1="88"
          y1="14"
          x2="16"
          y2="88"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF2E66" />
          <stop offset="48%" stopColor="#E61646" />
          <stop offset="82%" stopColor="#B80E34" />
          <stop offset="100%" stopColor="#8A0724" />
        </linearGradient>
      </defs>

      {/* Upper-left folded origami wing */}
      <path
        d="M15 16L36.5 20.5L48 45.5L28 67.5L15 16Z"
        fill={`url(#${gradWing})`}
      />

      {/* Sweeping diagonal K ribbon & lower leg */}
      <path
        d="M13 83.5L65.5 16H90L57.5 59.5L85.5 89H60.5L40.5 76.5L13 83.5Z"
        fill={`url(#${gradMain})`}
      />
    </svg>
  );
}

export default function BrandLogo({
  size = "md",
  forceDarkSurface = false,
  className = "",
}: BrandLogoProps) {
  const iconCls =
    size === "sm"
      ? "h-7 w-7"
      : size === "lg"
        ? "h-9 w-9 sm:h-10 sm:w-10"
        : "h-7 w-7 sm:h-8 sm:w-8";

  const dividerCls =
    size === "sm"
      ? "h-5"
      : size === "lg"
        ? "h-7 sm:h-8"
        : "h-5 sm:h-6";

  const textCls =
    size === "sm"
      ? "text-[17px]"
      : size === "lg"
        ? "text-[22px] sm:text-[25px]"
        : "text-[18px] sm:text-[21px]";

  const wordmarkTone = forceDarkSurface
    ? "text-white"
    : "text-white";
  const digitalTone = forceDarkSurface
    ? "text-white/90"
    : "text-white/90";
  const dividerTone = forceDarkSurface
    ? "bg-white/35"
    : "bg-white/30 kd-logo-divider";

  return (
    <span
      className={`inline-flex items-center gap-3 select-none leading-none ${className}`}
    >
      <BrandMark
        className={`${iconCls} shrink-0 transition-transform duration-300 group-hover:scale-105`}
      />
      <span
        aria-hidden="true"
        className={`w-px shrink-0 ${dividerCls} ${dividerTone}`}
      />
      <span
        className={`font-display leading-none tracking-[-0.025em] whitespace-nowrap inline-flex items-baseline gap-[0.26em] ${textCls}`}
      >
        <span className={`font-extrabold ${wordmarkTone}`}>Katella</span>
        <span className={`font-normal ${digitalTone}`}>Digital</span>
      </span>
    </span>
  );
}

"use client";

import { useId } from "react";
import Link from "next/link";
import { useApp } from "@/components/app-provider";

/**
 * ESMAIRO flagship emblem:
 * Deep sapphire-obsidian sculpted squircle with electric-sky depth, metallic bevel rim,
 * and a bold 3-blade architectural "E" monogram with parallel forward slashes
 * and a luminous cyan energy core.
 */
export function LogoMark({ size = 44 }: { size?: number }) {
  const uid = useId().replace(/:/g, "");
  const clipId = `esm-clip-${uid}`;
  const bgId = `esm-bg-${uid}`;
  const auraTopId = `esm-at-${uid}`;
  const auraCoreId = `esm-ac-${uid}`;
  const rimId = `esm-rim-${uid}`;
  const steelTopId = `esm-st-${uid}`;
  const steelBotId = `esm-sb-${uid}`;
  const coreBladeId = `esm-cb-${uid}`;
  const pulseId = `esm-pl-${uid}`;
  const shadowId = `esm-sh-${uid}`;

  const squircle =
    "M32 2C45.2 2 52.2 3.4 56.4 7.6 60.6 11.8 62 18.8 62 32c0 13.2-1.4 20.2-5.6 24.4C52.2 60.6 45.2 62 32 62c-13.2 0-20.2-1.4-24.4-5.6C3.4 52.2 2 45.2 2 32 2 18.8 3.4 11.8 7.6 7.6 11.8 3.4 18.8 2 32 2Z";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="ESMAIRO"
      className="shrink-0"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={squircle} />
        </clipPath>

        {/* Commanding deep sapphire-to-midnight base for high contrast in light & dark modes */}
        <linearGradient id={bgId} x1="0.06" y1="0.04" x2="0.94" y2="0.96">
          <stop offset="0%" stopColor="#0e4a9e" />
          <stop offset="46%" stopColor="#072252" />
          <stop offset="100%" stopColor="#030d24" />
        </linearGradient>

        {/* Electric sky top-left light source */}
        <radialGradient id={auraTopId} cx="0.16" cy="0.12" r="0.72">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.72" />
          <stop offset="48%" stopColor="#0284c7" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#030d24" stopOpacity="0" />
        </radialGradient>

        {/* Cyan energy halo behind the center power blade */}
        <radialGradient id={auraCoreId} cx="0.58" cy="0.52" r="0.46">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#030d24" stopOpacity="0" />
        </radialGradient>

        {/* Precision metallic-sky outer rim */}
        <linearGradient id={rimId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.9" />
          <stop offset="42%" stopColor="#38bdf8" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.7" />
        </linearGradient>

        {/* Top armored blade: crisp pure white to frost */}
        <linearGradient id={steelTopId} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbeffe" />
        </linearGradient>

        {/* Bottom armored blade: subtle plane contrast for 3D depth */}
        <linearGradient id={steelBotId} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#f0f9ff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>

        {/* Center electric energy blade */}
        <linearGradient id={coreBladeId} x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="38%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#a5f3fc" />
        </linearGradient>

        {/* Kinetic signal slash */}
        <linearGradient id={pulseId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#67e8f9" />
        </linearGradient>

        {/* Crisp emblem drop shadow */}
        <filter id={shadowId} x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2" floodColor="#020b1f" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Clipped badge interior — zero bleed outside the silhouette */}
      <g clipPath={`url(#${clipId})`}>
        <rect width="64" height="64" fill={`url(#${bgId})`} />
        <rect width="64" height="64" fill={`url(#${auraTopId})`} />
        <rect width="64" height="64" fill={`url(#${auraCoreId})`} />

        {/* Architectural machined glass facet */}
        <polygon points="0,0 44,0 22,64 0,64" fill="#ffffff" fillOpacity="0.045" />
        <line x1="44" y1="0" x2="22" y2="64" stroke="#7dd3fc" strokeOpacity="0.14" strokeWidth="1" />

        {/* Bold 3-blade architectural "E" monogram */}
        <g filter={`url(#${shadowId})`}>
          {/* Top power arm with 45° chamfer & forward slash */}
          <path d="M15 19.5L20.5 14H50L45.8 22.2H24V25.8H15Z" fill={`url(#${steelTopId})`} />
          {/* Bottom mirrored power arm */}
          <path d="M15 38.2H24V41.8H50L45.8 50H20.5L15 44.5Z" fill={`url(#${steelBotId})`} />
          {/* Electric cyan center blade */}
          <path d="M15 28.4H43.4L39.7 35.6H15Z" fill={`url(#${coreBladeId})`} />
          {/* Detached parallel kinetic slash */}
          <path d="M46.4 28.4H51.2L47.5 35.6H42.7Z" fill={`url(#${pulseId})`} />
        </g>

        {/* Crisp specular edge highlights */}
        <path d="M20.6 14.5H49.2" stroke="#ffffff" strokeWidth="0.9" strokeOpacity="0.85" strokeLinecap="round" />
        <path d="M15.6 28.9H42.6" stroke="#e0f7ff" strokeWidth="0.8" strokeOpacity="0.7" strokeLinecap="round" />
      </g>

      {/* Outer metallic-sky bevel rim */}
      <path
        d="M32 2.8c12.9 0 19.7 1.4 23.8 5.4 4 4.1 5.4 10.9 5.4 23.8s-1.4 19.7-5.4 23.8c-4.1 4-10.9 5.4-23.8 5.4s-19.7-1.4-23.8-5.4C4.2 51.7 2.8 44.9 2.8 32S4.2 12.3 8.2 8.2C12.3 4.2 19.1 2.8 32 2.8Z"
        fill="none"
        stroke={`url(#${rimId})`}
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useApp();
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-2.5 select-none" aria-label="ESMAIRO">
      <span className="rounded-[28%] transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.04] group-hover:drop-shadow-[0_6px_18px_rgba(14,165,233,0.45)]">
        <LogoMark size={compact ? 36 : 42} />
      </span>
      <span className="flex flex-col leading-none">
        <span dir="ltr" className="inline-flex items-center gap-1.5">
          <span className="bg-gradient-to-r from-[#04142b] via-[#0a3c85] to-[#0284c7] bg-clip-text text-[1.1rem] font-black tracking-[0.2em] text-transparent dark:from-white dark:via-[#dbeffe] dark:to-[#38bdf8]">
            ESMAIRO
          </span>
          {/* Kinetic accent slash echoing the emblem's signature geometry */}
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-1.5 -skew-x-[26deg] rounded-[2px] bg-gradient-to-b from-[#7dd3fc] to-[#0284c7] transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </span>
        {!compact && <span className="mt-1.5 text-[0.63rem] font-semibold tracking-wide text-muted">{t("brandDesc")}</span>}
      </span>
    </Link>
  );
}

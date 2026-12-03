import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
  priority?: boolean;
  size?: "md" | "lg";
}

export default function BrandLogo({
  className = "",
  compact = false,
  priority = false,
  size = "md",
}: BrandLogoProps) {
  const dimensions =
    size === "lg"
      ? { width: 64, height: 56, boxClass: "h-14 w-16" }
      : { width: 54, height: 47, boxClass: "h-12 w-[54px]" };

  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      <span
        className={`relative flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105 ${dimensions.boxClass}`}
      >
        <Image
          src="/images/brand/sheikhgo-logo-dark.webp"
          alt="SheikhGo Technologies Official Logo"
          width={dimensions.width}
          height={dimensions.height}
          priority={priority}
          className="h-full w-full object-contain drop-shadow-[0_0_12px_rgba(29,191,159,0.28)]"
        />
      </span>

      {!compact && (
        <>
          <span aria-hidden="true" className="h-8 w-px bg-white/15" />
          <span className="flex flex-col leading-none">
            <span
              className={`font-display font-extrabold tracking-tight text-white ${
                size === "lg" ? "text-2xl" : "text-xl"
              }`}
            >
              Sheikh<span className="text-brand-teal">Go</span>
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-muted">
              Technologies
            </span>
          </span>
        </>
      )}
    </span>
  );
}

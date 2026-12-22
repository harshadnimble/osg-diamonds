"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export default function BrandLogo({
  variant = "dark",
  compact = false,
  className = "",
}: BrandLogoProps) {
  if (variant === "light") {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <img
          src="/images/osg-logo-full.png"
          alt="OSG Diamonds"
          className="h-[88px] md:h-[98px] w-auto object-contain select-none"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/images/osg-emblem.png"
        alt="OSG Diamonds Emblem"
        className={`${compact ? "h-8 w-8" : "h-9 w-9 md:h-10 md:w-10"} object-contain shrink-0`}
      />
      <div className="flex flex-col items-center leading-none">
        <span
          className={`font-editorial font-normal tracking-[0.22em] text-[#222222] pl-[0.22em] ${
            compact ? "text-[21px]" : "text-[24px] md:text-[26px]"
          }`}
        >
          OSG
        </span>
        <div className="flex items-center gap-1.5 mt-1 w-full">
          <span className="h-px w-3 bg-[#B99A62]" />
          <span className="text-[8px] tracking-[0.3em] uppercase text-[#77736D] pl-[0.3em] font-sans">
            Diamonds
          </span>
          <span className="h-px w-3 bg-[#B99A62]" />
        </div>
      </div>
    </div>
  );
}

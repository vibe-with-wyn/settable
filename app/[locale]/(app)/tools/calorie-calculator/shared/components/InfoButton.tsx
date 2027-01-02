"use client";

import React from "react";
import { InfoIcon } from "lucide-react";

import { useIsMobile } from "@/shared/hooks/useIsMobile";

interface InfoButtonProps {
  onClick: () => void;
  tooltip?: React.ReactNode;
}

export function InfoButton({ onClick, tooltip }: InfoButtonProps) {
  const isMobile = useIsMobile();

  return (
    <div className="relative">
      <button aria-label="More information" className="-m-1 touch-manipulation p-1" onClick={onClick} type="button">
        <InfoIcon
          className={`h-4 w-4 cursor-help transition-colors ${
            isMobile ? "text-[#1B7A5E] dark:text-[#22A07B]" : "text-[#5C6670] hover:text-[#1B7A5E] dark:text-[#8E98A3] dark:hover:text-[#22A07B]"
          }`}
        />
      </button>
      {!isMobile && tooltip && (
        <div className="pointer-events-none invisible absolute bottom-full left-1/2 z-10 mb-2 w-64 -translate-x-1/2 rounded-xl border border-black/[0.08] bg-white p-3 opacity-0 shadow-lg transition-opacity duration-200 group-hover:visible group-hover:opacity-100 dark:border-white/[0.11] dark:bg-[#121417]">
          {tooltip}
        </div>
      )}
    </div>
  );
}

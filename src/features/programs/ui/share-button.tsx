"use client";

import { Share2, Check, Loader2 } from "lucide-react";

import { useProgramShare } from "../hooks/use-program-share";

interface ShareButtonProps {
  programTitle: string;
  programDescription?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "ghost";
}

/**
 * Reusable share button component
 * Shows appropriate feedback based on share status
 */
export function ShareButton({ 
  programTitle, 
  programDescription,
  className = "",
  size = "md",
  variant = "default"
}: ShareButtonProps) {
  const { handleShare, isSharing, shareMessage } = useProgramShare({
    programTitle,
    programDescription,
  });

  // Size classes
  const sizeClasses = {
    sm: "p-2",
    md: "p-3", 
    lg: "p-4",
  };

  // Variant classes
  const variantClasses = {
    default: "bg-[#4F8EF7] hover:bg-[#4F8EF7]/80 text-white",
    ghost: "bg-transparent hover:bg-white/10 text-current",
  };

  // Icon size based on button size
  const iconSize = {
    sm: 16,
    md: 18,
    lg: 20,
  }[size];

  return (
    <div className="relative">
      <button
        className={`
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          rounded-xl 
          transition-all 
          duration-200 
          ease-in-out 
          hover:scale-105
          disabled:opacity-50
          disabled:cursor-not-allowed
          disabled:hover:scale-100
          ${className}
        `}
        disabled={isSharing}
        onClick={handleShare}
        type="button"
      >
        {isSharing ? (
          <Loader2 className="animate-spin" size={iconSize} />
        ) : shareMessage ? (
          <Check size={iconSize} />
        ) : (
          <Share2 size={iconSize} />
        )}
      </button>

      {/* Feedback tooltip */}
      {shareMessage && (
        <div
          className="pointer-events-none absolute -top-11 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-[10px] border border-black/[0.08] bg-white/95 px-2.5 py-1.5 text-[12px] font-medium leading-[1.3] text-[#111518] shadow-[0_8px_24px_-4px_rgba(15,23,42,0.12)] backdrop-blur-xl dark:border-white/[0.11] dark:bg-[#16191D]/95 dark:text-[#F5F7F9] dark:shadow-[0_12px_32px_-4px_rgba(0,0,0,0.65)]"
          role="status"
        >
          {shareMessage}
        </div>
      )}
    </div>
  );
}
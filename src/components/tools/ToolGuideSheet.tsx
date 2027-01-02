"use client";

import { type ReactNode, useCallback, useEffect, useId, useRef } from "react";
import { BookOpen, ChevronRight, X } from "lucide-react";

interface ToolGuideSheetProps {
  /** Label shown on the trigger button. */
  triggerLabel: string;
  /** Title displayed in the sheet header. */
  title: string;
  /** Optional short subtitle beneath the sheet title. */
  description?: string;
  /** Visual style of the trigger button. */
  triggerVariant?: "header" | "inline";
  /** Optional class override on the trigger button. */
  triggerClassName?: string;
  /** Sheet body content (tables, formulas, FAQs, or breakdowns). */
  children: ReactNode;
}

export function ToolGuideSheet({
  triggerLabel,
  title,
  description,
  triggerVariant = "header",
  triggerClassName,
  children,
}: ToolGuideSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const openSheet = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
  }, []);

  const closeSheet = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    dialog.close();
  }, []);

  // Fallback light-dismiss for browsers without native `closedby="any"` (Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const defaultTriggerClass =
    triggerVariant === "inline"
      ? "group flex w-full items-center justify-between gap-3 rounded-xl border border-black/[0.06] bg-[#F2F4F7]/70 px-4 py-3 text-left text-xs font-semibold text-[#111518] transition-colors hover:border-[#1B7A5E]/35 hover:text-[#1B7A5E] dark:border-white/[0.07] dark:bg-black/50 dark:text-[#E6ECF1] dark:hover:border-[#22A07B]/45 dark:hover:text-[#22A07B]"
      : "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3.5 py-2 text-xs font-semibold text-[#111518] transition-colors hover:border-[#1B7A5E]/40 hover:text-[#1B7A5E] dark:border-white/[0.1] dark:bg-[#121417] dark:text-[#E6ECF1] dark:hover:border-[#22A07B]/50 dark:hover:text-[#22A07B]";

  return (
    <>
      <button
        className={triggerClassName ?? defaultTriggerClass}
        onClick={openSheet}
        type="button"
      >
        {triggerVariant === "header" ? (
          <>
            <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-[#1B7A5E] dark:text-[#22A07B]" />
            <span>{triggerLabel}</span>
          </>
        ) : (
          <>
            <span>{triggerLabel}</span>
            <ChevronRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#5C6670] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1B7A5E] dark:text-[#8E98A3] dark:group-hover:text-[#22A07B]"
            />
          </>
        )}
      </button>

      <dialog
        aria-labelledby={titleId}
        className="settable-sheet fixed inset-x-0 bottom-0 top-auto m-0 max-h-[88dvh] w-full max-w-none overflow-hidden rounded-t-[28px] border-t border-black/[0.08] bg-white p-0 text-[#111518] shadow-[0_-12px_40px_rgba(0,0,0,0.22)] dark:border-white/[0.1] dark:bg-[#121417] dark:text-white dark:shadow-[0_-12px_48px_rgba(0,0,0,0.7)] sm:inset-y-0 sm:left-auto sm:right-0 sm:ml-auto sm:h-dvh sm:max-h-none sm:w-full sm:max-w-[560px] sm:rounded-none sm:rounded-l-[24px] sm:border-l sm:border-t-0"
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {/* Mobile drag affordance */}
        <div aria-hidden="true" className="flex justify-center pt-2.5 sm:hidden">
          <span className="h-1 w-9 rounded-full bg-black/15 dark:bg-white/20" />
        </div>

        {/* Sticky Sheet Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-black/[0.06] px-5 py-4 dark:border-white/[0.08] sm:px-6">
          <div className="min-w-0">
            <h1 className="font-display text-lg font-bold tracking-tight text-[#111518] dark:text-white" id={titleId}>
              {title}
            </h1>
            {description && (
              <p className="mt-0.5 text-xs leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{description}</p>
            )}
          </div>

          <button
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-[#5C6670] transition-colors hover:bg-black/[0.1] hover:text-[#111518] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B7A5E]/40 dark:bg-white/[0.08] dark:text-[#8E98A3] dark:hover:bg-white/[0.14] dark:hover:text-white dark:focus-visible:ring-[#22A07B]/50"
            onClick={closeSheet}
            type="button"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
          {children}
        </div>
      </dialog>
    </>
  );
}

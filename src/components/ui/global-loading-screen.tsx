import { SettableLogo } from "@/components/brand/SettableLogo";
import { Loader } from "@/components/ui/loader";

/**
 * Full-viewport global loading screen for Settable.
 * Matches SmartGym OLED dark / Apple Health light canvases with Settable's
 * Interlocking S monogram and a clean circular Apple HIG activity ring.
 */
export function GlobalLoadingScreen() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading Settable"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F2F4F7] dark:bg-black"
      role="status"
    >
      <div className="relative flex flex-col items-center gap-6">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] border border-black/[0.06] bg-white shadow-sm dark:border-white/[0.09] dark:bg-[#121417] dark:shadow-none">
          <SettableLogo className="h-11 w-11" size={44} />
        </div>
        <Loader size={24} />
      </div>
    </div>
  );
}

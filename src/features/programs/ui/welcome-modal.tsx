"use client";

import { useEffect } from "react";
import { Calendar, Target, Trophy, Zap } from "lucide-react";
import { useI18n } from "locales/client";
import confetti from "canvas-confetti";

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SettableLogo } from "@/components/brand/SettableLogo";

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJoin: () => void;
  programTitle: string;
  programLevel: string;
  programDuration: string;
  programFrequency: string;
}

export function WelcomeModal({
  isOpen,
  onClose,
  onJoin,
  programTitle,
  programLevel,
  programDuration,
  programFrequency,
}: WelcomeModalProps) {
  const t = useI18n();

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#1B7A5E", "#22A07B", "#F59E0B"],
      });
    }, 250);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleJoin = () => {
    confetti({
      particleCount: 160,
      spread: 110,
      origin: { y: 0.5 },
      colors: ["#1B7A5E", "#22A07B", "#F59E0B"],
    });
    setTimeout(() => {
      onJoin();
    }, 550);
  };

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      open={isOpen}
    >
      <DialogContent className="max-w-md">
        <div className="flex flex-col items-center pt-1 text-center">
          <div className="relative mb-4 flex h-20 w-20 items-center justify-center rounded-[24px] border border-black/[0.06] bg-[#F2F4F7] dark:border-white/[0.09] dark:bg-black">
            <SettableLogo className="h-11 w-11" size={44} />
            <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-amber-950 shadow-sm">
              <Trophy className="h-3.5 w-3.5" />
            </span>
          </div>

          <DialogHeader className="items-center pr-0 text-center">
            <DialogTitle className="text-2xl">{t("programs.welcome_modal.welcome_title", { programTitle })}</DialogTitle>
            <DialogDescription>{t("programs.welcome_modal.subtitle")}</DialogDescription>
          </DialogHeader>
        </div>

        {/* Program quick info */}
        <div className="space-y-3 rounded-2xl border border-black/[0.06] bg-[#F2F4F7] p-4 dark:border-white/[0.08] dark:bg-black/70">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B7A5E]/14 text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("programs.welcome_modal.level_label")}</p>
              <p className="text-sm font-semibold text-[#111518] dark:text-white">{programLevel}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B7A5E]/14 text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]">
              <Calendar className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("programs.welcome_modal.duration_label")}</p>
              <p className="text-sm font-semibold text-[#111518] dark:text-white">{programDuration}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1B7A5E]/14 text-[#1B7A5E] dark:bg-[#22A07B]/20 dark:text-[#22A07B]">
              <Target className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-[#5C6670] dark:text-[#8E98A3]">{t("programs.welcome_modal.frequency_label")}</p>
              <p className="text-sm font-semibold text-[#111518] dark:text-white">{programFrequency}</p>
            </div>
          </div>
        </div>

        <DialogFooter className="sm:justify-stretch">
          <Button className="flex-1" onClick={onClose} size="large" type="button" variant="secondary">
            {t("programs.welcome_modal.later_button")}
          </Button>
          <Button className="flex-1" onClick={handleJoin} size="large" type="button">
            {t("programs.welcome_modal.start_button")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

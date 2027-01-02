"use client";

import * as React from "react";
import { useCurrentLocale, useI18n } from "locales/client";

import { releaseNotes } from "../model/notes";
import { useChangelogNotification } from "../hooks/use-changelog-notification";
import { ChangelogNotificationBadge } from "./changelog-notification-badge";

import { formatDate } from "@/shared/lib/date";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BellIcon } from "@/components/icons/iconoir";


export interface ReleaseNotesDialogProps {
  /** Function called when dialog is opened */
  onOpen?: () => void;
  /** Function called when dialog is closed */
  onClose?: () => void;
  /** Whether to show the notification badge */
  showNotificationBadge?: boolean;
}

export function ReleaseNotesDialog({ onOpen, onClose, showNotificationBadge = true }: ReleaseNotesDialogProps = {}) {
  const t = useI18n();
  const locale = useCurrentLocale();

  // Use the changelog notification hook
  const { showBadge, markAsSeen } = useChangelogNotification();

  const [open, setOpen] = React.useState(false);

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);

    if (newOpen) {
      markAsSeen();
      onOpen?.();
    } else {
      onClose?.();
    }
  };

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <div className="relative z-10">
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <Button
                aria-label={t("release_notes.release_notes")}
                className="h-9 w-9 rounded-full p-0 text-[#5C6670] hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.07] dark:hover:text-[#F3F5F7]"
                size="small"
                variant="ghost"
              >
                <BellIcon className="h-[18px] w-[18px]" />
              </Button>
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent side="bottom" sideOffset={10}>
            {t("commons.changelog")}
          </TooltipContent>
        </Tooltip>
        {showNotificationBadge && <ChangelogNotificationBadge show={showBadge} size="small" variant="primary" />}
      </div>
      <DialogContent className="flex max-h-[82dvh] max-w-lg flex-col gap-0 overflow-hidden p-0 sm:p-0">
        <DialogHeader className="shrink-0 border-b border-black/[0.06] px-6 py-5 pr-14 dark:border-white/[0.08] sm:px-7">
          <DialogTitle>{t("release_notes.title")}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="min-h-0 flex-1" viewportClassName="max-h-[calc(82dvh-76px)] px-6 py-5 sm:px-7 sm:py-6">
          <div className="space-y-4">
            {releaseNotes.map((note) => (
              <article
                className="rounded-2xl border border-black/[0.06] bg-[#F2F4F7]/70 p-4 dark:border-white/[0.08] dark:bg-black/55 sm:p-5"
                key={note.date}
              >
                <time className="inline-block rounded-full bg-black/[0.05] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#5C6670] dark:bg-white/[0.08] dark:text-[#9CA6B0]">
                  {formatDate(note.date, locale)}
                </time>
                <h3
                  className="mt-2.5 font-display text-base font-bold leading-snug text-[#111518] dark:text-white"
                  dangerouslySetInnerHTML={{ __html: t(note.titleKey as keyof typeof t) }}
                />
                <ul
                  className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#5C6670] marker:text-[#1B7A5E] dark:text-[#9CA6B0] dark:marker:text-[#22A07B] [&_a]:font-medium [&_a]:text-[#1B7A5E] [&_a]:underline-offset-2 hover:[&_a]:underline dark:[&_a]:text-[#22A07B]"
                  dangerouslySetInnerHTML={{ __html: t(note.contentKey as keyof typeof t) }}
                />
              </article>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

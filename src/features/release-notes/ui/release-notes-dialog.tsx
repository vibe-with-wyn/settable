"use client";

import * as React from "react";
import { useCurrentLocale, useI18n } from "locales/client";

import { releaseNotes } from "../model/notes";
import { useChangelogNotification } from "../hooks/use-changelog-notification";
import { ChangelogNotificationBadge } from "./changelog-notification-badge";

import { formatDate } from "@/shared/lib/date";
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
      <DialogTrigger asChild>
        <div className="tooltip tooltip-bottom z-10" data-tip={t("commons.changelog")}>
          <div className="relative">
            <Button
              aria-label={t("release_notes.release_notes")}
              className="h-9 w-9 rounded-full p-0 text-[#5C6670] hover:bg-black/[0.05] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:bg-white/[0.07] dark:hover:text-[#F3F5F7]"
              size="small"
              variant="ghost"
            >
              <BellIcon className="h-[18px] w-[18px]" />
            </Button>
            {showNotificationBadge && <ChangelogNotificationBadge show={showBadge} size="small" variant="primary" />}
          </div>
        </div>
      </DialogTrigger>
      <DialogContent className="max-h-[72dvh] max-w-md overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("release_notes.title")}</DialogTitle>
        </DialogHeader>
        <div className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
          {releaseNotes.map((note) => (
            <div className="py-3.5 first:pt-1 last:pb-0" key={note.date}>
              <div className="text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">{formatDate(note.date, locale)}</div>
              <div
                className="mt-0.5 font-display text-base font-bold text-[#111518] dark:text-white"
                dangerouslySetInnerHTML={{ __html: t(note.titleKey as keyof typeof t) }}
              />
              <div
                className="mt-1 text-sm leading-relaxed text-[#5C6670] dark:text-[#9CA6B0]"
                dangerouslySetInnerHTML={{ __html: t(note.contentKey as keyof typeof t) }}
              />
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

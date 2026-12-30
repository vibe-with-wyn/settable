"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { updateWeek } from "../actions/update-week.action";

import { Textarea } from "@/components/ui/textarea";
import { Loader } from "@/components/ui/loader";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface EditWeekModalProps {
  week: {
    id: string;
    weekNumber: number;
    title: string;
    titleEn: string;
    titleEs: string;
    titlePt: string;
    titleRu: string;
    titleZhCn: string;
    description: string;
    descriptionEn: string;
    descriptionEs: string;
    descriptionPt: string;
    descriptionRu: string;
    descriptionZhCn: string;
  };
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LANG_TABS = [
  { id: "fr", label: "FR", titleKey: "title" as const, descKey: "description" as const, titleLabel: "Titre (Français)", descLabel: "Description (Français)" },
  { id: "en", label: "EN", titleKey: "titleEn" as const, descKey: "descriptionEn" as const, titleLabel: "Title (English)", descLabel: "Description (English)" },
  { id: "es", label: "ES", titleKey: "titleEs" as const, descKey: "descriptionEs" as const, titleLabel: "Título (Español)", descLabel: "Descripción (Español)" },
  { id: "pt", label: "PT", titleKey: "titlePt" as const, descKey: "descriptionPt" as const, titleLabel: "Título (Português)", descLabel: "Descrição (Português)" },
  { id: "ru", label: "RU", titleKey: "titleRu" as const, descKey: "descriptionRu" as const, titleLabel: "Название (Русский)", descLabel: "Описание (Русский)" },
  { id: "zh", label: "ZH", titleKey: "titleZhCn" as const, descKey: "descriptionZhCn" as const, titleLabel: "标题 (中文)", descLabel: "描述 (中文)" },
];

export function EditWeekModal({ week, open, onOpenChange }: EditWeekModalProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("fr");
  const [formData, setFormData] = useState({
    title: week.title,
    titleEn: week.titleEn,
    titleEs: week.titleEs,
    titlePt: week.titlePt,
    titleRu: week.titleRu,
    titleZhCn: week.titleZhCn,
    description: week.description,
    descriptionEn: week.descriptionEn,
    descriptionEs: week.descriptionEs,
    descriptionPt: week.descriptionPt,
    descriptionRu: week.descriptionRu,
    descriptionZhCn: week.descriptionZhCn,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateWeek(week.id, formData);
      setActiveTab("fr");
      onOpenChange(false);
      router.refresh();
    } catch (error) {
      console.error("Error saving week:", error);
      alert(error instanceof Error ? error.message : "Erreur lors de la sauvegarde");
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => {
    setActiveTab("fr");
    onOpenChange(false);
  };

  const currentLang = LANG_TABS.find((tab) => tab.id === activeTab) ?? LANG_TABS[0];

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      open={open}
    >
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Éditer la Semaine {week.weekNumber}</DialogTitle>
        </DialogHeader>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="flex gap-1 rounded-xl bg-[#F2F4F7] p-1 dark:bg-black">
            {LANG_TABS.map((tab) => (
              <button
                className={`min-h-[34px] flex-1 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-white text-[#1B7A5E] shadow-sm dark:bg-[#1A1D22] dark:text-[#22A07B]"
                    : "text-[#5C6670] hover:text-[#111518] dark:text-[#8E98A3] dark:hover:text-white"
                }`}
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor={`edit-week-title-${currentLang.id}`}>{currentLang.titleLabel}</Label>
              <Input
                disabled={isSaving}
                id={`edit-week-title-${currentLang.id}`}
                onChange={(e) => setFormData({ ...formData, [currentLang.titleKey]: e.target.value })}
                required
                type="text"
                value={formData[currentLang.titleKey]}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`edit-week-desc-${currentLang.id}`}>{currentLang.descLabel}</Label>
              <Textarea
                disabled={isSaving}
                id={`edit-week-desc-${currentLang.id}`}
                onChange={(e) => setFormData({ ...formData, [currentLang.descKey]: e.target.value })}
                value={formData[currentLang.descKey]}
              />
            </div>
          </div>

          <DialogFooter>
            <Button disabled={isSaving} onClick={handleClose} type="button" variant="secondary">
              Annuler
            </Button>
            <Button disabled={isSaving} type="submit">
              {isSaving ? (
                <>
                  <Loader size={16} />
                  <span>Sauvegarde...</span>
                </>
              ) : (
                "Sauvegarder"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

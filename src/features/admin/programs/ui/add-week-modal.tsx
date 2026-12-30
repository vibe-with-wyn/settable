"use client";

import { z } from "zod";
import { useState } from "react";

import { addWeekToProgram } from "../actions/add-week.action";

import { Textarea } from "@/components/ui/textarea";
import { Loader } from "@/components/ui/loader";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const weekSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  titleEn: z.string().min(1, "Le titre en anglais est requis"),
  titleEs: z.string().min(1, "Le titre en espagnol est requis"),
  titlePt: z.string().min(1, "Le titre en portugais est requis"),
  titleRu: z.string().min(1, "Le titre en russe est requis"),
  titleZhCn: z.string().min(1, "Le titre en chinois est requis"),
  description: z.string().optional(),
  descriptionEn: z.string().optional(),
  descriptionEs: z.string().optional(),
  descriptionPt: z.string().optional(),
  descriptionRu: z.string().optional(),
  descriptionZhCn: z.string().optional(),
});

type WeekFormData = z.infer<typeof weekSchema>;

interface AddWeekModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  programId: string;
  nextWeekNumber: number;
}

const LANG_TABS = [
  { id: "fr", label: "FR", titleKey: "title" as const, descKey: "description" as const, titleLabel: "Titre (Français)", descLabel: "Description (Français)" },
  { id: "en", label: "EN", titleKey: "titleEn" as const, descKey: "descriptionEn" as const, titleLabel: "Title (English)", descLabel: "Description (English)" },
  { id: "es", label: "ES", titleKey: "titleEs" as const, descKey: "descriptionEs" as const, titleLabel: "Título (Español)", descLabel: "Descripción (Español)" },
  { id: "pt", label: "PT", titleKey: "titlePt" as const, descKey: "descriptionPt" as const, titleLabel: "Título (Português)", descLabel: "Descrição (Português)" },
  { id: "ru", label: "RU", titleKey: "titleRu" as const, descKey: "descriptionRu" as const, titleLabel: "Название (Русский)", descLabel: "Описание (Русский)" },
  { id: "zh", label: "ZH", titleKey: "titleZhCn" as const, descKey: "descriptionZhCn" as const, titleLabel: "标题 (中文)", descLabel: "描述 (中文)" },
];

export function AddWeekModal({ open, onOpenChange, programId, nextWeekNumber }: AddWeekModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("fr");
  const [formData, setFormData] = useState<WeekFormData>({
    title: `Semaine ${nextWeekNumber}`,
    titleEn: `Week ${nextWeekNumber}`,
    titleEs: `Semana ${nextWeekNumber}`,
    titlePt: `Semana ${nextWeekNumber}`,
    titleRu: `Неделя ${nextWeekNumber}`,
    titleZhCn: `第${nextWeekNumber}周`,
    description: "",
    descriptionEn: "",
    descriptionEs: "",
    descriptionPt: "",
    descriptionRu: "",
    descriptionZhCn: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await addWeekToProgram({
        programId,
        weekNumber: nextWeekNumber,
        ...formData,
      });

      onOpenChange(false);
      window.location.reload();
    } catch (error) {
      console.error("Error adding week:", error);
      alert("Erreur lors de l'ajout de la semaine");
    } finally {
      setIsLoading(false);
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
          <DialogTitle>Ajouter une semaine</DialogTitle>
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
              <Label htmlFor={`add-week-title-${currentLang.id}`}>{currentLang.titleLabel}</Label>
              <Input
                disabled={isLoading}
                id={`add-week-title-${currentLang.id}`}
                onChange={(e) => setFormData({ ...formData, [currentLang.titleKey]: e.target.value })}
                required
                type="text"
                value={formData[currentLang.titleKey]}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`add-week-desc-${currentLang.id}`}>{currentLang.descLabel}</Label>
              <Textarea
                disabled={isLoading}
                id={`add-week-desc-${currentLang.id}`}
                onChange={(e) => setFormData({ ...formData, [currentLang.descKey]: e.target.value })}
                value={formData[currentLang.descKey] ?? ""}
              />
            </div>
          </div>

          <DialogFooter>
            <Button disabled={isLoading} onClick={handleClose} type="button" variant="secondary">
              Annuler
            </Button>
            <Button disabled={isLoading} type="submit">
              {isLoading ? (
                <>
                  <Loader size={16} />
                  <span>Ajout...</span>
                </>
              ) : (
                "Ajouter la semaine"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { useI18n } from "locales/client";
import { ProgramLevel, ExerciseAttributeValueEnum } from "@prisma/client";

import { updateProgram } from "../actions/update-program.action";

import { allEquipmentValues, getEquipmentTranslation } from "@/shared/lib/workout-session/equipments";
import { SimpleSelect } from "@/components/ui/simple-select";
import { Loader } from "@/components/ui/loader";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";


interface EditProgramModalProps {
  program: {
    id: string;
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
    category: string;
    image: string;
    level: ProgramLevel;
    type: ExerciseAttributeValueEnum;
    durationWeeks: number;
    sessionsPerWeek: number;
    sessionDurationMin: number;
    equipment: ExerciseAttributeValueEnum[];
    isPremium: boolean;
    coaches: Array<{
      id: string;
      name: string;
      image: string;
      order: number;
    }>;
  };
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditProgramModal({ program, open, onOpenChange }: EditProgramModalProps) {
  const router = useRouter();
  const t = useI18n();
  const [activeTab, setActiveTab] = useState("fr");
  const [formData, setFormData] = useState({
    title: program.title,
    titleEn: program.titleEn,
    titleEs: program.titleEs,
    titlePt: program.titlePt,
    titleRu: program.titleRu,
    titleZhCn: program.titleZhCn,
    description: program.description,
    descriptionEn: program.descriptionEn,
    descriptionEs: program.descriptionEs,
    descriptionPt: program.descriptionPt,
    descriptionRu: program.descriptionRu,
    descriptionZhCn: program.descriptionZhCn,
    category: program.category,
    image: program.image,
    level: program.level,
    type: program.type,
    durationWeeks: program.durationWeeks,
    sessionsPerWeek: program.sessionsPerWeek,
    sessionDurationMin: program.sessionDurationMin,
    equipment: program.equipment,
    isPremium: program.isPremium,
    coaches: program.coaches,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateProgram(program.id, formData);
      setActiveTab("fr");
      onOpenChange(false);
      router.refresh();
    } catch (error) {
      console.error("Error saving program:", error);
      alert(error instanceof Error ? error.message : "Erreur lors de la sauvegarde");
    } finally {
      setIsSaving(false);
    }
  };

  const handleClose = () => {
    setActiveTab("fr");
    onOpenChange(false);
  };

  const handleEquipmentChange = (equipment: ExerciseAttributeValueEnum) => {
    const newEquipment = formData.equipment.includes(equipment)
      ? formData.equipment.filter((e) => e !== equipment)
      : [...formData.equipment, equipment];
    setFormData({ ...formData, equipment: newEquipment });
  };

  const addCoach = () => {
    const newCoaches = [...formData.coaches, { id: `new-${Date.now()}`, name: "", image: "", order: formData.coaches.length }];
    setFormData({ ...formData, coaches: newCoaches });
  };

  const removeCoach = (index: number) => {
    const newCoaches = formData.coaches.filter((_, i) => i !== index);
    setFormData({ ...formData, coaches: newCoaches });
  };

  const updateCoach = (index: number, field: string, value: string) => {
    const newCoaches = [...formData.coaches];
    newCoaches[index] = { ...newCoaches[index], [field]: value };
    setFormData({ ...formData, coaches: newCoaches });
  };

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      open={open}
    >
      <DialogContent className="flex max-h-[90dvh] max-w-4xl flex-col gap-5 overflow-hidden">
        <DialogHeader>
          <DialogTitle>Éditer le programme</DialogTitle>
        </DialogHeader>

        <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain pr-1">
          {/* Language Tabs */}
          <div className="tabs tabs-boxed">
            <button className={`tab ${activeTab === "fr" ? "tab-active" : ""}`} onClick={() => setActiveTab("fr")} type="button">
              🇫🇷 FR
            </button>
            <button className={`tab ${activeTab === "en" ? "tab-active" : ""}`} onClick={() => setActiveTab("en")} type="button">
              🇺🇸 EN
            </button>
            <button className={`tab ${activeTab === "es" ? "tab-active" : ""}`} onClick={() => setActiveTab("es")} type="button">
              🇪🇸 ES
            </button>
            <button className={`tab ${activeTab === "pt" ? "tab-active" : ""}`} onClick={() => setActiveTab("pt")} type="button">
              🇵🇹 PT
            </button>
            <button className={`tab ${activeTab === "ru" ? "tab-active" : ""}`} onClick={() => setActiveTab("ru")} type="button">
              🇷🇺 RU
            </button>
            <button className={`tab ${activeTab === "zh" ? "tab-active" : ""}`} onClick={() => setActiveTab("zh")} type="button">
              🇨🇳 ZH
            </button>
          </div>

          {/* French Fields */}
          {activeTab === "fr" && (
            <div className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text">Titre (Français)</span>
                </label>
                <input
                  className="input input-bordered w-full"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  type="text"
                  value={formData.title}
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text">Description (Français)</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full h-24"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  value={formData.description}
                />
              </div>
            </div>
          )}

          {/* English Fields */}
          {activeTab === "en" && (
            <div className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text">Title (English)</span>
                </label>
                <input
                  className="input input-bordered w-full"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                  type="text"
                  value={formData.titleEn}
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text">Description (English)</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full h-24"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                  value={formData.descriptionEn}
                />
              </div>
            </div>
          )}

          {/* Spanish Fields */}
          {activeTab === "es" && (
            <div className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text">Título (Español)</span>
                </label>
                <input
                  className="input input-bordered w-full"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, titleEs: e.target.value })}
                  type="text"
                  value={formData.titleEs}
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text">Descripción (Español)</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full h-24"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, descriptionEs: e.target.value })}
                  value={formData.descriptionEs}
                />
              </div>
            </div>
          )}

          {/* Portuguese Fields */}
          {activeTab === "pt" && (
            <div className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text">Título (Português)</span>
                </label>
                <input
                  className="input input-bordered w-full"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, titlePt: e.target.value })}
                  type="text"
                  value={formData.titlePt}
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text">Descrição (Português)</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full h-24"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, descriptionPt: e.target.value })}
                  value={formData.descriptionPt}
                />
              </div>
            </div>
          )}

          {/* Russian Fields */}
          {activeTab === "ru" && (
            <div className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text">Название (Русский)</span>
                </label>
                <input
                  className="input input-bordered w-full"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, titleRu: e.target.value })}
                  type="text"
                  value={formData.titleRu}
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text">Описание (Русский)</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full h-24"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, descriptionRu: e.target.value })}
                  value={formData.descriptionRu}
                />
              </div>
            </div>
          )}

          {/* Chinese Fields */}
          {activeTab === "zh" && (
            <div className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text">标题 (中文)</span>
                </label>
                <input
                  className="input input-bordered w-full"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, titleZhCn: e.target.value })}
                  type="text"
                  value={formData.titleZhCn}
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text">描述 (中文)</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full h-24"
                  disabled={isSaving}
                  onChange={(e) => setFormData({ ...formData, descriptionZhCn: e.target.value })}
                  value={formData.descriptionZhCn}
                />
              </div>
            </div>
          )}

          {/* Image et emoji */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">
                <span className="label-text">Image URL</span>
              </label>
              <input
                className="input input-bordered w-full"
                disabled={isSaving}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                type="url"
                value={formData.image}
              />
            </div>
          </div>

          {/* Métadonnées */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="label">
                <span className="label-text">Catégorie</span>
              </label>
              <input
                className="input input-bordered w-full"
                disabled={isSaving}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                type="text"
                value={formData.category}
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Niveau</span>
              </label>
              <SimpleSelect
                aria-label="Niveau"
                disabled={isSaving}
                onValueChange={(value) => setFormData({ ...formData, level: value as ProgramLevel })}
                options={[
                  { value: "BEGINNER", label: "Débutant" },
                  { value: "INTERMEDIATE", label: "Intermédiaire" },
                  { value: "ADVANCED", label: "Avancé" },
                  { value: "EXPERT", label: "Expert" },
                ]}
                value={formData.level}
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Type</span>
              </label>
              <SimpleSelect
                aria-label="Type"
                disabled={isSaving}
                onValueChange={(value) => setFormData({ ...formData, type: value as ExerciseAttributeValueEnum })}
                options={[
                  { value: "BODYWEIGHT", label: "Poids du corps" },
                  { value: "DUMBBELL", label: "Haltères" },
                  { value: "BARBELL", label: "Barre" },
                  { value: "KETTLEBELLS", label: "Kettlebells" },
                  { value: "BANDS", label: "Élastiques" },
                  { value: "STRENGTH", label: "Musculation" },
                  { value: "CARDIO", label: "Cardio" },
                  { value: "STRETCHING", label: "Étirements" },
                  { value: "CALISTHENIC", label: "Callisthénie" },
                ]}
                value={formData.type}
              />
            </div>
          </div>

          {/* Paramètres du programme */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="label">
                <span className="label-text">Durée (semaines)</span>
              </label>
              <input
                className="input input-bordered w-full"
                disabled={isSaving}
                min={1}
                onChange={(e) => setFormData({ ...formData, durationWeeks: parseInt(e.target.value) || 0 })}
                type="number"
                value={formData.durationWeeks}
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Séances/semaine</span>
              </label>
              <input
                className="input input-bordered w-full"
                disabled={isSaving}
                min={1}
                onChange={(e) => setFormData({ ...formData, sessionsPerWeek: parseInt(e.target.value) || 0 })}
                type="number"
                value={formData.sessionsPerWeek}
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text">Durée séance (min)</span>
              </label>
              <input
                className="input input-bordered w-full"
                disabled={isSaving}
                min={1}
                onChange={(e) => setFormData({ ...formData, sessionDurationMin: parseInt(e.target.value) || 0 })}
                type="number"
                value={formData.sessionDurationMin}
              />
            </div>
          </div>

          {/* Équipement */}
          <div>
            <label className="label">
              <span className="label-text">Équipement requis</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {allEquipmentValues.map((equipment) => {
                const translation = getEquipmentTranslation(equipment, t);
                return (
                  <label className="label cursor-pointer justify-start gap-2" key={equipment}>
                    <input
                      checked={formData.equipment.includes(equipment)}
                      className="checkbox checkbox-sm"
                      disabled={isSaving}
                      onChange={() => handleEquipmentChange(equipment)}
                      type="checkbox"
                    />
                    <span className="label-text text-sm">{translation.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Premium */}
          <div>
            <label className="label cursor-pointer justify-start gap-2">
              <input
                checked={formData.isPremium}
                className="checkbox"
                disabled={isSaving}
                onChange={(e) => setFormData({ ...formData, isPremium: e.target.checked })}
                type="checkbox"
              />
              <span className="label-text">Programme Premium</span>
            </label>
          </div>

          {/* Coachs */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="label">
                <span className="label-text font-medium">Coachs du programme</span>
              </label>
              <button className="btn btn-sm btn-primary" disabled={isSaving} onClick={addCoach} type="button">
                <Plus className="h-4 w-4 mr-1" />
                Ajouter
              </button>
            </div>
            <div className="space-y-4">
              {formData.coaches.length === 0 ? (
                <p className="text-base-content/60 text-center py-8">Aucun coach ajouté. Cliquez sur &quot;Ajouter&quot; pour commencer.</p>
              ) : (
                formData.coaches.map((coach, index) => (
                  <div className="flex gap-4 items-end" key={index}>
                    <div className="flex-1 form-control">
                      <label className="label" htmlFor={`coach-name-${index}`}>
                        <span className="label-text">Nom</span>
                      </label>
                      <input
                        className="input input-bordered"
                        disabled={isSaving}
                        id={`coach-name-${index}`}
                        onChange={(e) => updateCoach(index, "name", e.target.value)}
                        placeholder="Nom du coach"
                        value={coach.name}
                      />
                    </div>
                    <div className="flex-1 form-control">
                      <label className="label" htmlFor={`coach-image-${index}`}>
                        <span className="label-text">URL de l&apos;image</span>
                      </label>
                      <input
                        className="input input-bordered"
                        disabled={isSaving}
                        id={`coach-image-${index}`}
                        onChange={(e) => updateCoach(index, "image", e.target.value)}
                        placeholder="https://..."
                        value={coach.image}
                      />
                    </div>
                    <button className="btn btn-outline btn-sm" disabled={isSaving} onClick={() => removeCoach(index)} type="button">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button disabled={isSaving} onClick={handleClose} type="button" variant="secondary">
            Annuler
          </Button>
          <Button disabled={isSaving} onClick={handleSave} type="button">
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
      </DialogContent>
    </Dialog>
  );
}

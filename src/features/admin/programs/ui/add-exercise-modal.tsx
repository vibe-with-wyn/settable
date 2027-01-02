"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { Plus, Trash2, Search } from "lucide-react";
import { WorkoutSetType, WorkoutSetUnit } from "@prisma/client";
import { zodResolver } from "@hookform/resolvers/zod";


import { ExerciseWithAttributes } from "../types/program.types";
import { addExerciseToSession, getExercises } from "../actions/add-exercise.action";

import { CreateSuggestedSetData, SUGGESTED_SET_TEMPLATES } from "@/features/programs/lib/suggested-sets-helpers";
import { SimpleSelect } from "@/components/ui/simple-select";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const exerciseSchema = z.object({
  exerciseId: z.string().min(1, "Veuillez sélectionner un exercice"),
  instructions: z.string().min(1, "Les instructions sont requises"),
  instructionsEn: z.string().min(1, "Les instructions en anglais sont requises"),
  suggestedSets: z.array(
    z.object({
      setIndex: z.number(),
      types: z.array(z.nativeEnum(WorkoutSetType)),
      valuesInt: z.array(z.number()).optional(),
      valuesSec: z.array(z.number()).optional(),
      units: z.array(z.nativeEnum(WorkoutSetUnit)).optional(),
    }),
  ),
});

type ExerciseFormData = z.infer<typeof exerciseSchema>;

interface AddExerciseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sessionId: string;
  nextOrder: number;
}

export function AddExerciseModal({ open, onOpenChange, sessionId, nextOrder }: AddExerciseModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [exercises, setExercises] = useState<ExerciseWithAttributes[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedExercise, setSelectedExercise] = useState<ExerciseWithAttributes | null>(null);
  const [suggestedSets, setSuggestedSets] = useState<any[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ExerciseFormData>({
    resolver: zodResolver(exerciseSchema),
    defaultValues: {
      suggestedSets: [],
    },
  });

  // Load exercises
  useEffect(() => {
    if (open) {
      loadExercises();
    }
  }, [open, searchTerm]);

  const loadExercises = async () => {
    try {
      const data = await getExercises(searchTerm);
      setExercises(data);
    } catch (error) {
      console.error("Error loading exercises:", error);
    }
  };

  const selectExercise = (exercise: ExerciseWithAttributes) => {
    setSelectedExercise(exercise);
    setValue("exerciseId", exercise.id);

    // Set default suggested sets based on exercise type
    const defaultSets = SUGGESTED_SET_TEMPLATES.strengthTraining();
    setSuggestedSets(defaultSets);
    setValue("suggestedSets", defaultSets);
  };

  const addSet = () => {
    const newSet = {
      setIndex: suggestedSets.length,
      types: [WorkoutSetType.WEIGHT, WorkoutSetType.REPS],
      valuesInt: [20, 10],
      units: [WorkoutSetUnit.kg],
    };
    const newSets = [...suggestedSets, newSet];
    setSuggestedSets(newSets);
    setValue("suggestedSets", newSets);
  };

  const removeSet = (index: number) => {
    const newSets = suggestedSets.filter((_, i) => i !== index);
    // Reindex sets
    const reindexedSets = newSets.map((set, i) => ({ ...set, setIndex: i }));
    setSuggestedSets(reindexedSets);
    setValue("suggestedSets", reindexedSets);
  };

  const updateSet = (index: number, field: string, value: any) => {
    const newSets = [...suggestedSets];
    newSets[index] = { ...newSets[index], [field]: value };
    setSuggestedSets(newSets);
    setValue("suggestedSets", newSets);
  };

  const getTemplate = (template: string) => {
    let sets: CreateSuggestedSetData[] = [];
    switch (template) {
      case "strength":
        sets = SUGGESTED_SET_TEMPLATES.strengthTraining();
        break;
      case "bodyweight":
        sets = SUGGESTED_SET_TEMPLATES.bodyweight();
        break;
      case "timed":
        sets = SUGGESTED_SET_TEMPLATES.timed();
        break;
    }
    setSuggestedSets(sets);
    setValue("suggestedSets", sets);
  };

  const onSubmit = async (data: ExerciseFormData) => {
    setIsLoading(true);
    try {
      await addExerciseToSession({
        sessionId,
        exerciseId: data.exerciseId,
        order: nextOrder,
        instructions: data.instructions,
        instructionsEn: data.instructionsEn,
        suggestedSets: data.suggestedSets,
      });

      handleClose();
      window.location.reload(); // Refresh to show new exercise
    } catch (error) {
      console.error("Error adding exercise:", error);
      alert("Erreur lors de l'ajout de l'exercice");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    setSelectedExercise(null);
    setSuggestedSets([]);
    setSearchTerm("");
    onOpenChange(false);
  };

  const strengthTemplate = () => getTemplate("strength");
  const bodyweightTemplate = () => getTemplate("bodyweight");
  const timedTemplate = () => getTemplate("timed");

  return (
    <Dialog
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      open={open}
    >
      <DialogContent className="flex max-h-[90dvh] max-w-4xl flex-col gap-5 overflow-hidden">
        <DialogHeader>
          <DialogTitle>Ajouter un exercice</DialogTitle>
        </DialogHeader>

        <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain pr-1">
          {/* Exercise Selection */}
          {!selectedExercise && (
            <div className="space-y-4">
              <h2 className="font-display text-base font-bold text-[#111518] dark:text-white">Sélectionner un exercice</h2>
              <Input
                aria-label="Rechercher un exercice"
                iconLeft={<Search className="h-4 w-4" />}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Rechercher un exercice..."
                type="search"
                value={searchTerm}
              />

              <div className="grid gap-2 overflow-y-auto">
                {exercises.map((exercise) => (
                  <div
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-black/[0.08] bg-[#F2F4F7]/50 p-3 transition-colors hover:bg-[#F2F4F7] dark:border-white/[0.09] dark:bg-black/50 dark:hover:bg-white/[0.06]"
                    key={exercise.id}
                    onClick={() => selectExercise(exercise)}
                  >
                    <div>
                      <h4 className="font-medium text-[#111518] dark:text-white">{exercise.name}</h4>
                      <p className="text-xs text-[#5C6670] dark:text-[#8E98A3]">{exercise.nameEn}</p>
                    </div>
                    <Button size="small" type="button">
                      Sélectionner
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

              {/* Selected Exercise & Configuration */}
              {selectedExercise && (
                <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                  {/* Exercise Info */}
                  <div className="card bg-base-100 shadow-xl h-full">
                    <div className="card-body">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="card-title">{selectedExercise.name}</h2>
                          <p className="text-sm text-base-content/60">{selectedExercise.nameEn}</p>
                        </div>
                        <button className="btn btn-outline" onClick={() => setSelectedExercise(null)} type="button">
                          Changer
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Instructions */}
                  <div className="card bg-base-100 shadow-xl">
                    <div className="card-body h-full">
                      <h2 className="card-title">Instructions</h2>
                      <div className="space-y-4">
                        <div className="form-control">
                          <label className="label" htmlFor="instructions">
                            <span className="label-text">Instructions (FR)</span>
                          </label>
                          <textarea
                            className="textarea textarea-bordered"
                            id="instructions"
                            {...register("instructions")}
                            placeholder="Instructions spécifiques pour cet exercice dans ce programme..."
                            rows={3}
                          />
                          {errors.instructions && <div className="text-sm text-error mt-1">{errors.instructions.message}</div>}
                        </div>
                        <div className="form-control">
                          <label className="label" htmlFor="instructionsEn">
                            <span className="label-text">Instructions (EN)</span>
                          </label>
                          <textarea
                            className="textarea textarea-bordered"
                            id="instructionsEn"
                            {...register("instructionsEn")}
                            placeholder="Specific instructions for this exercise in this program..."
                            rows={3}
                          />
                          {errors.instructionsEn && <div className="text-sm text-error mt-1">{errors.instructionsEn.message}</div>}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Suggested Sets */}
                  <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="card-title">Séries suggérées</h2>
                        <div className="flex gap-2">
                          <button className="btn btn-sm btn-outline" onClick={strengthTemplate} type="button">
                            Musculation
                          </button>
                          <button className="btn btn-sm btn-outline" onClick={bodyweightTemplate} type="button">
                            Poids du corps
                          </button>
                          <button className="btn btn-sm btn-outline" onClick={timedTemplate} type="button">
                            Chronométré
                          </button>
                          <button className="btn btn-sm btn-primary" onClick={addSet} type="button">
                            <Plus className="h-4 w-4 mr-1" />
                            Ajouter
                          </button>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {suggestedSets.map((set, index) => (
                          <div className="flex items-center gap-3 p-3 border border-base-300 rounded-lg" key={index}>
                            <div className="w-8 h-8 bg-primary text-primary-content rounded-full flex items-center justify-center text-sm font-semibold">
                              {index + 1}
                            </div>
                            <div className="flex-1 grid grid-cols-5 gap-2">
                              <div className="form-control">
                                <label className="label">
                                  <span className="label-text text-xs">Type</span>
                                </label>
                                <SimpleSelect
                                  aria-label="Type de série"
                                  className="min-h-[36px] py-1.5 text-xs"
                                  onValueChange={(type) => {
                                    if (type === WorkoutSetType.WEIGHT) {
                                      updateSet(index, "types", [WorkoutSetType.WEIGHT, WorkoutSetType.REPS]);
                                    } else {
                                      updateSet(index, "types", [type]);
                                    }
                                  }}
                                  options={[
                                    { value: WorkoutSetType.WEIGHT, label: "Poids + Reps" },
                                    { value: WorkoutSetType.REPS, label: "Répétitions seules" },
                                    { value: WorkoutSetType.TIME, label: "Temps" },
                                    { value: WorkoutSetType.BODYWEIGHT, label: "Poids du corps" },
                                  ]}
                                  placeholder="Sélectionner"
                                  value={set.types?.[0] || ""}
                                />
                              </div>
                              
                              {/* Poids field - only show if WEIGHT type is selected */}
                              {set.types?.includes(WorkoutSetType.WEIGHT) && (
                                <div className="form-control">
                                  <label className="label">
                                    <span className="label-text text-xs">Poids</span>
                                  </label>
                                  <input
                                    className="input input-bordered input-sm"
                                    inputMode="decimal"
                                    min={0}
                                    onChange={(e) => {
                                      const raw = e.target.value;
                                      const parsed = raw === "" ? 0 : Number.parseFloat(raw);
                                      const weightValue = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
                                      const repsValue = set.valuesInt?.[1] || 10;
                                      updateSet(index, "valuesInt", [weightValue, repsValue]);
                                    }}
                                    placeholder="kg"
                                    step="0.1"
                                    type="number"
                                    value={set.valuesInt?.[0] || ""}
                                  />
                                </div>
                              )}
                              
                              {/* Reps field - show for WEIGHT and REPS types */}
                              {(set.types?.includes(WorkoutSetType.REPS) || set.types?.includes(WorkoutSetType.WEIGHT)) && (
                                <div className="form-control">
                                  <label className="label">
                                    <span className="label-text text-xs">Répétitions</span>
                                  </label>
                                  <input
                                    className="input input-bordered input-sm"
                                    onChange={(e) => {
                                      const repsValue = parseInt(e.target.value) || 0;
                                      if (set.types?.includes(WorkoutSetType.WEIGHT)) {
                                        const weightValue = set.valuesInt?.[0] || 20;
                                        updateSet(index, "valuesInt", [weightValue, repsValue]);
                                      } else {
                                        updateSet(index, "valuesInt", [repsValue]);
                                      }
                                    }}
                                    placeholder="reps"
                                    type="number"
                                    value={set.types?.includes(WorkoutSetType.WEIGHT) ? set.valuesInt?.[1] || "" : set.valuesInt?.[0] || ""}
                                  />
                                </div>
                              )}
                              
                              {/* Bodyweight field - only show if BODYWEIGHT type is selected */}
                              {set.types?.includes(WorkoutSetType.BODYWEIGHT) && (
                                <div className="form-control">
                                  <label className="label">
                                    <span className="label-text text-xs">Poids du corps</span>
                                  </label>
                                  <input
                                    className="input input-bordered input-sm"
                                    placeholder="BW"
                                    readOnly
                                    value="BW"
                                  />
                                </div>
                              )}
                              
                              {/* Time field - only show if TIME type is selected */}
                              {set.types?.includes(WorkoutSetType.TIME) && (
                                <div className="form-control">
                                  <label className="label">
                                    <span className="label-text text-xs">Temps (sec)</span>
                                  </label>
                                  <input
                                    className="input input-bordered input-sm"
                                    onChange={(e) => updateSet(index, "valuesSec", [parseInt(e.target.value) || 0])}
                                    placeholder="secondes"
                                    type="number"
                                    value={set.valuesSec?.[0] || ""}
                                  />
                                </div>
                              )}
                              
                              {/* Unit field - only show if WEIGHT type is selected */}
                              {set.types?.includes(WorkoutSetType.WEIGHT) && (
                                <div className="form-control">
                                  <label className="label">
                                    <span className="label-text text-xs">Unité</span>
                                  </label>
                                  <SimpleSelect
                                    aria-label="Unité"
                                    className="min-h-[36px] py-1.5 text-xs"
                                    onValueChange={(value) => updateSet(index, "units", [value])}
                                    options={[
                                      { value: WorkoutSetUnit.kg, label: "kg" },
                                      { value: WorkoutSetUnit.lbs, label: "lbs" },
                                    ]}
                                    placeholder="Sélectionner"
                                    value={set.units?.[0] || ""}
                                  />
                                </div>
                              )}
                            </div>
                            <button className="btn btn-sm btn-outline" onClick={() => removeSet(index)} type="button">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}

                        {suggestedSets.length === 0 && (
                          <div className="text-center py-8 border-2 border-dashed border-base-300 rounded-lg">
                            <p className="text-base-content/60 mb-3">Aucune série configurée</p>
                            <button className="btn btn-sm btn-primary" onClick={addSet} type="button">
                              <Plus className="h-4 w-4 mr-1" />
                              Ajouter la première série
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <DialogFooter className="pt-4">
                    <Button onClick={handleClose} type="button" variant="secondary">
                      Annuler
                    </Button>
                    <Button disabled={isLoading} type="submit">
                      {isLoading ? "Ajout..." : "Ajouter l'exercice"}
                    </Button>
                  </DialogFooter>
                </form>
              )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

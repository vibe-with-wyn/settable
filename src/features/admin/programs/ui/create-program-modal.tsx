"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

import { CreateProgramForm } from "./create-program-form";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface CreateProgramModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STEPS = [
  { id: 1, title: "Informations générales", description: "Titre, description, niveau..." },
  { id: 2, title: "Configuration", description: "Durée, fréquence, équipement..." },
  { id: 3, title: "Coachs", description: "Ajouter les coachs du programme" },
] as const;

export function CreateProgramModal({ open, onOpenChange }: CreateProgramModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const handleStepComplete = (step: number) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps([...completedSteps, step]);
    }
    if (step < STEPS.length) {
      setCurrentStep(step + 1);
    }
  };

  const handleClose = () => {
    setCurrentStep(1);
    setCompletedSteps([]);
    onOpenChange(false);
  };

  const handleSuccess = () => {
    handleClose();
    window.location.reload();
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
          <DialogTitle>Créer un nouveau programme</DialogTitle>
        </DialogHeader>

        {/* Steps indicator */}
        <div className="flex items-center justify-between px-2">
          {STEPS.map((step, index) => (
            <div className="flex items-center" key={step.id}>
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors ${
                    completedSteps.includes(step.id)
                      ? "border-[#1B7A5E] bg-[#1B7A5E] text-white dark:border-[#22A07B] dark:bg-[#22A07B] dark:text-[#05130e]"
                      : currentStep === step.id
                        ? "border-[#1B7A5E] bg-[#1B7A5E]/12 text-[#1B7A5E] dark:border-[#22A07B] dark:bg-[#22A07B]/20 dark:text-[#22A07B]"
                        : "border-black/[0.12] text-[#5C6670] dark:border-white/[0.14] dark:text-[#8E98A3]"
                  }`}
                >
                  {completedSteps.includes(step.id) ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <span className="text-sm font-semibold">{step.id}</span>
                  )}
                </div>
                <div className="mt-2 text-center">
                  <div className="text-xs font-semibold text-[#111518] dark:text-white">{step.title}</div>
                  <div className="text-[11px] text-[#5C6670] dark:text-[#8E98A3]">{step.description}</div>
                </div>
              </div>

              {index < STEPS.length - 1 && (
                <div
                  className={`mx-4 h-0.5 w-16 rounded-full ${
                    completedSteps.includes(step.id) ? "bg-[#1B7A5E] dark:bg-[#22A07B]" : "bg-black/[0.08] dark:bg-white/[0.10]"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form content */}
        <div className="flex-1 overflow-y-auto overscroll-contain pr-1">
          <CreateProgramForm
            currentStep={currentStep}
            onCancel={handleClose}
            onStepComplete={handleStepComplete}
            onSuccess={handleSuccess}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

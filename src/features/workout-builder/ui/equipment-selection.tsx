"use client";

import { Check } from "lucide-react";
import { useI18n } from "locales/client";
import { ExerciseAttributeValueEnum } from "@prisma/client";

import { EQUIPMENT_CONFIG } from "../model/equipment-config";
import { EquipmentIcon } from "./equipment-icon";

import { getEquipmentTranslation } from "@/shared/lib/workout-session/equipments";
import { cn } from "@/shared/lib/utils";
import { useWorkoutFeedback } from "@/shared/hooks/use-workout-feedback";

interface EquipmentSelectionProps {
  onClearEquipment: VoidFunction;
  onToggleEquipment: (equipment: ExerciseAttributeValueEnum) => void;
  selectedEquipment: ExerciseAttributeValueEnum[];
}

interface EquipmentCardProps {
  equipment: (typeof EQUIPMENT_CONFIG)[0];
  isSelected: boolean;
  onToggle: () => void;
}

function EquipmentCard({ equipment, isSelected, onToggle }: EquipmentCardProps) {
  const t = useI18n();
  const { onTap } = useWorkoutFeedback();
  const translation = getEquipmentTranslation(equipment.value, t);

  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        "equipment-card group relative flex min-h-[124px] w-full flex-col items-center justify-center gap-3 rounded-[24px] p-4 text-center transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.98] sm:min-h-[144px] sm:p-5",
        isSelected
          ? "bg-[#1B7A5E] text-white shadow-lg shadow-[#1B7A5E]/20 dark:bg-[#22A07B] dark:text-[#05130e] dark:shadow-[#22A07B]/20"
          : "border border-black/[0.06] bg-white text-[#111518] shadow-[0_1px_2px_rgba(16,24,40,0.04)] hover:border-[#1B7A5E]/35 hover:bg-white dark:border-white/[0.08] dark:bg-[#121417] dark:text-white dark:shadow-none dark:hover:border-[#22A07B]/45 dark:hover:bg-[#181B20]",
      )}
      onClick={() => {
        onTap();
        onToggle();
      }}
      type="button"
    >
      {/* Selection checkmark badge (Apple HIG / SmartGym instant state clarity) */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full transition-[transform,background-color,opacity] duration-150",
          isSelected
            ? "scale-100 bg-white/25 text-white dark:bg-[#05130e]/20 dark:text-[#05130e]"
            : "scale-90 border border-black/[0.12] bg-transparent opacity-60 dark:border-white/[0.16]",
        )}
      >
        {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
      </span>

      {/* Minimalist vector icon inside soft pill */}
      <span
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-2xl transition-colors duration-150 sm:h-14 sm:w-14",
          isSelected
            ? "bg-white/15 text-white dark:bg-[#06140f]/15 dark:text-[#06140f]"
            : "bg-[#F2F4F7] text-[#111518] group-hover:text-[#1B7A5E] dark:bg-[#1E2329] dark:text-[#F3F5F7] dark:group-hover:text-[#22A07B]",
        )}
      >
        <EquipmentIcon className="h-7 w-7 sm:h-8 sm:w-8" equipment={equipment.value} />
      </span>

      <span
        className={cn(
          "text-sm font-semibold tracking-tight leading-snug",
          isSelected ? "text-white dark:text-[#06140f]" : "text-[#111518] dark:text-[#F3F5F7]",
        )}
      >
        {translation.label}
      </span>
    </button>
  );
}

export function EquipmentSelection({ onClearEquipment, onToggleEquipment, selectedEquipment }: EquipmentSelectionProps) {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-4">
      {selectedEquipment.length > 0 && (
        <div className="flex items-center justify-between px-1 text-xs text-[#5C6670] dark:text-[#8E98A3]">
          <span className="font-medium tabular-nums">
            {selectedEquipment.length} selected
          </span>
          <button
            className="font-semibold text-[#1B7A5E] hover:underline dark:text-[#22A07B]"
            onClick={onClearEquipment}
            type="button"
          >
            Clear selection
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {EQUIPMENT_CONFIG.map((equipment) => (
          <EquipmentCard
            equipment={equipment}
            isSelected={selectedEquipment.includes(equipment.value)}
            key={equipment.value}
            onToggle={() => onToggleEquipment(equipment.value)}
          />
        ))}
      </div>
    </div>
  );
}

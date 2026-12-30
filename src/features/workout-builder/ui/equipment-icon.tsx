import { ExerciseAttributeValueEnum } from "@prisma/client";

interface EquipmentIconProps {
  equipment: ExerciseAttributeValueEnum;
  className?: string;
}

/**
 * Minimalist SF-Symbols-inspired geometric vector icons for Settable's 8 equipment types.
 * Uses currentColor so icons adapt cleanly across Light, Dark OLED, and Pine Emerald selected tiles.
 */
export function EquipmentIcon({ equipment, className = "h-8 w-8" }: EquipmentIconProps) {
  switch (equipment) {
    case ExerciseAttributeValueEnum.BODY_ONLY:
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 32 32">
          <circle cx="16" cy="7.5" r="3" />
          <path d="M9 13.5h14" />
          <path d="M16 13.5v7.5" />
          <path d="M16 21l-4.5 6.5" />
          <path d="M16 21l4.5 6.5" />
          <path d="M9 13.5l-2.5 5" />
          <path d="M23 13.5l2.5 5" />
        </svg>
      );
    case ExerciseAttributeValueEnum.DUMBBELL:
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 32 32">
          <path d="M11 16h10" />
          <rect height="12" rx="1.5" width="3.5" x="7.5" y="10" />
          <rect height="8" rx="1.2" width="2.5" x="5" y="12" />
          <rect height="12" rx="1.5" width="3.5" x="21" y="10" />
          <rect height="8" rx="1.2" width="2.5" x="24.5" y="12" />
        </svg>
      );
    case ExerciseAttributeValueEnum.BARBELL:
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 32 32">
          <path d="M3 16h26" />
          <rect height="14" rx="1.5" width="3" x="6.5" y="9" />
          <rect height="10" rx="1.2" width="2" x="4.5" y="11" />
          <rect height="14" rx="1.5" width="3" x="22.5" y="9" />
          <rect height="10" rx="1.2" width="2" x="25.5" y="11" />
        </svg>
      );
    case ExerciseAttributeValueEnum.KETTLEBELLS:
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 32 32">
          <path d="M12 12.5V10a4 4 0 0 1 8 0v2.5" />
          <path d="M10.2 13.5h11.6a6 6 0 0 1 3.7 5.5v1a6.5 6.5 0 0 1-6.5 6.5h-6A6.5 6.5 0 0 1 6.5 20v-1a6 6 0 0 1 3.7-5.5Z" />
          <circle cx="16" cy="19.5" r="2" />
        </svg>
      );
    case ExerciseAttributeValueEnum.BANDS:
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 32 32">
          <ellipse cx="16" cy="16" rx="11" ry="5.5" transform="rotate(-24 16 16)" />
          <ellipse cx="16" cy="16" rx="7" ry="2.6" transform="rotate(-24 16 16)" />
        </svg>
      );
    case ExerciseAttributeValueEnum.WEIGHT_PLATE:
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="11" />
          <circle cx="16" cy="16" r="3" />
          <path d="M16 7.5v3" />
          <path d="M16 21.5v3" />
          <path d="M7.5 16h3" />
          <path d="M21.5 16h3" />
        </svg>
      );
    case ExerciseAttributeValueEnum.PULLUP_BAR:
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 32 32">
          <path d="M5 9h22" />
          <path d="M8.5 9v17" />
          <path d="M23.5 9v17" />
          <path d="M6 26h5" />
          <path d="M21 26h5" />
          <path d="M13 9v2.5" />
          <path d="M19 9v2.5" />
        </svg>
      );
    case ExerciseAttributeValueEnum.BENCH:
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 32 32">
          <path d="M5.5 18.5h13l6.5-6.5" />
          <path d="M5.5 21.5h14l7.5-7.5" />
          <path d="M9 21.5v5.5" />
          <path d="M21 20v7" />
          <path d="M6.5 27h5" />
          <path d="M18.5 27h5" />
        </svg>
      );
    default:
      return (
        <svg className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="10" />
        </svg>
      );
  }
}

import type { SVGProps } from "react";

export interface IconoirProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
}

function IconBase({
  size = 20,
  strokeWidth = 1.75,
  className,
  children,
  ...props
}: IconoirProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Iconoir (MIT): Gym / Workouts */
export function GymIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M7.4 7H4.6C4.26863 7 4 7.26863 4 7.6V16.4C4 16.7314 4.26863 17 4.6 17H7.4C7.73137 17 8 16.7314 8 16.4V7.6C8 7.26863 7.73137 7 7.4 7Z" />
      <path d="M19.4 7H16.6C16.2686 7 16 7.26863 16 7.6V16.4C16 16.7314 16.2686 17 16.6 17H19.4C19.7314 17 20 16.7314 20 16.4V7.6C20 7.26863 19.7314 7 19.4 7Z" />
      <path d="M1 14.4V9.6C1 9.26863 1.26863 9 1.6 9H3.4C3.73137 9 4 9.26863 4 9.6V14.4C4 14.7314 3.73137 15 3.4 15H1.6C1.26863 15 1 14.7314 1 14.4Z" />
      <path d="M23 14.4V9.6C23 9.26863 22.7314 9 22.4 9H20.6C20.2686 9 20 9.26863 20 9.6V14.4C20 14.7314 20.2686 15 20.6 15H22.4C22.7314 15 23 14.7314 23 14.4Z" />
      <path d="M8 12H16" />
    </IconBase>
  );
}

/** Iconoir (MIT): Apple / Nutrition */
export function AppleIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M12 20.5C10.2 21.3 8.1 21.1 6.7 19.5C4.8 17.3 4.2 13.7 5.2 10.8C6 8.5 8.1 7.2 10.1 7.6C11 7.8 11.6 8.2 12 8.2C12.4 8.2 13 7.8 13.9 7.6C15.9 7.2 18 8.5 18.8 10.8C19.8 13.7 19.2 17.3 17.3 19.5C15.9 21.1 13.8 21.3 12 20.5Z" />
      <path d="M12 8C12 5.7 13.4 3.8 15.5 3" />
      <path d="M12 6.8C10.8 5.2 9.2 4.5 7.8 4.8" />
    </IconBase>
  );
}

/** Backwards-compatible alias for Nutrition icon */
export const CutleryIcon = AppleIcon;

/** Iconoir (MIT): View Grid / Programs */
export function ViewGridIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M14 20.4V14.6C14 14.2686 14.2686 14 14.6 14H20.4C20.7314 14 21 14.2686 21 14.6V20.4C21 20.7314 20.7314 21 20.4 21H14.6C14.2686 21 14 20.7314 14 20.4Z" />
      <path d="M3 20.4V14.6C3 14.2686 3.26863 14 3.6 14H9.4C9.73137 14 10 14.2686 10 14.6V20.4C10 20.7314 9.73137 21 9.4 21H3.6C3.26863 21 3 20.7314 3 20.4Z" />
      <path d="M14 9.4V3.6C14 3.26863 14.2686 3 14.6 3H20.4C20.7314 3 21 3.26863 21 3.6V9.4C21 9.73137 20.7314 10 20.4 10H14.6C14.2686 10 14 9.73137 14 9.4Z" />
      <path d="M3 9.4V3.6C3 3.26863 3.26863 3 3.6 3H9.4C9.73137 3 10 3.26863 10 3.6V9.4C10 9.73137 9.73137 10 9.4 10H3.6C3.26863 10 3 9.73137 3 9.4Z" />
    </IconBase>
  );
}

/** Iconoir (MIT): Stats Up Square / Statistics */
export function StatsUpSquareIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M16 16L16 8" />
      <path d="M12 16L12 11" />
      <path d="M8 16L8 13" />
      <path d="M3 20.4V3.6C3 3.26863 3.26863 3 3.6 3H20.4C20.7314 3 21 3.26863 21 3.6V20.4C21 20.7314 20.7314 21 20.4 21H3.6C3.26863 21 3 20.7314 3 20.4Z" />
    </IconBase>
  );
}

/** Iconoir (MIT): Wrench / Tools */
export function WrenchIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M10.0503 10.6066L2.97923 17.6777C2.19818 18.4587 2.19818 19.725 2.97923 20.5061C3.76027 21.2871 5.0266 21.2871 5.80765 20.5061L12.8787 13.435" />
      <path d="M10.0502 10.6066C9.20638 8.45358 9.37134 5.6286 11.1109 3.88909C12.8504 2.14957 16.0606 1.76777 17.8284 2.82843L14.7877 5.8691L14.5051 8.98014L17.6161 8.69753L20.6568 5.65685C21.7175 7.42462 21.3357 10.6349 19.5961 12.3744C17.8566 14.1139 15.0316 14.2789 12.8786 13.435" />
    </IconBase>
  );
}

/** Iconoir (MIT): Upload */
export function UploadIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M6 20L18 20" />
      <path d="M12 16V4M12 4L15.5 7.5M12 4L8.5 7.5" />
    </IconBase>
  );
}

/** Iconoir (MIT): Bell / Changelog */
export function BellIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M18 8.4C18 6.70261 17.3679 5.07475 16.2426 3.87452C15.1174 2.67428 13.5913 2 12 2C10.4087 2 8.88258 2.67428 7.75736 3.87452C6.63214 5.07475 6 6.70261 6 8.4C6 15.8667 3 18 3 18H21C21 18 18 15.8667 18 8.4Z" />
      <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" />
    </IconBase>
  );
}

/** Iconoir (MIT): Half Moon / Dark Theme */
export function HalfMoonIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M3 11.5066C3 16.7497 7.25034 21 12.4934 21C16.2209 21 19.4466 18.8518 21 15.7259C12.4934 15.7259 8.27411 11.5066 8.27411 3C5.14821 4.55344 3 7.77915 3 11.5066Z" />
    </IconBase>
  );
}

/** Iconoir (MIT): Sun Light / Light Theme */
export function SunLightIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z" />
      <path d="M22 12L23 12" />
      <path d="M12 2V1" />
      <path d="M12 23V22" />
      <path d="M20 20L19 19" />
      <path d="M20 4L19 5" />
      <path d="M4 20L5 19" />
      <path d="M4 4L5 5" />
      <path d="M1 12L2 12" />
    </IconBase>
  );
}

/** Iconoir (MIT): Globe / Language */
export function GlobeIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
      <path d="M2.5 12.5L8 14.5L7 18L8 21" />
      <path d="M17 20.5L16.5 18L14 17V13.5L17 12.5L21.5 13" />
      <path d="M19 5.5L18.5 7L15 7.5V10.5L17.5 9.5H19.5L21.5 10.5" />
      <path d="M2.5 10.5L5 8.5L7.5 8L9.5 5L8.5 3" />
    </IconBase>
  );
}

/** Iconoir (MIT): User / Account */
export function UserIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M5 20V19C5 15.134 8.13401 12 12 12C15.866 12 19 15.134 19 19V20" />
      <path d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z" />
    </IconBase>
  );
}

/** Iconoir (MIT): Mail */
export function MailIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M7 9L12 12.5L17 9" />
      <path d="M2 17V7C2 5.89543 2.89543 5 4 5H20C21.1046 5 22 5.89543 22 7V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17Z" />
    </IconBase>
  );
}

/** Iconoir (MIT): Arrow Left */
export function ArrowLeftIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M21 12L3 12M3 12L11.5 3.5M3 12L11.5 20.5" />
    </IconBase>
  );
}

/** Iconoir (MIT): Arrow Right */
export function ArrowRightIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M3 12L21 12M21 12L12.5 3.5M21 12L12.5 20.5" />
    </IconBase>
  );
}

/** Iconoir (MIT): Sparks / AI & Pro */
export function SparksIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M8 15C12.8747 15 15 12.949 15 8C15 12.949 17.1104 15 22 15C17.1104 15 15 17.1104 15 22C15 17.1104 12.8747 15 8 15Z" />
      <path d="M2 6.5C5.13376 6.5 6.5 5.18153 6.5 2C6.5 5.18153 7.85669 6.5 11 6.5C7.85669 6.5 6.5 7.85669 6.5 11C6.5 7.85669 5.13376 6.5 2 6.5Z" />
    </IconBase>
  );
}

/** Iconoir (MIT): Scan Barcode */
export function ScanBarcodeIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M10 12L10 6L11 6" />
      <path d="M10 12L11 12L11 6" />
      <path d="M10 18L10 15L11 15" />
      <path d="M11 15L11 18H10" />
      <path d="M7 6L7 12" />
      <path d="M7 15L7 18" />
      <path d="M14 6L14 12" />
      <path d="M14 15L14 18" />
      <path d="M17 6L17 12" />
      <path d="M17 15L17 18" />
      <path d="M6 3H3V6" />
      <path d="M2 12H12L22 12" />
      <path d="M18 3H21V6" />
      <path d="M6 21H3V18" />
      <path d="M18 21H21V18" />
    </IconBase>
  );
}

/** Iconoir (MIT): Calculator */
export function CalculatorIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M1 21V3C1 1.89543 1.89543 1 3 1H21C22.1046 1 23 1.89543 23 3V21C23 22.1046 22.1046 23 21 23H3C1.89543 23 1 22.1046 1 21Z" />
      <path d="M15 7L17 7H19" />
      <path d="M15 15.5H17L19 15.5" />
      <path d="M15 18.5H17H19" />
      <path d="M5 7H7M9 7H7M7 7V5M7 7V9" />
      <path d="M5.58609 18.4142L7.0003 17M8.41452 15.5858L7.0003 17M7.0003 17L5.58609 15.5858M7.0003 17L8.41452 18.4142" />
    </IconBase>
  );
}

/** Iconoir (MIT): Heart */
export function HeartIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M22 8.86222C22 10.4087 21.4062 11.8941 20.3458 12.9929C17.9049 15.523 15.5374 18.1613 13.0053 20.5997C12.4249 21.1505 11.5042 21.1304 10.9488 20.5547L3.65376 12.9929C1.44875 10.7072 1.44875 7.01723 3.65376 4.73157C5.88044 2.42345 9.50794 2.42345 11.7346 4.73157L11.9998 5.00642L12.2648 4.73173C13.3324 3.6245 14.7864 3 16.3053 3C17.8242 3 19.2781 3.62444 20.3458 4.73157C21.4063 5.83045 22 7.31577 22 8.86222Z" />
    </IconBase>
  );
}

/** Iconoir (MIT): Fire Flame */
export function FireFlameIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M8 18C8 20.4148 9.79086 21 12 21C15.7587 21 17 18.5 14.5 13.5C11 18 10.5 11 11 9C9.5 12 8 14.8177 8 18Z" />
      <path d="M12 21C17.0495 21 20 18.0956 20 13.125C20 8.15444 12 3 12 3C12 3 4 8.15444 4 13.125C4 18.0956 6.95054 21 12 21Z" />
    </IconBase>
  );
}

/** Iconoir (MIT): Activity / Heart Pulse */
export function ActivityIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M3 12H6L9 4L15 20L18 12H21" />
    </IconBase>
  );
}

/** Iconoir (MIT): Warning Circle */
export function WarningCircleIcon(props: IconoirProps) {
  return (
    <IconBase {...props}>
      <path d="M12 7V13" />
      <path d="M12 17.01L12.01 16.9989" />
      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
    </IconBase>
  );
}

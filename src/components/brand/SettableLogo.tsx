import type { SVGProps } from "react";

interface SettableLogoProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function SettableLogo({ size = 32, className, ...props }: SettableLogoProps) {
  return (
    <svg
      aria-label="Settable"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 120 120"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        className="fill-[#161A1D] dark:fill-[#F1F3F5]"
        d="M84 24H46C33.8497 24 24 33.8497 24 46C24 58.1503 33.8497 68 46 68H64C68.4183 68 72 64.4183 72 60C72 55.5817 68.4183 52 64 52H46C42.6863 52 40 49.3137 40 46C40 42.6863 42.6863 40 46 40H84C88.4183 40 92 36.4183 92 32C92 27.5817 88.4183 24 84 24Z"
      />
      <path
        className="fill-[#1B7A5E] dark:fill-[#22A07B]"
        d="M36 96H74C86.1503 96 96 86.1503 96 74C96 61.8497 86.1503 52 74 52H56C51.5817 52 48 55.5817 48 60C48 64.4183 51.5817 68 56 68H74C77.3137 68 80 70.6863 80 74C80 77.3137 77.3137 80 74 80H36C31.5817 80 28 83.5817 28 88C28 92.4183 31.5817 96 36 96Z"
      />
    </svg>
  );
}

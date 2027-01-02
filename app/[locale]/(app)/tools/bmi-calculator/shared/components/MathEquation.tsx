"use client";

interface MathEquationProps {
  equation: string;
  display?: boolean;
  className?: string;
}

export function MathEquation({ equation, display = false, className = "" }: MathEquationProps) {
  return (
    <div className={`math-equation ${display ? "block" : "inline-block"} ${className}`}>
      <span
        className="font-mono text-base tabular-nums"
        dangerouslySetInnerHTML={{ __html: equation }}
      />
    </div>
  );
}

interface FormulaCardProps {
  title: string;
  equation: string;
  example?: string;
  description?: string;
  className?: string;
}

export function FormulaCard({ title, equation, example, description, className = "" }: FormulaCardProps) {
  return (
    <div
      className={`space-y-4 rounded-2xl border border-black/[0.06] bg-white p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#121417] ${className}`}
    >
      <h4 className="font-display text-base font-bold text-[#111518] dark:text-white">{title}</h4>

      <div className="rounded-xl border border-black/[0.05] bg-[#F2F4F7]/70 px-4 py-5 text-center text-[#111518] dark:border-white/[0.06] dark:bg-black/50 dark:text-white">
        <div className="font-mono text-base tabular-nums">
          <div dangerouslySetInnerHTML={{ __html: equation }} />
        </div>
      </div>

      {description && <p className="text-sm leading-relaxed text-[#5C6670] dark:text-[#8E98A3]">{description}</p>}

      {example && (
        <div className="border-t border-black/[0.06] pt-3.5 text-center dark:border-white/[0.08]">
          <p className="mb-1.5 text-xs font-medium text-[#5C6670] dark:text-[#8E98A3]">Example</p>
          <div className="font-mono text-sm tabular-nums text-[#111518] dark:text-white">
            <div dangerouslySetInnerHTML={{ __html: example }} />
          </div>
        </div>
      )}
    </div>
  );
}

export function createFraction(numerator: string, denominator: string): string {
  return `
    <div style="display: inline-block; text-align: center; vertical-align: middle;">
      <div style="border-bottom: 1px solid currentColor; padding: 0 4px;">${numerator}</div>
      <div style="padding: 0 4px;">${denominator}</div>
    </div>
  `;
}

export function createSuperscript(base: string, exponent: string): string {
  return `${base}<sup style="font-size: 0.8em;">${exponent}</sup>`;
}

export function createSubscript(base: string, subscript: string): string {
  return `${base}<sub style="font-size: 0.8em;">${subscript}</sub>`;
}

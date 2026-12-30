import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};

export function useChartTheme() {
  const { resolvedTheme } = useTheme();
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const isDark = isHydrated && resolvedTheme === "dark";

  return {
    isDark,
    colors: {
      background: isDark ? "#000000" : "#f2f4f7",
      cardBackground: isDark ? "#121417" : "#ffffff",
      text: isDark ? "#f5f7f9" : "#111518",
      textSecondary: isDark ? "#8e98a3" : "#5c6670",
      textMuted: isDark ? "#6b7580" : "#7b8691",
      border: isDark ? "rgba(255,255,255,0.08)" : "rgba(17,21,24,0.08)",
      grid: isDark ? "rgba(255,255,255,0.06)" : "rgba(17,21,24,0.06)",
      tooltipBackground: isDark ? "#1a1d22" : "#ffffff",
      tooltipBorder: isDark ? "rgba(255,255,255,0.12)" : "rgba(17,21,24,0.1)",
      accent: isDark ? "#22a07b" : "#1b7a5e",
    },
  };
}

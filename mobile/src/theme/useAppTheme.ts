import { useMemo } from "react";
import { useAppColors } from "./useAppColors";
import { theme as baseTheme } from "./theme";

/**
 * Une tu theme base (spacing, radius, typography)
 * + colores actuales (useAppColors)
 */
export function useAppTheme() {
  const colors = useAppColors();

  return useMemo(() => {
    return {
      ...baseTheme,
      colors,
    };
  }, [colors]);
}

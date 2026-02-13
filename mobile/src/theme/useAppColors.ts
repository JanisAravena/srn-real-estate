import { useColorScheme } from "react-native";
import { Colors } from "./colors";

/**
 * Devuelve la paleta según el esquema del sistema.
 * (Si quieres forzar dark/light, te lo ajusto)
 */
export function useAppColors() {
  const scheme = useColorScheme(); // "light" | "dark" | null
  return Colors[scheme === "dark" ? "dark" : "light"];
}

import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { useAppTheme } from "./useAppTheme";

export function useAppStyles() {
  const T = useAppTheme();
  const C = T.colors;

  return useMemo(
    () =>
      StyleSheet.create({
        screen: { flex: 1, backgroundColor: C.background },

        center: { flex: 1, alignItems: "center", justifyContent: "center" },

        // Secciones
        section: {
          paddingHorizontal: T.spacing(2),
          paddingTop: T.spacing(1),
          paddingBottom: T.spacing(1.5),
        },

        // HERO (tu diseño pro)
        heroCard: {
          borderRadius: T.radius.lg,
          padding: T.spacing(2),
          backgroundColor: C.surface,
          borderWidth: 1.5,
          borderColor: C.highlight ?? C.primary,
          shadowColor: "rgba(0,0,0,0.12)",
          shadowOpacity: 1,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 6 },
          elevation: 4,
        },
        heroTag: {
          alignSelf: "flex-start",
          paddingHorizontal: T.spacing(1.25),
          paddingVertical: T.spacing(0.75),
          borderRadius: T.radius.pill,
          backgroundColor: C.chipBg,
          borderWidth: 1,
          borderColor: C.chipBorder,
          marginBottom: T.spacing(1.25),
        },
        heroTagText: {
          color: C.text,
          fontWeight: "900",
          fontSize: 12,
          letterSpacing: 0.4,
        },
        heroTitle: { color: C.text, ...T.typography.h1 },
        heroSubtitle: { color: C.textMuted, marginTop: T.spacing(0.75), lineHeight: 18 },
        heroLine: {
          marginTop: T.spacing(1.5),
          height: 2,
          width: 48,
          borderRadius: T.radius.pill,
          backgroundColor: C.highlight ?? C.primary,
          opacity: 0.8,
        },

        // Card contenedor del filtro
        filterOuter: { paddingHorizontal: T.spacing(2) },
        filterCard: {
          backgroundColor: C.surface,
          borderWidth: 1,
          borderColor: C.border,
          borderRadius: T.radius.lg,
          paddingVertical: T.spacing(1),
          paddingHorizontal: T.spacing(1),
          marginBottom: T.spacing(1),
        },

        // Empty
        empty: { padding: T.spacing(2) },
        emptyText: { color: C.textMuted },

        // Error + retry
        errorTitle: { color: C.text, fontWeight: "900", marginBottom: T.spacing(0.75) },
        errorBody: { color: C.textMuted, marginBottom: T.spacing(1.5) },
        retryBtn: {
          paddingVertical: 12,
          paddingHorizontal: 14,
          borderWidth: 1,
          borderColor: C.border,
          borderRadius: T.radius.md,
          alignSelf: "flex-start",
          backgroundColor: C.surface,
        },
        retryText: { color: C.primary, fontWeight: "800" },
      }),
    [T, C]
  );
}

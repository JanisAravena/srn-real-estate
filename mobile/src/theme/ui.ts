import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { useAppTheme } from "./useAppTheme";

export function useUI() {
  const T = useAppTheme();
  const C = T.colors;

  const S = useMemo(
    () =>
      StyleSheet.create({
        // spacing helpers
        padX: { paddingHorizontal: T.spacing(2) },
        padY: { paddingVertical: T.spacing(1) },

        // layout rows
        row: { flexDirection: "row", alignItems: "center", gap: 10 },
        rowBetween: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        },

        // generic card
        card: {
          backgroundColor: C.surface,
          borderWidth: 1,
          borderColor: C.border,
          borderRadius: T.radius.lg,
          padding: T.spacing(1.75),
        },

        // item list padding
        listItemWrap: {
          paddingHorizontal: T.spacing(2),
          paddingVertical: T.spacing(1),
        },

        // avatar/icon container
        avatar: {
          width: 38,
          height: 38,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: C.border,
          backgroundColor: C.surfaceVariant ?? C.surface,
          alignItems: "center",
          justifyContent: "center",
        },

        // typography
        title: { color: C.text, fontSize: 16, fontWeight: "900" },
        body: { color: C.textMuted, fontSize: 14 },

        // chip
        chip: {
          marginTop: 6,
          alignSelf: "flex-start",
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          borderWidth: 1,
          borderRadius: T.radius.pill,
          paddingHorizontal: 10,
          paddingVertical: 6,
          backgroundColor: C.chipBg,
          borderColor: C.chipBorder,
        },
        chipText: { color: C.chipText, fontSize: 12, fontWeight: "800" },

        // filter header row
        filterHeader: {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 6,
        },
        filterLabel: { color: C.text, fontWeight: "900", fontSize: 13 },

        // pill button (toggle)
        pillBtn: {
          borderWidth: 1,
          borderColor: C.border,
          backgroundColor: C.surface,
          borderRadius: T.radius.pill,
          paddingHorizontal: 10,
          paddingVertical: 6,
        },
        pillBtnText: { color: C.textMuted, fontWeight: "800", fontSize: 12 },

        // picker container
        pickerBox: {
          borderWidth: 1,
          borderColor: C.border,
          borderRadius: T.radius.md,
          overflow: "hidden",
          backgroundColor: C.surfaceVariant ?? C.surface,
        },
      }),
    [T, C]
  );

  return { T, C, S };
}

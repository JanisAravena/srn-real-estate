import { Platform } from "react-native";

/**
 * Star Wars inspired palette (softened)
 * - En UI, el amarillo puro (#FFE81F) se usa SOLO como highlight.
 * - "primary" es un amarillo más suave para botones/chips.
 * - Iconos en Light: NEGROS (se ven mejor en fondos claros).
 */
const SW = {
  yellowPure: "#FFE81F", // highlight (usar con moderación)
  yellow: "#F4D44D", // primary más suave
  yellowSoft: "#FFF2B3", // fondos sutiles

  black: "#000000",
  white: "#FFFFFF",

  durasteelGrey: "#64696C",
  coruscantBlue: "#394A59",
  imperialRed: "#BC1E22",
} as const;

export const Colors = {
  light: {
    // Brand
    primary: SW.yellow,
    secondary: SW.coruscantBlue,
    tertiary: SW.durasteelGrey,
    accent: SW.imperialRed,
    highlight: SW.yellowPure,

    // Base
    background: "#F6F7F8",
    surface: SW.white,
    surfaceVariant: "#EEF1F4",
    surfaceElevated: SW.white,

    // Text
    text: "#0B1220",
    textMuted: "#475569",
    textSubtle: "#64748B",
    onPrimary: "#111827",

    // Borders
    border: "#D7DEE6",
    borderStrong: "#C8D0DA",
    divider: "#E6EBF0",

    // Inputs
    inputBg: SW.white,
    inputBorder: "#C8D0DA",
    placeholder: "#94A3B8",

    // Chips
    chipBg: SW.yellowSoft,
    chipBorder: "#F2D77A",
    chipText: "#111827",

    // States
    success: "#16A34A",
    warning: "#B45309",
    error: "#DC2626",
    info: SW.coruscantBlue,

    // Shadows
    shadow: "rgba(2, 6, 23, 0.12)",
    overlay: "rgba(2, 6, 23, 0.45)",

    // Navigation / Icons
    tint: SW.coruscantBlue,
    icon: "#0B1220", // ✅ iconos negros
    iconMuted: "#334155",
    onPrimaryIcon: "#0B1220", // ✅ icono sobre amarillo o fondos claros

    tabIconDefault: "#334155",
    tabIconSelected: SW.coruscantBlue,

    // Gradients
    gradient: ["#111827", SW.coruscantBlue] as const,

    // Factions
    faction: {
      Rebels: { bg: "#EAF2FF", border: "#B6D0FF", text: SW.coruscantBlue },
      Empire: { bg: "#FFF0F0", border: "#FFB3B3", text: SW.imperialRed },
      "Bounty Hunters": { bg: "#F3F4F6", border: "#D1D5DB", text: "#111827" },
      Independent: { bg: "#F7F3E8", border: "#E7D8B6", text: "#7C5C2B" },
      Republic: { bg: "#F1F5F9", border: "#CBD5E1", text: SW.durasteelGrey },
      Default: { bg: "#F3F4F6", border: "#D1D5DB", text: "#374151" },
    } as const,
  },

  dark: {
    // Brand
    primary: SW.yellow,
    secondary: "#9DB4C7",
    tertiary: SW.durasteelGrey,
    accent: SW.imperialRed,
    highlight: SW.yellowPure,

    // Base (space)
    background: "#07090D",
    surface: "#0D1117",
    surfaceVariant: "#111827",
    surfaceElevated: "#141A23",

    // Text
    text: "#F8FAFC",
    textMuted: "#CBD5E1",
    textSubtle: "#94A3B8",
    onPrimary: "#111827",

    // Borders
    border: "rgba(244,212,77,0.18)",
    borderStrong: "rgba(244,212,77,0.28)",
    divider: "rgba(255,255,255,0.06)",

    // Inputs
    inputBg: "#0B1220",
    inputBorder: "rgba(244,212,77,0.22)",
    placeholder: "#94A3B8",

    // Chips
    chipBg: "rgba(244,212,77,0.10)",
    chipBorder: "rgba(244,212,77,0.24)",
    chipText: SW.yellowPure,

    // States
    success: "#22C55E",
    warning: "#F59E0B",
    error: "#FCA5A5",
    info: "#A7C7FF",

    shadow: "rgba(0,0,0,0.65)",
    overlay: "rgba(0,0,0,0.72)",

    // Navigation / Icons
    tint: SW.yellow,
    icon: "#E5E7EB",
    iconMuted: "#CBD5E1",
    onPrimaryIcon: "#111827",

    tabIconDefault: "#9BA1A6",
    tabIconSelected: SW.yellow,

    gradient: ["#000000", SW.coruscantBlue] as const,

    faction: {
      Rebels: { bg: "rgba(57,74,89,0.35)", border: "rgba(244,212,77,0.18)", text: "#EAF2FF" },
      Empire: { bg: "rgba(188,30,34,0.16)", border: "rgba(188,30,34,0.38)", text: "#FFD0D0" },
      "Bounty Hunters": { bg: "rgba(100,105,108,0.18)", border: "rgba(255,255,255,0.10)", text: "#E5E7EB" },
      Independent: { bg: "rgba(231,216,182,0.10)", border: "rgba(231,216,182,0.22)", text: "#FDE68A" },
      Republic: { bg: "rgba(100,105,108,0.18)", border: "rgba(244,212,77,0.16)", text: "#E5E7EB" },
      Default: { bg: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.10)", text: "#E5E7EB" },
    } as const,
  },
} as const;

/**
 * Tipografías
 * - Para que Orbitron funcione de verdad, debes cargarla con expo-font.
 * - Nombre recomendado al cargar: "Orbitron", "OrbitronSemi", "OrbitronBold"
 */
export const Fonts = Platform.select({
  ios: { game: "Orbitron", body: "System", mono: "Menlo" },
  default: { game: "Orbitron", body: "System", mono: "monospace" },
  web: {
    game: "Orbitron, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    body: "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

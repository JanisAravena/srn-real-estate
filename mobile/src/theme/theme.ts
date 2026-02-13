import { Colors } from "./colors";

export const theme = {
  colors: Colors.light, // forzado a light (como tu app)
  radius: {
    sm: 10,
    md: 14,
    lg: 18,
    pill: 999,
  },
  spacing: (n: number) => n * 8, // 1=8px, 2=16px, etc.
  typography: {
    h1: { fontSize: 22, fontWeight: "900" as const },
    title: { fontSize: 16, fontWeight: "800" as const },
    body: { fontSize: 14, fontWeight: "400" as const },
    caption: { fontSize: 12, fontWeight: "700" as const },
  },
} as const;

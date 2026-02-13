import React from "react";
import { Stack } from "expo-router";
import { Colors } from "../src/theme/colors"; // ✅ SOLO cambia esto

export default function RootLayout() {
  const C = Colors.dark; // o Colors.light

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: C.surface },
        headerTintColor: C.tint,
        headerTitleStyle: { fontWeight: "900" },
        contentStyle: { backgroundColor: C.background },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Spaceships" }} />
      <Stack.Screen name="spaceship/[id]" options={{ title: "Detalle" }} />
    </Stack>
  );
}

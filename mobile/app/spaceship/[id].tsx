import React, { useMemo } from "react";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useSpaceships } from "../../src/hooks/useSpaceships";
import { useAppTheme } from "../../src/theme/useAppTheme"; // ✅ EXISTE (según tu estructura)

export default function SpaceshipDetail() {
  const T = useAppTheme();
  const C = T.colors;

  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, loading, error } = useSpaceships("All");

  const ship = useMemo(() => data.find((s) => String(s.id) === String(id)), [data, id]);

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: C.background, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </SafeAreaView>
    );
  }

  if (error || !ship) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: C.background, padding: 16, justifyContent: "center" }}>
        <Text style={{ fontWeight: "900", color: C.text }}>No se pudo cargar el detalle</Text>
        <Text style={{ marginTop: 8, color: C.textMuted }}>{error ?? "Nave no encontrada"}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.background }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {/* HERO */}
        <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 10 }}>
          <View
            style={{
              borderRadius: 18,
              padding: 16,
              backgroundColor: C.surface,
              borderWidth: 1,
              borderColor: C.border, // ✅ borde como cards (no amarillo)
              shadowColor: "rgba(0,0,0,0.12)",
              shadowOpacity: 1,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 6 },
              elevation: 4,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 14,
                  backgroundColor: C.surfaceVariant ?? C.surface,
                  borderWidth: 1,
                  borderColor: C.border,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Icono negro */}
                <MaterialCommunityIcons name="rocket-launch-outline" size={20} color={C.text} />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={{ color: C.text, fontSize: 20, fontWeight: "900" }} numberOfLines={2}>
                  {ship.name}
                </Text>
              </View>
            </View>

            {/* Badge facción */}
            <View
              style={{
                marginTop: 12,
                alignSelf: "flex-start",
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                paddingHorizontal: 10,
                paddingVertical: 6,
                borderRadius: 999,
                backgroundColor: C.chipBg,
                borderWidth: 1,
                borderColor: C.chipBorder,
              }}
            >
              <MaterialCommunityIcons name="shield-star-outline" size={14} color={C.chipText} />
              <Text style={{ color: C.chipText, fontWeight: "800", fontSize: 12 }}>{ship.faction}</Text>
            </View>

            {/* Línea decorativa (sutil) */}
            <View
              style={{
                marginTop: 12,
                height: 2,
                width: 52,
                borderRadius: 999,
                backgroundColor: C.borderStrong ?? C.border,
                opacity: 0.9,
              }}
            />
          </View>
        </View>

        {/* BODY */}
        <View style={{ paddingHorizontal: 16 }}>
          <View
            style={{
              backgroundColor: C.surface,
              borderWidth: 1,
              borderColor: C.border,
              borderRadius: 16,
              padding: 16,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <MaterialCommunityIcons name="text-box-outline" size={18} color={C.text} />
              <Text style={{ fontWeight: "900", color: C.text, fontSize: 16 }}>Descripción</Text>
            </View>

            <Text style={{ lineHeight: 20, color: C.textMuted }}>{ship.description}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

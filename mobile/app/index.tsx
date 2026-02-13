import React, { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { useSpaceships } from "../src/hooks/useSpaceships";
import { FactionFilter } from "../src/components/FactionFilter";
import { SpaceshipItem } from "../src/components/SpaceshipItem";
import { useAppTheme } from "../src/theme/useAppTheme";
import { useAppStyles } from "../src/theme/useAppStyles";

export default function HomeScreen() {
  const router = useRouter();
  const T = useAppTheme();
  const C = T.colors;
  const S = useAppStyles();

  const [faction, setFaction] = useState("All");
  const { filtered, factions, loading, error, reload } = useSpaceships(faction);

  if (loading) {
    return (
      <SafeAreaView style={S.screen}>
        <View style={S.center}>
          <ActivityIndicator />
          <Text style={{ marginTop: 8, color: C.text }}>Cargando naves…</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={S.screen}>
        <View style={[S.section, { justifyContent: "center", flex: 1 }]}>
          <Text style={S.errorTitle}>Error de red</Text>
          <Text style={S.errorBody}>{error}</Text>

          <Pressable onPress={reload} style={S.retryBtn}>
            <Text style={S.retryText}>Reintentar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={S.screen}>
      {/* HERO */}
      <View style={S.section}>
        <View style={S.heroCard}>
          <View style={S.heroTag}>
            <Text style={S.heroTagText}>SRN • SPACESHIPS</Text>
          </View>

          <Text style={S.heroTitle}>Catálogo de Naves</Text>
          <Text style={S.heroSubtitle}>Filtra por facción y revisa el detalle de cada nave.</Text>

          <View style={S.heroLine} />
        </View>
      </View>

      {/* FILTER CARD */}
      <View style={S.filterOuter}>
        <View style={S.filterCard}>
          <FactionFilter value={faction} options={factions} onChange={setFaction} />
        </View>
      </View>

      {/* LIST */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingBottom: 18, paddingTop: 6 }}
        renderItem={({ item }) => (
          <SpaceshipItem item={item} onPress={() => router.push(`/spaceship/${item.id}`)} />
        )}
        ListEmptyComponent={
          <View style={S.empty}>
            <Text style={S.emptyText}>No hay resultados para ese filtro.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

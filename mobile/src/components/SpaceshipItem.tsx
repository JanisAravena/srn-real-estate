import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { Spaceship } from "../types/spaceship";
import { useUI } from "../theme/ui";

function getFactionIcon(faction: string) {
  switch (faction) {
    case "Rebels":
      return "star-outline" as const;
    case "Empire":
      return "shield-outline" as const;
    case "Bounty Hunters":
      return "target" as const;
    case "Independent":
      return "compass-outline" as const;
    case "Republic":
      return "flag-outline" as const;
    default:
      return "planet-outline" as const;
  }
}

export function SpaceshipItem({ item, onPress }: { item: Spaceship; onPress: () => void }) {
  const { C, S } = useUI();
  const factionIcon = getFactionIcon(item.faction);

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [S.listItemWrap, pressed && styles.pressed]}>
      <View style={S.card}>
        <View style={S.rowBetween}>
          <View style={[S.row, { flex: 1 }]}>
            <View style={S.avatar}>
              {/* iconos negros como pediste */}
              <MaterialCommunityIcons name="rocket-launch-outline" size={20} color={C.text} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={S.title} numberOfLines={1}>
                {item.name}
              </Text>

              <View style={S.chip}>
                <MaterialCommunityIcons name={factionIcon} size={14} color={C.chipText} />
                <Text style={S.chipText} numberOfLines={1}>
                  {item.faction}
                </Text>
              </View>
            </View>
          </View>

          <MaterialIcons name="chevron-right" size={26} color={C.borderStrong ?? C.border} />
        </View>

        <Text style={[S.body, { marginTop: 10, lineHeight: 18 }]} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.85 },
});

import React, { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useUI } from "../theme/ui";

type Props = {
  value: string;
  options: string[];
  onChange: (v: string) => void;

  collapsible?: boolean;
  defaultCollapsed?: boolean;
  autoHideIfSingleOption?: boolean;
};

function labelFor(opt: string) {
  return opt === "All" ? "Todos" : opt;
}

export function FactionFilter({
  value,
  options,
  onChange,
  collapsible = true,
  defaultCollapsed = false,
  autoHideIfSingleOption = true,
}: Props) {
  const { C, S } = useUI();
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  const normalizedOptions = useMemo(() => {
    const unique = Array.from(new Set(options));
    const withoutAll = unique.filter((o) => o !== "All");
    return ["All", ...withoutAll];
  }, [options]);

  if (autoHideIfSingleOption && normalizedOptions.length <= 1) return null;

  return (
    <View>
      <View style={S.filterHeader}>
        <Text style={S.filterLabel}>Filtrar</Text>

        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View style={S.chip}>
            <Text style={S.chipText}>{labelFor(value)}</Text>
          </View>

          {collapsible && (
            <Pressable onPress={() => setCollapsed((v) => !v)} style={S.pillBtn}>
              <Text style={S.pillBtnText}>{collapsed ? "Mostrar" : "Ocultar"}</Text>
            </Pressable>
          )}
        </View>
      </View>

      {!collapsed && (
        <View style={S.pickerBox}>
          <Picker
            selectedValue={value}
            onValueChange={(v) => onChange(String(v))}
            style={{ color: C.text }}
            itemStyle={{ color: C.text }}
            dropdownIconColor={C.text}
          >
            {normalizedOptions.map((opt) => (
              <Picker.Item key={opt} label={labelFor(opt)} value={opt} color={C.text} />
            ))}
          </Picker>
        </View>
      )}
    </View>
  );
}

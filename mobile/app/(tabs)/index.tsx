import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RESTAURANTS, ZONES } from "@enbio/shared";
import { colors, radius, spacing, typography } from "@/lib/theme";
import { RestaurantCard } from "@/components/RestaurantCard";

export default function RestaurantesScreen() {
  const [query, setQuery] = useState("");
  const [zone, setZone] = useState<string>("Todas");

  const filtered = useMemo(() => {
    return RESTAURANTS.filter((r) => {
      const matchesQuery =
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.category.toLowerCase().includes(query.toLowerCase());
      const matchesZone = zone === "Todas" || r.zone === zone;
      return matchesQuery && matchesZone;
    });
  }, [query, zone]);

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.brand}>
          En-<Text style={{ color: colors.brandLight }}>Bio</Text>
        </Text>
        <Text style={styles.tagline}>Mucho más que domicilios, soluciones que te mueven.</Text>
      </View>

      <TextInput
        placeholder="Buscar restaurante o tipo de comida..."
        placeholderTextColor={colors.muted}
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />

      <FlatList
        data={["Todas", ...ZONES]}
        horizontal
        keyExtractor={(z) => z}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: spacing.sm, paddingVertical: spacing.sm }}
        style={{ flexGrow: 0 }}
        renderItem={({ item }) => (
          <Text
            onPress={() => setZone(item)}
            style={[styles.zoneChip, zone === item && styles.zoneChipActive]}
          >
            {item}
          </Text>
        )}
      />

      <FlatList
        data={filtered}
        keyExtractor={(r) => r.id}
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
        renderItem={({ item }) => <RestaurantCard restaurant={item} />}
        ListEmptyComponent={<Text style={styles.empty}>No encontramos restaurantes con ese filtro.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.lg },
  header: { paddingTop: spacing.md, paddingBottom: spacing.sm },
  brand: { ...typography.h1, color: colors.foreground },
  tagline: { color: colors.muted, marginTop: 2, fontSize: 13 },
  search: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 11,
    color: colors.foreground,
    marginTop: spacing.sm,
  },
  zoneChip: {
    color: colors.muted,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    fontSize: 12,
    fontWeight: "600",
    overflow: "hidden",
  },
  zoneChipActive: { backgroundColor: colors.brand, color: "#fff" },
  empty: { color: colors.muted, textAlign: "center", marginTop: spacing.xxl },
});

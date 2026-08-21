import { useEffect, useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { RESTAURANTS, ZONES, DRIVERS } from "@enbio/shared";
import { colors, fonts, radius, spacing } from "@/lib/theme";
import { RestaurantCard } from "@/components/RestaurantCard";
import { CategoryRail } from "@/components/CategoryRail";
import { Logo } from "@/components/Logo";
import { PromoBanner, type PromoSlide } from "@/components/PromoBanner";

const activeDrivers = DRIVERS.filter((d) => d.status !== "desconectado").length;

// Gatillos reales: comisión de introducción tal como está programada en
// @enbio/pricing, y conteos reales de la base de datos — nunca cifras
// inventadas.
const PROMO_SLIDES: PromoSlide[] = [
  { icon: "zap", title: "Restaurantes nuevos: 5% de comisión de lanzamiento", subtitle: "Tus primeros 30 días o 40 pedidos.", href: "/aliados" },
  { icon: "navigation", title: `Ya somos ${activeDrivers}+ domiciliarios activos`, subtitle: "Empieza gratis, sin cuota de afiliación.", href: "/domiciliarios" },
  { icon: "gift", title: "Cada 10 pedidos, el domicilio siguiente es gratis", subtitle: "La fidelidad se acumula sola." },
];

export default function RestaurantesScreen() {
  const params = useLocalSearchParams<{ categoria?: string }>();
  const [query, setQuery] = useState("");
  const [zone, setZone] = useState<string>("Todas");
  const [category, setCategory] = useState<string>("Todas");

  useEffect(() => {
    if (params.categoria) setCategory(params.categoria);
  }, [params.categoria]);

  const filtered = useMemo(() => {
    return RESTAURANTS.filter((r) => {
      const matchesQuery =
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.category.toLowerCase().includes(query.toLowerCase());
      const matchesZone = zone === "Todas" || r.zone === zone;
      const matchesCategory = category === "Todas" || r.category === category;
      return matchesQuery && matchesZone && matchesCategory;
    });
  }, [query, zone, category]);

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <FlatList
        data={filtered}
        keyExtractor={(r) => r.id}
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl }}
        renderItem={({ item }) => <RestaurantCard restaurant={item} />}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Logo />
              <Text style={styles.tagline}>Mucho más que domicilios, soluciones que te mueven.</Text>
            </View>

            <View style={styles.searchRow}>
              <Feather name="search" size={16} color={colors.muted2} />
              <TextInput
                placeholder="Buscar restaurante o antojo..."
                placeholderTextColor={colors.muted2}
                value={query}
                onChangeText={setQuery}
                style={styles.searchInput}
              />
            </View>

            <View style={styles.categorySection}>
              <CategoryRail />
            </View>

            <View style={{ marginTop: spacing.lg }}>
              <PromoBanner slides={PROMO_SLIDES} />
            </View>

            <FlatList
              data={["Todas", ...ZONES]}
              horizontal
              keyExtractor={(z) => z}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: spacing.sm, paddingVertical: spacing.md }}
              style={{ flexGrow: 0 }}
              renderItem={({ item }) => (
                <Text onPress={() => setZone(item)} style={[styles.zoneChip, zone === item && styles.zoneChipActive]}>
                  {item}
                </Text>
              )}
            />

            {category !== "Todas" && (
              <View style={styles.categoryActive}>
                <Text style={styles.categoryActiveText}>{category}</Text>
                <Feather name="x" size={13} color={colors.brandLight} onPress={() => setCategory("Todas")} />
              </View>
            )}
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>No encontramos restaurantes con ese filtro.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingTop: spacing.sm, paddingBottom: spacing.sm },
  tagline: { color: colors.muted, marginTop: spacing.sm, fontSize: 14, lineHeight: 19 },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 11,
    marginTop: spacing.sm,
  },
  searchInput: { flex: 1, color: colors.foreground, fontSize: 14, padding: 0 },
  categorySection: { marginTop: spacing.lg },
  zoneChip: {
    color: colors.muted,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    fontSize: 12,
    fontFamily: fonts.semibold,
    overflow: "hidden",
  },
  zoneChipActive: { backgroundColor: colors.brand, color: "#fff" },
  categoryActive: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    backgroundColor: "rgba(138,61,240,0.15)",
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginBottom: spacing.sm,
  },
  categoryActiveText: { color: colors.brandLight, fontSize: 12, fontFamily: fonts.semibold },
  empty: { color: colors.muted, textAlign: "center", marginTop: spacing.xxl },
});

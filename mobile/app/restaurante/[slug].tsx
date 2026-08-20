import { useMemo, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { getRestaurantBySlug, formatCOP } from "@enbio/shared";
import { colors, radius, spacing, typography } from "@/lib/theme";
import { Button } from "@/components/ui";
import { useCart } from "@/lib/cart";

export default function RestaurantDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const restaurant = getRestaurantBySlug(slug ?? "");
  const { cart, addItem } = useCart();
  const router = useRouter();

  const categories = useMemo(
    () => Array.from(new Set(restaurant?.menu.map((m) => m.category) ?? [])),
    [restaurant]
  );
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  if (!restaurant) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.foreground }}>Restaurante no encontrado.</Text>
      </View>
    );
  }

  const items = restaurant.menu.filter((m) => m.category === activeCategory);
  const inMyCart = cart.restaurantId === restaurant.id;
  const myItemCount = cart.lines.reduce((n, l) => n + l.quantity, 0);

  async function handleAdd(itemId: string) {
    const item = restaurant!.menu.find((m) => m.id === itemId);
    if (!item) return;

    const { switchedRestaurant } = await addItem(restaurant!, item);
    if (switchedRestaurant) {
      Alert.alert(
        "Carrito reiniciado",
        `Tenías productos de otro restaurante — se cambió tu carrito a ${restaurant!.name}.`
      );
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.cover}>
          <View style={styles.logoWrap}>
            <Text style={{ fontSize: 34 }}>{restaurant.logo}</Text>
          </View>
          <Text style={styles.name}>{restaurant.name}</Text>
          <Text style={styles.meta}>{restaurant.category} · {restaurant.zone}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoChip}>⭐ {restaurant.rating} ({restaurant.reviews})</Text>
          <Text style={styles.infoChip}>⏱ {restaurant.etaMinutes[0]}–{restaurant.etaMinutes[1]} min</Text>
          <Text style={styles.infoChip}>🕐 {restaurant.openHours}</Text>
        </View>

        {restaurant.offPeakPromo && (
          <View style={styles.promoCard}>
            <Text style={{ fontSize: 20 }}>⏰</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.promoTitle}>{restaurant.offPeakPromo.label}</Text>
              <Text style={styles.promoSub}>Válido: {restaurant.offPeakPromo.windows}</Text>
            </View>
          </View>
        )}

        <FlatList
          data={categories}
          horizontal
          keyExtractor={(c) => c}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.md }}
          renderItem={({ item: c }) => (
            <Pressable onPress={() => setActiveCategory(c)}>
              <Text style={[styles.tab, activeCategory === c && styles.tabActive]}>{c}</Text>
            </Pressable>
          )}
        />

        <View style={{ paddingHorizontal: spacing.lg, gap: spacing.sm }}>
          {items.map((item) => (
            <View key={item.id} style={styles.menuItem}>
              <Text style={{ fontSize: 26 }}>{item.image}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>
                  {item.name} {item.popular ? "🔥" : ""}
                </Text>
                <Text style={styles.itemDesc} numberOfLines={2}>{item.description}</Text>
                <View style={styles.itemFooter}>
                  <Text style={styles.itemPrice}>{formatCOP(item.price)}</Text>
                  <Pressable onPress={() => handleAdd(item.id)} style={styles.addButton}>
                    <Text style={styles.addButtonText}>Agregar +</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {inMyCart && myItemCount > 0 && (
        <View style={styles.floatingBar}>
          <Button title={`Ver carrito (${myItemCount}) →`} onPress={() => router.push("/(tabs)/carrito")} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background },
  cover: { backgroundColor: colors.brandDark, padding: spacing.lg, paddingTop: spacing.xl },
  logoWrap: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    backgroundColor: "rgba(11,6,22,0.85)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  name: { ...typography.h1, fontSize: 24, color: "#fff" },
  meta: { color: "rgba(255,255,255,0.85)", marginTop: 2 },
  infoRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, padding: spacing.lg },
  infoChip: {
    color: colors.muted,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    fontSize: 12,
  },
  promoCard: {
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
    backgroundColor: "rgba(147,51,234,0.12)",
    borderWidth: 1,
    borderColor: colors.brand,
    borderRadius: radius.lg,
    marginHorizontal: spacing.lg,
    padding: spacing.md,
  },
  promoTitle: { color: colors.brandLight, fontWeight: "700" },
  promoSub: { color: colors.muted, fontSize: 12, marginTop: 2 },
  tab: {
    color: colors.muted,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    fontSize: 13,
    fontWeight: "600",
    overflow: "hidden",
  },
  tabActive: { backgroundColor: colors.brand, color: "#fff" },
  menuItem: {
    flexDirection: "row",
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: "center",
  },
  itemName: { color: colors.foreground, fontWeight: "700" },
  itemDesc: { color: colors.muted, fontSize: 12, marginTop: 2 },
  itemFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: spacing.sm },
  itemPrice: { color: colors.brandLight, fontWeight: "700" },
  addButton: { backgroundColor: colors.brand, paddingHorizontal: spacing.md, paddingVertical: 7, borderRadius: radius.sm },
  addButtonText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  floatingBar: {
    position: "absolute",
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
  },
});

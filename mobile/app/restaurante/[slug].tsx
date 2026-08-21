import { useMemo, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Alert, FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { getRestaurantBySlug, formatCOP, type MenuItem } from "@enbio/shared";
import { colors, fonts, radius, spacing, typography } from "@/lib/theme";
import { Button } from "@/components/ui";
import { RestaurantMark } from "@/components/RestaurantMark";
import { ItemCustomizeModal } from "@/components/ItemCustomizeModal";
import { useCart } from "@/lib/cart";

function isCustomizable(item: MenuItem) {
  return Boolean(item.removableIngredients?.length || item.extras?.length);
}

const COVER_GRADIENTS: [string, string][] = [
  ["#7c3aed", "#c026d3"],
  ["#6d28d9", "#db2777"],
  ["#4c1d95", "#a21caf"],
  ["#5b21b6", "#e11d48"],
];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function isOffPeakHour(date = new Date()) {
  const hour = date.getHours();
  return (hour >= 14 && hour < 17) || (hour >= 21 && hour < 23);
}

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
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);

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
  const [from, to] = COVER_GRADIENTS[hashString(restaurant.id) % COVER_GRADIENTS.length];
  const promoActiveNow = Boolean(restaurant.offPeakPromo) && isOffPeakHour();
  const discountPercent = restaurant.offPeakPromo?.discountPercent ?? 0;

  async function handleAdd(itemId: string) {
    const item = restaurant!.menu.find((m) => m.id === itemId);
    if (!item) return;

    if (isCustomizable(item)) {
      setCustomizingItem(item);
      return;
    }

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
          {restaurant.coverImageUrl ? (
            <Image source={{ uri: restaurant.coverImageUrl }} style={StyleSheet.absoluteFill} contentFit="cover" />
          ) : (
            <LinearGradient colors={[from, to]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
          )}
        </View>

        <View style={styles.headerRow}>
          <RestaurantMark restaurant={restaurant} size={76} radius={20} haloColor={colors.background} />
        </View>

        <View style={{ paddingHorizontal: spacing.lg }}>
          <Text style={styles.name}>{restaurant.name}</Text>
          <Text style={styles.meta}>{restaurant.category} · {restaurant.zone}</Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoChip}>
            <Feather name="star" size={12} color={colors.warning} />
            <Text style={styles.infoChipText}>{restaurant.rating} ({restaurant.reviews})</Text>
          </View>
          <View style={styles.infoChip}>
            <Feather name="clock" size={12} color={colors.muted} />
            <Text style={styles.infoChipText}>{restaurant.etaMinutes[0]}–{restaurant.etaMinutes[1]} min</Text>
          </View>
          <View style={styles.infoChip}>
            <MaterialCommunityIcons name="calendar-clock-outline" size={13} color={colors.muted} />
            <Text style={styles.infoChipText}>{restaurant.openHours}</Text>
          </View>
          {restaurant.freeShippingThreshold && (
            <View style={[styles.infoChip, { backgroundColor: "rgba(52,211,153,0.12)" }]}>
              <Feather name="truck" size={12} color={colors.success} />
              <Text style={[styles.infoChipText, { color: colors.success }]}>Gratis desde {formatCOP(restaurant.freeShippingThreshold)}</Text>
            </View>
          )}
        </View>

        {restaurant.offPeakPromo && (
          <View style={[styles.promoCard, promoActiveNow && styles.promoCardActive]}>
            <Feather name={promoActiveNow ? "zap" : "clock"} size={18} color={promoActiveNow ? "#fff" : colors.brandLight} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.promoTitle, promoActiveNow && { color: "#fff" }]}>
                {promoActiveNow ? `¡Activa ahora! -${discountPercent}% en toda la carta` : restaurant.offPeakPromo.label}
              </Text>
              <Text style={[styles.promoSub, promoActiveNow && { color: "rgba(255,255,255,0.85)" }]}>
                Válido: {restaurant.offPeakPromo.windows}
              </Text>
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
          {items.map((item) => {
            const discountedPrice = promoActiveNow
              ? Math.round((item.price * (100 - discountPercent)) / 100)
              : null;
            return (
              <View key={item.id} style={styles.menuItem}>
                {item.imageUrl ? (
                  <Image source={{ uri: item.imageUrl }} style={styles.itemImage} contentFit="cover" />
                ) : (
                  <View style={[styles.itemImage, styles.itemImageFallback]}>
                    <Text style={{ fontSize: 26 }}>{item.image}</Text>
                  </View>
                )}
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    {item.popular && <MaterialCommunityIcons name="fire" size={14} color={colors.warning} />}
                  </View>
                  <Text style={styles.itemDesc} numberOfLines={2}>{item.description}</Text>
                  {isCustomizable(item) && (
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 }}>
                      <Feather name="sliders" size={11} color={colors.brandLight} />
                      <Text style={styles.customizableLabel}>Personalizable</Text>
                    </View>
                  )}
                  <View style={styles.itemFooter}>
                    {discountedPrice !== null ? (
                      <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6 }}>
                        <Text style={styles.itemPriceStrike}>{formatCOP(item.price)}</Text>
                        <Text style={styles.itemPriceDiscount}>{formatCOP(discountedPrice)}</Text>
                      </View>
                    ) : (
                      <Text style={styles.itemPrice}>{formatCOP(item.price)}</Text>
                    )}
                    <Pressable onPress={() => handleAdd(item.id)} style={styles.addButton}>
                      <Feather name={isCustomizable(item) ? "sliders" : "plus"} size={13} color="#fff" />
                      <Text style={styles.addButtonText}>{isCustomizable(item) ? "Personalizar" : "Agregar"}</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {inMyCart && myItemCount > 0 && (
        <View style={styles.floatingBar}>
          <Button title={`Ver carrito (${myItemCount}) →`} onPress={() => router.push("/(tabs)/carrito")} />
        </View>
      )}

      {customizingItem && (
        <ItemCustomizeModal
          restaurant={restaurant}
          item={customizingItem}
          visible={Boolean(customizingItem)}
          onClose={() => setCustomizingItem(null)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background },
  cover: { height: 168, backgroundColor: colors.brandDark },
  headerRow: { paddingHorizontal: spacing.lg, marginTop: -32 },
  name: { ...typography.h1, fontSize: 23, color: colors.foreground, marginTop: spacing.sm },
  meta: { color: colors.muted, marginTop: 2 },
  infoRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, padding: spacing.lg, paddingBottom: spacing.sm },
  infoChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    color: colors.muted,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
  },
  infoChipText: { fontSize: 12, color: colors.muted },
  promoCard: {
    flexDirection: "row",
    gap: spacing.sm,
    alignItems: "center",
    backgroundColor: "rgba(138,61,240,0.12)",
    borderWidth: 1,
    borderColor: colors.brand,
    borderRadius: radius.lg,
    marginHorizontal: spacing.lg,
    padding: spacing.md,
  },
  promoCardActive: { backgroundColor: colors.danger, borderColor: colors.danger },
  promoTitle: { color: colors.brandLight, fontFamily: fonts.bold },
  promoSub: { color: colors.muted, fontSize: 12, marginTop: 2 },
  tab: {
    color: colors.muted,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    fontSize: 13,
    fontFamily: fonts.semibold,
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
  itemImage: { width: 64, height: 64, borderRadius: radius.md },
  itemImageFallback: { backgroundColor: colors.surfaceAlt, alignItems: "center", justifyContent: "center" },
  itemName: { color: colors.foreground, fontFamily: fonts.bold },
  itemDesc: { color: colors.muted, fontSize: 12, marginTop: 2 },
  customizableLabel: { color: colors.brandLight, fontSize: 11, fontFamily: fonts.semibold },
  itemFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: spacing.sm },
  itemPrice: { color: colors.brandLight, fontFamily: fonts.bold },
  itemPriceStrike: { color: colors.muted2, fontSize: 12, textDecorationLine: "line-through" },
  itemPriceDiscount: { color: colors.danger, fontFamily: fonts.extrabold, fontSize: 15 },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.brand,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radius.sm,
  },
  addButtonText: { color: "#fff", fontFamily: fonts.bold, fontSize: 12 },
  floatingBar: {
    position: "absolute",
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
  },
});

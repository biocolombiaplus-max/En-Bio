import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Restaurant } from "@enbio/shared";
import { colors, fonts, radius, shadow, spacing } from "@/lib/theme";
import { RestaurantMark } from "./RestaurantMark";

// Mismo par de colores que el gradiente de respaldo de la web, elegido a
// partir del id del restaurante (determinístico, no aleatorio).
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

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const router = useRouter();
  const [from, to] = COVER_GRADIENTS[hashString(restaurant.id) % COVER_GRADIENTS.length];

  return (
    <Pressable
      onPress={() => router.push(`/restaurante/${restaurant.slug}`)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.92 }]}
    >
      <View style={styles.cover}>
        {restaurant.coverImageUrl ? (
          <Image source={{ uri: restaurant.coverImageUrl }} style={StyleSheet.absoluteFill} contentFit="cover" />
        ) : (
          <LinearGradient colors={[from, to]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
        )}
        <View style={styles.ratingChip}>
          <Feather name="star" size={11} color={colors.warning} />
          <Text style={styles.ratingText}>{restaurant.rating}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.avatarWrap}>
          <RestaurantMark restaurant={restaurant} size={52} radius={16} haloColor={colors.surface} />
        </View>

        <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
        <Text style={styles.meta} numberOfLines={1}>{restaurant.category} · {restaurant.zone}</Text>

        <View style={styles.footerRow}>
          <View style={styles.etaRow}>
            <Feather name="clock" size={12} color={colors.muted2} />
            <Text style={styles.eta}>{restaurant.etaMinutes[0]}–{restaurant.etaMinutes[1]} min</Text>
          </View>
          {restaurant.offPeakPromo ? (
            <View style={[styles.badge, { backgroundColor: "rgba(138,61,240,0.18)" }]}>
              <Feather name="zap" size={10} color={colors.brandLight} />
              <Text style={[styles.badgeText, { color: colors.brandLight }]}>Promo</Text>
            </View>
          ) : restaurant.freeShippingThreshold ? (
            <View style={[styles.badge, { backgroundColor: "rgba(52,211,153,0.15)" }]}>
              <Feather name="truck" size={10} color={colors.success} />
              <Text style={[styles.badgeText, { color: colors.success }]}>Gratis</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
    marginBottom: spacing.md,
    ...shadow.sm,
  },
  cover: { height: 120, backgroundColor: colors.surfaceAlt },
  ratingChip: {
    position: "absolute",
    right: 8,
    top: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(12,8,18,0.6)",
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  ratingText: { color: "#fff", fontSize: 11, fontFamily: fonts.semibold },
  body: { padding: spacing.md, paddingTop: 0 },
  avatarWrap: { marginTop: -26, marginBottom: spacing.sm },
  name: { color: colors.foreground, fontSize: 16, fontFamily: fonts.bold },
  meta: { color: colors.muted, fontSize: 13, marginTop: 2, fontFamily: fonts.regular },
  footerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: spacing.sm },
  etaRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  eta: { color: colors.muted2, fontSize: 12 },
  badge: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 4 },
  badgeText: { fontSize: 11, fontFamily: fonts.semibold },
});

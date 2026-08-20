import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Restaurant } from "@enbio/shared";
import { colors, radius, spacing } from "@/lib/theme";
import { Badge } from "./ui";

const GRADIENT_FALLBACK = colors.brandDark;

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/restaurante/${restaurant.slug}`)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}
    >
      <View style={styles.cover}>
        <View style={styles.logoWrap}>
          <Text style={styles.logoEmoji}>{restaurant.logo}</Text>
        </View>
      </View>
      <View style={styles.body}>
        <View style={styles.row}>
          <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
          <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
        </View>
        <Text style={styles.meta}>{restaurant.category} · {restaurant.zone}</Text>
        <View style={styles.footerRow}>
          <Text style={styles.eta}>⏱ {restaurant.etaMinutes[0]}–{restaurant.etaMinutes[1]} min</Text>
          {restaurant.offPeakPromo ? (
            <Badge label={restaurant.offPeakPromo.label} />
          ) : restaurant.freeShippingThreshold ? (
            <Badge label="Domicilio gratis" tone="success" />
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
  },
  cover: {
    height: 90,
    backgroundColor: GRADIENT_FALLBACK,
    justifyContent: "flex-end",
    padding: spacing.md,
  },
  logoWrap: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: "rgba(11,6,22,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  logoEmoji: { fontSize: 26 },
  body: { padding: spacing.md },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  name: { color: colors.foreground, fontSize: 16, fontWeight: "700", flex: 1, marginRight: spacing.sm },
  rating: { color: colors.muted, fontSize: 12 },
  meta: { color: colors.muted, fontSize: 13, marginTop: 2 },
  footerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: spacing.sm },
  eta: { color: colors.muted, fontSize: 12 },
});

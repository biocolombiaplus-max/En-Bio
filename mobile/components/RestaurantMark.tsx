import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import type { Restaurant } from "@enbio/shared";
import { fonts } from "@/lib/theme";

// Misma paleta curada que en la web (src/components/RestaurantMark.tsx) —
// cuando un restaurante no tiene logoUrl todavía, se le asigna uno de
// forma determinística en vez de un emoji flotando en una caja.
const GRADIENTS: [string, string][] = [
  ["#7c3aed", "#e879f9"],
  ["#c026d3", "#fb7185"],
  ["#4f46e5", "#8b5cf6"],
  ["#9333ea", "#ec4899"],
  ["#6d28d9", "#a855f7"],
  ["#db2777", "#8b5cf6"],
];

const STOPWORDS = new Set(["la", "el", "los", "las", "de", "del", "y"]);

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function initials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !STOPWORDS.has(w.toLowerCase()));
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function RestaurantMark({
  restaurant,
  size = 56,
  radius = 18,
  haloColor,
}: {
  restaurant: Pick<Restaurant, "id" | "name" | "logoUrl">;
  size?: number;
  radius?: number;
  /** Color sólido de borde para separar el avatar de un fondo del mismo tono (ej. sobre la portada). */
  haloColor?: string;
}) {
  const outerStyle = {
    width: size,
    height: size,
    borderRadius: radius,
    borderWidth: haloColor ? 3 : 0,
    borderColor: haloColor ?? "transparent",
  };

  if (restaurant.logoUrl) {
    return (
      <View style={[styles.base, outerStyle]}>
        <Image source={{ uri: restaurant.logoUrl }} style={StyleSheet.absoluteFill} contentFit="cover" />
      </View>
    );
  }

  const [from, to] = GRADIENTS[hashString(restaurant.id) % GRADIENTS.length];

  return (
    <View style={[styles.base, outerStyle]}>
      <LinearGradient
        colors={[from, to]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[StyleSheet.absoluteFill, { alignItems: "center", justifyContent: "center" }]}
      >
        <Text style={[styles.initials, { fontSize: size * 0.34 }]}>{initials(restaurant.name)}</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    shadowColor: "#040208",
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  initials: {
    color: "#fff",
    fontFamily: fonts.extrabold,
  },
});

import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { colors, fonts, radius, spacing } from "@/lib/theme";

const CATEGORIES: {
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  colors: [string, string];
}[] = [
  { label: "Comida rápida", icon: "food-drumstick", colors: ["#f97316", "#f59e0b"] },
  { label: "Comida colombiana", icon: "silverware-fork-knife", colors: ["#10b981", "#14b8a6"] },
  { label: "Pizza", icon: "pizza", colors: ["#ef4444", "#f43f5e"] },
  { label: "Comida asiática", icon: "noodles", colors: ["#0ea5e9", "#3b82f6"] },
  { label: "Comida saludable", icon: "food-apple", colors: ["#84cc16", "#22c55e"] },
  { label: "Postres y café", icon: "coffee", colors: ["#d946ef", "#ec4899"] },
];

export function CategoryRail() {
  const router = useRouter();

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {CATEGORIES.map((c) => (
        <Pressable
          key={c.label}
          style={styles.item}
          onPress={() => router.push({ pathname: "/(tabs)", params: { categoria: c.label } })}
        >
          <LinearGradient colors={c.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.tile}>
            <MaterialCommunityIcons name={c.icon} size={24} color="#fff" />
          </LinearGradient>
          <Text style={styles.label} numberOfLines={2}>{c.label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.md, paddingVertical: spacing.xs },
  item: { alignItems: "center", width: 72 },
  tile: { width: 56, height: 56, borderRadius: radius.lg, alignItems: "center", justifyContent: "center" },
  label: { marginTop: 6, fontSize: 11, color: colors.muted, textAlign: "center", fontFamily: fonts.medium, lineHeight: 14 },
});

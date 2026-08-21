import type { ComponentProps } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, fonts, radius, spacing } from "@/lib/theme";

type FeatherIcon = { lib: "feather"; name: ComponentProps<typeof Feather>["name"] };
type MciIcon = { lib: "mci"; name: ComponentProps<typeof MaterialCommunityIcons>["name"] };
export type BenefitIcon = FeatherIcon | MciIcon;

export type Benefit = { icon: BenefitIcon; title: string; text: string };

export function BenefitCard({ benefit, tint = colors.brandLight, tintBg = "rgba(138,61,240,0.12)" }: { benefit: Benefit; tint?: string; tintBg?: string }) {
  return (
    <View style={styles.card}>
      <View style={[styles.iconTile, { backgroundColor: tintBg }]}>
        {benefit.icon.lib === "feather" ? (
          <Feather name={benefit.icon.name} size={18} color={tint} />
        ) : (
          <MaterialCommunityIcons name={benefit.icon.name} size={19} color={tint} />
        )}
      </View>
      <View style={{ flex: 1, marginLeft: spacing.sm }}>
        <Text style={styles.title}>{benefit.title}</Text>
        <Text style={styles.text}>{benefit.text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    alignItems: "flex-start",
  },
  iconTile: {
    width: 38,
    height: 38,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { color: colors.foreground, fontFamily: fonts.bold, fontSize: 14 },
  text: { color: colors.muted, fontSize: 12, marginTop: 2, lineHeight: 17 },
});

import { Pressable, StyleSheet, Text, View, type PressableProps, type ViewProps } from "react-native";
import { colors, radius, spacing, typography } from "@/lib/theme";

export function Card({ style, ...props }: ViewProps) {
  return <View style={[styles.card, style]} {...props} />;
}

export function Badge({ label, tone = "brand" }: { label: string; tone?: "brand" | "success" | "warning" }) {
  const bg = tone === "success" ? "rgba(52,211,153,0.15)" : tone === "warning" ? "rgba(251,191,36,0.15)" : "rgba(147,51,234,0.18)";
  const fg = tone === "success" ? colors.success : tone === "warning" ? colors.warning : colors.brandLight;
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color: fg }]}>{label}</Text>
    </View>
  );
}

type ButtonVariant = "primary" | "secondary";

export function Button({
  title,
  variant = "primary",
  disabled,
  style,
  ...props
}: PressableProps & { title: string; variant?: ButtonVariant }) {
  return (
    <Pressable
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        variant === "primary" ? styles.buttonPrimary : styles.buttonSecondary,
        disabled && { opacity: 0.5 },
        pressed && !disabled && { opacity: 0.85 },
        style as object,
      ]}
      {...props}
    >
      <Text style={variant === "primary" ? styles.buttonPrimaryText : styles.buttonSecondaryText}>{title}</Text>
    </Pressable>
  );
}

export function ScreenTitle({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <View style={{ marginBottom: spacing.lg }}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={[typography.h1, { color: colors.foreground }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: "flex-start",
  },
  badgeText: { fontSize: 11, fontWeight: "600" },
  button: {
    borderRadius: radius.md,
    paddingVertical: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: { backgroundColor: colors.brand },
  buttonSecondary: { backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border },
  buttonPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  buttonSecondaryText: { color: colors.foreground, fontWeight: "600", fontSize: 14 },
  eyebrow: {
    color: colors.brandLight,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 4,
  },
});

import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View, type PressableProps, type ViewProps } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, fonts, radius, shadow, spacing, typography } from "@/lib/theme";

export function Card({ style, ...props }: ViewProps) {
  return <View style={[styles.card, style]} {...props} />;
}

export function Badge({ label, tone = "brand" }: { label: string; tone?: "brand" | "success" | "warning" }) {
  const bg = tone === "success" ? "rgba(52,211,153,0.15)" : tone === "warning" ? "rgba(245,185,66,0.15)" : "rgba(138,61,240,0.18)";
  const fg = tone === "success" ? colors.success : tone === "warning" ? colors.warning : colors.brandLight;
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.badgeText, { color: fg }]}>{label}</Text>
    </View>
  );
}

type ButtonVariant = "primary" | "secondary" | "glow" | "glow-gold";

// Morado para acciones de domiciliarios, dorado/naranja para acciones de
// restaurantes — mismo código de colores que la web, para que cada
// audiencia reconozca su botón de un vistazo.
const GLOW_GRADIENTS: Record<"glow" | "glow-gold", [string, string, string]> = {
  glow: [colors.brand, "#a343e0", colors.accent],
  "glow-gold": ["#f59e0b", "#fb923c", "#f97316"],
};

export function Button({
  title,
  variant = "primary",
  disabled,
  style,
  ...props
}: PressableProps & { title: string; variant?: ButtonVariant }) {
  const pulse = useRef(new Animated.Value(0)).current;
  const isGlow = variant === "glow" || variant === "glow-gold";

  useEffect(() => {
    if (!isGlow) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1300, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 1300, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isGlow, pulse]);

  if (isGlow) {
    const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.025] });
    const glowShadow = variant === "glow-gold" ? { ...shadow.glow, shadowColor: "#f59e0b" } : shadow.glow;
    return (
      <Animated.View style={{ transform: [{ scale }] }}>
        <Pressable disabled={disabled} style={({ pressed }) => [disabled && { opacity: 0.5 }, pressed && !disabled && { opacity: 0.85 }, style as object]} {...props}>
          <LinearGradient
            colors={GLOW_GRADIENTS[variant]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.button, glowShadow]}
          >
            <Text style={styles.buttonPrimaryText}>{title}</Text>
          </LinearGradient>
        </Pressable>
      </Animated.View>
    );
  }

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
    ...shadow.sm,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: "flex-start",
  },
  badgeText: { fontSize: 11, fontFamily: fonts.semibold },
  button: {
    borderRadius: radius.md,
    paddingVertical: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: { backgroundColor: colors.brand, ...shadow.glow },
  buttonSecondary: { backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.borderStrong },
  buttonPrimaryText: { color: "#fff", fontFamily: fonts.bold, fontSize: 14 },
  buttonSecondaryText: { color: colors.foreground, fontFamily: fonts.semibold, fontSize: 14 },
  eyebrow: {
    color: colors.brandLight,
    fontSize: 11,
    fontFamily: fonts.bold,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 4,
  },
});

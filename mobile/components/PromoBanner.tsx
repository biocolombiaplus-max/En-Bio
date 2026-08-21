import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { colors, fonts, radius, spacing } from "@/lib/theme";

export type PromoSlide = {
  icon: React.ComponentProps<typeof Feather>["name"];
  title: string;
  subtitle: string;
  href?: string;
};

export function PromoBanner({ slides, intervalMs = 4800 }: { slides: PromoSlide[]; intervalMs?: number }) {
  const [index, setIndex] = useState(0);
  const fade = useRef(new Animated.Value(1)).current;
  const iconPulse = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      Animated.sequence([
        Animated.timing(fade, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
      setIndex((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [slides.length, intervalMs, fade]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(iconPulse, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(iconPulse, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [iconPulse]);

  if (slides.length === 0) return null;
  const slide = slides[index];
  const scale = iconPulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] });

  return (
    <LinearGradient
      colors={[colors.brandDark, colors.brand, colors.accent]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Pressable
        onPress={() => slide.href && router.push(slide.href as never)}
        disabled={!slide.href}
        style={styles.row}
      >
        <Animated.View style={[styles.iconWrap, { transform: [{ scale }] }]}>
          <Feather name={slide.icon} size={20} color="#fff" />
        </Animated.View>
        <Animated.View style={{ flex: 1, opacity: fade }}>
          <Text style={styles.title} numberOfLines={1}>{slide.title}</Text>
          <Text style={styles.subtitle} numberOfLines={1}>{slide.subtitle}</Text>
        </Animated.View>
        {slide.href && <Feather name="chevron-right" size={18} color="rgba(255,255,255,0.8)" />}
      </Pressable>

      {slides.length > 1 && (
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: radius.lg, overflow: "hidden", paddingBottom: spacing.sm },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.sm, padding: spacing.md },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { color: "#fff", fontFamily: fonts.bold, fontSize: 14 },
  subtitle: { color: "rgba(255,255,255,0.82)", fontSize: 12, marginTop: 2 },
  dots: { flexDirection: "row", justifyContent: "center", gap: 5 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "rgba(255,255,255,0.35)" },
  dotActive: { width: 16, backgroundColor: "#fff" },
});

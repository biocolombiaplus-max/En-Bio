import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "@/lib/theme";

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <View style={styles.row}>
      <LinearGradient
        colors={["#a855f7", "#e766d4"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.mark, { width: size, height: size, borderRadius: size * 0.28 }]}
      >
        <Feather name="check" size={size * 0.55} color="#fff" strokeWidth={3} />
      </LinearGradient>
      <Text style={styles.word}>
        En-<Text style={{ color: colors.brandLight }}>Bio</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  mark: { alignItems: "center", justifyContent: "center" },
  word: { fontSize: 20, fontFamily: fonts.extrabold, color: colors.foreground, letterSpacing: -0.3 },
});

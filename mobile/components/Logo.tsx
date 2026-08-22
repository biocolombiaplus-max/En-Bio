import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "@/lib/theme";

// Proporción real del recorte del mensajero (621x460 px).
const MARK_RATIO = 621 / 460;

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <View style={styles.row}>
      <Image
        source={require("../assets/brand-mark.png")}
        style={{ width: size * MARK_RATIO, height: size }}
        contentFit="contain"
      />
      <Text style={styles.word}>
        En-<Text style={{ color: colors.brandLight }}>Bio</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  word: { fontSize: 20, fontFamily: fonts.extrabold, color: colors.foreground, letterSpacing: -0.3 },
});

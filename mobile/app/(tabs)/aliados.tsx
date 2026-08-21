import { useState } from "react";
import { Linking, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { COMPANY_WHATSAPP, ZONES, RESTAURANTS } from "@enbio/shared";
import { INTRO_COMMISSION_RATE, COMMISSION_TIERS, type ZoneName } from "@enbio/pricing";
import { colors, fonts, radius, spacing, typography } from "@/lib/theme";
import { Button, ScreenTitle } from "@/components/ui";
import { PromoBanner, type PromoSlide } from "@/components/PromoBanner";

const lowestTier = COMMISSION_TIERS[0];

const BENEFITS = [
  { icon: "🆓", title: "Cero costo de afiliación", text: "Publica tu carta completa y empieza a recibir pedidos sin pagar nada por adelantado." },
  { icon: "📊", title: "Comisión más baja que la competencia", text: "Empieza con una comisión de arranque reducida, más baja según tu volumen de pedidos." },
  { icon: "⏰", title: "Activa promos en horas muertas", text: "Tú decides el descuento y el horario para llenar tus pedidos en horas de baja demanda." },
  { icon: "💬", title: "Pedidos directo a tu WhatsApp", text: "La comanda llega lista, con número de orden, ítems y datos del cliente." },
];

const PROMO_SLIDES: PromoSlide[] = [
  { icon: "zap", title: `Lanzamiento: ${Math.round(INTRO_COMMISSION_RATE * 100)}% de comisión`, subtitle: "Tus primeros 30 días o 40 pedidos." },
  { icon: "shopping-bag", title: `${RESTAURANTS.length} restaurantes aliados en En-Bio`, subtitle: `Desde ${Math.round(lowestTier.rate * 100)}% de comisión según volumen.` },
];

export default function AliadosScreen() {
  const [restaurantName, setRestaurantName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [zone, setZone] = useState<ZoneName>(ZONES[0]);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit() {
    if (!restaurantName.trim() || !contactName.trim() || !phone.trim()) {
      setError("Completa el nombre del restaurante, tu nombre y celular.");
      return;
    }
    setError(null);
    const message = [
      `🏪 *Quiero afiliar mi restaurante a En-Bio*`,
      `Restaurante: ${restaurantName}`,
      `Tipo de comida: ${category || "No especificado"}`,
      `Contacto: ${contactName}`,
      `Celular: ${phone}`,
      `Zona: ${zone}`,
    ].join("\n");
    Linking.openURL(`https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(message)}`);
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxl }}>
      <ScreenTitle eyebrow="Para restaurantes de Cúcuta" title="Vende más, sin costo inicial" />

      <PromoBanner slides={PROMO_SLIDES} intervalMs={4500} />

      <View style={[styles.form, { marginTop: spacing.lg }]}>
        <Text style={styles.formTitle}>Regístrate gratis</Text>
        <TextInput placeholder="Nombre del restaurante" placeholderTextColor={colors.muted} value={restaurantName} onChangeText={setRestaurantName} style={styles.input} />
        <TextInput placeholder="Tipo de comida" placeholderTextColor={colors.muted} value={category} onChangeText={setCategory} style={styles.input} />
        <TextInput placeholder="Nombre de quien atiende la solicitud" placeholderTextColor={colors.muted} value={contactName} onChangeText={setContactName} style={styles.input} />
        <TextInput placeholder="Celular / WhatsApp" placeholderTextColor={colors.muted} value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />

        <Text style={styles.label}>Zona</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
          {ZONES.map((z) => (
            <Text key={z} onPress={() => setZone(z)} style={[styles.chip, zone === z && styles.chipActive]}>{z}</Text>
          ))}
        </ScrollView>

        {error && <Text style={{ color: colors.danger, fontSize: 12 }}>{error}</Text>}
        <Button title="Enviar solicitud por WhatsApp" variant="glow" onPress={handleSubmit} />
      </View>

      <Text style={[typography.h2, { color: colors.foreground, marginTop: spacing.xl, marginBottom: spacing.md }]}>
        Ventajas de ser aliado En-Bio
      </Text>
      {BENEFITS.map((b) => (
        <View key={b.title} style={styles.benefitCard}>
          <Text style={{ fontSize: 22 }}>{b.icon}</Text>
          <View style={{ flex: 1, marginLeft: spacing.sm }}>
            <Text style={{ color: colors.foreground, fontFamily: fonts.bold }}>{b.title}</Text>
            <Text style={{ color: colors.muted, fontSize: 12, marginTop: 2 }}>{b.text}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  form: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  formTitle: { color: colors.foreground, fontFamily: fonts.bold },
  input: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    color: colors.foreground,
  },
  label: { color: colors.muted, fontSize: 12, marginTop: spacing.xs },
  chip: {
    color: colors.muted,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.pill,
    fontSize: 12,
    fontFamily: fonts.semibold,
    overflow: "hidden",
  },
  chipActive: { backgroundColor: colors.brand, color: "#fff" },
  benefitCard: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
});

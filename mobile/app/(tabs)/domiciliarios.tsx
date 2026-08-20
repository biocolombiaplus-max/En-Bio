import { useState } from "react";
import { Linking, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { COMPANY_WHATSAPP, ZONES } from "@enbio/shared";
import type { ZoneName } from "@enbio/pricing";
import { colors, radius, spacing, typography } from "@/lib/theme";
import { Button, ScreenTitle } from "@/components/ui";

const BENEFITS = [
  { icon: "💰", title: "Comisión justa por entrega", text: "Empieza sin cuota con el plan Arranque Gratis. Pagas solo cuando ya estás generando ingresos." },
  { icon: "📅", title: "Pago semanal garantizado", text: "Tus ganancias se consignan cada semana, sin retrasos." },
  { icon: "🔥", title: "Bonos por hora pico y zona", text: "Gana extra en horas de alta demanda y zonas con menos domiciliarios activos." },
  { icon: "🗺️", title: "Ubicación fácil del cliente", text: "Dirección, punto de referencia y ruta corta, sin perder tiempo llamando." },
];

export default function DomiciliariosScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState<"moto" | "bicicleta" | "carro">("moto");
  const [zone, setZone] = useState<ZoneName>(ZONES[0]);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit() {
    if (!name.trim() || !phone.trim()) {
      setError("Completa tu nombre y número de celular.");
      return;
    }
    setError(null);
    const message = [
      `🏍️ *Quiero ser domiciliario En-Bio*`,
      `Nombre: ${name}`,
      `Celular: ${phone}`,
      `Vehículo: ${vehicle}`,
      `Zona donde vivo/trabajo: ${zone}`,
    ].join("\n");
    Linking.openURL(`https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(message)}`);
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxl }}>
      <ScreenTitle eyebrow="Para domiciliarios de Cúcuta" title="Gana más, con pedidos garantizados" />

      <View style={styles.form}>
        <Text style={styles.formTitle}>Postúlate en 1 minuto</Text>
        <TextInput placeholder="Nombre completo" placeholderTextColor={colors.muted} value={name} onChangeText={setName} style={styles.input} />
        <TextInput placeholder="Número de celular / WhatsApp" placeholderTextColor={colors.muted} value={phone} onChangeText={setPhone} keyboardType="phone-pad" style={styles.input} />

        <Text style={styles.label}>Vehículo</Text>
        <View style={{ flexDirection: "row", gap: spacing.sm }}>
          {(["moto", "bicicleta", "carro"] as const).map((v) => (
            <Text key={v} onPress={() => setVehicle(v)} style={[styles.chip, vehicle === v && styles.chipActive]}>
              {v[0].toUpperCase() + v.slice(1)}
            </Text>
          ))}
        </View>

        <Text style={styles.label}>Zona</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
          {ZONES.map((z) => (
            <Text key={z} onPress={() => setZone(z)} style={[styles.chip, zone === z && styles.chipActive]}>{z}</Text>
          ))}
        </ScrollView>

        {error && <Text style={{ color: colors.danger, fontSize: 12 }}>{error}</Text>}
        <Button title="Enviar postulación por WhatsApp 📲" onPress={handleSubmit} />
      </View>

      <Text style={[typography.h2, { color: colors.foreground, marginTop: spacing.xl, marginBottom: spacing.md }]}>
        ¿Por qué unirte a En-Bio?
      </Text>
      {BENEFITS.map((b) => (
        <View key={b.title} style={styles.benefitCard}>
          <Text style={{ fontSize: 22 }}>{b.icon}</Text>
          <View style={{ flex: 1, marginLeft: spacing.sm }}>
            <Text style={{ color: colors.foreground, fontWeight: "700" }}>{b.title}</Text>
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
  formTitle: { color: colors.foreground, fontWeight: "700" },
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
    fontWeight: "600",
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

import { useState } from "react";
import { Linking, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { COMPANY_WHATSAPP, ZONES, DRIVERS } from "@enbio/shared";
import { DRIVER_PLANS, type ZoneName } from "@enbio/pricing";
import { colors, fonts, radius, spacing, typography } from "@/lib/theme";
import { Button, ScreenTitle } from "@/components/ui";
import { PromoBanner, type PromoSlide } from "@/components/PromoBanner";
import { BenefitCard, type Benefit } from "@/components/BenefitCard";

const activeDrivers = DRIVERS.filter((d) => d.status !== "desconectado").length;
const proTake = Math.round((1 - DRIVER_PLANS.pro.platformShareOfFee) * 100);

const BENEFITS: Benefit[] = [
  { icon: { lib: "mci", name: "wallet-outline" }, title: "Comisión justa por entrega", text: "Empiezas sin cuota de afiliación con el plan Arranque Gratis. Pagas solo cuando ya estás generando ingresos." },
  { icon: { lib: "feather", name: "trending-up" }, title: "Pago semanal garantizado", text: "Tus ganancias se consignan cada semana, sin retrasos ni sorpresas." },
  { icon: { lib: "feather", name: "target" }, title: "Bonos por hora pico y zona", text: "Gana extra en horas de alta demanda y por cubrir zonas con menos domiciliarios activos." },
  { icon: { lib: "feather", name: "map-pin" }, title: "Ubicación fácil del cliente", text: "La app te muestra la dirección, el punto de referencia y la ruta más corta, sin perder tiempo llamando." },
  { icon: { lib: "mci", name: "moped" }, title: "Pedidos garantizados", text: "Con promos en horas valle mantenemos pedidos activos todo el día, no solo en las horas pico." },
  { icon: { lib: "feather", name: "users" }, title: "Bono por referidos", text: "Invita a otro domiciliario y gana un bono cuando complete sus primeras entregas." },
  { icon: { lib: "feather", name: "shield" }, title: "Respaldo en caso de imprevistos", text: "Acompañamiento y apoyo de la empresa ante accidentes o novedades en ruta." },
  { icon: { lib: "feather", name: "gift" }, title: "Sube de nivel", text: "Con más entregas subes a planes con mejores comisiones y prioridad de pedidos." },
];

const PROMO_SLIDES: PromoSlide[] = [
  { icon: "users", title: `Ya somos ${activeDrivers}+ domiciliarios activos`, subtitle: "Únete al equipo que mueve a Cúcuta." },
  { icon: "dollar-sign", title: `Hasta ${proTake}% de la tarifa es tuya`, subtitle: "Con el plan Pro. Desde el 75% ya en el plan gratuito." },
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

      <PromoBanner slides={PROMO_SLIDES} intervalMs={4200} />

      <View style={[styles.form, { marginTop: spacing.lg }]}>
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
        <Button title="Enviar postulación por WhatsApp" variant="glow" onPress={handleSubmit} />
      </View>

      <Text style={[typography.h2, { color: colors.foreground, marginTop: spacing.xl, marginBottom: spacing.md }]}>
        ¿Por qué unirte a En-Bio?
      </Text>
      {BENEFITS.map((b) => (
        <BenefitCard key={b.title} benefit={b} />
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
});

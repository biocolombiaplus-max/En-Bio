import { useMemo, useState } from "react";
import { useRouter } from "expo-router";
import { Linking, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { RESTAURANTS, ZONES, formatCOP, buildOrderWhatsAppMessage, whatsAppLink } from "@enbio/shared";
import type { ZoneName } from "@enbio/pricing";
import { computeDeliveryFee, distanceBetweenZonesKm } from "@enbio/pricing";
import { useCart } from "@/lib/cart";
import { createOrder } from "@/lib/orderStore";
import { Button } from "@/components/ui";
import { colors, fonts, radius, spacing, typography } from "@/lib/theme";

function isOffPeakHour(date = new Date()) {
  const hour = date.getHours();
  return (hour >= 14 && hour < 17) || (hour >= 21 && hour < 23);
}

type PaymentMethod = "efectivo" | "transferencia" | "datafono";

export default function CarritoScreen() {
  const { cart, updateQuantity, removeItem, clearCart, subtotal } = useCart();
  const router = useRouter();
  const restaurant = useMemo(() => RESTAURANTS.find((r) => r.id === cart.restaurantId), [cart.restaurantId]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [addressReference, setAddressReference] = useState("");
  const [zone, setZone] = useState<ZoneName>(ZONES[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("efectivo");
  const [applyOffPeak, setApplyOffPeak] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const distanceKm = restaurant ? distanceBetweenZonesKm(restaurant.zone, zone) : 0;
  const offPeakAvailable = Boolean(restaurant?.offPeakPromo) && isOffPeakHour();
  const freeShipping = restaurant?.freeShippingThreshold && subtotal >= restaurant.freeShippingThreshold;
  const deliveryFeePreview = freeShipping ? 0 : computeDeliveryFee(distanceKm);
  const discountPreview =
    applyOffPeak && restaurant?.offPeakPromo ? Math.round((subtotal * restaurant.offPeakPromo.discountPercent) / 100) : 0;
  const totalPreview = Math.max(subtotal + deliveryFeePreview - discountPreview, 0);

  if (!restaurant || cart.lines.length === 0) {
    return (
      <View style={styles.empty}>
        <View style={styles.emptyIcon}>
          <Feather name="shopping-bag" size={26} color={colors.muted} />
        </View>
        <Text style={[typography.h2, { color: colors.foreground, marginTop: spacing.md }]}>Tu carrito está vacío</Text>
        <Text style={{ color: colors.muted, marginTop: 4, textAlign: "center" }}>
          Explora los restaurantes aliados y arma tu pedido.
        </Text>
        <View style={{ marginTop: spacing.lg, width: "100%" }}>
          <Button title="Ver restaurantes" onPress={() => router.push("/(tabs)")} />
        </View>
      </View>
    );
  }

  async function handleConfirm() {
    setError(null);
    if (!customerName.trim() || !customerPhone.trim() || !address.trim()) {
      setError("Completa tu nombre, teléfono y dirección para confirmar el pedido.");
      return;
    }
    setSubmitting(true);
    try {
      const order = await createOrder({
        restaurantId: restaurant!.id,
        items: cart.lines.map((l) => ({
          menuItemId: l.menuItemId,
          name: l.name,
          price: l.price,
          quantity: l.quantity,
          notes: l.notes,
          removedIngredients: l.removedIngredients,
          selectedExtras: l.selectedExtras,
        })),
        customerName,
        customerPhone,
        address,
        addressReference,
        customerZone: zone,
        paymentMethod,
        applyOffPeak: applyOffPeak && offPeakAvailable,
      });

      const message = buildOrderWhatsAppMessage({
        orderNumber: order.orderNumber,
        restaurantName: restaurant!.name,
        items: order.items,
        subtotal: order.subtotal,
        deliveryFee: order.deliveryFee,
        discount: order.discount,
        total: order.total,
        customerName,
        address,
        addressReference,
        paymentMethod,
        isFreeReward: order.isFreeReward,
      });

      const link = whatsAppLink(restaurant!.whatsapp, message);
      clearCart();
      await Linking.openURL(link);
      router.push(`/pedido/${order.id}`);
    } catch {
      setError("Ocurrió un error al confirmar el pedido. Intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: spacing.lg, paddingBottom: spacing.xxl }}>
      <Text style={typography.h1}>Tu carrito</Text>
      <Text style={{ color: colors.muted, marginTop: 2, marginBottom: spacing.md }}>Pedido de {restaurant.name}</Text>

      {cart.lines.map((line) => (
        <View key={line.lineId} style={styles.line}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.foreground, fontWeight: "600" }}>{line.name}</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>{formatCOP(line.price)} c/u</Text>
            {Boolean(line.removedIngredients?.length) && (
              <Text style={{ color: colors.danger, fontSize: 11, marginTop: 2 }}>Sin: {line.removedIngredients!.join(", ")}</Text>
            )}
            {Boolean(line.selectedExtras?.length) && (
              <Text style={{ color: colors.brandLight, fontSize: 11, marginTop: 2 }}>
                + {line.selectedExtras!.map((e) => e.name).join(", ")}
              </Text>
            )}
            {line.notes && (
              <Text style={{ color: colors.muted2, fontSize: 11, marginTop: 2, fontStyle: "italic" }}>&ldquo;{line.notes}&rdquo;</Text>
            )}
          </View>
          <View style={styles.qtyRow}>
            <Text onPress={() => updateQuantity(line.lineId, line.quantity - 1)} style={styles.qtyBtn}>−</Text>
            <Text style={{ color: colors.foreground, width: 20, textAlign: "center" }}>{line.quantity}</Text>
            <Text onPress={() => updateQuantity(line.lineId, line.quantity + 1)} style={styles.qtyBtn}>+</Text>
            <Text onPress={() => removeItem(line.lineId)} style={styles.removeBtn}>Quitar</Text>
          </View>
        </View>
      ))}

      {restaurant.offPeakPromo && (
        <View style={[styles.promo, offPeakAvailable ? { borderColor: colors.brandLight } : { opacity: 0.6 }]}>
          <Feather
            name={applyOffPeak ? "check-square" : "square"}
            size={18}
            color={applyOffPeak ? colors.brandLight : colors.muted}
            style={{ marginRight: spacing.sm }}
            onPress={() => offPeakAvailable && setApplyOffPeak((v) => !v)}
          />
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.foreground, fontFamily: fonts.semibold }}>{restaurant.offPeakPromo.label}</Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>
              {offPeakAvailable ? "¡Disponible ahora! Actívala para tu pedido." : `Válido: ${restaurant.offPeakPromo.windows}`}
            </Text>
          </View>
        </View>
      )}

      <View style={styles.form}>
        <Text style={styles.formTitle}>Datos de entrega</Text>
        <TextInput placeholder="Nombre completo" placeholderTextColor={colors.muted} value={customerName} onChangeText={setCustomerName} style={styles.input} />
        <TextInput placeholder="Teléfono / WhatsApp" placeholderTextColor={colors.muted} value={customerPhone} onChangeText={setCustomerPhone} keyboardType="phone-pad" style={styles.input} />
        <TextInput placeholder="Dirección de entrega" placeholderTextColor={colors.muted} value={address} onChangeText={setAddress} style={styles.input} />
        <TextInput placeholder="Punto de referencia (opcional)" placeholderTextColor={colors.muted} value={addressReference} onChangeText={setAddressReference} style={styles.input} />

        <Text style={styles.label}>Zona de entrega</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
          {ZONES.map((z) => (
            <Text key={z} onPress={() => setZone(z)} style={[styles.chip, zone === z && styles.chipActive]}>{z}</Text>
          ))}
        </ScrollView>

        <Text style={styles.label}>Método de pago</Text>
        <View style={{ flexDirection: "row", gap: spacing.sm }}>
          {(["efectivo", "transferencia", "datafono"] as PaymentMethod[]).map((p) => (
            <Text key={p} onPress={() => setPaymentMethod(p)} style={[styles.chip, paymentMethod === p && styles.chipActive]}>
              {p === "datafono" ? "Datáfono" : p[0].toUpperCase() + p.slice(1)}
            </Text>
          ))}
        </View>
      </View>

      <View style={styles.summary}>
        <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Subtotal</Text><Text style={styles.summaryValue}>{formatCOP(subtotal)}</Text></View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Domicilio · ~{distanceKm.toFixed(1)} km</Text>
          <Text style={styles.summaryValue}>{deliveryFeePreview === 0 ? "Gratis" : formatCOP(deliveryFeePreview)}</Text>
        </View>
        {discountPreview > 0 && (
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.brandLight }]}>Descuento hora valle</Text>
            <Text style={[styles.summaryValue, { color: colors.brandLight }]}>-{formatCOP(discountPreview)}</Text>
          </View>
        )}
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalLabel}>{formatCOP(totalPreview)}</Text>
        </View>
      </View>

      {error && <Text style={{ color: colors.danger, marginTop: spacing.sm }}>{error}</Text>}

      <View style={{ marginTop: spacing.lg }}>
        <Button
          title={submitting ? "Confirmando..." : "Confirmar pedido y enviar por WhatsApp"}
          onPress={handleConfirm}
          disabled={submitting}
        />
      </View>
      <Text style={styles.hint}>Al confirmar, se abrirá WhatsApp con tu comanda y número de orden listo para enviar al restaurante.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.xl, backgroundColor: colors.background },
  emptyIcon: { width: 64, height: 64, borderRadius: radius.lg, backgroundColor: colors.surfaceAlt, alignItems: "center", justifyContent: "center" },
  line: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  qtyRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  qtyBtn: {
    color: colors.foreground,
    backgroundColor: colors.surfaceAlt,
    width: 28,
    height: 28,
    textAlign: "center",
    lineHeight: 28,
    borderRadius: radius.sm,
    overflow: "hidden",
  },
  removeBtn: { color: colors.danger, fontSize: 12, marginLeft: spacing.sm },
  promo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  form: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  formTitle: { color: colors.foreground, fontWeight: "700", marginBottom: 2 },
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
  summary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginTop: spacing.lg,
    gap: 8,
  },
  summaryRow: { flexDirection: "row", justifyContent: "space-between" },
  summaryLabel: { color: colors.muted, fontSize: 13 },
  summaryValue: { color: colors.foreground, fontSize: 13 },
  totalRow: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8, marginTop: 4 },
  totalLabel: { color: colors.foreground, fontWeight: "800", fontSize: 15 },
  hint: { color: colors.muted, fontSize: 11, textAlign: "center", marginTop: spacing.sm },
});

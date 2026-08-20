import { useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Order, OrderStatus } from "@enbio/shared";
import { formatCOP } from "@enbio/shared";
import { getOrder } from "@/lib/orderStore";
import { colors, radius, spacing, typography } from "@/lib/theme";

const STEPS: { status: OrderStatus; label: string; icon: string }[] = [
  { status: "recibido", label: "Recibido", icon: "📥" },
  { status: "confirmado", label: "Confirmado por el restaurante", icon: "✅" },
  { status: "preparando", label: "Preparando tu pedido", icon: "👨‍🍳" },
  { status: "en_camino", label: "En camino", icon: "🏍️" },
  { status: "entregado", label: "Entregado", icon: "🎉" },
];

export default function PedidoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    let active = true;
    async function load() {
      const found = await getOrder(id ?? "");
      if (active) setOrder(found ?? null);
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  if (order === undefined) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.brandLight} />
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.foreground }}>Pedido no encontrado.</Text>
      </View>
    );
  }

  const currentIndex = order.status === "cancelado" ? -1 : STEPS.findIndex((s) => s.status === order.status);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: spacing.lg }}>
      <View style={[styles.card, { alignItems: "center", paddingVertical: spacing.xl }]}>
        <Text style={{ fontSize: 36 }}>🧾</Text>
        <Text style={[typography.h2, { color: colors.foreground, marginTop: spacing.sm }]}>Pedido {order.orderNumber}</Text>
        <Text style={{ color: colors.muted }}>{order.restaurantName}</Text>
        {order.isFreeReward && (
          <View style={styles.rewardBadge}>
            <Text style={{ color: colors.brandLight, fontSize: 12, fontWeight: "700" }}>🎁 Domicilio gratis por fidelidad</Text>
          </View>
        )}
      </View>

      {order.status === "cancelado" ? (
        <View style={[styles.card, { padding: spacing.lg, marginTop: spacing.lg }]}>
          <Text style={{ color: colors.danger, textAlign: "center" }}>Este pedido fue cancelado.</Text>
        </View>
      ) : (
        <View style={[styles.card, { padding: spacing.lg, marginTop: spacing.lg, gap: spacing.md }]}>
          {STEPS.map((step, i) => {
            const done = i <= currentIndex;
            return (
              <View key={step.status} style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
                <View style={[styles.stepIcon, done && { backgroundColor: colors.brand }]}>
                  <Text>{step.icon}</Text>
                </View>
                <View>
                  <Text style={{ color: done ? colors.foreground : colors.muted, fontWeight: "600" }}>{step.label}</Text>
                  {i === currentIndex && <Text style={{ color: colors.brandLight, fontSize: 11 }}>Estado actual</Text>}
                </View>
              </View>
            );
          })}
        </View>
      )}

      <View style={[styles.card, { padding: spacing.lg, marginTop: spacing.lg, gap: 6 }]}>
        <Text style={{ color: colors.foreground, fontWeight: "700", marginBottom: 4 }}>Resumen</Text>
        {order.items.map((item) => (
          <View key={item.menuItemId} style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text style={{ color: colors.muted, fontSize: 13 }}>{item.quantity}x {item.name}</Text>
            <Text style={{ color: colors.muted, fontSize: 13 }}>{formatCOP(item.price * item.quantity)}</Text>
          </View>
        ))}
        <View style={{ flexDirection: "row", justifyContent: "space-between", borderTopColor: colors.border, borderTopWidth: 1, paddingTop: 6, marginTop: 4 }}>
          <Text style={{ color: colors.foreground, fontWeight: "800" }}>Total</Text>
          <Text style={{ color: colors.foreground, fontWeight: "800" }}>{formatCOP(order.total)}</Text>
        </View>
        <Text style={{ color: colors.muted, fontSize: 11, marginTop: 4 }}>Entrega en: {order.address}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background },
  card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg },
  stepIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  rewardBadge: {
    marginTop: spacing.sm,
    backgroundColor: "rgba(147,51,234,0.15)",
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
});

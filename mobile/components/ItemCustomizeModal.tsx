import { useEffect, useRef, useState } from "react";
import { Alert, Animated, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { MenuItem, Restaurant } from "@enbio/shared";
import { formatCOP } from "@enbio/shared";
import { colors, fonts, radius, spacing, typography } from "@/lib/theme";
import { Button } from "@/components/ui";
import { useCart, type ItemCustomization } from "@/lib/cart";

export function ItemCustomizeModal({
  restaurant,
  item,
  visible,
  onClose,
}: {
  restaurant: Restaurant;
  item: MenuItem;
  visible: boolean;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [removed, setRemoved] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState(1);
  const translateY = useRef(new Animated.Value(420)).current;

  useEffect(() => {
    if (visible) {
      setRemoved([]);
      setExtras([]);
      setNotes("");
      setQuantity(1);
      Animated.spring(translateY, { toValue: 0, useNativeDriver: true, damping: 22, stiffness: 220 }).start();
    }
  }, [visible, translateY]);

  function handleClose() {
    Animated.timing(translateY, { toValue: 420, duration: 200, useNativeDriver: true }).start(() => onClose());
  }

  const selectedExtras = (item.extras ?? []).filter((e) => extras.includes(e.name));
  const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const unitPrice = item.price + extrasTotal;
  const total = unitPrice * quantity;

  function toggleRemoved(name: string) {
    setRemoved((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  }

  function toggleExtra(name: string) {
    setExtras((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  }

  async function handleConfirm() {
    const customization: ItemCustomization = {
      removedIngredients: removed.length ? removed : undefined,
      selectedExtras: selectedExtras.length ? selectedExtras : undefined,
      notes: notes.trim() || undefined,
    };
    const { switchedRestaurant } = await addItem(restaurant, item, customization, quantity);
    handleClose();
    if (switchedRestaurant) {
      Alert.alert("Carrito reiniciado", `Tenías productos de otro restaurante — se cambió tu carrito a ${restaurant.name}.`);
    }
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <View style={{ flex: 1 }}>
        <Pressable style={StyleSheet.absoluteFill} onPress={handleClose}>
          <View style={styles.backdrop} />
        </Pressable>

        <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
          <View style={styles.header}>
            <Text style={styles.headerEmoji}>{item.image}</Text>
            <View style={{ flex: 1, marginLeft: spacing.sm }}>
              <View style={{ flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between" }}>
                <Text style={styles.name}>{item.name}</Text>
                <Pressable onPress={handleClose} style={styles.closeBtn} hitSlop={8}>
                  <Feather name="x" size={15} color={colors.muted} />
                </Pressable>
              </View>
              <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
              <Text style={styles.price}>{formatCOP(item.price)}</Text>
            </View>
          </View>

          <ScrollView style={{ maxHeight: 320 }} contentContainerStyle={{ padding: spacing.lg }}>
            {Boolean(item.removableIngredients?.length) && (
              <View style={{ marginBottom: spacing.lg }}>
                <Text style={styles.sectionTitle}>Personaliza tu plato</Text>
                <Text style={styles.sectionSub}>¿Alergias o simplemente no te gusta? Quita lo que no quieras.</Text>
                <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
                  {item.removableIngredients!.map((ing) => {
                    const active = removed.includes(ing);
                    return (
                      <Pressable key={ing} onPress={() => toggleRemoved(ing)} style={[styles.option, active && styles.optionRemoved]}>
                        <Text style={[styles.optionText, active && styles.optionTextRemoved]}>{ing}</Text>
                        <Feather name={active ? "check-square" : "square"} size={17} color={active ? colors.danger : colors.muted} />
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}

            {Boolean(item.extras?.length) && (
              <View>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <Feather name="star" size={13} color={colors.brandLight} />
                  <Text style={styles.sectionTitle}>Adicionales</Text>
                </View>
                <View style={{ marginTop: spacing.sm, gap: spacing.xs }}>
                  {item.extras!.map((extra) => {
                    const active = extras.includes(extra.name);
                    return (
                      <Pressable key={extra.name} onPress={() => toggleExtra(extra.name)} style={[styles.option, active && styles.optionExtra]}>
                        <Text style={styles.optionText}>{extra.name}</Text>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                          <Text style={styles.optionPrice}>+{formatCOP(extra.price)}</Text>
                          <Feather name={active ? "check-square" : "square"} size={17} color={active ? colors.brand : colors.muted} />
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}

            <View style={{ marginTop: spacing.lg }}>
              <Text style={styles.sectionTitle}>Instrucciones especiales</Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="Ej: soy alérgico al maní, sin picante, término medio..."
                placeholderTextColor={colors.muted}
                multiline
                maxLength={200}
                style={styles.notesInput}
              />
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <Text style={{ color: colors.muted, fontSize: 13 }}>Cantidad</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
                <Pressable onPress={() => setQuantity((q) => Math.max(1, q - 1))} style={styles.qtyBtn}>
                  <Feather name="minus" size={14} color={colors.foreground} />
                </Pressable>
                <Text style={{ width: 20, textAlign: "center", color: colors.foreground }}>{quantity}</Text>
                <Pressable onPress={() => setQuantity((q) => q + 1)} style={styles.qtyBtn}>
                  <Feather name="plus" size={14} color={colors.foreground} />
                </Pressable>
              </View>
            </View>
            <View style={{ marginTop: spacing.md }}>
              <Button title={`Agregar — ${formatCOP(total)}`} variant="glow" onPress={handleConfirm} />
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(12,8,18,0.55)" },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: "88%",
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    overflow: "hidden",
  },
  header: { flexDirection: "row", padding: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerEmoji: { fontSize: 30 },
  name: { ...typography.h3, color: colors.foreground, flex: 1, paddingRight: spacing.sm },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  desc: { color: colors.muted, fontSize: 12, marginTop: 2 },
  price: { color: colors.brandLight, fontFamily: fonts.bold, fontSize: 14, marginTop: 4 },
  sectionTitle: { color: colors.foreground, fontFamily: fonts.bold, fontSize: 14 },
  sectionSub: { color: colors.muted, fontSize: 12, marginTop: 2 },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 11,
  },
  optionRemoved: { backgroundColor: "rgba(220,38,38,0.08)", borderColor: "rgba(220,38,38,0.3)" },
  optionExtra: { backgroundColor: "rgba(138,61,240,0.1)", borderColor: "rgba(138,61,240,0.3)" },
  optionText: { color: colors.foreground, fontSize: 14 },
  optionTextRemoved: { color: colors.danger, textDecorationLine: "line-through" },
  optionPrice: { color: colors.muted, fontSize: 12 },
  notesInput: {
    marginTop: spacing.sm,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    color: colors.foreground,
    fontSize: 13,
    minHeight: 60,
    textAlignVertical: "top",
  },
  footer: { borderTopWidth: 1, borderTopColor: colors.border, padding: spacing.lg },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: "center",
    justifyContent: "center",
  },
});

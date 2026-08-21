import { Tabs } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { useCart } from "@/lib/cart";
import { colors, fonts } from "@/lib/theme";

export default function TabsLayout() {
  const { itemCount } = useCart();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, height: 62, paddingTop: 6 },
        tabBarActiveTintColor: colors.brandLight,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 11, fontFamily: fonts.semibold },
        tabBarBadgeStyle: { backgroundColor: colors.accent, fontFamily: fonts.bold },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Restaurantes",
          tabBarIcon: ({ color, size }) => <Feather name="grid" size={size ?? 20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="domiciliarios"
        options={{
          title: "Domiciliarios",
          tabBarIcon: ({ color, size }) => <Feather name="navigation" size={size ?? 20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="aliados"
        options={{
          title: "Aliados",
          tabBarIcon: ({ color, size }) => <Feather name="shopping-bag" size={size ?? 20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="carrito"
        options={{
          title: "Carrito",
          tabBarBadge: itemCount > 0 ? itemCount : undefined,
          tabBarIcon: ({ color, size }) => <Feather name="shopping-cart" size={size ?? 20} color={color} />,
        }}
      />
    </Tabs>
  );
}

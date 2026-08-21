/**
 * Mismos tokens de color que la web (src/app/globals.css) para que la
 * marca se vea igual en ambas plataformas. Si cambia la paleta de marca,
 * este es el único archivo que hay que tocar del lado móvil.
 *
 * Fondo claro (estilo Rappi/UberEats): un fondo oscuro saturado cansa la
 * vista en una app de comida y hace que las fotos de platos se vean menos
 * apetitosas — el morado queda como acento (botones, estados activos,
 * precios), no como el color dominante de la pantalla.
 */
export const colors = {
  background: "#fbf9fe",
  surface: "#ffffff",
  surfaceAlt: "#f3eefa",
  foreground: "#1b1130",
  muted: "#6e6482",
  muted2: "#a79cbe",
  brand: "#8a3df0",
  brandLight: "#7c3aed",
  brandDark: "#4c1d95",
  accent: "#c026d3",
  success: "#16a34a",
  warning: "#d97706",
  danger: "#dc2626",
  border: "#eae3f5",
  borderStrong: "#d9cbef",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  pill: 999,
};

export const fonts = {
  regular: "PlusJakartaSans_400Regular",
  medium: "PlusJakartaSans_500Medium",
  semibold: "PlusJakartaSans_600SemiBold",
  bold: "PlusJakartaSans_700Bold",
  extrabold: "PlusJakartaSans_800ExtraBold",
};

export const typography = {
  h1: { fontSize: 28, fontFamily: fonts.extrabold, letterSpacing: -0.4 },
  h2: { fontSize: 20, fontFamily: fonts.bold, letterSpacing: -0.2 },
  h3: { fontSize: 16, fontFamily: fonts.bold },
  body: { fontSize: 15, fontFamily: fonts.regular },
  label: { fontSize: 11, fontFamily: fonts.semibold, letterSpacing: 0.4 },
};

export const shadow = {
  sm: { shadowColor: "#1e0f3c", shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  md: { shadowColor: "#1e0f3c", shadowOpacity: 0.14, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 5 },
  glow: { shadowColor: colors.brand, shadowOpacity: 0.35, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 5 },
};

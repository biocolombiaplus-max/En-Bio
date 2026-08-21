/**
 * Mismos tokens de color que la web (src/app/globals.css) para que la
 * marca se vea igual en ambas plataformas. Si cambia la paleta de marca,
 * este es el único archivo que hay que tocar del lado móvil.
 */
export const colors = {
  background: "#0c0812",
  surface: "#17101f",
  surfaceAlt: "#1f1729",
  foreground: "#f6f3fb",
  muted: "#9c8fb2",
  muted2: "#6d6284",
  brand: "#8a3df0",
  brandLight: "#bb92fb",
  brandDark: "#4a1f8f",
  accent: "#e766d4",
  success: "#34d399",
  warning: "#f5b942",
  danger: "#f2685f",
  border: "#241a30",
  borderStrong: "#362647",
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
  sm: { shadowColor: "#040208", shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 3 },
  md: { shadowColor: "#040208", shadowOpacity: 0.5, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 8 },
  glow: { shadowColor: colors.brand, shadowOpacity: 0.5, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 6 },
};

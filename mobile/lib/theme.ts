/**
 * Mismos tokens de color que la web (src/app/globals.css) para que la
 * marca se vea igual en ambas plataformas. Si cambia la paleta de marca,
 * este es el único archivo que hay que tocar del lado móvil.
 */
export const colors = {
  background: "#0b0616",
  surface: "#150c2a",
  surfaceAlt: "#1c1136",
  foreground: "#f4f1fb",
  muted: "#b3a6d6",
  brand: "#9333ea",
  brandLight: "#c084fc",
  brandDark: "#4c1d95",
  accent: "#e879f9",
  success: "#34d399",
  warning: "#fbbf24",
  danger: "#f87171",
  border: "#2c1c4d",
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
  lg: 16,
  pill: 999,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: "800" as const },
  h2: { fontSize: 20, fontWeight: "700" as const },
  h3: { fontSize: 16, fontWeight: "700" as const },
  body: { fontSize: 15, fontWeight: "400" as const },
  small: { fontSize: 13, fontWeight: "400" as const },
  label: { fontSize: 11, fontWeight: "600" as const, letterSpacing: 0.4 },
};

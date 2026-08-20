import { type Coordinates, type ZoneName, ZONE_CENTROIDS } from "./zones";

const EARTH_RADIUS_KM = 6371;

/** Distancia en línea recta (haversine) entre dos coordenadas, en km. */
export function haversineKm(a: Coordinates, b: Coordinates): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Factor de corrección entre distancia en línea recta y distancia real de
 * ruta en moto (calles, sentidos, tráfico). 1.35 es un estimado razonable
 * para ciudades con trazado irregular como Cúcuta — ajústalo cuando haya
 * datos reales de un proveedor de rutas (Google Distance Matrix, Mapbox,
 * OSRM con el grafo vial de la ciudad).
 */
export const ROUTE_FACTOR = 1.35;

/** Distancia estimada "de moto" entre dos coordenadas, en km. */
export function distanceKm(a: Coordinates, b: Coordinates): number {
  return haversineKm(a, b) * ROUTE_FACTOR;
}

/**
 * Distancia estimada "de moto" entre dos zonas de cobertura, usando sus
 * centroides. Úsalo solo como aproximación mientras no haya la coordenada
 * real del cliente o del restaurante — en ese caso, usa `distanceKm()`
 * directamente con las coordenadas reales.
 */
export function distanceBetweenZonesKm(zoneA: ZoneName, zoneB: ZoneName): number {
  if (zoneA === zoneB) return 1.2; // promedio dentro de la misma zona
  return distanceKm(ZONE_CENTROIDS[zoneA], ZONE_CENTROIDS[zoneB]);
}

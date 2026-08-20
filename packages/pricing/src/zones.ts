/**
 * Zona de cobertura en el área metropolitana de Cúcuta.
 *
 * Los centroides de `ZONE_CENTROIDS` son ESTIMADOS a partir del trazado
 * general de la ciudad (Centro como eje, barrios distribuidos alrededor),
 * no coordenadas verificadas por GPS. Sirven para modelar tarifas por
 * distancia mientras no hay geocodificación real de clientes y
 * restaurantes. Antes de operar con dinero real, reemplaza este archivo
 * por centroides calibrados (o, mejor aún, deja de usar centroides de zona
 * y pasa la coordenada real del cliente/restaurante a `distanceKm()` — el
 * motor de tarifas no cambia, solo el origen del dato).
 */

export type ZoneName =
  | "Centro"
  | "Caobos"
  | "La Riviera"
  | "Quinta Oriental"
  | "San Mateo"
  | "El Contento"
  | "Ceiba"
  | "Atalaya"
  | "Comuneros"
  | "Torcoroma";

export const ZONES: ZoneName[] = [
  "Centro",
  "Caobos",
  "La Riviera",
  "Quinta Oriental",
  "San Mateo",
  "El Contento",
  "Ceiba",
  "Atalaya",
  "Comuneros",
  "Torcoroma",
];

export type Coordinates = { lat: number; lng: number };

// Punto de referencia: Centro de Cúcuta.
const CITY_CENTER: Coordinates = { lat: 7.8891, lng: -72.5079 };

// Desplazamiento estimado de cada zona respecto al Centro, en kilómetros
// (este → positivo, norte → positivo). Ver nota de cabecera.
const ZONE_OFFSET_KM: Record<ZoneName, { east: number; north: number }> = {
  Centro: { east: 0, north: 0 },
  Caobos: { east: 1.5, north: 3.0 },
  "La Riviera": { east: 3.5, north: 1.0 },
  "Quinta Oriental": { east: 4.5, north: -1.0 },
  "San Mateo": { east: -3.0, north: 0.5 },
  "El Contento": { east: -1.0, north: -3.5 },
  Ceiba: { east: 2.0, north: -2.5 },
  Atalaya: { east: -2.5, north: -4.5 },
  Comuneros: { east: 0.5, north: -5.5 },
  Torcoroma: { east: 1.0, north: 5.0 },
};

const KM_PER_DEGREE_LAT = 111.0;
const KM_PER_DEGREE_LNG = 111.0 * Math.cos((CITY_CENTER.lat * Math.PI) / 180);

export const ZONE_CENTROIDS: Record<ZoneName, Coordinates> = Object.fromEntries(
  ZONES.map((zone) => {
    const offset = ZONE_OFFSET_KM[zone];
    return [
      zone,
      {
        lat: CITY_CENTER.lat + offset.north / KM_PER_DEGREE_LAT,
        lng: CITY_CENTER.lng + offset.east / KM_PER_DEGREE_LNG,
      },
    ];
  })
) as Record<ZoneName, Coordinates>;

export function isZoneName(value: string): value is ZoneName {
  return (ZONES as string[]).includes(value);
}

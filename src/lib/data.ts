// Los datos semilla (restaurantes, cartas, zonas) viven en @enbio/shared
// (usados también por la app móvil). Este archivo se mantiene como
// reexportación para no tener que tocar los `import ... from "@/lib/data"`
// ya existentes en el resto de la app.
export * from "@enbio/shared";

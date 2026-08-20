const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, "..");

const config = getDefaultConfig(projectRoot);

// Este proyecto vive dentro de un monorepo (npm workspaces) junto a
// packages/pricing y packages/shared. Metro por defecto solo mira dentro
// de mobile/, así que hay que decirle explícitamente dónde más buscar
// código fuente y node_modules — si se agrega un nuevo paquete en
// packages/, no hace falta tocar este archivo.
config.watchFolders = [monorepoRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(monorepoRoot, "node_modules"),
];
config.resolver.disableHierarchicalLookup = false;

module.exports = config;

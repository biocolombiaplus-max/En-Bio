import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// os.tmpdir() en vez de process.cwd() porque en hosting serverless (Vercel,
// etc.) el directorio del proyecto es de solo lectura — /tmp es el único
// lugar donde un servidor Next.js puede escribir en ese entorno. En local
// sigue siendo el equivalente a una carpeta temporal del sistema, así que
// el comportamiento en desarrollo no cambia en la práctica.
const DATA_DIR = path.join(os.tmpdir(), "enbio-data");

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readJson<T>(fileName: string, fallback: T): T {
  ensureDir();
  const filePath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2));
    return fallback;
  }
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson<T>(fileName: string, data: T): void {
  ensureDir();
  const filePath = path.join(DATA_DIR, fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

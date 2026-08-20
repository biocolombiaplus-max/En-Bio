import "server-only";
import { readJson, writeJson } from "./jsonStore";
import { DRIVERS } from "./data";
import type { Driver } from "./types";

const FILE = "drivers.json";

function loadDrivers(): Driver[] {
  return readJson<Driver[]>(FILE, DRIVERS);
}

function saveDrivers(drivers: Driver[]) {
  writeJson(FILE, drivers);
}

export function listDrivers(): Driver[] {
  return loadDrivers();
}

export function getDriver(id: string): Driver | undefined {
  return loadDrivers().find((d) => d.id === id);
}

export function updateDriverStatus(id: string, status: Driver["status"]): Driver | undefined {
  const drivers = loadDrivers();
  const driver = drivers.find((d) => d.id === id);
  if (!driver) return undefined;
  driver.status = status;
  saveDrivers(drivers);
  return driver;
}

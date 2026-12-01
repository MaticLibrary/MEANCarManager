import { createContext } from "react";
import type { FuelEntry, NewFuelEntry } from "../data/fuelData";

export type FuelDataContextValue = {
    entries: FuelEntry[];
    storageAvailable: boolean;
    storageError: string;
    addEntry: (entry: NewFuelEntry) => boolean;
    removeEntry: (id: string) => boolean;
};

export const FuelDataContext = createContext<FuelDataContextValue | null>(null);

export function getLatestOdometer(entries: FuelEntry[], fallback: number) {
    for (let index = entries.length - 1; index >= 0; index -= 1) {
        const entry = entries[index];
        if (entry.typ === "korekta_przebiegu") {
            return entry.przebieg_km;
        }
        if (entry.typ === "tankowanie" && typeof entry.przebieg_km === "number") {
            return entry.przebieg_km;
        }
    }
    return fallback;
}

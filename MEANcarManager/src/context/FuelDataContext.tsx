import { useState, type ReactNode } from "react";
import { initialFuelEntries, type FuelEntry, type NewFuelEntry } from "../data/fuelData";
import { FuelDataContext } from "./FuelDataStore";

const STORAGE_KEY = "meanCarManager.fuelEntries.v1";

type LoadedFuelEntries = {
    entries: FuelEntry[];
    error: string;
};

function isFuelEntry(value: unknown): value is FuelEntry {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const entry = value as Record<string, unknown>;
    if (typeof entry.id !== "string" || typeof entry.data !== "string") {
        return false;
    }

    if (entry.typ === "tankowanie") {
        return (
            typeof entry.kwota_zl === "number" &&
            (entry.km === null || typeof entry.km === "number") &&
            typeof entry.cena_za_litr === "number" &&
            typeof entry.litry === "number" &&
            (entry.przebieg_km === undefined ||
                entry.przebieg_km === null ||
                (typeof entry.przebieg_km === "number" && Number.isFinite(entry.przebieg_km)))
        );
    }

    if (entry.typ === "olej") {
        return typeof entry.produkt === "string" && typeof entry.ilosc_ml === "number";
    }

    return (
        entry.typ === "korekta_przebiegu" &&
        typeof entry.przebieg_km === "number" &&
        Number.isFinite(entry.przebieg_km) &&
        (entry.notatka === undefined || typeof entry.notatka === "string")
    );
}

function loadFuelEntries(): LoadedFuelEntries {
    try {
        const storedEntries = localStorage.getItem(STORAGE_KEY);
        if (storedEntries === null) {
            return { entries: initialFuelEntries, error: "" };
        }

        const parsedEntries: unknown = JSON.parse(storedEntries);
        if (!Array.isArray(parsedEntries) || !parsedEntries.every(isFuelEntry)) {
            throw new Error("Zapisane dane mają nieprawidłowy format.");
        }
        return { entries: parsedEntries, error: "" };
    } catch (error) {
        return {
            entries: initialFuelEntries,
            error: error instanceof Error
                ? `Nie udało się odczytać danych lokalnych: ${error.message}`
                : "Nie udało się odczytać danych lokalnych.",
        };
    }
}

export function FuelDataProvider({ children }: { children: ReactNode }) {
    const [loadedData] = useState(loadFuelEntries);
    const [entries, setEntries] = useState<FuelEntry[]>(loadedData.entries);
    const [storageAvailable, setStorageAvailable] = useState(!loadedData.error);
    const [storageError, setStorageError] = useState(loadedData.error);

    function saveEntries(updatedEntries: FuelEntry[]) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
            setEntries(updatedEntries);
            setStorageError("");
            return true;
        } catch (error) {
            setStorageError(
                error instanceof Error
                    ? `Nie udało się zapisać danych lokalnych: ${error.message}`
                    : "Nie udało się zapisać danych lokalnych.",
            );
            setStorageAvailable(false);
            return false;
        }
    }

    function addEntry(entry: NewFuelEntry) {
        if (!storageAvailable) {
            return false;
        }
        return saveEntries([...entries, { ...entry, id: crypto.randomUUID() }]);
    }

    function removeEntry(id: string) {
        if (!storageAvailable) {
            return false;
        }
        return saveEntries(entries.filter((entry) => entry.id !== id));
    }

    return (
        <FuelDataContext.Provider
            value={{
                entries,
                storageAvailable,
                storageError,
                addEntry,
                removeEntry,
            }}
        >
            {children}
        </FuelDataContext.Provider>
    );
}

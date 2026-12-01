import { useContext } from "react";
import { FuelDataContext } from "./FuelDataStore";

export function useFuelData() {
    const context = useContext(FuelDataContext);
    if (context === null) {
        throw new Error("useFuelData must be used within FuelDataProvider.");
    }
    return context;
}

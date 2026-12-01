import { useState, type FormEvent } from "react";
import { useFuelData } from "../context/useFuelData";
import type { FuelEntry, NewFuelEntry } from "../data/fuelData";

function formatNumber(value: number) {
    return value.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatDate(value: string) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) {
        return value;
    }

    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    return new Intl.DateTimeFormat("pl-PL", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
}

function FuelTable() {
    const { entries, storageAvailable, storageError, addEntry, removeEntry } = useFuelData();
    const [formError, setFormError] = useState("");
    const [message, setMessage] = useState("");

    function addFuelEntry(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setMessage("");
        setFormError("");

        const formData = new FormData(event.currentTarget);
        const data = String(formData.get("data") ?? "");
        const kwota = Number(formData.get("kwota_zl"));
        const cena = Number(formData.get("cena_za_litr"));
        const litry = Number(formData.get("litry"));
        const kmValue = String(formData.get("km") ?? "");
        const km = kmValue === "" ? null : Number(kmValue);
        const odometerValue = String(formData.get("przebieg_km") ?? "");
        const przebieg = odometerValue === "" ? null : Number(odometerValue);

        if (
            !data ||
            !Number.isFinite(kwota) || kwota <= 0 ||
            !Number.isFinite(cena) || cena <= 0 ||
            !Number.isFinite(litry) || litry <= 0 || litry > 65 ||
            (km !== null && (!Number.isFinite(km) || km < 0)) ||
            (przebieg !== null && (!Number.isFinite(przebieg) || przebieg < 0))
        ) {
            setFormError("Sprawdź dane tankowania — litry muszą wynosić maksymalnie 65, a przebiegi nie mogą być ujemne.");
            return;
        }

        const newEntry: NewFuelEntry = {
            typ: "tankowanie",
            data,
            kwota_zl: kwota,
            km,
            cena_za_litr: cena,
            litry,
            przebieg_km: przebieg,
        };
        if (addEntry(newEntry)) {
            setMessage("Tankowanie zostało zapisane lokalnie.");
            event.currentTarget.reset();
        }
    }

    function addOdometerCorrection(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setMessage("");
        setFormError("");

        const formData = new FormData(event.currentTarget);
        const data = String(formData.get("correction-date") ?? "");
        const przebieg = Number(formData.get("correction-odometer"));
        const notatka = String(formData.get("notatka") ?? "").trim();

        if (!data || !Number.isFinite(przebieg) || przebieg < 0) {
            setFormError("Podaj datę i prawidłowy, nieujemny stan licznika.");
            return;
        }

        const correction: NewFuelEntry = {
            typ: "korekta_przebiegu",
            data,
            przebieg_km: przebieg,
            ...(notatka ? { notatka } : {}),
        };
        if (addEntry(correction)) {
            setMessage("Korekta przebiegu została zapisana.");
            event.currentTarget.reset();
        }
    }

    function deleteEntry(entry: FuelEntry) {
        const entryName = entry.typ === "tankowanie"
            ? "tankowanie"
            : entry.typ === "olej"
                ? `wpis serwisowy: olej ${entry.produkt}`
                : "korektę przebiegu";

        if (!window.confirm(`Czy na pewno usunąć ${entryName} z dnia ${formatDate(entry.data)}?`)) {
            return;
        }

        setMessage("");
        if (removeEntry(entry.id)) {
            setMessage("Wpis został usunięty.");
        }
    }

    const newestFirst = [...entries].reverse();

    return (
        <section className="panel fuel-panel" id="fuel" aria-labelledby="fuel-title">
            <div className="panel-heading">
                <div>
                    <p className="eyebrow">Historia</p>
                    <h2 id="fuel-title">Tankowania i serwis</h2>
                </div>
                <span className="entry-count">{entries.length} wpisów</span>
            </div>

            <form className="fuel-form" onSubmit={addFuelEntry}>
                <h3>Dodaj tankowanie</h3>
                <p className="form-description">Maksymalna pojemność baku: 65 litrów.</p>
                <div className="fuel-form-grid">
                    <label>
                        Data
                        <input name="data" type="date" required disabled={!storageAvailable} />
                    </label>
                    <label>
                        Kwota (zł)
                        <input name="kwota_zl" type="number" min="0.01" step="0.01" required disabled={!storageAvailable} />
                    </label>
                    <label>
                        Cena za litr (zł)
                        <input name="cena_za_litr" type="number" min="0.01" step="0.01" required disabled={!storageAvailable} />
                    </label>
                    <label>
                        Litry
                        <input name="litry" type="number" min="0.01" max="65" step="0.01" required disabled={!storageAvailable} />
                    </label>
                    <label>
                        Km od poprzedniego tankowania
                        <input name="km" type="number" min="0" step="0.1" placeholder="Opcjonalnie" disabled={!storageAvailable} />
                    </label>
                    <label>
                        Stan licznika (km)
                        <input name="przebieg_km" type="number" min="0" step="1" placeholder="Opcjonalnie" disabled={!storageAvailable} />
                    </label>
                    <button type="submit" disabled={!storageAvailable}>Zapisz tankowanie</button>
                </div>
            </form>

            <form className="fuel-form correction-form" onSubmit={addOdometerCorrection}>
                <h3>Korekta stanu licznika</h3>
                <p className="form-description">Dodaj odczyt licznika osobno, np. jeśli pominięto tankowanie.</p>
                <div className="fuel-form-grid correction-form-grid">
                    <label>
                        Data odczytu
                        <input name="correction-date" type="date" required disabled={!storageAvailable} />
                    </label>
                    <label>
                        Stan licznika (km)
                        <input name="correction-odometer" type="number" min="0" step="1" required disabled={!storageAvailable} />
                    </label>
                    <label>
                        Notatka
                        <input name="notatka" type="text" placeholder="Opcjonalnie" disabled={!storageAvailable} />
                    </label>
                    <button type="submit" disabled={!storageAvailable}>Zapisz korektę</button>
                </div>
            </form>

            {storageError && <p className="storage-message error-message" role="alert">{storageError}</p>}
            {formError && <p className="storage-message error-message" role="alert">{formError}</p>}
            {message && <p className="storage-message success-message" role="status">{message}</p>}

            <div className="fuel-table-scroll">
                <table className="fuel-table">
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Wpis</th>
                            <th>Km od tankowania</th>
                            <th>Stan licznika</th>
                            <th>Ilość</th>
                            <th>Cena/l</th>
                            <th>Kwota</th>
                            <th aria-label="Akcje" />
                        </tr>
                    </thead>
                    <tbody>
                        {newestFirst.length === 0 ? (
                            <tr><td className="no-records" colSpan={8}>Brak zapisanych wpisów.</td></tr>
                        ) : newestFirst.map((entry) => (
                            <tr key={entry.id}>
                                <td>{formatDate(entry.data)}</td>
                                {entry.typ === "tankowanie" ? (
                                    <>
                                        <td>Tankowanie</td>
                                        <td>{entry.km === null ? "—" : `${formatNumber(entry.km)} km`}</td>
                                        <td>{typeof entry.przebieg_km === "number" ? `${formatNumber(entry.przebieg_km)} km` : "—"}</td>
                                        <td>{formatNumber(entry.litry)} l</td>
                                        <td>{formatNumber(entry.cena_za_litr)} zł</td>
                                        <td>{formatNumber(entry.kwota_zl)} zł</td>
                                    </>
                                ) : entry.typ === "olej" ? (
                                    <>
                                        <td>Olej {entry.produkt}</td>
                                        <td>—</td>
                                        <td>—</td>
                                        <td>{entry.ilosc_ml} ml</td>
                                        <td>—</td>
                                        <td>—</td>
                                    </>
                                ) : (
                                    <>
                                        <td>Korekta przebiegu{entry.notatka ? ` — ${entry.notatka}` : ""}</td>
                                        <td>—</td>
                                        <td>{formatNumber(entry.przebieg_km)} km</td>
                                        <td>—</td>
                                        <td>—</td>
                                        <td>—</td>
                                    </>
                                )}
                                <td>
                                    <button
                                        className="delete-entry-button"
                                        type="button"
                                        aria-label={`Usuń ${entry.typ === "tankowanie" ? "tankowanie" : entry.typ === "olej" ? `wpis oleju ${entry.produkt}` : "korektę przebiegu"} z ${formatDate(entry.data)}`}
                                        disabled={!storageAvailable}
                                        onClick={() => deleteEntry(entry)}
                                    >
                                        Usuń
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="storage-note">Dane są przechowywane lokalnie w tej przeglądarce.</p>
        </section>
    );
}

export default FuelTable;
export type FuelEntry =
    | {
        id: string;
        typ: "tankowanie";
        data: string;
        kwota_zl: number;
        km: number | null;
        cena_za_litr: number;
        litry: number;
        przebieg_km?: number | null;
    }
    | {
        id: string;
        typ: "olej";
        data: string;
        produkt: string;
        ilosc_ml: number;
    }
    | {
        id: string;
        typ: "korekta_przebiegu";
        data: string;
        przebieg_km: number;
        notatka?: string;
    };

type WithoutId<T> = T extends { id: string } ? Omit<T, "id"> : never;
export type NewFuelEntry = WithoutId<FuelEntry>;

const initialEntries: NewFuelEntry[] = [
    { typ: "tankowanie", data: "6 września", kwota_zl: 278.00, km: null, cena_za_litr: 5.85, litry: 47.52 },
    { typ: "tankowanie", data: "29 września", kwota_zl: 283.04, km: 777.4, cena_za_litr: 5.95, litry: 47.57 },
    { typ: "tankowanie", data: "18 października", kwota_zl: 296.49, km: 735.0, cena_za_litr: 5.95, litry: 49.83 },
    { typ: "tankowanie", data: "31 października", kwota_zl: 260.29, km: 776.4, cena_za_litr: 6.09, litry: 42.74 },
    { typ: "tankowanie", data: "19 listopada", kwota_zl: 314.63, km: 680.5, cena_za_litr: 6.26, litry: 50.26 },
    { typ: "tankowanie", data: "5 grudnia", kwota_zl: 304.58, km: 775.0, cena_za_litr: 6.36, litry: 47.89 },
    { typ: "tankowanie", data: "23 grudnia", kwota_zl: 250.06, km: 801.9, cena_za_litr: 6.09, litry: 41.06 },
    { typ: "tankowanie", data: "10 stycznia", kwota_zl: 50.36, km: 680.4, cena_za_litr: 5.99, litry: 8.41 },
    { typ: "tankowanie", data: "13 stycznia", kwota_zl: 289.79, km: 149.9, cena_za_litr: 5.89, litry: 49.20 },
    { typ: "olej", data: "17 stycznia", produkt: "5W30", ilosc_ml: 600 },
    { typ: "tankowanie", data: "31 stycznia", kwota_zl: 276.12, km: 772.9, cena_za_litr: 5.85, litry: 47.20 },
    { typ: "tankowanie", data: "26 lutego", kwota_zl: 286.80, km: 756.8, cena_za_litr: 5.99, litry: 47.88 },
    { typ: "tankowanie", data: "12 marca", kwota_zl: 300.34, km: 757.4, cena_za_litr: 7.59, litry: 39.57 },
    { typ: "tankowanie", data: "28 marca", kwota_zl: 230.00, km: 369.3, cena_za_litr: 8.84, litry: 26.02 },
    { typ: "tankowanie", data: "5 kwietnia", kwota_zl: 200.00, km: 412.1, cena_za_litr: 7.87, litry: 25.41 },
    { typ: "tankowanie", data: "15 kwietnia", kwota_zl: 310.92, km: 477.7, cena_za_litr: 7.41, litry: 41.96 },
    { typ: "tankowanie", data: "2 maja", kwota_zl: 310.10, km: 721.5, cena_za_litr: 7.19, litry: 43.13 },
    { typ: "tankowanie", data: "15 maja", kwota_zl: 314.00, km: 305.7, cena_za_litr: 6.82, litry: 46.09 },
    { typ: "tankowanie", data: "30 maja", kwota_zl: 291.00, km: 727.8, cena_za_litr: 6.19, litry: 47.04 },
    { typ: "tankowanie", data: "13 czerwca", kwota_zl: 303.74, km: 767.4, cena_za_litr: 6.29, litry: 49.07 },
    { typ: "tankowanie", data: "26 czerwca", kwota_zl: 299.33, km: 729.1, cena_za_litr: 6.12, litry: 48.91 },
    { typ: "tankowanie", data: "27 lipca", kwota_zl: 250.00, km: 704.4, cena_za_litr: 7.99, litry: 31.29 },
    { typ: "tankowanie", data: "8 sierpnia", kwota_zl: 100.03, km: 486.8, cena_za_litr: 7.99, litry: 12.53 },
    { typ: "tankowanie", data: "15 września", kwota_zl: 426.00, km: 209.3, cena_za_litr: 8.81, litry: 48.44 },
    { typ: "tankowanie", data: "5 października", kwota_zl: 380.05, km: 739.4, cena_za_litr: 7.88, litry: 48.23 },
    { typ: "tankowanie", data: "17 października", kwota_zl: 357.02, km: 677.7, cena_za_litr: 7.79, litry: 45.83 },
    { typ: "tankowanie", data: "31 października", kwota_zl: 396.22, km: 753.0, cena_za_litr: 7.99, litry: 49.59 },
    { typ: "tankowanie", data: "14 listopada", kwota_zl: 370.76, km: 776.5, cena_za_litr: 7.39, litry: 50.17 },
    { typ: "tankowanie", data: "27 listopada", kwota_zl: 347.14, km: 782.0, cena_za_litr: 7.07, litry: 49.10 },
];

export const initialFuelEntries: FuelEntry[] = initialEntries.map((entry, index) => ({
    ...entry,
    id: `initial-${index + 1}`,
}));

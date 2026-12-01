import { CalendarDays, Fuel, Gauge, Zap } from "lucide-react";
import { user } from "../data/userData";
import FuelTable from "../components/FuelTable";
import StatCard from "../components/StatCard";
import { getLatestOdometer } from "../context/FuelDataStore";
import { useFuelData } from "../context/useFuelData";

function Dashboard() {
    const { entries } = useFuelData();
    const currentOdometer = getLatestOdometer(entries, user.carMilage);

    return (
        <div className="dashboard" id="overview">
            <section className="welcome-section">
                <div>
                    <p className="eyebrow">Twój garaż</p>
                    <h2>Witaj, {user.name}</h2>
                    <p className="welcome-copy">Najważniejsze informacje o Twoim samochodzie w jednym miejscu.</p>
                </div>
                <span className={`user-status ${user.status === "Online" ? "status-online" : "status-offline"}`}>
                    <span className="status-dot" />
                    {user.status}
                </span>
            </section>

            <section className="vehicle-card panel" id="vehicle" aria-labelledby="vehicle-title">
                <div className="vehicle-card-heading">
                    <div className="vehicle-icon"><span aria-hidden="true">🚘</span></div>
                    <div>
                        <p className="eyebrow">Twój pojazd</p>
                        <h2 id="vehicle-title">{user.carName}</h2>
                        <p className="vehicle-engine">{user.carEngine}</p>
                    </div>
                </div>
                <div className="vehicle-details">
                    <div>
                        <span>Rodzaj paliwa</span>
                        <strong><Fuel size={16} />{user.carPetrol}</strong>
                    </div>
                    <div>
                        <span>Rok produkcji</span>
                        <strong><CalendarDays size={16} />{user.carYear}</strong>
                    </div>
                </div>
            </section>

            <section className="stats-grid" aria-label="Podstawowe dane pojazdu">
                <StatCard
                    label="Przebieg"
                    value={`${currentOdometer.toLocaleString("pl-PL")} km`}
                    icon={<Gauge size={20} />}
                />
                <StatCard
                    label="Moc silnika"
                    value={`${user.carPower} KM`}
                    icon={<Zap size={20} />}
                />
                <StatCard
                    label="Rok produkcji"
                    value={String(user.carYear)}
                    icon={<CalendarDays size={20} />}
                />
                <StatCard
                    label="Paliwo"
                    value={user.carPetrol}
                    icon={<Fuel size={20} />}
                />
            </section>

            <FuelTable />
        </div>
    );
}

export default Dashboard;
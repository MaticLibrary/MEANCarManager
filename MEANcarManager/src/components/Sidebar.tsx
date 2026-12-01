import { CarFront, LayoutDashboard, Wrench } from "lucide-react";

function Sidebar() {
    return (
        <aside className="sidebar">
            <a className="brand" href="#overview" aria-label="CarManager — panel główny">
                <span className="brand-icon"><CarFront size={22} /></span>
                <span>CarManager</span>
            </a>

            <nav className="sidebar-nav" aria-label="Nawigacja główna">
                <a className="nav-link active" href="#overview">
                    <LayoutDashboard size={18} />
                    <span>Panel główny</span>
                </a>
                <a className="nav-link" href="#vehicle">
                    <CarFront size={18} />
                    <span>Mój samochód</span>
                </a>
                <a className="nav-link" href="#fuel">
                    <Wrench size={18} />
                    <span>Tankowania</span>
                </a>
            </nav>

            <p className="sidebar-caption">Twój samochód pod kontrolą</p>
        </aside>
    );
}

export default Sidebar;
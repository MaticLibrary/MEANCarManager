import Dashboard from "./pages/Dashboard";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { FuelDataProvider } from "./context/FuelDataContext";

function App() {
    return (
        <FuelDataProvider>
            <div className="app-shell">
                <Sidebar />
                <main className="main-content">
                    <Header />
                    <Dashboard />
                </main>
            </div>
        </FuelDataProvider>
    );
}

export default App;
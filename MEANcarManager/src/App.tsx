import { user } from "./data/userData";
import Header from "./components/Header";

function App(){
    return(
    <div className="main">
        <Header />

        <div className = "navigation">
            
            <div className="navigationuser">
                <h1>  Witaj w garazu {user.name} </h1>
            </div>

            <div className="naviStatus">
                <h1 className={user.status === "Online" ? "status-online" : "status-offline"}>Status: {user.status}</h1>
            </div>

        </div>

        <div className="container">
            <h1> Witaj w CarManager! </h1>
                <p>Twój osobisty system zarządzania samochodem.</p>
            <br />

                <div className="card">
                        <p> {user.carName}</p><br />
                        <p>Silnik: {user.carEngine}</p>
                        <p>Paliwo: {user.carPetrol}</p>
                        <p>Rok: {user.carYear}</p>
                        <p>Przebieg: {user.carMilage}</p>
                        <p>Moc: {user.carPower} KM</p>
                </div>

        </div>
    

    </div>

        
        
    );
}

export default App;
import { useState } from "react";
import "./App.css";
import FacilityCard from "./components/FacilityCard";
import SearchBar from "./components/SearchBar";

function App() {
  const [city, setCity] = useState("");

  return (
    <>
      <header className="app-header">
        <h1>Storage Finder</h1>
        <SearchBar onSearch={setCity} />
      </header>
      <main>
        <FacilityCard city={city} />
      </main>
    </>
  );
}

export default App;

import { useState, useEffect } from "react";
import CountriesList from "./CountriesList";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(
          "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setCountries(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data: " + error);
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredCountries = normalizedSearch
    ? countries.filter((c) =>
        (c?.name || c?.common || "").toLowerCase().includes(normalizedSearch)
      )
    : countries;

  return (
    <div className="app">
      <div className="searchBarWrapper">
        <input
          type="text"
          className="searchInput"
          placeholder="Search for a country"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search countries"
        />
      </div>
      <CountriesList countries={filteredCountries} />
    </div>
  );
}

export default App;

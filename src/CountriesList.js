import CountryCard from "./CountryCard";
import "./App.css";

function CountriesList({ countries }) {
  return (
    <div className="countriesContainer">
      {countries.map((country) => (
        <CountryCard key={country.name || country.common} country={country} />
      ))}
    </div>
  );
}

export default CountriesList;

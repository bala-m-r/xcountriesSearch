import "./App.css";

function CountryCard({ country }) {
  const name = country.common || country.name;
  const flagSrc = country.png || country.flag;
  return (
    <div className="countryCard">
      <img
        src={flagSrc}
        alt={`Flag of ${name}`}
        className="countryFlag"
      />
      <div className="countryName">{name}</div>
    </div>
  );
}

export default CountryCard;

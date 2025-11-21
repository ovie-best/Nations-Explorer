function Country({ country, onSelectedCountry }) {
  return (
    <li className="country" onClick={() => onSelectedCountry(country.name)}>
      <img src={country.flag} alt={country.name} />

      <div>
        <h3>{country.name}</h3>
        <p>
          <span>Population: </span>
          {country.population}
        </p>
        <p>
          <span>Region: </span>
          {country.region}
        </p>
        <p>
          <span>Capital: </span>
          {country.capital}
        </p>
      </div>
    </li>
  );
}

export default Country;

import { useEffect } from "react";
import { ArrowBackOutline } from "react-ionicons";
import { useKey } from "../hooks/useKey";

function CountryDetails({ onSelectedCountry, selectedCountry, countries }) {
  useKey("Escape", () => onSelectedCountry(null));
  useEffect(
    function () {
      if (!selectedCountry) return;
      document.title = `🌎 Country || ${selectedCountry}`;

      return function () {
        document.title = "Nation-Explorer";
      };
    },
    [selectedCountry]
  );

  return (
    <section className="details">
      <button onClick={() => onSelectedCountry(null)} className="back-btn">
        <ArrowBackOutline
          color={"hsl(0, 0%, 52%)"}
          title={"Back"}
          height="15px"
          width="15px"
        />
        <span>Back</span>
      </button>

      {countries?.map(
        (country) =>
          selectedCountry === country?.name && (
            <SelectedCountry country={country} key={country.name} />
          )
      )}
    </section>
  );
}

function SelectedCountry({ country }) {
  return (
    <div className="selected-country">
      <div className="flag">
        <img src={country.flag} alt={country.name} />
      </div>
      <div className="cd">
        <div className="abt-country">
          <h1>{country.name}</h1>
          <div className="country-info">
            <div>
              <p>
                <span>Native Name: </span> {country.nativeName}
              </p>
              <p>
                <span>Population: </span> {country.population}
              </p>
              <p>
                <span>Region: </span> {country.region}
              </p>
              <p>
                <span>Sub Region: </span> {country.subregion}
              </p>
              <p>
                <span>Capital: </span> {country.capital}
              </p>
            </div>
            <div>
              <p>
                <span>Top Level Domain: </span> {country.topLevelDomain}
              </p>
              <p>
                <span>Currencies: </span>
                {country.currencies.map((cur) => (
                  <span key={cur.name} style={{ fontWeight: 300 }}>
                    {cur.name}
                  </span>
                ))}
              </p>
              <p>
                <span>Languages: </span>
                {country.languages.map((lang) => (
                  <span key={lang.name} style={{ fontWeight: 300 }}>
                    {lang.name}
                  </span>
                ))}
              </p>
            </div>
          </div>
          <div>
            <p className="borders">
              <span>Border Countries: </span>
              <span className="fl">
                {country.borders?.map((bor) => (
                  <span key={bor} className="bor">
                    {bor}
                  </span>
                ))}
              </span>
              {!country.borders && "None"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CountryDetails;

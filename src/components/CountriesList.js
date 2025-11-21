import { useEffect } from "react";
import Country from "./Country";

function CountriesList({
  countries,
  onSelectedCountry,
  filterCountry,
  showAllCountries,
  query,
  error,
  isLoading,
}) {
  useEffect(
    function () {
      if (!filterCountry) return;
      document.title = `🌎 Region || ${filterCountry}`;

      return function () {
        document.title = "Nation-Explorer";
      };
    },
    [filterCountry]
  );

  const filteredCountries = countries.filter(
    (country) => country.region === filterCountry
  );

  const searchedCountry = countries.filter(
    (country) => country.name.toLowerCase() === query.toLowerCase()
  );

  const isCountrySearched = query === "";

  const isCountriesFiltered = filterCountry === "";

  return (
    <>
      {isLoading && <span className="loader">Loading Countries...</span>}
      {!isLoading && !error && (
        <div>
          {!isCountriesFiltered && (
            <div className="num-countires">
              <p>
                <span className="num">{`${filteredCountries.length}`}</span>{" "}
                countries were found in this Region
              </p>
              <button onClick={showAllCountries}>Show all countries</button>
            </div>
          )}

          <ul className="country-list">
            {!isCountrySearched &&
              searchedCountry.map((country) => (
                <Country
                  onSelectedCountry={onSelectedCountry}
                  country={country}
                  key={country.name}
                />
              ))}

            {isCountriesFiltered &&
              countries.map((country) => (
                <Country
                  onSelectedCountry={onSelectedCountry}
                  country={country}
                  key={country.name}
                />
              ))}

            {filteredCountries.map((country) => (
              <Country
                onSelectedCountry={onSelectedCountry}
                country={country}
                key={country.name}
              />
            ))}
          </ul>
        </div>
      )}
      {error && <span className="error">{error}</span>}
    </>
  );
}

export default CountriesList;

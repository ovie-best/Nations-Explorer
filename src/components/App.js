import Header from "./Header";
import SearchBar from "./SearchBar";
import CountriesList from "./CountriesList";
import { useState } from "react";
import CountryDetails from "./CountryDetails";
import FilterBy from "./FilterBy";
import { useCountries } from "../hooks/useCountries";

function App() {
  const [query, setQuery] = useState("");

  const [selectedCountry, setSelectedCountry] = useState(null);
  const [filterCountry, setFilterCountry] = useState("");

  const [toggleThemeIcon, setToggleThemeIcon] = useState(true);

  const { countries, isLoading, error } = useCountries();

  function handleToggleThemeIcon() {
    setToggleThemeIcon((icon) => !icon);
  }

  function darkMode() {
    document.querySelector("body").setAttribute("data-theme", "dark");
  }

  function lightMode() {
    document.querySelector("body").setAttribute("data-theme", "light");
  }

  function handleSelectedCountry(name) {
    setSelectedCountry((selectedCountry) =>
      name === selectedCountry ? null : name
    );
  }

  function handleFilterCountry(e) {
    setFilterCountry(e.target.value);
    setQuery("");
  }

  function showAllCountries() {
    setFilterCountry("");
    setQuery("");
  }

  return (
    <>
      <Header
        toggleThemeIcon={toggleThemeIcon}
        handleToggleThemeIcon={handleToggleThemeIcon}
        darkMode={darkMode}
        lightMode={lightMode}
      />
      {selectedCountry ? (
        <CountryDetails
          onSelectedCountry={handleSelectedCountry}
          selectedCountry={selectedCountry}
          countries={countries}
        />
      ) : (
        <>
          <form className="query">
            <SearchBar query={query} setQuery={setQuery} />
            <FilterBy
              onFilterCountry={handleFilterCountry}
              filterCountry={filterCountry}
            />
          </form>
          <CountriesList
            countries={countries}
            onSelectedCountry={handleSelectedCountry}
            filterCountry={filterCountry}
            showAllCountries={showAllCountries}
            query={query}
            isLoading={isLoading}
            error={error}
          />
        </>
      )}
    </>
  );
}

export default App;

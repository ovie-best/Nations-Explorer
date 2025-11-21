import { useEffect, useRef } from "react";
import { SearchOutline } from "react-ionicons";

function SearchBar({ setQuery, query }) {
  const inputEl = useRef(null);

  function handleSearch(e) {
    e.preventDefault();
    setQuery(e.target.value);
  }

  useEffect(
    function () {
      function callback(e) {
        if (document.activeElement === inputEl.current) return;
        if (e.code === "Enter") {
          inputEl.current?.focus();
          setQuery("");
        }
      }
      document.addEventListener("keydown", callback);
      return () => document.addEventListener("keydown", callback);
    },
    [setQuery]
  );

  return (
    <div className="search">
      <SearchOutline
        color={"hsl(0, 0%, 52%)"}
        title={"search"}
        height="15px"
        width="15px"
      />
      <input
        value={query}
        onChange={handleSearch}
        type="text"
        placeholder="Search for a country..."
        ref={inputEl}
        className="sch"
      />
    </div>
  );
}

export default SearchBar;

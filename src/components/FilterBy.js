function FilterBy({ filterCountry, onFilterCountry }) {
  return (
    <select value={filterCountry} onChange={onFilterCountry} className="filter">
      <option value="Africa">Africa</option>
      <option value="Americas">Americas</option>
      <option value="Asia">Asia</option>
      <option value="Europe">Europe</option>
      <option value="Oceania">Oceania</option>
    </select>
  );
}

export default FilterBy;

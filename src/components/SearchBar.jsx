function SearchBar({ city, setCity, handleSearch, handleLocationSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      <button onClick={handleLocationSearch}>Use My Location</button>
    </div>
  );
}

export default SearchBar;
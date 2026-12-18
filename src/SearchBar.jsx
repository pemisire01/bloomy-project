

function SearchBar({ city, setCity, onSearch, loading }) {
  function handleSubmit(event) {
    event.preventDefault();

    if (city.trim()) {
      onSearch(city.trim());
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search for a city..."
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? (
            <>
            <span className="loader"></span>
            searching...
            </>
        ) : (
          "Search"
        )}
      </button>
            
    </form>
  );
}

export default SearchBar;
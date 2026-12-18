function SearchBar({ search, setSearch, resultCount }) {
  return (
    <div className="search-section">
      <div className="search-box">
        <span>🔍</span>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, phone, email, category or tag..."
        />

        {search && (
          <button
            className="clear-search"
            onClick={() => setSearch("")}
          >
            ✕
          </button>
        )}
      </div>

      <div className="result-count">
        {resultCount}{" "}
        {resultCount === 1 ? "contact" : "contacts"} found
      </div>
    </div>
  );
}

export default SearchBar;
function SearchBar({ query, setQuery, handleSearch, type, setType }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 justify-center">

      <input
        type="text"
        className="border border-gray-300 rounded-lg p-2 flex-1"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <select
        className="border border-gray-300 rounded-lg p-2"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="">All</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
        <option value="episode">Episode</option>
      </select>

      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Search
      </button>

    </div>
  );
}

export default SearchBar;
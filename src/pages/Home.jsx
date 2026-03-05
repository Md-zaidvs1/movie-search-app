import { useState, useEffect } from "react";
import { searchMovies } from "../services/api";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

function Home() {
  const [query, setQuery] = useState("Batman");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [type, setType] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMovies();
  }, [page, type]);

  const fetchMovies = async () => {
    try {
      const data = await searchMovies(query, page, type);
      if (data.Response === "True") {
        setMovies(data.Search);
        setTotalResults(data.totalResults);
        setError("");
      } else {
        setMovies([]);
        setError(data.Error);
      }
    } catch (err) {
      setError("Something went wrong!");
    }
  };

  const handleSearch = () => {
    setPage(1);
    fetchMovies();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">

        <h1 className="text-3xl font-bold text-center mb-8">
          Movie Search App
        </h1>

        <SearchBar
          query={query}
          setQuery={setQuery}
          handleSearch={handleSearch}
          type={type}
          setType={setType}
        />

        {error && (
          <p className="text-red-500 text-center mt-4">{error}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>

        {movies.length > 0 && (
          <Pagination
            page={page}
            setPage={setPage}
            totalResults={totalResults}
          />
        )}

      </div>
    </div>
  );
}

export default Home;
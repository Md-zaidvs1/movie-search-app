import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/api";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {
      const data = await getMovieDetails(id);
      if (data.Response === "True") {
        setMovie(data);
      } else {
        setError(data.Error);
      }
    } catch {
      setError("Failed to load details");
    }
  };

  if (error) return <p className="text-red-500 p-6">{error}</p>;
  if (!movie) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row gap-6">
        <img src={movie.Poster} alt={movie.Title} className="w-72" />
        <div>
          <h1 className="text-2xl font-bold">{movie.Title}</h1>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
          <p className="mt-4">{movie.Plot}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
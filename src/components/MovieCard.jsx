import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x400"
          }
          alt={movie.Title}
          className="w-full h-72 object-cover"
        />

        <div className="p-4">
          <h2 className="font-semibold text-lg">
            {movie.Title}
          </h2>
          <p className="text-gray-500">{movie.Year}</p>
        </div>

      </div>
    </Link>
  );
}

export default MovieCard;
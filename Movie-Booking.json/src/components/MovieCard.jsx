 import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="bg-gray-800 p-3 rounded-xl text-white hover:scale-105 transition">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt=""
          className="rounded-lg"
        />
        <p className="mt-2 text-sm">{movie.title}</p>
      </div>
    </Link>
  );
}

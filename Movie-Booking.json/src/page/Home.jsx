 // src/page/Home.jsx
import { useEffect, useState } from "react";
import { db } from "../config/Firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const movieCol = collection(db, "movies");
      const movieSnapshot = await getDocs(movieCol);
      const movieList = movieSnapshot.docs.map((doc) => doc.data());
      setMovies(movieList);
    };
    fetchMovies();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Movies Now Showing / Coming Soon</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
        {movies.length === 0 && <p>Loading movies...</p>}
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{
              border: "1px solid gray",
              padding: "1rem",
              width: "200px",
            }}
          >
            <h3>{movie.title}</h3>
            <p>Genre: {movie.genre.join(", ")}</p>
            <p>Rating: {movie.rating}</p>
            <p>Status: {movie.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

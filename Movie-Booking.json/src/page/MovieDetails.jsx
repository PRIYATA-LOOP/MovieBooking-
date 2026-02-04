import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../config/Firebase";
import useAuth from "../hook/useAuth";
import { useBooking } from "../context/BookingContext";
import SeatMap from "../components/SeatMap";
import { toast } from "react-hot-toast";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { selectedSeats, setSelectedSeats, setLastBooking } = useBooking();
  const [movie, setMovie] = useState(null);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}?api_key=80d491707d8cf7b38aa19c7ccab0952f`)
      .then((res) => setMovie(res.data));
  }, [id]);

  const confirmBooking = async () => {
    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat");
      return;
    }
    setBooking(true);
    try {
      const docRef = await addDoc(collection(db, "bookings"), {
        userId: user.uid,
        userEmail: user.email,
        movieId: id,
        movieTitle: movie.title,
        seats: selectedSeats,
        createdAt: new Date().toISOString(),
      });
      setLastBooking({ movieTitle: movie.title, seats: [...selectedSeats], id: docRef.id });
      setSelectedSeats([]);
      toast.success("Booking confirmed!");
      navigate("/booking/confirmation");
    } catch (err) {
      toast.error(err.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  if (!movie) return <p className="p-6 text-white">Loading...</p>;

  return (
    <div className="p-6 text-white" style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1 className="text-3xl font-bold">{movie.title}</h1>
      <p className="mt-2 text-gray-300">{movie.overview}</p>
      <SeatMap />
      <button
        onClick={confirmBooking}
        disabled={booking || selectedSeats.length === 0}
        style={{
          marginTop: "20px",
          padding: "12px 24px",
          background: selectedSeats.length && !booking ? "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)" : "#333",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: selectedSeats.length && !booking ? "pointer" : "not-allowed",
          fontWeight: "600",
        }}
      >
        {booking ? "Booking..." : `Confirm booking (${selectedSeats.length} seat${selectedSeats.length !== 1 ? "s" : ""})`}
      </button>
    </div>
  );
}

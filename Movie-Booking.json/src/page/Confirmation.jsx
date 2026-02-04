import { Link } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

export default function Confirmation() {
  const { lastBooking, selectedSeats } = useBooking();
  const seats = lastBooking?.seats ?? selectedSeats;
  const title = lastBooking?.movieTitle ?? "Movie";

  return (
    <div className="p-8 text-white" style={{ maxWidth: "500px", margin: "0 auto", textAlign: "center" }}>
      <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Booking Confirmed!</h2>
      <p style={{ color: "#aaa", marginBottom: "8px" }}>{title}</p>
      <p>Seats: {seats.length ? seats.join(", ") : "—"}</p>
      <Link
        to="/my-bookings"
        style={{
          display: "inline-block",
          marginTop: "24px",
          padding: "12px 24px",
          background: "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        View my bookings
      </Link>
    </div>
  );
}

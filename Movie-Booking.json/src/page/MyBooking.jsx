 import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../config/Firebase";
import useAuth from "../hook/useAuth";

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      const q = query(
        collection(db, "bookings"),
        where("userId", "==", user.uid)
      );
      const snap = await getDocs(q);
      setBookings(snap.docs.map(doc => doc.data()));
    };

    fetchBookings();
  }, [user]);

  if (user === undefined) return <p>Loading...</p>;
  if (!user) return <p>Please login</p>;

  return (
    <div style={{ padding: "24px", maxWidth: "800px", margin: "0 auto", color: "#fff" }}>
      <h2 style={{ marginBottom: "24px", fontSize: "28px" }}>My Bookings</h2>
      {bookings.length === 0 ? (
        <p style={{ color: "#888" }}>No bookings yet. Book a movie to see them here.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {bookings.map((b, i) => (
            <li key={i} style={{ background: "#1a1a1a", padding: "16px", borderRadius: "8px", marginBottom: "12px", border: "1px solid #333" }}>
              <strong>{b.movieTitle || "Movie"}</strong>
              <p style={{ margin: "8px 0 0", color: "#aaa" }}>Seats: {Array.isArray(b.seats) ? b.seats.join(", ") : b.seats}</p>
              {b.createdAt && <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#666" }}>{new Date(b.createdAt).toLocaleString()}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

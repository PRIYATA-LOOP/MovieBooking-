import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/Firebase";

export default function Admin() {
  const [stats, setStats] = useState({ movies: 0, showtimes: 0, theatres: 0, bookings: 0, seats: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      setLoading(true);
      try {
        const moviesSnap = await getDocs(collection(db, "movies"));
        const showSnap = await getDocs(collection(db, "showtimes"));
        const theatreSnap = await getDocs(collection(db, "theatres"));
        const bookingsSnap = await getDocs(collection(db, "bookings"));
        const seatsSnap = await getDocs(collection(db, "seats"));

        setStats({
          movies: moviesSnap.size,
          showtimes: showSnap.size,
          theatres: theatreSnap.size,
          bookings: bookingsSnap.size,
          seats: seatsSnap.size,
        });
      } catch (err) {
        console.error("Error fetching admin stats:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) return <p style={{ padding: 24, color: '#fff' }}>Loading admin dashboard...</p>;

  return (
    <div style={{ padding: 24, maxWidth: 1000, margin: '0 auto', color: '#fff' }}>
      <h1 style={{ fontSize: 28, marginBottom: 16 }}>Admin Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        <div style={{ padding: 16, background: '#1a1a1a', border: '1px solid #222', borderRadius: 8 }}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{stats.movies}</div>
          <div style={{ color: '#aaa' }}>Movies</div>
        </div>
        <div style={{ padding: 16, background: '#1a1a1a', border: '1px solid #222', borderRadius: 8 }}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{stats.showtimes}</div>
          <div style={{ color: '#aaa' }}>Showtimes</div>
        </div>
        <div style={{ padding: 16, background: '#1a1a1a', border: '1px solid #222', borderRadius: 8 }}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{stats.theatres}</div>
          <div style={{ color: '#aaa' }}>Theatres</div>
        </div>
        <div style={{ padding: 16, background: '#1a1a1a', border: '1px solid #222', borderRadius: 8 }}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{stats.bookings}</div>
          <div style={{ color: '#aaa' }}>Bookings</div>
        </div>
        <div style={{ padding: 16, background: '#1a1a1a', border: '1px solid #222', borderRadius: 8 }}>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{stats.seats}</div>
          <div style={{ color: '#aaa' }}>Seats</div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <p style={{ color: '#ccc' }}>Quick actions and management will be available here.</p>
      </div>
    </div>
  );
}
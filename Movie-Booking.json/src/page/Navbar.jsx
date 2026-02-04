import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">MovieBooking</Link>
      </div>

      <button
        className="nav-toggle"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((s) => !s)}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link to="/movies" onClick={() => setMenuOpen(false)}>Movies</Link>
        </li>
        <li>
          <Link to="/my-bookings" onClick={() => setMenuOpen(false)}>My Bookings</Link>
        </li>
        <li>
          <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>
        </li>
        <li>
          <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
        </li>
      </ul>
    </nav>
  );
}

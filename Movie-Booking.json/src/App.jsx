 // src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./page/Navbar";
import Home from "./page/Home";
import Movies from "./page/Movies";
import MovieDetails from "./page/MovieDetails";
import Register from "./page/Register";
import Login from "./page/Login";
import MyBookings from "./page/MyBooking";
import Admin from "./page/Admin";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movie/:id" element={<ProtectedRoute><MovieDetails /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
          <Route path="*" element={<div style={{ padding: 24, color: '#fff' }}><h2>Page not found</h2><p>The page you requested does not exist.</p></div>} />
        </Routes>
      </main>
    </>
  );
}

export default App;

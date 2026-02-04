import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/Authcontext";
import { BookingProvider } from "./context/BookingContext";
import Navbar from "./page/Navbar";
import Home from "./page/Home";
import Movies from "./page/Movies";
import MovieDetails from "./page/MovieDetails";
import Login from "./page/Login";
import Register from "./page/Register";
import MyBookings from "./page/MyBooking";
import ProtectedRoute from "./components/ProtectedRoute";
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
            </Routes>
          </main>
    </>
          
  );
}

export default App;

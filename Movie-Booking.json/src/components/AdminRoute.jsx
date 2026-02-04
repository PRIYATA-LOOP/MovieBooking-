import { Navigate } from "react-router-dom";
import useAuth from "../hook/useAuth";

export default function AdminRoute({ children }) {
  const { user, userRole } = useAuth();

  if (user === undefined) return <p>Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (userRole !== "admin") return <Navigate to="/" replace />;

  return children;
}
import { Navigate, Outlet } from "react-router-dom";

export const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role")?.toLowerCase();

  // If already logged in, redirect to their respective dashboard
  if (token && role) {
    if (role === "admin" || role === "super-admin") {
      return <Navigate to="/admin" replace />;
    }
    if (role === "judge") {
      return <Navigate to="/judge" replace />;
    }
    if (role === "participant" || role === "user" || role === "mentor") {
      return <Navigate to="/participant" replace />;
    }
  }

  return children ? children : <Outlet />;
};

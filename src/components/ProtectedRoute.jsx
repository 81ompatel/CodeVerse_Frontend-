import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = ({ allowedRoles, children }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role")?.toLowerCase();

  // If not logged in, redirect to login page
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // If roles are defined but the user role is not in the allowed list
  if (allowedRoles && !allowedRoles.includes(role)) {
    // Redirect based on the actual user role
    if (role === "admin" || role === "super-admin") {
      return <Navigate to="/admin" replace />;
    }
    if (role === "judge") {
      return <Navigate to="/judge" replace />;
    }
    if (role === "participant" || role === "user" || role === "mentor") {
      return <Navigate to="/participant" replace />;
    }
    // Fallback path
    return <Navigate to="/" replace />;
  }

  return children ? children : <Outlet />;
};

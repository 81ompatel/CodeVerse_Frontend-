import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";

export const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    navigate("/");
  };

  const navLinks = [
    { name: "Dashboard", path: "/admin" },
    { name: "Hackathons", path: "/admin/hackathons" },
    { name: "Problems", path: "/admin/problems" },
    { name: "Teams", path: "/admin/teams" },
    { name: "Registrations", path: "/admin/registrations" },
    { name: "Submissions", path: "/admin/submissions" },
    { name: "Certificates", path: "/admin/certificates" },
    { name: "Notifications", path: "/admin/notifications" },
  ];

  return (
    <div className="app-shell">
      <div className="sidebar" style={{ display: "flex", flexDirection: "column" }}>
        <h1>Admin Panel</h1>
        <p className="sidebar-subtitle">Manage everything.</p>
        <div style={{ marginTop: "2rem" }}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`nav-item ${location.pathname === link.path ? 'active' : ''}`}
              style={{ display: "block", textDecoration: "none" }}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <button 
          onClick={handleLogout} 
          className="nav-item" 
          style={{ marginTop: "auto", display: "block", width: "100%", textAlign: "left", cursor: "pointer", background: "rgba(239, 68, 68, 0.2)", border: "1px solid rgba(239, 68, 68, 0.4)", color: "#fca5a5", fontSize: "1rem" }}
        >
          Logout
        </button>
      </div>

      <div style={{ width: "100%" }}>
        <Outlet />
      </div>
    </div>
  );
};
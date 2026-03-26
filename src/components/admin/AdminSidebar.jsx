// components/Sidebar/AdminSidebar.jsx
import { Link } from "react-router-dom";

export const AdminSidebar = () => {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>
      <ul>
        <li><Link to="/admin">Dashboard</Link></li>
        <li><Link to="/hackathons">Hackathons</Link></li>
        <li><Link to="/problems">Problem Statements</Link></li>
        <li><Link to="/teams">Teams</Link></li>
        <li><Link to="/submissions">Submissions</Link></li>
        <li><Link to="/results">Results</Link></li>
      </ul>
    </div>
  );
};

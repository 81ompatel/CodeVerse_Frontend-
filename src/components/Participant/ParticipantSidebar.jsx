// components/Sidebar/ParticipantSidebar.jsx
import { Link } from "react-router-dom";

export const ParticipantSidebar = () => {
  return (
    <div className="sidebar">
      <h2>Participant</h2>
      <ul>
        <li><Link to="/participant">Dashboard</Link></li>
        <li><Link to="/my-teams">My Teams</Link></li>
        <li><Link to="/my-submissions">My Submissions</Link></li>
        <li><Link to="/hackathons">Browse Hackathons</Link></li>
      </ul>
    </div>
  );
};

// components/Sidebar/JudgeSidebar.jsx
import { Link } from "react-router-dom";

export const JudgeSidebar = () => {
  return (
    <div className="sidebar">
      <h2>Judge Panel</h2>
      <ul>
        <li><Link to="/judge">Dashboard</Link></li>
        <li><Link to="/assigned">Assigned Hackathons</Link></li>
        <li><Link to="/evaluations">Evaluations</Link></li>
      </ul>
    </div>
  );
};


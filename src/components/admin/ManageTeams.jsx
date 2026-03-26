import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ManageTeams = () => {
  const [hackathons, setHackathons] = useState([]);
  const [hackathonId, setHackathonId] = useState("");
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadHackathons();
  }, []);

  const loadHackathons = async () => {
    try {
      const res = await axios.get("/hackathons");
      setHackathons(res.data.data);
    } catch (e) {
      toast.error("Error loading hackathons");
    }
  };

  const handleHackathonChange = async (e) => {
    const id = e.target.value;
    setHackathonId(id);
    if (!id) {
      setTeams([]);
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`/teams/hackathon/${id}`);
      setTeams(res.data.data);
    } catch (err) {
      toast.error("Failed to load teams");
    } finally {
      setLoading(false);
    }
  };

  const deleteTeam = async (id) => {
    if (!window.confirm("Delete this team?")) return;
    try {
      await axios.delete(`/teams/${id}`);
      toast.success("Team deleted");
      handleHackathonChange({ target: { value: hackathonId } });
    } catch (err) {
      toast.error("Failed to delete team");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>👥 Manage Teams</h2>
        <p style={styles.subtitle}>View and manage participating teams for your hackathons.</p>
      </div>

      <div style={styles.selectorCard}>
        <label style={styles.label}>Select Hackathon:</label>
        <select value={hackathonId} onChange={handleHackathonChange} style={styles.select}>
          <option value="">-- Choose Hackathon --</option>
          {hackathons.map((h) => (
            <option key={h._id} value={h._id}>{h.title}</option>
          ))}
        </select>
      </div>

      {loading ? <p>Loading teams...</p> : (
        hackathonId && (
          <div style={styles.grid}>
            {teams.length === 0 ? (
              <p style={{ color: "#888" }}>No teams registered yet.</p>
            ) : (
              teams.map((team) => (
                <div key={team._id} style={styles.card}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.teamName}>{team.name}</h3>
                    <span style={styles.badge(team.status)}>{team.status}</span>
                  </div>
                  <p style={styles.leader}>
                    👑 Leader: <strong>{team.leader?.firstName} {team.leader?.lastName}</strong>
                  </p>
                  <p style={styles.email}>✉️ {team.leader?.email}</p>
                  <div style={styles.actions}>
                    <button style={styles.delBtn} onClick={() => deleteTeam(team._id)}>Remove Team</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )
      )}
    </div>
  );
};

const styles = {
  container: { padding: "30px", fontFamily: "'Inter', sans-serif", backgroundColor: "#f8fafc", minHeight: "100vh" },
  header: { marginBottom: "20px" },
  title: { fontSize: "2rem", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "5px" },
  selectorCard: {
    background: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    marginBottom: "30px", display: "flex", alignItems: "center", gap: "15px"
  },
  label: { fontSize: "14px", fontWeight: "600", color: "#475569" },
  select: {
    padding: "10px 15px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "15px",
    outline: "none", width: "300px", fontFamily: "inherit", cursor: "pointer"
  },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" },
  card: {
    background: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    borderTop: "4px solid #8b5cf6", display: "flex", flexDirection: "column", gap: "10px"
  },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  teamName: { margin: 0, fontSize: "1.2rem", color: "#1e293b" },
  badge: (status) => ({
    padding: "4px 8px", borderRadius: "12px", fontSize: "11px", fontWeight: "bold", textTransform: "uppercase",
    backgroundColor: status === "active" ? "#dcfce7" : "#f1f5f9", color: status === "active" ? "#166534" : "#475569"
  }),
  leader: { margin: 0, fontSize: "14px", color: "#334155", display: "flex", alignItems: "center", gap: "5px" },
  email: { margin: 0, fontSize: "13px", color: "#64748b" },
  actions: { marginTop: "15px", display: "flex", justifyContent: "flex-end" },
  delBtn: {
    padding: "8px 16px", backgroundColor: "#fee2e2", color: "#b91c1c", border: "none",
    borderRadius: "6px", fontSize: "13px", cursor: "pointer", fontWeight: "600"
  }
};

export default ManageTeams;
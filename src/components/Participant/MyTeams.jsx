import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const MyTeams = () => {
  const [hackathons, setHackathons] = useState([]);
  const [hackathonId, setHackathonId] = useState("");
  const [teams, setTeams] = useState([]);
  const [teamForm, setTeamForm] = useState({ name: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadHackathons();
  }, []);

  const loadHackathons = async () => {
    try {
      const res = await axios.get("/hackathons");
      setHackathons(res.data.data);
    } catch (e) {
      toast.error("Failed to load hackathons");
    }
  };

  const loadTeams = async (id) => {
    try {
      const res = await axios.get(`/teams/hackathon/${id}`);
      const userStr = localStorage.getItem("user");
      const user = userStr ? JSON.parse(userStr) : null;
      
      // Only show teams the user belongs to (as leader for now since we just used getTeamsByHackathon)
      const myCreatedTeams = res.data.data.filter(t => t.leader?._id === user?._id);
      setTeams(myCreatedTeams);
    } catch (err) {
      toast.error("Failed to load teams");
    }
  };

  const handleHackathonChange = (e) => {
    const id = e.target.value;
    setHackathonId(id);
    if(id) loadTeams(id);
    else setTeams([]);
  };

  const createTeam = async (e) => {
    e.preventDefault();
    if (!hackathonId) {
      toast.error("Please select a hackathon first.");
      return;
    }
    setLoading(true);
    try {
      await axios.post("/teams", {
        name: teamForm.name,
        hackathonId: hackathonId
      });
      toast.success("Team created successfully! 🚀");
      setTeamForm({ name: "" });
      loadTeams(hackathonId);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create team");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🏆 My Teams</h2>
        <p style={styles.subtitle}>Create or view your teams for registered hackathons.</p>
      </div>

      <div style={styles.content}>
        <div style={styles.formCard}>
          <h3 style={styles.cardTitle}>Create a New Team</h3>
          <p style={styles.helpText}>Select a hackathon and form your dream team.</p>
          
          <form style={styles.form} onSubmit={createTeam}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Select Hackathon</label>
              <select value={hackathonId} onChange={handleHackathonChange} style={styles.select}>
                <option value="">-- Choose Hackathon --</option>
                {hackathons.map((h) => (
                  <option key={h._id} value={h._id}>{h.title}</option>
                ))}
              </select>
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Team Name</label>
              <input required name="name" placeholder="E.g. Code Ninjas" value={teamForm.name} onChange={(e) => setTeamForm({name: e.target.value})} style={styles.input} />
            </div>

            <button type="submit" disabled={loading} style={styles.button}>
              {loading ? "Creating..." : "Create Team"}
            </button>
          </form>
        </div>

        <div style={styles.listCard}>
          <h3 style={styles.cardTitle}>Teams I Lead</h3>
          {hackathonId ? (
            <div style={styles.grid}>
              {teams.length === 0 ? (
                <p style={styles.emptyText}>You haven't formed any teams for this hackathon.</p>
              ) : (
                teams.map(t => (
                  <div key={t._id} style={styles.teamCard}>
                    <div style={styles.cardHeader}>
                      <h4 style={styles.teamName}>{t.name}</h4>
                      <span style={styles.badge(t.status)}>{t.status}</span>
                    </div>
                    <div style={styles.meta}>
                      <span>👑 You are the Leader</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <p style={styles.emptyText}>Select a hackathon to view your teams.</p>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: "30px", fontFamily: "'Inter', sans-serif", backgroundColor: "#f8fafc", minHeight: "100vh" },
  header: { marginBottom: "30px" },
  title: { fontSize: "2rem", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "5px" },
  content: { display: "flex", gap: "30px", flexWrap: "wrap", alignItems: "flex-start" },
  formCard: {
    flex: "1 1 350px", background: "#fff", padding: "30px", borderRadius: "16px",
    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)", borderTop: "4px solid #10b981"
  },
  listCard: { flex: "2 1 500px", padding: "10px" },
  cardTitle: { margin: "0 0 10px 0", color: "#1e293b", fontSize: "1.3rem" },
  helpText: { fontSize: "14px", color: "#64748b", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "20px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { fontSize: "13px", fontWeight: "600", color: "#475569" },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "15px", fontFamily: "inherit" },
  select: { padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "15px", fontFamily: "inherit", cursor: "pointer" },
  button: {
    padding: "14px", backgroundColor: "#10b981", color: "#fff", border: "none",
    borderRadius: "8px", fontSize: "15px", fontWeight: "600", cursor: "pointer", transition: "0.2s"
  },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" },
  teamCard: {
    background: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
    borderLeft: "4px solid #3b82f6", display: "flex", flexDirection: "column", gap: "10px"
  },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  teamName: { margin: 0, fontSize: "1.2rem", color: "#1e293b" },
  badge: (status) => ({
    padding: "4px 8px", borderRadius: "12px", fontSize: "11px", fontWeight: "bold", textTransform: "uppercase",
    backgroundColor: status === "active" ? "#dcfce7" : "#f1f5f9", color: status === "active" ? "#166534" : "#475569"
  }),
  meta: { marginTop: "10px", fontSize: "13px", color: "#64748b", display: "flex", flexDirection: "column", gap: "5px" },
  emptyText: { color: "#94a3b8", fontStyle: "italic" }
};

export default MyTeams;
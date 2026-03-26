import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const RegisterHackathon = () => {
  const [hackathons, setHackathons] = useState([]);
  const [hackathonId, setHackathonId] = useState("");
  const [teams, setTeams] = useState([]);
  const [teamId, setTeamId] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadHackathons();
  }, []);

  const loadHackathons = async () => {
    try {
      const res = await axios.get("/hackathons");
      // Only show published hackathons
      setHackathons(res.data.data.filter(h => h.status === "published"));
    } catch (e) {
      toast.error("Failed to load hackathons");
    }
  };

  const loadMyTeams = async (hackId) => {
    if (!hackId) {
      setTeams([]);
      return;
    }
    try {
      const res = await axios.get(`/teams/hackathon/${hackId}`);
      const userStr = localStorage.getItem("user");
      const user = userStr ? JSON.parse(userStr) : null;
      // Filter teams where user is leader
      const myTeams = res.data.data.filter(t => t.leader?._id === user?._id);
      setTeams(myTeams);
    } catch (e) {
      toast.error("Failed to load your teams");
    }
  };

  const handleHackathonChange = (e) => {
    const id = e.target.value;
    setHackathonId(id);
    loadMyTeams(id);
    setTeamId("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!hackathonId) return toast.error("Select a hackathon");

    setLoading(true);
    try {
      await axios.post("/registrations", {
        hackathon: hackathonId,
        team: teamId || undefined
      });
      toast.success("Successfully registered for the hackathon! 🎉");
      setHackathonId("");
      setTeamId("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  const selectedHackathon = hackathons.find(h => h._id === hackathonId);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🎟️ Register for Hackathon</h2>
        <p style={styles.subtitle}>Join an upcoming event and showcase your skills.</p>
      </div>

      <div style={styles.card}>
        <form style={styles.form} onSubmit={handleRegister}>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>1. Select Hackathon</label>
            <select required value={hackathonId} onChange={handleHackathonChange} style={styles.select}>
              <option value="">-- Choose Event --</option>
              {hackathons.map(h => (
                <option key={h._id} value={h._id}>{h.title}</option>
              ))}
            </select>
          </div>

          {selectedHackathon && (
            <div style={styles.infoBox}>
              <p><strong>📍 Event Type:</strong> {selectedHackathon.eventType.toUpperCase()}</p>
              <p><strong>💰 Payment:</strong> {selectedHackathon.paymentType.toUpperCase()}</p>
              <p><strong>👥 Team Size:</strong> {selectedHackathon.minTeamSize} - {selectedHackathon.maxTeamSize} members</p>
            </div>
          )}

          {selectedHackathon && selectedHackathon.minTeamSize > 1 && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>2. Select Your Team (Required)</label>
              <select required value={teamId} onChange={(e)=>setTeamId(e.target.value)} style={styles.select}>
                <option value="">-- Choose Team --</option>
                {teams.map(t => (
                  <option key={t._id} value={t._id}>{t.name}</option>
                ))}
              </select>
              {teams.length === 0 && (
                <p style={styles.alert}>You don't have a team. Please create one in <strong>My Teams</strong> first.</p>
              )}
            </div>
          )}

          {selectedHackathon && selectedHackathon.minTeamSize === 1 && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>2. Select Your Team (Optional)</label>
              <select value={teamId} onChange={(e)=>setTeamId(e.target.value)} style={styles.select}>
                <option value="">Register Individually</option>
                {teams.map(t => (
                  <option key={t._id} value={t._id}>{t.name}</option>
                ))}
              </select>
            </div>
          )}

          <button type="submit" disabled={loading || (selectedHackathon?.minTeamSize > 1 && !teamId)} style={styles.button}>
            {loading ? "Registering..." : "Submit Registration"}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: "40px", fontFamily: "'Inter', sans-serif", backgroundColor: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center" },
  header: { textAlign: "center", marginBottom: "30px" },
  title: { fontSize: "2.2rem", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "8px", fontSize: "1.1rem" },
  card: { background: "#fff", padding: "40px", borderRadius: "16px", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)", width: "100%", maxWidth: "600px", borderTop: "5px solid #0ea5e9" },
  form: { display: "flex", flexDirection: "column", gap: "25px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { fontSize: "14px", fontWeight: "600", color: "#334155" },
  select: { padding: "14px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "15px", fontFamily: "inherit", cursor: "pointer", outline: "none", transition: "border 0.2s" },
  infoBox: { background: "#f1f5f9", padding: "15px", borderRadius: "8px", fontSize: "14px", color: "#475569", display: "flex", flexDirection: "column", gap: "8px", borderLeft: "4px solid #94a3b8" },
  button: { padding: "15px", backgroundColor: "#0ea5e9", color: "#fff", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "600", cursor: "pointer", transition: "0.2s", marginTop: "10px" },
  alert: { color: "#b91c1c", fontSize: "13px", marginTop: "5px" }
};

export default RegisterHackathon;
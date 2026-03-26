import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Certificates = () => {
  const [hackathons, setHackathons] = useState([]);
  const [hackathonId, setHackathonId] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [calculating, setCalculating] = useState(false);

  useEffect(() => {
    loadHackathons();
  }, []);

  const loadHackathons = async () => {
    try {
      const res = await axios.get("/hackathons");
      setHackathons(res.data.data);
    } catch (e) {
      toast.error("Failed to load events");
    }
  };

  const handleHackathonChange = (e) => {
    setHackathonId(e.target.value);
    setResults(null); 
  };

  const calculateResults = async () => {
    if(!hackathonId) return toast.error("Select a hackathon");
    setCalculating(true);
    try {
      const res = await axios.get(`/results/hackathon/${hackathonId}`);
      setResults(res.data.data);
      toast.success("Results compiled successfully! 🏆");
      loadHackathons(); // update statuses
    } catch (err) {
      toast.error(err.response?.data?.message || "Error tallying scores");
    } finally {
      setCalculating(false);
    }
  };

  const selectedHackathon = hackathons.find(h => h._id === hackathonId);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🏆 Results & Certificates</h2>
        <p style={styles.subtitle}>Tally judge scores, declare winners, and issue certificates.</p>
      </div>

      <div style={styles.card}>
        <label style={styles.label}>Select Hackathon:</label>
        <div style={{display: "flex", gap:"15px", alignItems:"center"}}>
          <select value={hackathonId} onChange={handleHackathonChange} style={styles.select}>
            <option value="">-- Choose Hackathon --</option>
            {hackathons.map(h => (
              <option key={h._id} value={h._id}>{h.title} ({h.status})</option>
            ))}
          </select>
          {selectedHackathon && selectedHackathon.status !== "completed" && (
            <button onClick={calculateResults} disabled={calculating} style={styles.calcBtn}>
              {calculating ? "Calculating..." : "Declare Winners 📊"}
            </button>
          )}
          {selectedHackathon && selectedHackathon.status === "completed" && (
            <span style={styles.completedBadge}>Results Declared ✅</span>
          )}
        </div>
      </div>

      {results && (
        <div style={{...styles.card, marginTop:"25px", borderTop: "5px solid #f59e0b"}}>
          <h3 style={styles.cardTitle}>Final Leaderboard</h3>
          <p style={styles.helpText}>Scores are averaged across all judge evaluations.</p>
          
          {results.length === 0 ? (
            <p style={{color:"#888"}}>No teams evaluated yet.</p>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr style={styles.tableHead}>
                  <th style={styles.th}>Rank</th>
                  <th style={styles.th}>Team Name</th>
                  <th style={styles.th}>Avg Score (out of 40)</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} style={styles.tableRow}>
                    <td style={styles.td}>
                      {i===0 ? "🥇 1st" : i===1 ? "🥈 2nd" : i===2 ? "🥉 3rd" : `#${i+1}`}
                    </td>
                    <td style={styles.td}><strong>{r.team?.name}</strong></td>
                    <td style={styles.td}>
                      <span style={styles.scoreBadge}>{r.averageScore}</span>
                    </td>
                    <td style={styles.td}>
                      {i < 3 ? <span style={styles.winnerBadge}>Winner</span> : <span style={styles.participantBadge}>Participant</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: "30px", fontFamily: "'Inter', sans-serif", backgroundColor: "#f8fafc", minHeight: "100vh" },
  header: { marginBottom: "25px" },
  title: { fontSize: "2rem", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "5px" },
  card: { background: "#fff", padding: "20px 25px", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" },
  label: { fontSize: "14px", fontWeight: "600", color: "#475569", display: "block", marginBottom: "10px" },
  select: { padding: "10px 15px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "15px", outline: "none", width: "400px", cursor: "pointer", fontFamily: "inherit" },
  calcBtn: { padding: "10px 20px", backgroundColor: "#f59e0b", color: "#fff", border: "none", borderRadius: "6px", fontSize: "15px", fontWeight: "600", cursor: "pointer", transition: "0.2s" },
  completedBadge: { background: "#dcfce7", color: "#166534", padding: "8px 15px", borderRadius: "20px", fontWeight: "bold", fontSize: "14px" },
  cardTitle: { margin: "0 0 5px 0", color: "#334155", fontSize: "1.5rem" },
  helpText: { color: "#64748b", fontSize: "13px", marginBottom: "20px", display: "block" },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  tableHead: { backgroundColor: "#f1f5f9" },
  th: { padding: "12px", fontSize: "13px", fontWeight: "600", color: "#475569", textTransform: "uppercase" },
  tableRow: { borderBottom: "1px solid #e2e8f0" },
  td: { padding: "15px 12px", fontSize: "15px", color: "#334155" },
  scoreBadge: { background: "#e0e7ff", color: "#3730a3", padding: "4px 8px", borderRadius: "6px", fontWeight: "600" },
  winnerBadge: { background: "#fef3c7", color: "#b45309", padding: "5px 10px", borderRadius: "12px", fontWeight: "700", fontSize: "12px", display: "inline-block" },
  participantBadge: { background: "#f1f5f9", color: "#64748b", padding: "5px 10px", borderRadius: "12px", fontWeight: "600", fontSize: "12px", display: "inline-block" }
};

export default Certificates;
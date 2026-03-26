import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const JudgeDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/dashboard")
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        toast.error("Failed to load dashboard metrics");
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={styles.loading}>Loading Dashboard...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>⚖️ Judge Portal</h2>
        <p style={styles.subtitle}>Review teams, evaluate projects, and shape the future.</p>
      </div>

      <div style={styles.grid}>
        <div style={{...styles.card, borderTop: "4px solid #8b5cf6"}}>
          <div style={styles.iconWrapper}>📂</div>
          <div style={styles.info}>
            <p style={styles.label}>Hackathons to Review</p>
            <h3 style={styles.value}>{data?.assignedHackathons || 0}</h3>
          </div>
        </div>

        <div style={{...styles.card, borderTop: "4px solid #ef4444"}}>
          <div style={styles.iconWrapper}>⏱️</div>
          <div style={styles.info}>
            <p style={styles.label}>Pending Evaluations</p>
            <h3 style={styles.value}>{data?.pendingEvaluations || 0}</h3>
          </div>
        </div>
      </div>

      <div style={styles.actionCard}>
        <h3 style={styles.actionTitle}>Ready to start evaluating?</h3>
        <p style={styles.actionDesc}>Head over to the Evaluate submissions tab to view submitted projects, Github repositories, and review pitch decks.</p>
        <a href="/judge/evaluate" style={styles.actionBtn}>Start Evaluating ▶️</a>
      </div>
    </div>
  );
};

const styles = {
  loading: { display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", fontSize: "1.2rem", color: "#64748b" },
  container: { padding: "40px", fontFamily: "'Inter', sans-serif", backgroundColor: "#f8fafc", minHeight: "100vh" },
  header: { marginBottom: "30px" },
  title: { fontSize: "2.2rem", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "8px", fontSize: "1.1rem" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "25px", marginBottom: "40px" },
  card: { background: "#fff", padding: "30px", borderRadius: "16px", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "20px" },
  iconWrapper: { fontSize: "3rem", background: "#f1f5f9", padding: "20px", borderRadius: "16px", width: "90px", height: "90px", display: "flex", alignItems: "center", justifyContent: "center" },
  info: { display: "flex", flexDirection: "column" },
  label: { margin: 0, fontSize: "15px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" },
  value: { margin: "5px 0 0 0", fontSize: "2.5rem", color: "#1e293b", fontWeight: "bold" },
  actionCard: { background: "#1e293b", padding: "40px", borderRadius: "16px", color: "#fff", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "15px" },
  actionTitle: { margin: 0, fontSize: "1.8rem" },
  actionDesc: { margin: 0, fontSize: "1.1rem", color: "#94a3b8", maxWidth: "600px", lineHeight: "1.5" },
  actionBtn: { marginTop: "10px", padding: "12px 25px", background: "#8b5cf6", color: "#fff", borderRadius: "8px", textDecoration: "none", fontWeight: "600", fontSize: "1.1rem", transition: "0.2s" }
};
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AdminDashboard = () => {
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
        <h2 style={styles.title}>👋 Welcome, Admin!</h2>
        <p style={styles.subtitle}>Here is an overview of the platform's activity.</p>
      </div>

      <div style={styles.grid}>
        <div style={{...styles.card, borderTop: "4px solid #3b82f6"}}>
          <div style={styles.iconWrapper}>🏆</div>
          <div style={styles.info}>
            <p style={styles.label}>Total Hackathons</p>
            <h3 style={styles.value}>{data?.totalHackathons || 0}</h3>
          </div>
        </div>

        <div style={{...styles.card, borderTop: "4px solid #10b981"}}>
          <div style={styles.iconWrapper}>👥</div>
          <div style={styles.info}>
            <p style={styles.label}>Active Teams</p>
            <h3 style={styles.value}>{data?.activeTeams || 0}</h3>
          </div>
        </div>

        <div style={{...styles.card, borderTop: "4px solid #f59e0b"}}>
          <div style={styles.iconWrapper}>📝</div>
          <div style={styles.info}>
            <p style={styles.label}>Total Registrations</p>
            <h3 style={styles.value}>{data?.totalRegistrations || 0}</h3>
          </div>
        </div>

        <div style={{...styles.card, borderTop: "4px solid #8b5cf6"}}>
          <div style={styles.iconWrapper}>📤</div>
          <div style={styles.info}>
            <p style={styles.label}>Project Submissions</p>
            <h3 style={styles.value}>{data?.totalSubmissions || 0}</h3>
          </div>
        </div>
      </div>

      <div style={styles.quickActions}>
        <h3 style={styles.qaTitle}>Quick Actions</h3>
        <div style={styles.qaGrid}>
          <a href="/admin/hackathons" style={styles.qaBtn}>➕ Create Hackathon</a>
          <a href="/admin/teams" style={styles.qaBtn}>👥 Manage Teams</a>
          <a href="/admin/results" style={styles.qaBtn}>🏆 Declare Results</a>
        </div>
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
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "25px", marginBottom: "40px" },
  card: { background: "#fff", padding: "25px", borderRadius: "16px", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "20px" },
  iconWrapper: { fontSize: "2.5rem", background: "#f1f5f9", padding: "15px", borderRadius: "12px", width: "70px", height: "70px", display: "flex", alignItems: "center", justifyContent: "center" },
  info: { display: "flex", flexDirection: "column" },
  label: { margin: 0, fontSize: "14px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" },
  value: { margin: "5px 0 0 0", fontSize: "2rem", color: "#1e293b", fontWeight: "bold" },
  quickActions: { marginTop: "20px" },
  qaTitle: { fontSize: "1.5rem", color: "#334155", marginBottom: "15px" },
  qaGrid: { display: "flex", gap: "15px", flexWrap: "wrap" },
  qaBtn: { 
    background: "#fff", color: "#0f172a", border: "1px solid #e2e8f0", padding: "15px 25px", 
    borderRadius: "8px", textDecoration: "none", fontWeight: "600", boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    transition: "transform 0.2s, box-shadow 0.2s"
  }
};
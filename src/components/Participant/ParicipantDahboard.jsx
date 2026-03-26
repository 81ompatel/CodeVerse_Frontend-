import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const ParticipantDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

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
        <h2 style={styles.title}>🚀 Welcome back, {user?.firstName || "Hacker"}!</h2>
        <p style={styles.subtitle}>Track your hackathons, manage your teams, and submit projects.</p>
      </div>

      <div style={styles.grid}>
        <div style={{...styles.card, borderTop: "4px solid #3b82f6"}}>
          <div style={styles.iconWrapper}>📅</div>
          <div style={styles.info}>
            <p style={styles.label}>Upcoming Events</p>
            <h3 style={styles.value}>{data?.upcomingHackathons || 0}</h3>
          </div>
        </div>

        <div style={{...styles.card, borderTop: "4px solid #10b981"}}>
          <div style={styles.iconWrapper}>👥</div>
          <div style={styles.info}>
            <p style={styles.label}>My Teams</p>
            <h3 style={styles.value}>{data?.myTeams || 0}</h3>
          </div>
        </div>

        <div style={{...styles.card, borderTop: "4px solid #8b5cf6"}}>
          <div style={styles.iconWrapper}>📤</div>
          <div style={styles.info}>
            <p style={styles.label}>Total Submissions</p>
            <h3 style={styles.value}>{data?.mySubmissions || 0}</h3>
          </div>
        </div>
      </div>

      <div style={styles.banner}>
        <div style={styles.bannerContent}>
          <h3 style={styles.bannerTitle}>Find your next challenge</h3>
          <p style={styles.bannerDesc}>Browse the latest hackathons and form a team to build something amazing.</p>
        </div>
        <a href="/participant/register" style={styles.bannerBtn}>Explore Hackathons</a>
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
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "25px", marginBottom: "40px" },
  card: { background: "#fff", padding: "25px", borderRadius: "16px", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "20px", transition: "transform 0.2s" },
  iconWrapper: { fontSize: "2.5rem", background: "#f1f5f9", padding: "15px", borderRadius: "12px", width: "80px", height: "80px", display: "flex", alignItems: "center", justifyContent: "center" },
  info: { display: "flex", flexDirection: "column" },
  label: { margin: 0, fontSize: "14px", color: "#64748b", fontWeight: "600", textTransform: "uppercase" },
  value: { margin: "5px 0 0 0", fontSize: "2.2rem", color: "#1e293b", fontWeight: "bold" },
  banner: { background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)", padding: "40px", borderRadius: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff", flexWrap: "wrap", gap: "20px" },
  bannerContent: { flex: "1 1 300px" },
  bannerTitle: { margin: "0 0 10px 0", fontSize: "1.8rem" },
  bannerDesc: { margin: 0, fontSize: "1.1rem", opacity: "0.9" },
  bannerBtn: { padding: "14px 28px", background: "#fff", color: "#4f46e5", borderRadius: "8px", textDecoration: "none", fontWeight: "bold", fontSize: "1rem", whiteSpace: "nowrap", transition: "transform 0.2s" }
};
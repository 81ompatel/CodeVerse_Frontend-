import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Submissions = () => {
  const [hackathons, setHackathons] = useState([]);
  const [hackathonId, setHackathonId] = useState("");
  const [submissions, setSubmissions] = useState([]);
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

  const loadSubmissions = async (id) => {
    if (!id) {
      setSubmissions([]);
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`/submissions/hackathon/${id}`);
      setSubmissions(res.data.data);
    } catch (e) {
      toast.error("Failed to load submissions");
    } finally {
      setLoading(false);
    }
  };

  const handleHackathonChange = (e) => {
    const id = e.target.value;
    setHackathonId(id);
    loadSubmissions(id);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>📁 Hackathon Submissions</h2>
        <p style={styles.subtitle}>Review projects submitted by participating teams.</p>
      </div>

      <div style={styles.selectorCard}>
        <label style={styles.label}>Select Hackathon:</label>
        <select value={hackathonId} onChange={handleHackathonChange} style={styles.select}>
          <option value="">-- Choose Hackathon --</option>
          {hackathons.map(h => (
            <option key={h._id} value={h._id}>{h.title}</option>
          ))}
        </select>
      </div>

      {hackathonId && (
        <div style={styles.content}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>Submitted Projects ({submissions.length})</h3>
          </div>
          
          {loading ? <p>Loading...</p> : submissions.length === 0 ? (
            <p style={{ color: "#888", fontStyle: "italic" }}>No submissions yet for this event.</p>
          ) : (
            <div style={styles.grid}>
              {submissions.map(sub => (
                <div key={sub._id} style={styles.subCard}>
                  <div style={styles.subHeader}>
                    <h4 style={styles.teamName}>{sub.team?.name || "Unknown Team"}</h4>
                    <span style={styles.badge(sub.status)}>{sub.status}</span>
                  </div>
                  
                  <div style={styles.links}>
                    {sub.githubLink ? <a href={sub.githubLink} target="_blank" rel="noreferrer" style={styles.link}>📦 GitHub Repo</a> : <span style={styles.noLink}>No GitHub</span>}
                    {sub.fileLink ? <a href={sub.fileLink} target="_blank" rel="noreferrer" style={styles.link}>📁 Project Files</a> : <span style={styles.noLink}>No Files</span>}
                    {sub.pptLink ? <a href={sub.pptLink} target="_blank" rel="noreferrer" style={styles.link}>📊 Presentation</a> : <span style={styles.noLink}>No PPT</span>}
                  </div>
                  
                  <div style={styles.metaInfo}>
                    <span style={styles.date}>Submitted: {new Date(sub.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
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
  selectorCard: { background: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 4px rgba(0,0,0,0.05)", marginBottom: "30px", display: "flex", alignItems: "center", gap: "15px" },
  label: { fontSize: "14px", fontWeight: "600", color: "#475569" },
  select: { padding: "10px 15px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "15px", outline: "none", width: "300px", fontFamily: "inherit", cursor: "pointer" },
  content: { background: "#fff", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" },
  cardHeader: { borderBottom: "2px solid #e2e8f0", paddingBottom: "15px", marginBottom: "20px" },
  cardTitle: { margin: 0, color: "#334155", fontSize: "1.4rem" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" },
  subCard: { background: "#f8fafc", border: "1px solid #e2e8f0", padding: "20px", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "15px", borderTop: "4px solid #10b981" },
  subHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  teamName: { margin: 0, fontSize: "1.2rem", color: "#1e293b", fontWeight: "700" },
  badge: (status) => ({ padding: "4px 10px", borderRadius: "12px", fontSize: "11px", fontWeight: "bold", textTransform: "uppercase",
    backgroundColor: status === "submitted" ? "#dcfce7" : status === "underReview" ? "#fef08a" : "#fee2e2",
    color: status === "submitted" ? "#166534" : status === "underReview" ? "#854d0e" : "#991b1b"
  }),
  links: { display: "flex", flexDirection: "column", gap: "8px", background: "#fff", padding: "15px", borderRadius: "8px", border: "1px solid #e2e8f0" },
  link: { fontSize: "14px", color: "#2563eb", textDecoration: "none", fontWeight: "500", display: "inline-flex", alignItems: "center", gap: "5px" },
  noLink: { fontSize: "14px", color: "#94a3b8", fontStyle: "italic" },
  metaInfo: { borderTop: "1px solid #e2e8f0", paddingTop: "10px", marginTop: "auto" },
  date: { fontSize: "12px", color: "#64748b" }
};

export default Submissions;
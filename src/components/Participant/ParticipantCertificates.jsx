import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ParticipantCertificates = () => {
  const [hackathons, setHackathons] = useState([]);

  useEffect(() => {
    loadHackathons();
  }, []);

  const loadHackathons = async () => {
    try {
      const res = await axios.get("/hackathons");
      // Only show completed hackathons where results are declared
      setHackathons(res.data.data.filter(h => h.status === "completed"));
    } catch (e) {
      toast.error("Failed to load hackathons");
    }
  };

  const downloadCertificate = (title) => {
    // In a real app, this would use html2pdf or window.print on a hidden element.
    // We are mocking the generation.
    toast.success(`Downloading certificate for ${title} 📄`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🎓 My Certificates & Results</h2>
        <p style={styles.subtitle}>View completed hackathons and download your participation/winner certificates.</p>
      </div>

      <div style={styles.grid}>
        {hackathons.length === 0 ? (
          <p style={styles.empty}>No hackathon results have been declared yet.</p>
        ) : (
          hackathons.map((h) => (
            <div key={h._id} style={styles.card}>
              <div style={styles.certRibbon}>CERTIFIED</div>
              <h3 style={styles.hackTitle}>{h.title}</h3>
              <p style={styles.date}>Date: {new Date(h.startDate).toLocaleDateString()} - {new Date(h.endDate).toLocaleDateString()}</p>
              
              <div style={styles.certBody}>
                <p>This certifies that you successfully participated in <strong>{h.title}</strong>.</p>
              </div>

              <div style={styles.actions}>
                <button style={styles.downloadBtn} onClick={() => downloadCertificate(h.title)}>
                  ⬇️ Download PDF
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: "40px", fontFamily: "'Inter', sans-serif", backgroundColor: "#f8fafc", minHeight: "100vh" },
  header: { marginBottom: "30px", textAlign: "center" },
  title: { fontSize: "2.2rem", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "8px", fontSize: "1.1rem" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "30px", maxWidth: "1200px", margin: "0 auto" },
  empty: { color: "#94a3b8", fontStyle: "italic", textAlign: "center", gridColumn: "1/-1", fontSize: "1.2rem", marginTop: "50px" },
  card: { 
    background: "#fff", padding: "30px", borderRadius: "16px", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)", 
    position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", border: "1px solid #e2e8f0"
  },
  certRibbon: {
    position: "absolute", top: "20px", right: "-30px", background: "#f59e0b", color: "#fff", 
    padding: "5px 40px", transform: "rotate(45deg)", fontSize: "12px", fontWeight: "bold", letterSpacing: "1px"
  },
  hackTitle: { margin: "0 0 5px 0", color: "#1e293b", fontSize: "1.5rem" },
  date: { margin: 0, color: "#94a3b8", fontSize: "13px" },
  certBody: { margin: "25px 0", padding: "20px", background: "#f8fafc", borderRadius: "8px", borderLeft: "4px solid #3b82f6", fontSize: "14px", color: "#475569", lineHeight: "1.6" },
  actions: { marginTop: "auto", display: "flex", justifyContent: "center" },
  downloadBtn: { padding: "12px 25px", backgroundColor: "#3b82f6", color: "#fff", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "600", cursor: "pointer", transition: "0.2s", width: "100%" }
};

export default ParticipantCertificates;
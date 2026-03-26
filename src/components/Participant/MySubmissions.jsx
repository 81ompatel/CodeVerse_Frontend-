import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const MySubmissions = () => {
  const [hackathons, setHackathons] = useState([]);
  const [hackathonId, setHackathonId] = useState("");
  const [teamId, setTeamId] = useState("");
  const [myTeams, setMyTeams] = useState([]);
  const [existingSubmission, setExistingSubmission] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    githubLink: "",
    fileLink: "",
    pptLink: ""
  });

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

  const loadMyTeams = async (hId) => {
    try {
      const res = await axios.get(`/teams/hackathon/${hId}`);
      const userStr = localStorage.getItem("user");
      const user = userStr ? JSON.parse(userStr) : null;
      // Filter teams where user is leader (assuming only leaders submit for MVP)
      const teams = res.data.data.filter(t => t.leader?._id === user?._id);
      setMyTeams(teams);
      if(teams.length > 0) setTeamId(teams[0]._id);
    } catch (e) {
      console.log("Error loading teams");
    }
  };

  const checkExistingSubmission = async (hId) => {
    try {
      setLoading(true);
      const res = await axios.get(`/submissions/hackathon/${hId}`);
      const userStr = localStorage.getItem("user");
      const user = userStr ? JSON.parse(userStr) : null;
      
      // Find submission where user is leader of the team
      const mySub = res.data.data.find(s => s.team?.leader === user?._id || s.team?._id === teamId);
      if (mySub) {
        setExistingSubmission(mySub);
        setForm({
          githubLink: mySub.githubLink,
          fileLink: mySub.fileLink,
          pptLink: mySub.pptLink
        });
      } else {
        setExistingSubmission(null);
        setForm({ githubLink: "", fileLink: "", pptLink: "" });
      }
    } catch (e) {
      console.log("Error finding submission", e);
    } finally {
      setLoading(false);
    }
  };

  const handleHackathonChange = (e) => {
    const id = e.target.value;
    setHackathonId(id);
    if(id){
      loadMyTeams(id);
      checkExistingSubmission(id);
    } else {
      setExistingSubmission(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!hackathonId || !teamId) return toast.error("Select hackathon and team");
    
    setSubmitting(true);
    try {
      await axios.post("/submissions", {
        hackathon: hackathonId,
        team: teamId,
        ...form
      });
      toast.success("Project submitted successfully! 🚀");
      checkExistingSubmission(hackathonId);
    } catch (err) {
      toast.error(err.response?.data?.message || "Error submitting project");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>📤 Project Submission</h2>
        <p style={styles.subtitle}>Submit your hackathon project links and resources.</p>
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

      {loading && <p>Loading submission data...</p>}

      {!loading && hackathonId && myTeams.length === 0 && (
        <div style={styles.alertCard}>
          <p>⚠️ You are not the leader of any team for this hackathon. Only Team Leaders can submit projects.</p>
        </div>
      )}

      {!loading && hackathonId && myTeams.length > 0 && (
        <div style={styles.formCard}>
          <div style={styles.cardHeader}>
            <h3 style={styles.cardTitle}>{existingSubmission ? "Update Submission" : "New Submission"}</h3>
            {existingSubmission && (
              <span style={styles.badge(existingSubmission.status)}>{existingSubmission.status}</span>
            )}
          </div>
          
          <form style={styles.form} onSubmit={handleSubmit}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Select Team</label>
              <select required value={teamId} onChange={(e) => setTeamId(e.target.value)} style={styles.select}>
                {myTeams.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
              </select>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>GitHub Repository Link</label>
              <input type="url" placeholder="https://github.com/username/repo" value={form.githubLink} onChange={(e)=>setForm({...form, githubLink: e.target.value})} style={styles.input} />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Project Demo/File Link (Google Drive, Zip, etc.)</label>
              <input type="url" placeholder="https://..." value={form.fileLink} onChange={(e)=>setForm({...form, fileLink: e.target.value})} style={styles.input} />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Presentation Slides Link (PPT)</label>
              <input type="url" placeholder="https://..." value={form.pptLink} onChange={(e)=>setForm({...form, pptLink: e.target.value})} style={styles.input} />
            </div>

            <button type="submit" disabled={submitting} style={styles.button}>
              {submitting ? "Submitting..." : existingSubmission ? "Update Submission" : "Submit Project"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: "40px", fontFamily: "'Inter', sans-serif", backgroundColor: "#f8fafc", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center" },
  header: { textAlign: "center", marginBottom: "30px" },
  title: { fontSize: "2.2rem", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "8px", fontSize: "1.1rem" },
  selectorCard: { background: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 4px rgba(0,0,0,0.05)", marginBottom: "30px", display: "flex", alignItems: "center", gap: "15px", width: "100%", maxWidth: "600px" },
  label: { fontSize: "14px", fontWeight: "600", color: "#475569" },
  select: { padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "15px", fontFamily: "inherit", cursor: "pointer", width: "100%", outline: "none" },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "15px", fontFamily: "inherit", outline: "none" },
  formCard: { background: "#fff", padding: "30px", borderRadius: "16px", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)", width: "100%", maxWidth: "600px", borderTop: "5px solid #8b5cf6" },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: "15px", marginBottom: "20px" },
  cardTitle: { margin: 0, color: "#1e293b", fontSize: "1.4rem" },
  badge: (status) => ({ padding: "6px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold", textTransform: "uppercase",
    backgroundColor: status === "submitted" ? "#dcfce7" : status === "underReview" ? "#fef08a" : "#fee2e2",
    color: status === "submitted" ? "#166534" : status === "underReview" ? "#854d0e" : "#991b1b"
  }),
  form: { display: "flex", flexDirection: "column", gap: "20px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "8px" },
  button: { padding: "14px", backgroundColor: "#8b5cf6", color: "#fff", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "600", cursor: "pointer", transition: "0.2s", marginTop: "10px" },
  alertCard: { background: "#fef2f2", padding: "20px", borderRadius: "12px", borderLeft: "4px solid #ef4444", color: "#b91c1c", fontWeight: "500", width: "100%", maxWidth: "600px" }
};

export default MySubmissions;
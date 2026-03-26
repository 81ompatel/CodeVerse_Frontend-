import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const EvaluateSubmission = () => {
  const [hackathons, setHackathons] = useState([]);
  const [hackathonId, setHackathonId] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Evaluation modal/form state
  const [evaluatingSub, setEvaluatingSub] = useState(null);
  const [scores, setScores] = useState({
    innovationScore: 0,
    technicalScore: 0,
    uiuxScore: 0,
    presentationScore: 0,
    comments: ""
  });
  const [sum, setSum] = useState(0);

  useEffect(() => {
    loadHackathons();
  }, []);

  useEffect(() => {
    const total = Number(scores.innovationScore) + Number(scores.technicalScore) + Number(scores.uiuxScore) + Number(scores.presentationScore);
    setSum(total);
  }, [scores]);

  const loadHackathons = async () => {
    try {
      const res = await axios.get("/hackathons");
      // Load published or completed hackathons
      setHackathons(res.data.data.filter(h => h.status !== "draft"));
    } catch (e) {
      toast.error("Failed to load hackathons");
    }
  };

  const loadSubmissions = async (id) => {
    if(!id) {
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
    setEvaluatingSub(null);
  };

  const openEvaluation = (sub) => {
    setEvaluatingSub(sub);
    setScores({ innovationScore: 0, technicalScore: 0, uiuxScore: 0, presentationScore: 0, comments: "" });
  };

  const submitEvaluation = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/evaluations", {
        submission: evaluatingSub._id,
        ...scores
      });
      toast.success("Score submitted successfully! 🎯");
      setEvaluatingSub(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit evaluation");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>⚖️ Evaluate Submissions</h2>
        <p style={styles.subtitle}>Review projects and provide detailed scoring.</p>
      </div>

      <div style={styles.content}>
        
        <div style={styles.leftCol}>
          <div style={styles.card}>
            <label style={styles.label}>Select Hackathon:</label>
            <select value={hackathonId} onChange={handleHackathonChange} style={styles.select}>
              <option value="">-- Choose Hackathon --</option>
              {hackathons.map(h => (
                <option key={h._id} value={h._id}>{h.title}</option>
              ))}
            </select>
          </div>

          {hackathonId && (
            <div style={{...styles.card, marginTop: "20px"}}>
              <h3 style={styles.cardTitle}>Submissions ({submissions.length})</h3>
              {loading ? <p>Loading...</p> : submissions.length === 0 ? (
                <p style={{color: "#888", fontStyle: "italic"}}>No submissions yet.</p>
              ) : (
                <div style={styles.list}>
                  {submissions.map(sub => (
                    <div key={sub._id} style={evaluatingSub?._id === sub._id ? styles.activeSubItem : styles.subItem}>
                      <div style={styles.subHeader}>
                        <h4 style={styles.teamName}>{sub.team?.name}</h4>
                        <span style={styles.badge(sub.status)}>{sub.status}</span>
                      </div>
                      <div style={styles.links}>
                        {sub.githubLink && <a href={sub.githubLink} target="_blank" rel="noreferrer" style={styles.link}>📦 GitHub</a>}
                        {sub.fileLink && <a href={sub.fileLink} target="_blank" rel="noreferrer" style={styles.link}>📁 Files</a>}
                        {sub.pptLink && <a href={sub.pptLink} target="_blank" rel="noreferrer" style={styles.link}>📊 PPT</a>}
                      </div>
                      <button style={styles.evalBtn} onClick={() => openEvaluation(sub)}>
                        Evaluate Project
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div style={styles.rightCol}>
          {evaluatingSub ? (
            <div style={styles.evalCard}>
              <div style={styles.evalHeader}>
                <h3 style={styles.evalTitle}>Score: {evaluatingSub.team?.name}</h3>
                <span style={styles.totalBadge}>Total: {sum}/40</span>
              </div>

              <form style={styles.form} onSubmit={submitEvaluation}>
                
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Innovation Score (0-10)</label>
                  <input type="number" min="0" max="10" required 
                         value={scores.innovationScore} 
                         onChange={(e)=>setScores({...scores, innovationScore: e.target.value})} 
                         style={styles.input} />
                </div>
                
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Technical Score (0-10)</label>
                  <input type="number" min="0" max="10" required 
                         value={scores.technicalScore} 
                         onChange={(e)=>setScores({...scores, technicalScore: e.target.value})} 
                         style={styles.input} />
                </div>
                
                <div style={styles.inputGroup}>
                  <label style={styles.label}>UI/UX Score (0-10)</label>
                  <input type="number" min="0" max="10" required 
                         value={scores.uiuxScore} 
                         onChange={(e)=>setScores({...scores, uiuxScore: e.target.value})} 
                         style={styles.input} />
                </div>
                
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Presentation Score (0-10)</label>
                  <input type="number" min="0" max="10" required 
                         value={scores.presentationScore} 
                         onChange={(e)=>setScores({...scores, presentationScore: e.target.value})} 
                         style={styles.input} />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Judge Comments</label>
                  <textarea placeholder="Provide constructive feedback..." 
                            value={scores.comments} 
                            onChange={(e)=>setScores({...scores, comments: e.target.value})} 
                            style={{...styles.input, minHeight: "80px"}} />
                </div>

                <button type="submit" style={styles.submitBtn}>Submit Evaluation</button>
                <button type="button" onClick={()=>setEvaluatingSub(null)} style={styles.cancelBtn}>Cancel</button>
              </form>
            </div>
          ) : (
            <div style={styles.placeholderCard}>
              <p style={{color: "#94a3b8", fontSize: "1.2rem"}}>Select a submission to start evaluating.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

const styles = {
  container: { padding: "30px", fontFamily: "'Inter', sans-serif", backgroundColor: "#f8fafc", minHeight: "100vh" },
  header: { marginBottom: "25px" },
  title: { fontSize: "2rem", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "5px" },
  content: { display: "flex", gap: "30px", alignItems: "flex-start", flexWrap: "wrap" },
  leftCol: { flex: "1 1 400px", display: "flex", flexDirection: "column" },
  rightCol: { flex: "1.5 1 500px" },
  card: { background: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" },
  label: { fontSize: "14px", fontWeight: "600", color: "#475569", marginBottom: "8px", display: "block" },
  select: { width: "100%", padding: "10px 15px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "15px", outline: "none", fontFamily: "inherit", cursor: "pointer" },
  cardTitle: { margin: "0 0 15px 0", color: "#334155", fontSize: "1.3rem" },
  list: { display: "flex", flexDirection: "column", gap: "15px", maxHeight: "60vh", overflowY: "auto", paddingRight: "5px" },
  subItem: { background: "#f8fafc", border: "1px solid #e2e8f0", padding: "15px", borderRadius: "8px", display: "flex", flexDirection: "column", gap: "10px", transition: "all 0.2s" },
  activeSubItem: { background: "#eef2ff", border: "1px solid #6366f1", borderLeft: "4px solid #4f46e5", padding: "15px", borderRadius: "8px", display: "flex", flexDirection: "column", gap: "10px" },
  subHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  teamName: { margin: 0, fontSize: "1.1rem", color: "#1e293b", fontWeight: "600" },
  badge: (status) => ({ padding: "4px 8px", borderRadius: "12px", fontSize: "10px", fontWeight: "bold", textTransform: "uppercase",
    backgroundColor: status === "submitted" ? "#dcfce7" : status === "underReview" ? "#fef08a" : "#fee2e2",
    color: status === "submitted" ? "#166534" : status === "underReview" ? "#854d0e" : "#991b1b"
  }),
  links: { display: "flex", gap: "15px", background: "#fff", padding: "10px", borderRadius: "6px", border: "1px solid #e2e8f0" },
  link: { fontSize: "13px", color: "#2563eb", textDecoration: "none", fontWeight: "500" },
  evalBtn: { padding: "8px", width: "100%", backgroundColor: "#fff", color: "#4f46e5", border: "1px solid #4f46e5", borderRadius: "6px", cursor: "pointer", fontWeight: "600", fontSize: "13px", transition: "0.2s" },
  
  evalCard: { background: "#fff", padding: "30px", borderRadius: "16px", boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)", borderTop: "5px solid #4f46e5" },
  evalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: "15px", marginBottom: "20px" },
  evalTitle: { margin: 0, color: "#1e293b", fontSize: "1.5rem" },
  totalBadge: { background: "#4f46e5", color: "#fff", padding: "6px 15px", borderRadius: "20px", fontSize: "14px", fontWeight: "bold" },
  form: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  inputGroup: { display: "flex", flexDirection: "column", gridColumn: "span 1" },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "15px", outline: "none", fontFamily: "inherit" },
  submitBtn: { gridColumn: "span 2", padding: "14px", backgroundColor: "#4f46e5", color: "#fff", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: "600", cursor: "pointer", marginTop: "10px" },
  cancelBtn: { gridColumn: "span 2", padding: "10px", backgroundColor: "transparent", color: "#64748b", border: "none", fontSize: "14px", cursor: "pointer", fontWeight: "600" },
  placeholderCard: { background: "#f1f5f9", border: "2px dashed #cbd5e1", height: "300px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "16px" }
};

export default EvaluateSubmission;
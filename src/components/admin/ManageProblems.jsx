import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ManageProblems = () => {
  const [hackathons, setHackathons] = useState([]);
  const [hackathonId, setHackathonId] = useState("");
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const initialForm = {
    title: "",
    description: "",
    pdfLink: "",
    githubTemplate: "",
    isActive: true
  };
  
  const [form, setForm] = useState(initialForm);

  // Load Hackathons
  const loadHackathons = async () => {
    try {
      const res = await axios.get("/hackathons");
      setHackathons(res.data.data);
    } catch (e) {
      toast.error("Failed to load hackathons");
    }
  };

  // Load Problems
  const loadProblems = async (selectedId) => {
    const id = selectedId || hackathonId;
    if (!id) {
      setProblems([]);
      return;
    }
    try {
      const res = await axios.get(`/problems/hackathon/${id}`);
      setProblems(res.data.data);
    } catch (e) {
      toast.error("Failed to load problems");
    }
  };

  const handleHackathonChange = (e) => {
    const id = e.target.value;
    setHackathonId(id);
    loadProblems(id);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  // Add Problem
  const addProblem = async (e) => {
    e.preventDefault();
    if (!hackathonId) {
      toast.error("Please select a hackathon first.");
      return;
    }

    setLoading(true);
    try {
      await axios.post("/problems", {
        ...form,
        hackathon: hackathonId
      });
      toast.success("Problem statement added successfully! 🎉");
      setForm(initialForm);
      loadProblems();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error adding problem");
    } finally {
      setLoading(false);
    }
  };

  const deleteProblem = async (id) => {
    if (!window.confirm("Delete this problem statement?")) return;
    try {
      await axios.delete(`/problems/${id}`);
      toast.success("Problem deleted");
      loadProblems();
    } catch (e) {
      toast.error("Error deleting problem");
    }
  };

  const toggleStatus = async (problem) => {
    try {
      await axios.put(`/problems/${problem._id}`, { isActive: !problem.isActive });
      toast.success("Status updated");
      loadProblems();
    } catch (e) {
      toast.error("Error updating status");
    }
  };

  useEffect(() => {
    loadHackathons();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🧩 Manage Problem Statements</h2>
        <p style={styles.subtitle}>Define the challenges for your hackathons.</p>
      </div>

      <div style={styles.selectorCard}>
        <label style={styles.label}>Select Hackathon context:</label>
        <select value={hackathonId} onChange={handleHackathonChange} style={styles.select}>
          <option value="">-- Choose Hackathon --</option>
          {hackathons.map(h => (
            <option key={h._id} value={h._id}>{h.title}</option>
          ))}
        </select>
      </div>

      {hackathonId && (
        <div style={styles.content}>
          <div style={styles.formCard}>
            <h3 style={styles.cardTitle}>Add Problem Statement</h3>
            <form style={styles.form} onSubmit={addProblem}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Title</label>
                <input required name="title" placeholder="Problem Title" value={form.title} onChange={handleChange} style={styles.input} />
              </div>
              
              <div style={styles.inputGroup}>
                <label style={styles.label}>Description</label>
                <textarea required name="description" placeholder="Problem details..." value={form.description} onChange={handleChange} style={{...styles.input, minHeight: "100px"}} />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>PDF Resource Link (Optional)</label>
                <input type="url" name="pdfLink" placeholder="https://..." value={form.pdfLink} onChange={handleChange} style={styles.input} />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>GitHub Template Repository (Optional)</label>
                <input type="url" name="githubTemplate" placeholder="https://github.com/..." value={form.githubTemplate} onChange={handleChange} style={styles.input} />
              </div>

              <div style={styles.checkboxGroup}>
                <input type="checkbox" name="isActive" id="isActive" checked={form.isActive} onChange={handleChange} style={styles.checkbox} />
                <label htmlFor="isActive" style={styles.label}>Active (Available for teams)</label>
              </div>

              <button type="submit" disabled={loading} style={styles.button}>
                {loading ? "Adding..." : "Add Problem Statement"}
              </button>
            </form>
          </div>

          <div style={styles.listCard}>
            <h3 style={styles.cardTitle}>Problem Statements</h3>
            <div style={styles.list}>
              {problems.length === 0 ? <p style={{color:"#888"}}>No problem statements found.</p> : problems.map(p => (
                <div key={p._id} style={styles.problemItem}>
                  <div style={styles.itemHeader}>
                    <h4 style={styles.itemTitle}>{p.title}</h4>
                    <span style={styles.badge(p.isActive)}>{p.isActive ? "Active" : "Inactive"}</span>
                  </div>
                  <p style={styles.itemDesc}>{p.description}</p>
                  
                  <div style={styles.links}>
                    {p.pdfLink && <a href={p.pdfLink} target="_blank" rel="noreferrer" style={styles.link}>📄 PDF</a>}
                    {p.githubTemplate && <a href={p.githubTemplate} target="_blank" rel="noreferrer" style={styles.link}>📦 GitHub Template</a>}
                  </div>

                  <div style={styles.actions}>
                    <button style={styles.toggleBtn} onClick={()=>toggleStatus(p)}>
                      {p.isActive ? "Deactivate" : "Activate"}
                    </button>
                    <button style={styles.delBtn} onClick={()=>deleteProblem(p._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "#f8fafc",
    minHeight: "100vh"
  },
  header: { marginBottom: "20px" },
  title: { fontSize: "2rem", color: "#1e293b", margin: 0 },
  subtitle: { color: "#64748b", marginTop: "5px" },
  selectorCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    marginBottom: "30px",
    display: "flex",
    alignItems: "center",
    gap: "15px"
  },
  select: {
    padding: "10px 15px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    outline: "none",
    width: "300px",
    fontFamily: "inherit",
    cursor: "pointer"
  },
  content: { display: "flex", gap: "30px", alignItems: "flex-start", flexWrap: "wrap" },
  formCard: {
    flex: "1 1 400px",
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"
  },
  listCard: { flex: "2 1 500px" },
  cardTitle: { margin: "0 0 20px 0", color: "#334155", borderBottom: "2px solid #e2e8f0", paddingBottom: "10px" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "13px", fontWeight: "600", color: "#475569" },
  input: {
    padding: "10px 12px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.2s",
    fontFamily: "inherit"
  },
  checkboxGroup: { display: "flex", alignItems: "center", gap: "8px", marginTop: "5px" },
  checkbox: { width: "16px", height: "16px", cursor: "pointer" },
  button: {
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
    transition: "background 0.2s"
  },
  list: { display: "flex", flexDirection: "column", gap: "15px" },
  problemItem: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
    borderLeft: "4px solid #2563eb",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  itemHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  itemTitle: { margin: 0, fontSize: "1.2rem", color: "#1e293b" },
  itemDesc: { fontSize: "14px", color: "#475569", margin: "5px 0" },
  badge: (isActive) => ({
    padding: "4px 8px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: "bold",
    textTransform: "uppercase",
    backgroundColor: isActive ? "#dcfce7" : "#fee2e2",
    color: isActive ? "#166534" : "#b91c1c"
  }),
  links: { display: "flex", gap: "15px", marginTop: "5px" },
  link: { fontSize: "13px", color: "#2563eb", textDecoration: "none", fontWeight: "500" },
  actions: { display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" },
  toggleBtn: { padding: "6px 12px", border: "1px solid #cbd5e1", background: "#f8fafc", borderRadius: "4px", fontSize: "12px", cursor: "pointer", fontWeight: "600", color: "#475569" },
  delBtn: { padding: "6px 12px", backgroundColor: "#fee2e2", color: "#b91c1c", border: "none", borderRadius: "4px", fontSize: "12px", cursor: "pointer", fontWeight: "600" }
};

export default ManageProblems;
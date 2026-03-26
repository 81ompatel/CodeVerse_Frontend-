import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ManageHackathons = () => {
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const initialForm = {
    title: "",
    description: "",
    status: "draft",
    eventType: "online",
    paymentType: "free",
    minTeamSize: 1,
    maxTeamSize: 5,
    location: "",
    prizeDetails: "",
    registrationStart: "",
    registrationEnd: ""
  };
  
  const [form, setForm] = useState(initialForm);

  const loadHackathons = async () => {
    try {
      const res = await axios.get("/hackathons");
      setHackathons(res.data.data);
    } catch (error) {
      toast.error("Failed to load hackathons");
    }
  };

  useEffect(() => {
    loadHackathons();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createHackathon = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("/hackathons", form);
      toast.success("Hackathon created successfully! 🎉");
      setForm(initialForm);
      loadHackathons();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error creating hackathon");
    } finally {
      setLoading(false);
    }
  };

  const deleteHackathon = async (id) => {
    if(!window.confirm("Are you sure you want to delete this hackathon?")) return;
    try {
      await axios.delete(`/hackathons/${id}`);
      toast.success("Hackathon deleted");
      loadHackathons();
    } catch (error) {
      toast.error("Error deleting hackathon");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>🚀 Manage Hackathons</h2>
        <p style={styles.subtitle}>Create, update, and monitor your upcoming hackathons.</p>
      </div>

      <div style={styles.content}>
        <div style={styles.formCard}>
          <h3 style={styles.cardTitle}>Create New Hackathon</h3>
          <form style={styles.form} onSubmit={createHackathon}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Title</label>
              <input required name="title" placeholder="Event Title" value={form.title} onChange={handleChange} style={styles.input} />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Description</label>
              <textarea required name="description" placeholder="Provide event details..." value={form.description} onChange={handleChange} style={{...styles.input, minHeight: "80px"}} />
            </div>

            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Event Type</label>
                <select name="eventType" value={form.eventType} onChange={handleChange} style={styles.input}>
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                </select>
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Payment Type</label>
                <select name="paymentType" value={form.paymentType} onChange={handleChange} style={styles.input}>
                  <option value="free">Free</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Status</label>
                <select name="status" value={form.status} onChange={handleChange} style={styles.input}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Min Team Size</label>
                <input required type="number" min="1" name="minTeamSize" value={form.minTeamSize} onChange={handleChange} style={styles.input} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Max Team Size</label>
                <input required type="number" min="1" name="maxTeamSize" value={form.maxTeamSize} onChange={handleChange} style={styles.input} />
              </div>
            </div>

            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Start Date</label>
                <input type="date" name="registrationStart" value={form.registrationStart} onChange={handleChange} style={styles.input} />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>End Date</label>
                <input type="date" name="registrationEnd" value={form.registrationEnd} onChange={handleChange} style={styles.input} />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Location</label>
              <input name="location" placeholder="e.g. Virtual or City, Country" value={form.location} onChange={handleChange} style={styles.input} />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Prize Details</label>
              <input name="prizeDetails" placeholder="e.g. $10,000 Total Pool" value={form.prizeDetails} onChange={handleChange} style={styles.input} />
            </div>

            <button type="submit" disabled={loading} style={styles.button}>
              {loading ? "Creating..." : "Create Hackathon"}
            </button>
          </form>
        </div>

        <div style={styles.listCard}>
          <h3 style={styles.cardTitle}>Existing Hackathons</h3>
          <div style={styles.grid}>
            {hackathons.length === 0 ? <p style={{color:"#888"}}>No hackathons found.</p> : hackathons.map(h => (
              <div key={h._id} style={styles.hackathonItem}>
                <div style={styles.itemHeader}>
                  <h4 style={styles.itemTitle}>{h.title}</h4>
                  <span style={styles.badge(h.status)}>{h.status}</span>
                </div>
                <p style={styles.itemDesc}>{h.description}</p>
                <div style={styles.itemMeta}>
                  <span>📍 {h.eventType}</span>
                  <span>👥 {h.minTeamSize}-{h.maxTeamSize} Members</span>
                  <span>💰 {h.paymentType}</span>
                </div>
                <div style={styles.actions}>
                  <button style={styles.delBtn} onClick={()=>deleteHackathon(h._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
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
  header: {
    marginBottom: "30px"
  },
  title: {
    fontSize: "2rem",
    color: "#1e293b",
    margin: 0
  },
  subtitle: {
    color: "#64748b",
    marginTop: "5px"
  },
  content: {
    display: "flex",
    gap: "30px",
    alignItems: "flex-start",
    flexWrap: "wrap"
  },
  formCard: {
    flex: "1 1 450px",
    background: "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
  },
  listCard: {
    flex: "2 1 600px"
  },
  cardTitle: {
    margin: "0 0 20px 0",
    color: "#334155",
    borderBottom: "2px solid #e2e8f0",
    paddingBottom: "10px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  row: {
    display: "flex",
    gap: "15px"
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    flex: 1
  },
  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#475569"
  },
  input: {
    padding: "10px 12px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.2s",
    fontFamily: "inherit"
  },
  button: {
    padding: "12px",
    backgroundColor: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
    transition: "background 0.2s"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px"
  },
  hackathonItem: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    borderLeft: "4px solid #4f46e5"
  },
  itemHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  itemTitle: {
    margin: 0,
    fontSize: "1.1rem",
    color: "#1e293b"
  },
  badge: (status) => ({
    padding: "4px 8px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: "bold",
    textTransform: "uppercase",
    backgroundColor: status === "published" ? "#dcfce7" : status === "draft" ? "#f1f5f9" : "#ffedd5",
    color: status === "published" ? "#166534" : status === "draft" ? "#475569" : "#9a3412"
  }),
  itemDesc: {
    fontSize: "13px",
    color: "#64748b",
    margin: 0,
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden"
  },
  itemMeta: {
    display: "flex",
    gap: "15px",
    fontSize: "12px",
    color: "#475569",
    marginTop: "10px",
    fontWeight: "500"
  },
  actions: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "flex-end"
  },
  delBtn: {
    padding: "6px 12px",
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
    border: "none",
    borderRadius: "4px",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default ManageHackathons;
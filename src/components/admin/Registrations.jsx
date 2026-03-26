import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Registrations = () => {
  const [hackathons, setHackathons] = useState([]);
  const [hackathonId, setHackathonId] = useState("");
  const [registrations, setRegistrations] = useState([]);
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

  const loadRegistrations = async (id) => {
    if (!id) {
      setRegistrations([]);
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`/registrations/hackathon/${id}`);
      setRegistrations(res.data.data);
    } catch (e) {
      toast.error("Failed to load registrations");
    } finally {
      setLoading(false);
    }
  };

  const handleHackathonChange = (e) => {
    const id = e.target.value;
    setHackathonId(id);
    loadRegistrations(id);
  };

  const updateStatus = async (regId, updateData) => {
    try {
      await axios.put(`/registrations/${regId}`, updateData);
      toast.success("Registration updated successfully");
      loadRegistrations(hackathonId);
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>✅ Manage Registrations</h2>
        <p style={styles.subtitle}>Review, approve applications and track payments.</p>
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
          <h3 style={styles.cardTitle}>Registration List ({registrations.length})</h3>
          
          {loading ? <p>Loading...</p> : registrations.length === 0 ? (
            <p style={{ color: "#888" }}>No registrations found for this event.</p>
          ) : (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.tableHead}>
                    <th style={styles.th}>Participant / Lead</th>
                    <th style={styles.th}>Email</th>
                    <th style={styles.th}>Team Name</th>
                    <th style={styles.th}>Payment Status</th>
                    <th style={styles.th}>Approval</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map(reg => (
                    <tr key={reg._id} style={styles.tableRow}>
                      <td style={styles.td}><strong>{reg.user?.firstName} {reg.user?.lastName}</strong></td>
                      <td style={styles.td}>{reg.user?.email}</td>
                      <td style={styles.td}>{reg.team ? <span style={styles.teamBadge}>{reg.team.name}</span> : <span style={styles.indBadge}>Individual</span>}</td>
                      <td style={styles.td}>
                        <select 
                          value={reg.paymentStatus} 
                          onChange={(e) => updateStatus(reg._id, { paymentStatus: e.target.value, isApproved: reg.isApproved })}
                          style={styles.statusSelect(reg.paymentStatus)}
                        >
                          <option value="pending">Pending</option>
                          <option value="completed">Completed</option>
                          <option value="failed">Failed</option>
                        </select>
                      </td>
                      <td style={styles.td}>
                        <span style={styles.approvalBadge(reg.isApproved)}>{reg.isApproved ? "Approved" : "Pending"}</span>
                      </td>
                      <td style={styles.td}>
                        {!reg.isApproved && (
                          <button style={styles.approveBtn} onClick={() => updateStatus(reg._id, { isApproved: true, paymentStatus: reg.paymentStatus })}>
                            Approve
                          </button>
                        )}
                        {reg.isApproved && (
                          <button style={styles.revokeBtn} onClick={() => updateStatus(reg._id, { isApproved: false, paymentStatus: reg.paymentStatus })}>
                            Revoke
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
  content: { background: "#fff", padding: "25px", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" },
  cardTitle: { margin: "0 0 20px 0", color: "#334155", fontSize: "1.4rem" },
  tableWrapper: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  tableHead: { backgroundColor: "#f1f5f9" },
  th: { padding: "15px", fontSize: "13px", fontWeight: "600", color: "#475569", textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "2px solid #e2e8f0" },
  tableRow: { borderBottom: "1px solid #e2e8f0", transition: "background 0.2s" },
  td: { padding: "15px", fontSize: "14px", color: "#334155", verticalAlign: "middle" },
  teamBadge: { background: "#e0e7ff", color: "#4f46e5", padding: "4px 8px", borderRadius: "6px", fontWeight: "500", fontSize: "12px" },
  indBadge: { background: "#fef3c7", color: "#d97706", padding: "4px 8px", borderRadius: "6px", fontWeight: "500", fontSize: "12px" },
  statusSelect: (status) => ({
    padding: "6px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px", outline: "none", cursor: "pointer", fontWeight: "bold",
    background: status === "completed" ? "#dcfce7" : status === "pending" ? "#fef9c3" : "#fee2e2",
    color: status === "completed" ? "#166534" : status === "pending" ? "#854d0e" : "#991b1b"
  }),
  approvalBadge: (isApproved) => ({
    padding: "6px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold",
    backgroundColor: isApproved ? "#10b981" : "#cbd5e1", color: isApproved ? "#fff" : "#475569"
  }),
  approveBtn: { padding: "8px 12px", backgroundColor: "#10b981", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "600", fontSize: "13px" },
  revokeBtn: { padding: "8px 12px", backgroundColor: "#f43f5e", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }
};

export default Registrations;
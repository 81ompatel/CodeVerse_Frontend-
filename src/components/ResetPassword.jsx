import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useParams, useNavigate, Link } from 'react-router-dom';

export const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error("Passwords do not match!");
            return;
        }
        
        setLoading(true);
        try {
            const res = await axios.post(`/user/resetpassword/${token}`, { password });
            toast.success(res.data.message || "Password reset successful!");
            setTimeout(() => {
                navigate("/");
            }, 2000);
        } catch (err) {
            toast.error(err.response?.data?.message || "Invalid or expired token.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Secure Reset</h2>
                    <p style={styles.subtitle}>Enter your new password below.</p>
                </div>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>New Password</label>
                        <input
                            type="password"
                            required
                            minLength={6}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter new password"
                            style={styles.input}
                        />
                    </div>
                    
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Confirm Password</label>
                        <input
                            type="password"
                            required
                            minLength={6}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm new password"
                            style={styles.input}
                        />
                    </div>

                    <button type="submit" style={styles.button} disabled={loading}>
                        {loading ? "Resetting..." : "Update Password"}
                    </button>
                </form>

                <p style={styles.footerText}>
                    <Link to="/" style={styles.link}>Cancel</Link>
                </p>
            </div>
        </div>
    );
};

const styles = {
    wrapper: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f8fafc",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "20px"
    },
    card: {
        background: "#fff",
        padding: "40px",
        borderRadius: "16px",
        boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",
        width: "100%",
        maxWidth: "400px",
    },
    header: { textAlign: "center", marginBottom: "30px" },
    title: { margin: "0 0 10px 0", color: "#1e293b", fontSize: "1.8rem", fontWeight: "bold" },
    subtitle: { margin: 0, color: "#64748b", fontSize: "0.95rem" },
    form: { display: "flex", flexDirection: "column", gap: "20px" },
    inputGroup: { display: "flex", flexDirection: "column", gap: "6px" },
    label: { fontSize: "0.9rem", color: "#334155", fontWeight: "600" },
    input: { padding: "12px 16px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "1rem", outline: "none", width: "100%", boxSizing: "border-box" },
    button: { backgroundColor: "#0b4f6c", color: "#fff", padding: "12px", borderRadius: "8px", border: "none", fontSize: "1rem", fontWeight: "600", cursor: "pointer", transition: "background-color 0.2s", marginTop: "10px" },
    footerText: { textAlign: "center", marginTop: "25px", fontSize: "0.9rem" },
    link: { color: "#64748b", textDecoration: "none", fontWeight: "600", borderBottom: "1px solid #cbd5e1", paddingBottom: "2px" }
};

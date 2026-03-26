import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

export const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post("/user/forgotpassword", { email });
            toast.success(res.data.message || "Reset link sent!");
            setSuccess(true);
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.wrapper}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Forgot Password</h2>
                    <p style={styles.subtitle}>
                        {success 
                            ? "Check your email for the reset link." 
                            : "Enter your registered email address and we'll send you a link to reset your password."}
                    </p>
                </div>

                {!success && (
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@example.com"
                                style={styles.input}
                            />
                        </div>

                        <button type="submit" style={styles.button} disabled={loading}>
                            {loading ? "Sending..." : "Send Reset Link"}
                        </button>
                    </form>
                )}

                <p style={styles.footerText}>
                    Remember your password?{" "}
                    <Link to="/" style={styles.link}>Back to Login</Link>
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
    subtitle: { margin: 0, color: "#64748b", fontSize: "0.95rem", lineHeight: "1.5" },
    form: { display: "flex", flexDirection: "column", gap: "20px" },
    inputGroup: { display: "flex", flexDirection: "column", gap: "6px" },
    label: { fontSize: "0.9rem", color: "#334155", fontWeight: "600" },
    input: { padding: "12px 16px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "1rem", outline: "none", width: "100%", boxSizing: "border-box" },
    button: { backgroundColor: "#0b4f6c", color: "#fff", padding: "12px", borderRadius: "8px", border: "none", fontSize: "1rem", fontWeight: "600", cursor: "pointer", transition: "background-color 0.2s", marginTop: "10px" },
    footerText: { textAlign: "center", marginTop: "25px", fontSize: "0.9rem", color: "#64748b" },
    link: { color: "#38bdf8", textDecoration: "none", fontWeight: "600" }
};

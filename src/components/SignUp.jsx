import axios from "axios";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const Signup = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const navigate = useNavigate();
  const password = watch("password");

  const SubmitHandlar = async (data) => {
    try {
      const res = await axios.post("/user/register", data);
      
      if (res.status === 201) {
        toast.success("User registered successfully ✅");
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={styles.container}>
      {/* LEFT SIDE IMAGE */}
      <div style={styles.left}>
        <div style={styles.overlay}>
          <h1 style={styles.heroTitle}>Join Codeverse</h1>
          <p style={styles.heroText}>The ultimate platform for hackathons, collaboration, and learning.</p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
          alt="signup"
          style={styles.image}
        />
      </div>

      {/* RIGHT SIDE FORM */}
      <div style={styles.right}>
        <div style={styles.card}>
          <div style={styles.header}>
            <h2 style={styles.title}>Create an Account</h2>
            <p style={styles.subtitle}>Get started with your free account</p>
          </div>

          <form onSubmit={handleSubmit(SubmitHandlar)} style={styles.form}>
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>First Name</label>
                <input
                  type="text"
                  placeholder="First Name"
                  style={{ ...styles.input, borderColor: errors.firstName ? "#ef4444" : "#cbd5e1" }}
                  {...register("firstName", { required: "First name is required" })}
                />
                {errors.firstName && <p style={styles.errorText}>{errors.firstName.message}</p>}
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Last Name</label>
                <input
                  type="text"
                  placeholder="Last Name"
                  style={{ ...styles.input, borderColor: errors.lastName ? "#ef4444" : "#cbd5e1" }}
                  {...register("lastName", { required: "Last name is required" })}
                />
                {errors.lastName && <p style={styles.errorText}>{errors.lastName.message}</p>}
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                style={{ ...styles.input, borderColor: errors.email ? "#ef4444" : "#cbd5e1" }}
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email",
                  },
                })}
              />
              {errors.email && <p style={styles.errorText}>{errors.email.message}</p>}
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                style={{ ...styles.input, borderColor: errors.password ? "#ef4444" : "#cbd5e1" }}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                })}
              />
              {errors.password && <p style={styles.errorText}>{errors.password.message}</p>}
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm password"
                style={{ ...styles.input, borderColor: errors.confirmPassword ? "#ef4444" : "#cbd5e1" }}
                {...register("confirmPassword", {
                  required: "Confirm your password",
                  validate: (value) => value === password || "Passwords do not match",
                })}
              />
              {errors.confirmPassword && <p style={styles.errorText}>{errors.confirmPassword.message}</p>}
            </div>

            <button type="submit" style={styles.button} disabled={isSubmitting}>
              {isSubmitting ? "Signing up..." : "Sign Up"}
            </button>

            <p style={styles.loginText}>
              Already have an account?{" "}
              <Link to="/" style={styles.link}>
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "row",
    height: "100vh",
    width: "100%",
    backgroundColor: "#f8fafc",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  left: {
    flex: 1.2,
    position: "relative",
    display: "flex", // Keep this flex, we'll rely on media queries to hide if needed or it will just squish nicely
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(11, 79, 108, 0.8)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px",
    color: "#fff",
    zIndex: 1,
  },
  heroTitle: {
    fontSize: "3.5rem",
    fontWeight: "bold",
    margin: "0 0 15px 0",
  },
  heroText: {
    fontSize: "1.2rem",
    lineHeight: "1.6",
    margin: 0,
    maxWidth: "80%",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    top: 0,
    left: 0,
  },
  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",
    width: "100%",
    maxWidth: "480px",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  title: {
    margin: "0 0 8px 0",
    color: "#1e293b",
    fontSize: "1.8rem",
    fontWeight: "bold",
  },
  subtitle: {
    margin: 0,
    color: "#64748b",
    fontSize: "0.95rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  row: {
    display: "flex",
    gap: "15px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    flex: 1,
  },
  label: {
    fontSize: "0.9rem",
    color: "#334155",
    fontWeight: "600",
  },
  input: {
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.2s",
    width: "100%",
    boxSizing: "border-box",
  },
  errorText: {
    margin: "2px 0 0 0",
    color: "#ef4444",
    fontSize: "0.8rem",
  },
  button: {
    backgroundColor: "#0b4f6c",
    color: "#fff",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.2s",
    marginTop: "10px",
  },
  loginText: {
    textAlign: "center",
    marginTop: "15px",
    fontSize: "0.9rem",
    color: "#64748b",
  },
  link: {
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "600",
  },
};

// Simple inline responsive handling
if (typeof window !== 'undefined') {
  const styleTag = document.createElement('style');
  styleTag.innerHTML = `
    @media (max-width: 900px) {
      .auth-left-panel {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(styleTag);
}
// Attach class
styles.left.className = "auth-left-panel";

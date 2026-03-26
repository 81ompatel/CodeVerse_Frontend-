import axios from "axios";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "participant@codeverse.com", 
      password: "participant123",        
    }
  });
  const navigate = useNavigate();

  const SubmitHandlar = async (data) => {
    try {
      const res = await axios.post("/user/login", data);
      
      if (res.status === 200) {
        toast.success("Login Success");
        
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        localStorage.setItem("user", JSON.stringify(res.data.data));

        const role = res.data.role.toLowerCase();
        if (role === "user") {
          navigate("/user/home");
        } else if (role === "participant") {
          navigate("/participant");
        } else if (role === "admin" || role === "super-admin") {
          navigate("/admin");
        } else if (role === "judge") {
          navigate("/judge");
        } else {
          toast.error("Invalid Role");
          navigate("/");
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit(SubmitHandlar)} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              style={{...styles.input, borderColor: errors.email ? "#ef4444" : "#cbd5e1" }}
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
              placeholder="Enter your password"
              style={{...styles.input, borderColor: errors.password ? "#ef4444" : "#cbd5e1" }}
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

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-10px' }}>
            <Link to="/forgot-password" style={{ color: '#0b4f6c', fontSize: '0.85rem', textDecoration: 'none', fontWeight: '600', transition: 'color 0.2s' }}>
              Forgot Password?
            </Link>
          </div>

          <button type="submit" style={styles.button} disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </button>

          <p style={styles.signupText}>
            Don't have an account?{" "}
            <Link to="/signup" style={styles.link}>
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",
    width: "100%",
    maxWidth: "400px",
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
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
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
  signupText: {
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
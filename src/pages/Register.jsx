import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios"; // ✅ axios instance
import "../styles/auth.scss";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    org: "",
    password: "",
    confirm: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false); // ✅ prevent double submit

  // ===============================
  // HANDLE INPUT CHANGE
  // ===============================
  const handleChange = (e) => {
    const { name, value } = e.target;

    // only letters & space for name
    if (name === "name") {
      const regex = /^[A-Za-z\s]*$/;
      if (!regex.test(value)) return;
    }

    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  // ===============================
  // HANDLE REGISTER
  // ===============================
  const handleRegister = async (e) => {
    e.preventDefault();

    if (loading) return; // 🔒 block multiple clicks
    setLoading(true);

    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.org.trim()) newErrors.org = "Organization name is required";

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!form.confirm) {
      newErrors.confirm = "Confirm password is required";
    } else if (form.password !== form.confirm) {
      newErrors.confirm = "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      const res = await api.post("/api/auth/register", {
        name: form.name,
        email: form.email,
        organization: form.org,
        password: form.password,
      });

      console.log("Register success:", res.data);
      alert("Account created successfully ✅");
      navigate("/login");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(
        error.response?.data?.message || "Registration failed ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // UI
  // ===============================
  return (
    <div className="auth-wrapper">
      <div className="auth-card tall">
        <h2>Create an account</h2>
        <p className="subtitle">
          Start your WhatsApp Business journey with Whatomate
        </p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            name="name"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <label>Email</label>
          <input
            name="email"
            type="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}

          <label>Organization Name</label>
          <input
            name="org"
            placeholder="Your Company"
            value={form.org}
            onChange={handleChange}
          />
          {errors.org && <span className="error">{errors.org}</span>}

          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="At least 8 characters"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && (
            <span className="error">{errors.password}</span>
          )}

          <label>Confirm Password</label>
          <input
            name="confirm"
            type="password"
            placeholder="Confirm your password"
            value={form.confirm}
            onChange={handleChange}
          />
          {errors.confirm && (
            <span className="error">{errors.confirm}</span>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

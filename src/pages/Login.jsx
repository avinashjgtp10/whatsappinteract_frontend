import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import approve from "../utils/approve";
import { loginSuccess } from "../redux/authSlice";
import { loginApi } from "../services/api";

import FormInput from "../components/FormInput";
import "../styles/auth.scss";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false); // 🔒 double click avoid

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;

    const rules = {
      email: { required: true, email: true },
      password: { required: true, min: 6 },
    };

    const result = approve.value({ email, password }, rules);

    if (!result.approved) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const res = await loginApi({ email, password });

      // ✅ token + redux
      localStorage.setItem("token", res.data.token);
      dispatch(loginSuccess(res.data));

      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <FormInput
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            error={errors.email && errors.email[0]}
          />

          <FormInput
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="******"
            error={errors.password && errors.password[0]}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

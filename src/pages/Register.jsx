import { Link } from "react-router-dom"
import { useState } from "react"
import "../styles/auth.scss"

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    org: "",
    password: "",
    confirm: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleRegister = (e) => {
    e.preventDefault()
    alert("Account created successfully!")
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card tall">
        <div className="logo">
          <span>💬</span>
        </div>

        <h2>Create an account</h2>
        <p className="subtitle">
          Start your WhatsApp Business journey with Whatomate
        </p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            name="name"
            placeholder="John Doe"
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            name="email"
            type="email"
            placeholder="name@example.com"
            onChange={handleChange}
          />

          <label>Organization Name</label>
          <input
            name="org"
            placeholder="Your Company"
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="At least 8 characters"
            onChange={handleChange}
          />

          <label>Confirm Password</label>
          <input
            name="confirm"
            type="password"
            placeholder="Confirm your password"
            onChange={handleChange}
          />

          <button>Create account</button>
        </form>

        <p className="switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

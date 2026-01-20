import { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate, Link } from "react-router-dom"
import approve from "../utils/approve"

import { loginSuccess } from "../redux/authSlice"
import FormInput from "../components/FormInput"
import "../styles/auth.scss"

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // 🔹 STATE (Parent)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({})

  // 🔹 LOGIC
  const handleLogin = (e) => {
    e.preventDefault()   // ✅ VERY IMPORTANT

    const rules = {
      email: { required: true, email: true },
      password: { required: true, min: 6 },
    }

    // ✅ CORRECT approvejs usage
    const result = approve.value({ email, password }, rules)

    if (!result.approved) {
      setErrors(result.errors)
      return
    }

    setErrors({})

    const fakeUser = {
      token: "demo-token",
      user: { email },
    }

    dispatch(loginSuccess(fakeUser))
    localStorage.setItem("token", fakeUser.token)

    navigate("/dashboard", { replace: true })
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          {/* EMAIL – two way communication */}
          <FormInput
            label="Email"
            type="email"
            value={email}                          // ⬇ parent → child
            onChange={(e) => setEmail(e.target.value)} // ⬆ child → parent
            placeholder="name@example.com"
            error={errors.email && errors.email[0]}
          />

          {/* PASSWORD – two way communication */}
          <FormInput
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="******"
            error={errors.password && errors.password[0]}
          />

          <button type="submit">Sign In</button>
        </form>

        <p>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  )
}

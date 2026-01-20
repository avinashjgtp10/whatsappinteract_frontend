import "../styles/dashboard.scss"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="dashboard">

      <div className="stats">
        <div className="card">Total Messages <b>0</b></div>
        <div className="card">Contacts <b>0</b></div>
        <div className="card">Chatbot Sessions <b>0</b></div>
        <div className="card">Campaigns <b>0</b></div>
      </div>

      <div className="content-grid">
        <div className="box">
          <h3>Recent Messages</h3>
        </div>

        <div className="box">
          <h3>Quick Actions</h3>
          <div className="quick-actions">
            <button onClick={() => navigate("/chat")}>
              Start Chat
            </button>

            <button onClick={() => navigate("/campaign/new")}>
              New Campaign
            </button>

            <button onClick={() => navigate("/templates")}>
              Templates
            </button>

            <button onClick={() => navigate("/chatbot")}>
              Chatbot
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}

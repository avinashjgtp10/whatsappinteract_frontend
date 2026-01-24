import "../styles/dashboard.scss"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

// icons
import {
  FiMessageSquare,
  FiUsers,
  FiCpu,
  FiSend,
  FiPlusCircle,
  FiFileText,
  FiZap,
} from "react-icons/fi"

export default function Dashboard() {
  const navigate = useNavigate()

  const [stats] = useState({
    totalMessages: 0,
    contacts: 0,
    chatbotSessions: 0,
    campaigns: 0,
  })

  return (
    <div className="dashboard">

      {/* ================= STATS ================= */}
      <div className="stats">
        <div className="card">
          <div className="card-icon blue">
            <FiMessageSquare />
          </div>
          <div>
            <p>Total Messages</p>
            <h3>{stats.totalMessages}</h3>
          </div>
        </div>

        <div className="card">
          <div className="card-icon green">
            <FiUsers />
          </div>
          <div>
            <p>Contacts</p>
            <h3>{stats.contacts}</h3>
          </div>
        </div>

        <div className="card">
          <div className="card-icon purple">
            <FiCpu />
          </div>
          <div>
            <p>Chatbot Sessions</p>
            <h3>{stats.chatbotSessions}</h3>
          </div>
        </div>

        <div className="card">
          <div className="card-icon orange">
            <FiSend />
          </div>
          <div>
            <p>Campaigns</p>
            <h3>{stats.campaigns}</h3>
          </div>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="content-grid">

        {/* Recent Messages */}
        <div className="box">
          <h3>Recent Messages</h3>
          <p className="muted">No recent messages</p>
        </div>

        {/* Quick Actions */}
        <div className="box">
          <h3>Quick Actions</h3>

          <div className="quick-actions">
            <button onClick={() => navigate("/chat")}>
              <FiMessageSquare /> Start Chat
            </button>

            <button onClick={() => navigate("/campaigns")}>
              <FiPlusCircle /> New Campaign
            </button>

            <button onClick={() => navigate("/templates")}>
              <FiFileText /> Templates
            </button>

            <button onClick={() => navigate("/chatbot")}>
              <FiZap /> Chatbot
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

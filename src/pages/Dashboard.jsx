import "../styles/dashboard.scss"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"


export default function Dashboard() {
  const navigate = useNavigate()

  const [stats, setStats] = useState({
    totalMessages: 0,
    contacts: 0,
    chatbotSessions: 0,
    campaigns: 0,
  })

  

  return (
    <div className="dashboard">

      {/* STATS */}
      <div className="stats">
        <div className="card">
          Total Messages <b>{stats.totalMessages}</b>
        </div>

        <div className="card">
          Contacts <b>{stats.contacts}</b>
        </div>

        <div className="card">
          Chatbot Sessions <b>{stats.chatbotSessions}</b>
        </div>

        <div className="card">
          Campaigns <b>{stats.campaigns}</b>
        </div>
      </div>

      {/* CONTENT */}
      <div className="content-grid">

        <div className="box">
          <h3>Recent Messages</h3>
          <p>No recent messages</p>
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

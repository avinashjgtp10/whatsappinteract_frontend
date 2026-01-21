import "../styles/chatbot.scss"
import { useNavigate } from "react-router-dom"

export default function Chatbot() {
  const navigate = useNavigate()

  return (
    <div className="chatbot-page">

      {/* HEADER */}
      <div className="chatbot-header">
        <div>
          <h2>Chatbot</h2>
          <p>Manage automated responses and AI conversations</p>
        </div>

        <div className="chatbot-actions">
          <span className="status inactive">Inactive</span>
          <button className="enable-btn">Enable</button>
        </div>
      </div>

      {/* STATS */}
      <div className="chatbot-stats">
        <div className="stat-card">
          <p>Total Sessions</p>
          <h3>0</h3>
        </div>
        <div className="stat-card">
          <p>Active Sessions</p>
          <h3>0</h3>
        </div>
        <div className="stat-card">
          <p>Messages Handled</p>
          <h3>0</h3>
        </div>
        <div className="stat-card">
          <p>AI Responses</p>
          <h3>0</h3>
        </div>
      </div>

      {/* FEATURES */}
      <div className="chatbot-features">

        {/* Keyword Rules */}
        <div
          className="feature-card clickable"
          onClick={() => navigate("/chatbot/keywords")}
        >
          <h4>Keyword Rules</h4>
          <p>0 rules configured</p>
          <span>
            Create automated responses triggered by specific keywords or phrases.
          </span>
        </div>

        {/* Conversation Flows */}
        <div
          className="feature-card clickable"
          onClick={() => navigate("/chatbot/flows")}
        >
          <h4>Conversation Flows</h4>
          <p>0 flows created</p>
          <span>
            Design multi-step conversation flows with branching logic.
          </span>
        </div>

        {/* AI Contexts */}
        <div
          className="feature-card clickable"
          onClick={() => navigate("/chatbot/ai-contexts")}
        >
          <h4>AI Contexts</h4>
          <p>0 contexts active</p>
          <span>
            Configure AI-powered responses with custom knowledge bases.
          </span>
        </div>

      </div>

      {/* CONFIGURATION */}
      <div className="chatbot-config">
        <div className="config-header">
          <div>
            <h3>Current Configuration</h3>
            <p>Overview of your chatbot settings</p>
          </div>
          <button className="outline-btn">Edit Settings</button>
        </div>

        <div className="config-grid">
          <div className="config-item">
            <label>Greeting Message</label>
            <div className="config-box">Not configured</div>
          </div>

          <div className="config-item">
            <label>Fallback Message</label>
            <div className="config-box">Not configured</div>
          </div>

          <div className="config-item">
            <label>Session Timeout</label>
            <div className="config-box">30 minutes</div>
          </div>

          <div className="config-item">
            <label>AI Provider</label>
            <div className="config-box">Disabled</div>
          </div>
        </div>
      </div>

    </div>
  )
}

import { useState } from "react"
import "../styles/aiContexts.scss"

export default function AIContexts() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="ai-page">

      {/* HEADER */}
      <div className="ai-header">
        <div>
          <h2>AI Contexts</h2>
          <p>
            <span>Chatbot</span> › <span className="active">AI Contexts</span>
          </p>
        </div>

        <button className="create-btn" onClick={() => setShowForm(true)}>
          + Add Context
        </button>
      </div>

      {/* EMPTY STATE (FIRST IMAGE LIKE) */}
      {!showForm && (
        <div className="ai-card">
          <div className="empty-state">
            <div className="icon">✨</div>
            <h3>No AI contexts yet</h3>
            <p>Create knowledge contexts that the AI can use to answer questions.</p>

            <button className="outline-btn" onClick={() => setShowForm(true)}>
              + Create Context
            </button>
          </div>
        </div>
      )}

      {/* FORM */}
      {showForm && (
        <div className="ai-card form-card">

          <div className="form-header">
            <h3>Create AI Context</h3>
            <button className="close-btn" onClick={() => setShowForm(false)}>✕</button>
          </div>

          <div className="form-group">
            <label>Context Name *</label>
            <input type="text" placeholder="e.g. Product FAQ" />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea placeholder="What is this context about?" />
          </div>

          <div className="form-group">
            <label>Context Content *</label>
            <textarea
              rows="6"
              placeholder="Paste knowledge base, FAQs, instructions..."
            />
          </div>

          <div className="form-actions">
            <button className="outline-btn" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button className="create-btn">
              Create Context
            </button>
          </div>

        </div>
      )}
    </div>
  )
}

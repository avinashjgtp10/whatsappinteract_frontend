import { useState } from "react"
import "../styles/aiContexts.scss"

export default function AIContexts() {
  const [showModal, setShowModal] = useState(false)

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

        <button className="create-btn" onClick={() => setShowModal(true)}>
          + Add Context
        </button>
      </div>

      {/* EMPTY STATE */}
      <div className="ai-card">
        <div className="empty-state">
          <div className="icon">✨</div>
          <h3>No AI contexts yet</h3>
          <p>
            Create knowledge contexts that the AI can use to answer questions.
          </p>

          <button
            className="outline-btn"
            onClick={() => setShowModal(true)}
          >
            + Create Context
          </button>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal form-card">

            <div className="form-header">
              <div>
                <h3>Create AI Context</h3>
                <p className="form-subtitle">
                  Add knowledge context that the AI can use when responding to messages.
                </p>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <div className="form-group">
              <label>Name *</label>
              <input type="text" placeholder="Product FAQ" />
            </div>

            <div className="form-group">
              <label>Type</label>
              <input type="text" value="Static Content" disabled />
            </div>

            <div className="form-group">
              <label>Trigger Keywords (comma-separated, optional)</label>
              <input type="text" placeholder="faq, help, info" />
            </div>

            <div className="form-group">
              <label>Content / Prompt</label>
              <textarea
                rows="4"
                placeholder="Enter knowledge content or prompt for the AI..."
              />
            </div>

            <div className="form-actions">
              <button
                className="outline-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button className="create-btn">
                Create
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

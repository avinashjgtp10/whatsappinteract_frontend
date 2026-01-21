import { useState } from "react"
import "../styles/keywordRules.scss"

export default function KeywordRules() {
  const [open, setOpen] = useState(false)

  return (
    <div className="keywords-page">

      {/* HEADER */}
      <div className="keywords-header">
        <div>
          <h2>Keyword Rules</h2>
          <p>Chatbot › Keywords</p>
        </div>

        <button className="add-rule-btn" onClick={() => setOpen(true)}>
          + Add Rule
        </button>
      </div>

      {/* SEARCH */}
      <input
        className="search-input"
        placeholder="Search keywords..."
      />

      {/* EMPTY STATE */}
      <div className="empty-state">
        <div className="icon">🔑</div>
        <h3>No keyword rules yet</h3>
        <p>Create your first keyword rule to get started.</p>
      </div>

      {/* MODAL */}
      {open && (
        <div className="modal-overlay">
          <div className="modal">

            <div className="modal-header">
              <div>
                <h3>Create Keyword Rule</h3>
                <p>Configure keywords that trigger automated responses.</p>
              </div>
              <span className="close" onClick={() => setOpen(false)}>✕</span>
            </div>

            <div className="modal-body">
              <label>Keywords (comma-separated)</label>
              <input placeholder="hello, hi, hey" />

              <label>Match Type</label>
              <select>
                <option>Contains</option>
                <option>Exact</option>
                <option>Starts With</option>
              </select>

              <label>Response Type</label>
              <select>
                <option>Text Response</option>
                <option>Template</option>
              </select>

              <label>Response Message</label>
              <textarea placeholder="Enter the response message..." />

              <label>Priority</label>
              <input type="number" defaultValue="0" />

              <div className="toggle">
                <input type="checkbox" checked readOnly />
                <span>Enabled</span>
              </div>
            </div>

            <div className="modal-footer">
              <button className="cancel" onClick={() => setOpen(false)}>
                Cancel
              </button>
              <button className="create">
                Create
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

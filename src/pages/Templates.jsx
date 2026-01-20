import { useState } from "react"
import "../styles/templates.scss"

export default function Templates() {
  const [showCreateForm, setShowCreateForm] = useState(false)

  return (
    <div className="templates-page">

      {/* ================= CREATE TEMPLATE FORM ================= */}
      {showCreateForm && (
        <div className="create-template-form">

          <h2>Create Message Template</h2>

          <div className="form-group">
            <label>WhatsApp Business Account</label>
            <select>
              <option>All accounts</option>
            </select>
          </div>

          <div className="form-group">
            <label>Template Name</label>
            <input placeholder="eg: order_update" />
          </div>

          <div className="form-group">
            <label>Display Name</label>
            <input placeholder="Order Update" />
          </div>

          <div className="form-group">
            <label>Language</label>
            <select>
              <option>English</option>
              <option>Hindi</option>
              <option>Marathi</option>
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select>
              <option>Utility</option>
              <option>Marketing</option>
              <option>Authentication</option>
            </select>
          </div>

          <div className="form-group">
            <label>Header Type</label>
            <select>
              <option>None</option>
              <option>Text</option>
              <option>Image</option>
            </select>
          </div>

          <div className="form-group">
            <label>Body Content</label>
            <textarea placeholder="Enter message body..." />
          </div>

          <div className="form-group">
            <label>Footer (Optional)</label>
            <input placeholder="Thank you!" />
          </div>

          <div className="form-group">
            <label>Buttons</label>
            <select>
              <option>Quick Reply</option>
              <option>URL</option>
              <option>Phone Number</option>
            </select>
          </div>

          <div className="form-actions">
            <button
              className="outline-btn"
              onClick={() => setShowCreateForm(false)}
            >
              Cancel
            </button>

            <button className="primary-btn">
              Create Template
            </button>
          </div>

        </div>
      )}

      {/* ================= LIST / EMPTY STATE ================= */}
      {!showCreateForm && (
        <>
          {/* HEADER */}
          <div className="templates-header">
            <div>
              <h2>Message Templates</h2>
              <p>Create and manage WhatsApp message templates</p>
            </div>

            <div className="templates-actions">
              <button className="outline-btn">Sync from Meta</button>
              <button
                className="primary-btn"
                onClick={() => setShowCreateForm(true)}
              >
                + Create Template
              </button>
            </div>
          </div>

          {/* FILTER */}
          <div className="templates-filters">
            <select>
              <option>All Accounts</option>
            </select>
            <input placeholder="Search templates..." />
          </div>

          {/* EMPTY STATE */}
          <div className="templates-empty">
            <div className="icon">📄</div>
            <h3>No templates found</h3>
            <p>Create a new template or sync from Meta.</p>

            <div className="empty-actions">
              <button className="outline-btn">Sync from Meta</button>
              <button
                className="primary-btn"
                onClick={() => setShowCreateForm(true)}
              >
                + Create Template
              </button>
            </div>
          </div>
        </>
      )}

    </div>
  )
}

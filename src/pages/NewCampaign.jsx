import { useState } from "react"
import "../styles/campaign.scss"

export default function Campaigns() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="campaigns-page">

      {/* HEADER */}
      <div className="campaigns-header">
        <div>
          <h2>Campaigns</h2>
          <p>Manage bulk messaging campaigns</p>
        </div>

        <div className="campaigns-actions">
          <select>
            <option>All Statuses</option>
            <option>Active</option>
            <option>Paused</option>
          </select>

          <select>
            <option>This month</option>
            <option>Last month</option>
          </select>

          <button
            className="primary-btn"
            onClick={() => setShowForm(true)}
          >
            + Create Campaign
          </button>
        </div>
      </div>

      {/* EMPTY STATE */}
      {!showForm && (
        <div className="campaigns-empty">
          <div className="icon">✈️</div>
          <h3>No campaigns yet</h3>
          <p>Create your first bulk messaging campaign.</p>
          <button
            className="outline-btn"
            onClick={() => setShowForm(true)}
          >
            + Create Campaign
          </button>
        </div>
      )}

      {/* CREATE CAMPAIGN FORM */}
      {showForm && (
        <div className="campaign-form">
          <h3>Create New Campaign</h3>

          <label>Campaign Name</label>
          <input placeholder="Enter campaign name" />

          <label>WhatsApp Account</label>
          <select>
            <option>Select WhatsApp account</option>
          </select>

          <label>Message Template</label>
          <select>
            <option>Select message template</option>
          </select>

          <div className="form-actions">
            <button
              className="outline-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button className="primary-btn">
              Create Campaign
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

import { useState } from "react"
import "../styles/conversationFlows.scss"

export default function ConversationFlows() {
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="flows-page">

      {/* HEADER */}
      <div className="flows-header">
        <div className="title">
          <h2>Conversation Flows</h2>
          <p>
            <span>Chatbot</span> › <span className="active">Flows</span>
          </p>
        </div>

        <button className="create-btn" onClick={() => setShowForm(true)}>
          + Create Flow
        </button>
      </div>

      {/* EMPTY STATE */}
      {!showForm && (
        <div className="flows-card">
          <div className="empty-state">
            <div className="icon">🔗</div>
            <h3>No conversation flows yet</h3>
            <p>Create your first flow to automate conversations.</p>

            <button
              className="outline-btn"
              onClick={() => setShowForm(true)}
            >
              + Create Flow
            </button>
          </div>
        </div>
      )}

      {/* FORM */}
      {showForm && (
        <div className="flows-card form-card">

          {/* FORM HEADER */}
          <div className="form-header">
            <div>
              <h3>Create Conversation Flow</h3>
              <p>
                Design a multi-step conversation to collect information from users.
              </p>
            </div>

            <button
              className="close-btn"
              onClick={() => setShowForm(false)}
            >
              ✕
            </button>
          </div>

          {/* FLOW DETAILS */}
          <div className="grid-2">
            <div className="form-group">
              <label>Flow Name *</label>
              <input
                type="text"
                placeholder="Enter flow name"
                defaultValue="Customer Support Flow"
              />
            </div>

            <div className="form-group">
              <label>Trigger Keywords (comma-separated)</label>
              <input
                type="text"
                placeholder="help, support"
                defaultValue="help, support, order"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              placeholder="Describe this flow"
              defaultValue="Handles customer support requests"
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label>Initial Message</label>
              <textarea defaultValue="Hi! Let me help you with that." />
            </div>

            <div className="form-group">
              <label>Completion Message</label>
              <textarea defaultValue="Thank you! We have all the information we need." />
            </div>
          </div>

          <div className="form-group">
            <label>On Flow Completion</label>
            <select>
              <option>No action</option>
              <option>Assign to agent</option>
              <option>End conversation</option>
            </select>
          </div>

          {/* STEPS HEADER */}
          <div className="steps-header">
            <h4>Flow Steps</h4>
            <button className="outline-btn small">+ Add Step</button>
          </div>

          {/* STEP CARD */}
          <div className="step-card">

            <div className="step-top">
              <div className="step-badge">1</div>
              <strong>step_1</strong>
              <span className="step-question">
                What is your name?
              </span>
              <span className="delete">🗑</span>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>Step Name</label>
                <input type="text" defaultValue="step_1" />
              </div>

              <div className="form-group">
                <label>Store Response As</label>
                <input type="text" defaultValue="name" />
                <small>
                  Variable name to store the user's response
                </small>
              </div>
            </div>

            <div className="form-group">
              <label>Message Source</label>
              <select>
                <option>Static Text</option>
                <option>Template</option>
              </select>
            </div>

            <div className="form-group">
              <label>Message to Send *</label>
              <textarea defaultValue="What is your name?" />
              {/* ✅ FIXED LINE */}
              <small>{`Use {{variable}} for dynamic values from session data`}</small>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label>Expected Input Type</label>
                <select>
                  <option>Text</option>
                  <option>Number</option>
                  <option>Email</option>
                </select>
              </div>

              <div className="form-group">
                <label>Validation Regex (optional)</label>
                <input type="text" defaultValue="^[A-Za-z ]+$" />
              </div>
            </div>

            <div className="form-group">
              <label>Validation Error Message</label>
              <input
                type="text"
                defaultValue="Invalid input. Please try again."
              />
            </div>

            <div className="grid-2">
              <div className="form-group checkbox">
                <input type="checkbox" defaultChecked />
                <label>Retry on invalid input</label>
              </div>

              <div className="form-group">
                <label>Max retries</label>
                <input type="number" defaultValue={3} />
              </div>
            </div>

            <div className="form-group">
              <label>Skip Condition (optional)</label>
              <input
                type="text"
                placeholder='e.g., phone != "" AND email != ""'
              />
              <small>
                Skip this step if condition is true.
                Use variables from previous steps.
              </small>
            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="form-actions">
            <button
              className="outline-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button className="create-btn">
              Create Flow
            </button>
          </div>

        </div>
      )}
    </div>
  )
}

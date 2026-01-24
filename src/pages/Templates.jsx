import { useState } from "react"
import "../styles/templates.scss"

export default function Templates() {
  const [showCreateForm, setShowCreateForm] = useState(false)

  // ✅ form state
  const [formData, setFormData] = useState({
    templateName: "",
    displayName: "",
    language: "",
    category: "",
    body: "",
  })

  // ✅ error state
  const [errors, setErrors] = useState({})

  // ✅ handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // ✅ validation logic
  const validate = () => {
    const newErrors = {}

    if (!formData.templateName.trim()) {
      newErrors.templateName = "Template Name is required"
    }

    if (!formData.displayName.trim()) {
      newErrors.displayName = "Display Name is required"
    }

    if (!formData.language) {
      newErrors.language = "Please select language"
    }

    if (!formData.category) {
      newErrors.category = "Please select category"
    }

    if (!formData.body.trim()) {
      newErrors.body = "Message body is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // ✅ submit handler
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validate()) return

    alert("Template created successfully ✅")
    setShowCreateForm(false)
  }

  return (
    <div className="templates-page">

      {showCreateForm && (
        <form className="create-template-form" onSubmit={handleSubmit}>
          <h2>Create Message Template</h2>

          <div className="form-group">
            <label>Template Name *</label>
            <input
              name="templateName"
              value={formData.templateName}
              onChange={handleChange}
              placeholder="eg: order_update"
            />
            {errors.templateName && <span className="error">{errors.templateName}</span>}
          </div>

          <div className="form-group">
            <label>Display Name *</label>
            <input
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              placeholder="Order Update"
            />
            {errors.displayName && <span className="error">{errors.displayName}</span>}
          </div>

          <div className="form-group">
            <label>Language *</label>
            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>English</option>
              <option>Hindi</option>
              <option>Marathi</option>
            </select>
            {errors.language && <span className="error">{errors.language}</span>}
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option>Utility</option>
              <option>Marketing</option>
              <option>Authentication</option>
            </select>
            {errors.category && <span className="error">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label>Body Content *</label>
            <textarea
              name="body"
              value={formData.body}
              onChange={handleChange}
              placeholder="Enter message body..."
            />
            {errors.body && <span className="error">{errors.body}</span>}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="outline-btn"
              onClick={() => setShowCreateForm(false)}
            >
              Cancel
            </button>

            <button type="submit" className="primary-btn">
              Create Template
            </button>
          </div>
        </form>
      )}

      {!showCreateForm && (
        <div className="templates-empty">
          <h3>No templates found</h3>
          <button className="primary-btn" onClick={() => setShowCreateForm(true)}>
            + Create Template
          </button>
        </div>
      )}
    </div>
  )
}

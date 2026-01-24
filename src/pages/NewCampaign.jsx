import { useState } from "react"
import "../styles/campaign.scss"

export default function NewCampaign() {
  const [showForm, setShowForm] = useState(false)

  const [formData, setFormData] = useState({
    campaignName: "",
    whatsappAccount: "",
    template: ""
  })

  const [errors, setErrors] = useState({})

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // validation
  const validate = () => {
    let newErrors = {}

    if (!formData.campaignName.trim()) {
      newErrors.campaignName = "Campaign name is required"
    }

    if (!formData.whatsappAccount) {
      newErrors.whatsappAccount = "Please select WhatsApp account"
    }

    if (!formData.template) {
      newErrors.template = "Please select message template"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // submit
  const handleSubmit = (e) => {
    e.preventDefault()

    if (validate()) {
      console.log("Form Submitted:", formData)
      alert("Campaign Created Successfully ✅")
      setShowForm(false)
      setFormData({
        campaignName: "",
        whatsappAccount: "",
        template: ""
      })
      setErrors({})
    }
  }

  return (
    <div className="campaigns-page">

      {/* HEADER */}
      <div className="campaigns-header">
        <div>
          <h2>Campaigns</h2>
          <p>Manage bulk messaging campaigns</p>
        </div>

        <div className="campaigns-actions">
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
        </div>
      )}

      {/* FORM */}
      {showForm && (
        <form className="campaign-form" onSubmit={handleSubmit}>
          <h3>Create New Campaign</h3>

          <label>Campaign Name</label>
          <input
            name="campaignName"
            value={formData.campaignName}
            onChange={handleChange}
            placeholder="Enter campaign name"
          />
          {errors.campaignName && <p className="error">{errors.campaignName}</p>}

          <label>WhatsApp Account</label>
          <select
            name="whatsappAccount"
            value={formData.whatsappAccount}
            onChange={handleChange}
          >
            <option value="">Select WhatsApp account</option>
            <option value="account1">Account 1</option>
          </select>
          {errors.whatsappAccount && <p className="error">{errors.whatsappAccount}</p>}

          <label>Message Template</label>
          <select
            name="template"
            value={formData.template}
            onChange={handleChange}
          >
            <option value="">Select message template</option>
            <option value="template1">Template 1</option>
          </select>
          {errors.template && <p className="error">{errors.template}</p>}

          <div className="form-actions">
            <button
              type="button"
              className="outline-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button type="submit" className="primary-btn">
              Create Campaign
            </button>
          </div>
        </form>
      )}

    </div>
  )
}
